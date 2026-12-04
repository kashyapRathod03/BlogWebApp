const express = require("express");
const dns = require("dns").promises;
const net = require("net");

const router = express.Router();

const MAX_BODY_CHARS = 250000;
const FETCH_TIMEOUT_MS = 6500;

function isPrivateOrReservedIpv4(ip) {
  const parts = ip.split(".").map((n) => Number.parseInt(n, 10));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true; // "This" network 0.0.0.0/8
  if (a === 10) return true; // RFC1918 10.0.0.0/8
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
  if (a === 127) return true; // Loopback 127.0.0.0/8
  if (a === 169 && b === 254) return true; // Link-local 169.254.0.0/16 (incl. AWS IMDS)
  if (a === 172 && b >= 16 && b <= 31) return true; // RFC1918 172.16.0.0/12
  if (a === 192 && b === 168) return true; // RFC1918 192.168.0.0/16
  if (a === 192 && b === 0) return true; // IETF protocol / TEST-NET-1
  if (a >= 224) return true; // Multicast & reserved
  return false;
}

function isPrivateOrReservedIp(ip) {
  if (!ip || typeof ip !== "string") return true;
  const cleanIp = ip.replace(/%.+$/, "").toLowerCase();
  const family = net.isIP(cleanIp);
  if (family === 4) {
    return isPrivateOrReservedIpv4(cleanIp);
  }
  if (family === 6) {
    if (cleanIp === "::" || cleanIp === "::1") return true;
    if (cleanIp.startsWith("::ffff:")) {
      return isPrivateOrReservedIpv4(cleanIp.slice(7));
    }
    if (/^(fc|fd)/i.test(cleanIp)) return true; // ULA fc00::/7
    if (/^fe[89ab]/i.test(cleanIp)) return true; // Link-local fe80::/10
    if (/^ff/i.test(cleanIp)) return true; // Multicast
    return false;
  }
  return true;
}

function isBlockedHostname(hostname) {
  const lower = hostname.toLowerCase().trim();
  if (!lower) return true;
  if (
    lower === "localhost" ||
    lower.endsWith(".localhost") ||
    lower.endsWith(".local") ||
    lower.endsWith(".internal") ||
    lower.endsWith(".arpa")
  ) {
    return true;
  }
  if (net.isIP(lower)) {
    return isPrivateOrReservedIp(lower);
  }
  if (!lower.includes(".")) return true;
  return false;
}

async function normalizeAndValidateTarget(rawInput) {
  if (!rawInput || typeof rawInput !== "string") {
    return { error: "Please provide a public domain name (e.g. techorcas.com)." };
  }
  let candidate = rawInput.trim();
  if (!/^https?:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch (_) {
    return { error: "Invalid domain or URL format." };
  }

  if (!["https:", "http:"].includes(parsed.protocol)) {
    return { error: "Only HTTP and HTTPS public domains are supported." };
  }
  if (parsed.username || parsed.password) {
    return { error: "Credentials in URL are not allowed." };
  }
  if (parsed.port && !["80", "443"].includes(parsed.port)) {
    return { error: "Custom non-standard ports are blocked for security." };
  }

  const hostname = parsed.hostname.toLowerCase();
  if (isBlockedHostname(hostname)) {
    return { error: "Private, loopback, or local hostnames cannot be audited." };
  }

  let records = [];
  try {
    records = await dns.lookup(hostname, { all: true, verbatim: true });
  } catch (_) {
    return { error: `DNS resolution failed for "${hostname}". Check the domain name.` };
  }

  if (!Array.isArray(records) || records.length === 0) {
    return { error: `No public DNS records found for "${hostname}".` };
  }

  for (const record of records) {
    if (isPrivateOrReservedIp(record.address)) {
      return { error: "Target resolves to a private or non-routable IP address." };
    }
  }

  return {
    origin: `${parsed.protocol}//${hostname}`,
    hostname,
  };
}

async function safeFetchText(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "TechOrcas-AI-Visibility-Checker/1.0 (+https://techorcas.com/tools/ai-visibility-checker)",
        Accept: "text/html,text/plain,application/json,application/xml;q=0.9,*/*;q=0.8",
      },
    });

    if (response.url) {
      const finalParsed = new URL(response.url);
      if (isBlockedHostname(finalParsed.hostname)) {
        return { ok: false, status: 400, text: "", contentType: "", error: "Blocked redirect target" };
      }
    }

    const contentType = response.headers.get("content-type") || "";
    const rawText = await response.text();
    return {
      ok: response.ok,
      status: response.status,
      contentType,
      text: rawText.slice(0, MAX_BODY_CHARS),
      finalUrl: response.url || url,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      contentType: "",
      text: "",
      error: err.name === "AbortError" ? "Request timed out" : err.message || "Network error",
    };
  } finally {
    clearTimeout(timeout);
  }
}

function evaluateVisibility({ robots, llms, llmsFull, sitemap, mcpCard, homepage, origin }) {
  const checks = [];
  const addCheck = (id, category, label, passed, maxPoints, details) => {
    checks.push({
      id,
      category,
      label,
      passed: Boolean(passed),
      points: passed ? maxPoints : 0,
      maxPoints,
      details,
    });
  };

  const robotsText = robots.text || "";
  const robotsOk = robots.ok && /user-agent\s*:/i.test(robotsText);
  const allowsSearchBots =
    robotsOk &&
    !/user-agent:\s*\*\s*[\r\n]+disallow:\s*\/\s*$/im.test(robotsText) &&
    /(OAI-SearchBot|PerplexityBot|Googlebot|Allow:\s*\/)/i.test(robotsText);
  const declaresSitemapInRobots = /sitemap\s*:\s*https?:\/\//i.test(robotsText);

  addCheck(
    "robots-txt",
    "Crawlability",
    "robots.txt reachable with crawler rules",
    robotsOk,
    10,
    robotsOk ? `HTTP ${robots.status} with User-agent directives` : "Missing or unreachable /robots.txt"
  );
  addCheck(
    "ai-search-bots",
    "Crawlability",
    "AI search & retrieval bots permitted",
    allowsSearchBots,
    10,
    allowsSearchBots
      ? "Search crawlers allowed without global Disallow: /"
      : "No explicit AI retrieval allowance or blocked globally"
  );
  addCheck(
    "robots-sitemap",
    "Crawlability",
    "Sitemap declared in robots.txt",
    declaresSitemapInRobots,
    5,
    declaresSitemapInRobots ? "Sitemap directive detected" : "No Sitemap URL found inside robots.txt"
  );

  const sitemapOk = sitemap.ok && /<(urlset|sitemapindex)\b/i.test(sitemap.text || "");
  addCheck(
    "sitemap-xml",
    "Crawlability",
    "Valid XML Sitemap served at /sitemap.xml",
    sitemapOk,
    10,
    sitemapOk ? `HTTP ${sitemap.status} XML sitemap verified` : "Missing or non-XML /sitemap.xml"
  );

  const llmsOk = llms.ok && /^#\s+.+/m.test(llms.text || "") && (llms.text || "").length > 40;
  addCheck(
    "llms-txt",
    "GEO / AEO",
    "Markdown index published at /llms.txt",
    llmsOk,
    15,
    llmsOk ? `Found structured /llms.txt (${llms.text.length} chars)` : "No valid Markdown /llms.txt found"
  );

  const llmsFullOk = llmsFull.ok && (llmsFull.text || "").length > 100;
  addCheck(
    "llms-full-txt",
    "GEO / AEO",
    "Expanded corpus available at /llms-full.txt",
    llmsFullOk,
    5,
    llmsFullOk ? `Found /llms-full.txt (${llmsFull.text.length} chars)` : "Optional /llms-full.txt not detected"
  );

  let mcpValid = false;
  if (mcpCard.ok && mcpCard.text) {
    try {
      const parsedMcp = JSON.parse(mcpCard.text);
      mcpValid = Boolean(parsedMcp && (parsedMcp.name || parsedMcp.serverInfo || parsedMcp.tools));
    } catch (_) {
      mcpValid = false;
    }
  }
  addCheck(
    "mcp-server-card",
    "Agent Readiness",
    "MCP discovery manifest (/.well-known/mcp/server-card.json)",
    mcpValid,
    10,
    mcpValid ? "Valid JSON server card detected" : "No /.well-known/mcp/server-card.json found"
  );

  const html = homepage.text || "";
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? titleMatch[1].trim() : "";
  const hasGoodTitle = titleText.length >= 25 && titleText.length <= 75;
  addCheck(
    "html-title",
    "On-Page SEO",
    "Optimized homepage <title> (25–75 chars)",
    hasGoodTitle,
    5,
    titleText ? `"${titleText}" (${titleText.length} chars)` : "Missing <title> tag"
  );

  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  const descText = descMatch ? descMatch[1].trim() : "";
  const hasMetaDesc = descText.length >= 70;
  addCheck(
    "meta-description",
    "On-Page SEO",
    "Descriptive meta description (>=70 chars)",
    hasMetaDesc,
    5,
    descText ? `${descText.length} chars` : "Missing meta description"
  );

  const canonicalMatch =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) ||
    html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  const canonicalUrl = canonicalMatch ? canonicalMatch[1].trim() : "";
  const hasCanonical = Boolean(canonicalUrl && canonicalUrl.startsWith("http"));
  addCheck(
    "canonical-tag",
    "On-Page SEO",
    "Absolute <link rel=\"canonical\"> present",
    hasCanonical,
    5,
    hasCanonical ? canonicalUrl : "Missing absolute canonical URL"
  );

  const hasCraBoilerplate = /You need to enable JavaScript to run this application/i.test(html);
  addCheck(
    "no-cra-noscript",
    "On-Page SEO",
    "Clean <noscript> without empty SPA boilerplate",
    Boolean(html) && !hasCraBoilerplate,
    5,
    hasCraBoilerplate
      ? "Contains default CRA 'enable JavaScript' boilerplate"
      : "No CRA noscript boilerplate detected"
  );

  const ldJsonMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const schemaTypes = new Set();
  for (const match of ldJsonMatches) {
    try {
      const parsed = JSON.parse(match[1]);
      const collectTypes = (node) => {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) {
          node.forEach(collectTypes);
          return;
        }
        if (node["@type"]) {
          const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
          types.forEach((t) => schemaTypes.add(String(t)));
        }
        if (Array.isArray(node["@graph"])) {
          node["@graph"].forEach(collectTypes);
        }
      };
      collectTypes(parsed);
    } catch (_) {}
  }
  const hasRichSchema = schemaTypes.size > 0;
  addCheck(
    "json-ld-schema",
    "Schema & E-E-A-T",
    "Structured Schema.org JSON-LD graph present",
    hasRichSchema,
    10,
    hasRichSchema ? `Types found: ${Array.from(schemaTypes).join(", ")}` : "No valid application/ld+json found"
  );

  const hasWebMcpSignals = /modelContext|registerTool|toolname=/i.test(html);
  addCheck(
    "webmcp-signals",
    "Agent Readiness",
    "Declarative or imperative WebMCP readiness hooks",
    hasWebMcpSignals,
    5,
    hasWebMcpSignals
      ? "WebMCP tool hooks detected in initial document"
      : "Registered dynamically in JS bundle or not present on landing HTML"
  );

  const score = checks.reduce((sum, item) => sum + item.points, 0);
  const maxScore = checks.reduce((sum, item) => sum + item.maxPoints, 0);

  return {
    origin,
    score,
    maxScore,
    grade: score >= 90 ? "A" : score >= 75 ? "B" : score >= 55 ? "C" : "D",
    checks,
    summary: {
      title: titleText,
      descriptionLength: descText.length,
      canonicalUrl,
      schemaTypes: Array.from(schemaTypes),
      robotsStatus: robots.status,
      llmsStatus: llms.status,
      sitemapStatus: sitemap.status,
      mcpStatus: mcpCard.status,
    },
  };
}

router.post("/ai-visibility-audit", async (req, res) => {
  const { domain, url } = req.body || {};
  const validated = await normalizeAndValidateTarget(domain || url);
  if (validated.error) {
    return res.status(400).json({ success: false, message: validated.error });
  }

  const { origin } = validated;

  const [robots, llms, llmsFull, sitemap, mcpCard, homepage] = await Promise.all([
    safeFetchText(`${origin}/robots.txt`),
    safeFetchText(`${origin}/llms.txt`),
    safeFetchText(`${origin}/llms-full.txt`),
    safeFetchText(`${origin}/sitemap.xml`),
    safeFetchText(`${origin}/.well-known/mcp/server-card.json`),
    safeFetchText(`${origin}/`),
  ]);

  const report = evaluateVisibility({
    robots,
    llms,
    llmsFull,
    sitemap,
    mcpCard,
    homepage,
    origin,
  });

  return res.status(200).json({
    success: true,
    auditedAt: new Date().toISOString(),
    data: report,
  });
});

module.exports = router;
