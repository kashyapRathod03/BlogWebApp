const express = require("express");
const dns = require("dns").promises;
const net = require("net");

const router = express.Router();

const MAX_BODY_CHARS = 350000;
const FETCH_TIMEOUT_MS = 7000;

function isPrivateOrReservedIpv4(ip) {
  const parts = ip.split(".").map((n) => Number.parseInt(n, 10));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true;
  if (a === 10) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 192 && b === 0) return true;
  if (a >= 224) return true;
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
    if (/^(fc|fd)/i.test(cleanIp)) return true;
    if (/^fe[89ab]/i.test(cleanIp)) return true;
    if (/^ff/i.test(cleanIp)) return true;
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
    return { error: "Please provide a public domain or URL (e.g. techorcas.com)." };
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

  const origin = `${parsed.protocol}//${hostname}`;
  const pathPart = `${parsed.pathname || "/"}${parsed.search || ""}`;
  return {
    origin,
    hostname,
    targetUrl: `${origin}${pathPart}`,
  };
}

/**
 * Strict soft-404 detector: catches SPAs returning 200 OK with HTML shell
 * for non-HTML endpoints like /robots.txt, /sitemap.xml, /llms.txt, or MCP JSON.
 */
function isHtmlFallback(res, bodyText) {
  const ct = String(res?.contentType || "").toLowerCase();
  const sample = String(bodyText ?? res?.text ?? "")
    .replace(/^\uFEFF/, "")
    .trim()
    .slice(0, 512)
    .toLowerCase();

  if (ct.includes("text/html") || ct.includes("application/xhtml+xml")) {
    return true;
  }
  if (
    sample.startsWith("<!doctype html") ||
    sample.startsWith("<html") ||
    sample.startsWith("<head") ||
    sample.startsWith("<body") ||
    sample.startsWith("<meta") ||
    sample.startsWith("<script")
  ) {
    return true;
  }
  return false;
}

function classifyEndpointStatus(res, { expected = "text" } = {}) {
  if (!res || res.status === 0) return res?.error || "timeout";
  if (res.status === 403 || res.status === 401 || res.status === 429) {
    return `${res.status} (WAF / blocked)`;
  }
  if (res.status >= 400) return `${res.status}`;
  if (res.ok && isHtmlFallback(res)) {
    return "soft404 (HTML fallback)";
  }
  if (expected === "xml" && !/<(urlset|sitemapindex)\b/i.test(res.text || "")) {
    return `${res.status} (non-XML)`;
  }
  if (expected === "json") {
    try {
      JSON.parse(res.text || "");
    } catch (_) {
      return `${res.status} (non-JSON)`;
    }
  }
  return `${res.status} OK`;
}

function isWafBlocked(res) {
  if (!res) return false;
  if ([401, 403, 429, 503].includes(res.status)) {
    const bodyLower = String(res.text || "").toLowerCase();
    const wafHeader = String(res.cfMitigated || res.server || "").toLowerCase();
    if (
      res.status === 403 ||
      res.status === 429 ||
      wafHeader.includes("challenge") ||
      wafHeader.includes("cloudflare") ||
      bodyLower.includes("just a moment") ||
      bodyLower.includes("attention required") ||
      bodyLower.includes("access denied") ||
      bodyLower.includes("cf-browser-verification")
    ) {
      return true;
    }
  }
  return false;
}

function parseRobotsStanzas(robotsText = "") {
  const stanzas = new Map();
  let currentAgents = [];

  for (const rawLine of String(robotsText).split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;

    const directive = line.slice(0, colonIdx).trim().toLowerCase();
    const value = line.slice(colonIdx + 1).trim();

    if (directive === "user-agent") {
      const agentKey = value.toLowerCase();
      if (!stanzas.has(agentKey)) {
        stanzas.set(agentKey, { allow: [], disallow: [] });
      }
      currentAgents.push(agentKey);
    } else if (directive === "allow" || directive === "disallow") {
      for (const agent of currentAgents) {
        stanzas.get(agent)[directive].push(value);
      }
    } else {
      // Non-agent directives (like Sitemap:) reset agent grouping cleanly
      if (directive !== "crawl-delay") {
        currentAgents = [];
      }
    }
  }

  return stanzas;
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
        "User-Agent": "TechOrcas-AIVisibilityBot/1.0 (+https://techorcas.com/tools/ai-visibility-checker)",
        Accept: "text/html,application/xhtml+xml,text/plain,text/markdown,application/json,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });

    if (response.url) {
      const finalParsed = new URL(response.url);
      if (isBlockedHostname(finalParsed.hostname)) {
        return { ok: false, status: 400, text: "", contentType: "", error: "Blocked redirect target" };
      }
    }

    const contentType = response.headers.get("content-type") || "";
    const linkHeader = response.headers.get("link") || "";
    const varyHeader = response.headers.get("vary") || "";
    const cfMitigated = response.headers.get("cf-mitigated") || "";
    const serverHeader = response.headers.get("server") || "";
    const rawText = await response.text();

    return {
      ok: response.ok,
      status: response.status,
      contentType,
      linkHeader,
      varyHeader,
      cfMitigated,
      server: serverHeader,
      text: rawText.slice(0, MAX_BODY_CHARS),
      finalUrl: response.url || url,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      contentType: "",
      linkHeader: "",
      varyHeader: "",
      cfMitigated: "",
      server: "",
      text: "",
      error: err.name === "AbortError" ? "Request timed out" : err.message || "Network error",
    };
  } finally {
    clearTimeout(timeout);
  }
}

function evaluateVisibility({ robots, llms, llmsFull, sitemap, mcpCard, targetPage, origin, targetUrl }) {
  const checks = [];
  const warnings = [];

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

  if (isWafBlocked(targetPage)) {
    warnings.push(
      `Target page returned HTTP ${targetPage.status} (bot protection / WAF challenge). HTML SEO and Schema checks below reflect the blocked response rather than live browser content.`
    );
  } else if (targetPage.status === 0) {
    warnings.push(
      `Could not fetch target page (${targetPage.error || "network timeout"}).`
    );
  } else if (targetPage.status >= 400) {
    warnings.push(`Target URL returned HTTP ${targetPage.status}.`);
  }

  // ------------------------------------------------------------------------
  // 1. Core Crawlability & Indexability (30 pts: 10 + 10 + 10)
  // ------------------------------------------------------------------------
  const robotsText = robots.text || "";
  const robotsIsHtml = robots.ok && isHtmlFallback(robots);
  const robotsWaf = isWafBlocked(robots);
  const robotsOk = robots.ok && !robotsIsHtml && /user-agent\s*:/i.test(robotsText);

  if (robotsWaf) {
    warnings.push(`robots.txt returned HTTP ${robots.status} (WAF/bot challenge).`);
  }

  addCheck(
    "robots-txt",
    "Crawlability",
    "Valid robots.txt reachable",
    robotsOk,
    10,
    robotsOk
      ? `HTTP ${robots.status} with User-agent directives`
      : robotsWaf
      ? `Blocked by WAF / HTTP ${robots.status}`
      : robotsIsHtml
      ? "Soft-404: /robots.txt returned HTML fallback instead of plain text"
      : `Unavailable (${robots.error || `HTTP ${robots.status}`})`
  );

  const stanzas = robotsOk ? parseRobotsStanzas(robotsText) : new Map();
  const wildcardRules = stanzas.get("*") || { allow: [], disallow: [] };
  const wildcardBlocksRoot =
    wildcardRules.disallow.includes("/") && !wildcardRules.allow.includes("/");

  const retrievalBots = ["oai-searchbot", "chatgpt-user", "perplexitybot", "claude-searchbot"];
  const explicitlyBlockedBots = [];
  const explicitlyAllowedBots = [];

  for (const bot of retrievalBots) {
    const botRule = stanzas.get(bot);
    if (!botRule) continue;
    const blocksBotRoot = botRule.disallow.includes("/") && !botRule.allow.includes("/");
    if (blocksBotRoot) {
      explicitlyBlockedBots.push(bot);
    } else if (botRule.allow.includes("/") || botRule.disallow.length === 0) {
      explicitlyAllowedBots.push(bot);
    }
  }

  // Permitted when robots.txt does not block * AND does not block retrieval bots
  // (or missing robots.txt means default allow unless blocked, though we require valid robots.txt or non-blocking status; wait—treat valid robots.txt with no global Disallow: / and retrieval bots not blocked as Permitted)
  const aiBotsPermitted =
    robotsWaf
      ? false
      : (!robotsOk && robots.status === 404)
      ? true // No robots.txt = search crawlers allowed by default per spec
      : robotsOk && !wildcardBlocksRoot && explicitlyBlockedBots.length === 0;

  let aiBotsDetail = "AI search retrieval bots permitted";
  if (robotsWaf) {
    aiBotsDetail = `Cannot verify due to WAF HTTP ${robots.status}`;
  } else if (!robotsOk && robots.status === 404) {
    aiBotsDetail = "No robots.txt blocking crawlers (consider adding explicit AI search directives)";
  } else if (explicitlyBlockedBots.length > 0) {
    aiBotsDetail = `Blocked retrieval bots: ${explicitlyBlockedBots.join(", ")}`;
  } else if (wildcardBlocksRoot) {
    aiBotsDetail = "Global User-agent: * Disallow: / blocks search and AI crawlers";
  } else if (explicitlyAllowedBots.length > 0) {
    aiBotsDetail = `Explicitly allows retrieval bots (${explicitlyAllowedBots.join(", ")}) cleanly`;
  } else {
    aiBotsDetail = "Permitted via User-agent: * without global Disallow: / (bonus: add explicit OAI-SearchBot / PerplexityBot rules)";
  }

  addCheck(
    "ai-search-bots",
    "Crawlability",
    "AI search & retrieval bots not blocked",
    aiBotsPermitted,
    10,
    aiBotsDetail
  );

  const sitemapWaf = isWafBlocked(sitemap);
  const sitemapIsHtml = sitemap.ok && isHtmlFallback(sitemap);
  const sitemapXmlOk = sitemap.ok && !sitemapIsHtml && /<(urlset|sitemapindex)\b/i.test(sitemap.text || "");
  const declaresSitemapInRobots = !robotsIsHtml && robotsOk && /^sitemap\s*:\s*https?:\/\//im.test(robotsText);
  const sitemapPassed = sitemapXmlOk || declaresSitemapInRobots;

  let sitemapDetails = "No valid XML /sitemap.xml or Sitemap directive in robots.txt";
  if (sitemapXmlOk && declaresSitemapInRobots) {
    sitemapDetails = "Valid XML /sitemap.xml verified and declared in robots.txt";
  } else if (sitemapXmlOk) {
    sitemapDetails = `Valid XML /sitemap.xml (HTTP ${sitemap.status}; add Sitemap line to robots.txt)`;
  } else if (declaresSitemapInRobots) {
    sitemapDetails = sitemapIsHtml
      ? "Sitemap URL declared in robots.txt (/sitemap.xml itself returned HTML)"
      : "Sitemap URL declared cleanly in robots.txt";
  } else if (sitemapWaf) {
    sitemapDetails = `Blocked by WAF / HTTP ${sitemap.status}`;
  } else if (sitemapIsHtml) {
    sitemapDetails = "Soft-404: /sitemap.xml returned HTML page instead of XML";
  } else if (sitemap.status >= 400) {
    sitemapDetails = `Not found (HTTP ${sitemap.status})`;
  }

  addCheck(
    "sitemap-xml",
    "Crawlability",
    "Valid XML sitemap or robots.txt Sitemap directive",
    sitemapPassed,
    10,
    sitemapDetails
  );

  // ------------------------------------------------------------------------
  // 2. On-Page SEO & Semantic HTML (30 pts: 8 + 7 + 5 + 5 + 5)
  // ------------------------------------------------------------------------
  const pageWafBlocked = isWafBlocked(targetPage);
  const html = targetPage.text || "";
  const htmlWithoutNoscript = html.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ");
  const cleanTextOnly = (raw = "") =>
    String(raw)
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\s+/g, " ")
      .trim();

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = cleanTextOnly(titleMatch ? titleMatch[1] : "");
  const hasGoodTitle = !pageWafBlocked && titleText.length >= 15 && titleText.length <= 70;
  addCheck(
    "html-title",
    "On-Page SEO",
    "Optimized <title> tag (15–70 chars)",
    hasGoodTitle,
    8,
    pageWafBlocked
      ? `Blocked by WAF / HTTP ${targetPage.status} ("${titleText || "challenge page"}")`
      : titleText
      ? `"${titleText}" (${titleText.length} chars)`
      : "Missing <title> tag"
  );

  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  const descText = cleanTextOnly(descMatch ? descMatch[1] : "");
  const hasMetaDesc = descText.length >= 70 && descText.length <= 170;
  addCheck(
    "meta-description",
    "On-Page SEO",
    "Descriptive meta description (70–170 chars)",
    hasMetaDesc,
    7,
    descText
      ? `${descText.length} chars${descText.length > 170 ? " (slightly long >170)" : descText.length < 70 ? " (too short <70)" : ""}`
      : "Missing <meta name=\"description\">"
  );

  const canonicalMatch =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) ||
    html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  const canonicalUrl = canonicalMatch ? canonicalMatch[1].trim() : "";
  const hasCanonical = Boolean(canonicalUrl && /^https?:\/\//i.test(canonicalUrl));
  addCheck(
    "canonical-tag",
    "On-Page SEO",
    "Absolute <link rel=\"canonical\"> present",
    hasCanonical,
    5,
    hasCanonical ? canonicalUrl : canonicalUrl ? `Relative canonical (${canonicalUrl})` : "Missing canonical URL"
  );

  const h1Matches = [...htmlWithoutNoscript.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
    .map((m) => cleanTextOnly(m[1]))
    .filter(Boolean);
  const h2Matches = [...htmlWithoutNoscript.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)]
    .map((m) => cleanTextOnly(m[1]))
    .filter(Boolean);
  const hasSemanticHeadings = h1Matches.length === 1 && h2Matches.length >= 1;
  addCheck(
    "semantic-headings",
    "On-Page SEO",
    "Single semantic <h1> and structured <h2> sections",
    hasSemanticHeadings,
    5,
    `Found ${h1Matches.length} <h1> and ${h2Matches.length} <h2> in initial HTML`
  );

  const hasCraBoilerplate = /You need to enable JavaScript to run this application/i.test(html);
  const strippedVisibleBody = html
    .replace(/<head[^>]*>[\s\S]*?<\/head>/gi, " ")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const hasSsrReadableText = Boolean(html) && !hasCraBoilerplate && strippedVisibleBody.length >= 120;
  addCheck(
    "no-cra-noscript",
    "On-Page SEO",
    "Clean SSR/semantic HTML without JS-only shell",
    hasSsrReadableText,
    5,
    hasCraBoilerplate
      ? "Contains CRA 'enable JavaScript' boilerplate"
      : !html
      ? "No HTML body fetched"
      : strippedVisibleBody.length < 120
      ? `Thin initial HTML body (${strippedVisibleBody.length} text chars; client-rendered SPA)`
      : `Readable initial HTML (${strippedVisibleBody.length} text chars) without CRA boilerplate`
  );

  // ------------------------------------------------------------------------
  // 3. Structured Data & Entity Signals (20 pts: 12 + 8)
  // ------------------------------------------------------------------------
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
    "Structured Data",
    "Valid Schema.org JSON-LD graph present",
    hasRichSchema,
    12,
    hasRichSchema ? `Types found: ${Array.from(schemaTypes).join(", ")}` : "No valid application/ld+json found"
  );

  const hasOgTitle =
    /<meta[^>]+property=["']og:title["'][^>]+content=["'][^"']+["']/i.test(html) ||
    /<meta[^>]+content=["'][^"']+["'][^>]+property=["']og:title["']/i.test(html);
  const hasOgDesc =
    /<meta[^>]+property=["']og:description["'][^>]+content=["'][^"']+["']/i.test(html) ||
    /<meta[^>]+content=["'][^"']+["'][^>]+property=["']og:description["']/i.test(html);
  const hasFavicon = /<link[^>]+rel=["'][^"']*(?:icon|apple-touch-icon)[^"']*["'][^>]+href=["'][^"']+["']/i.test(html);
  const hasOgAndBrand = hasOgTitle && hasOgDesc && hasFavicon;
  addCheck(
    "og-brand-signals",
    "Structured Data",
    "Open Graph metadata & favicon brand signals",
    hasOgAndBrand,
    8,
    hasOgAndBrand
      ? "og:title, og:description & favicon verified"
      : `Missing: ${[
          !hasOgTitle && "og:title",
          !hasOgDesc && "og:description",
          !hasFavicon && "favicon link",
        ]
          .filter(Boolean)
          .join(", ")}`
  );

  // ------------------------------------------------------------------------
  // 4. Modern AI & Agent Readiness (20 pts: 10 + 5 + 5)
  // ------------------------------------------------------------------------
  const llmsWaf = isWafBlocked(llms);
  const llmsIsHtml = llms.ok && isHtmlFallback(llms);
  const llmsCt = String(llms.contentType || "").toLowerCase();
  const llmsCtValid = !llmsCt || llmsCt.includes("text/plain") || llmsCt.includes("text/markdown");
  const llmsOk =
    llms.ok &&
    !llmsIsHtml &&
    llmsCtValid &&
    /^#\s+.+/m.test(llms.text || "") &&
    (llms.text || "").trim().length > 40;

  addCheck(
    "llms-txt",
    "AI & Agent Readiness",
    "Markdown directory published at /llms.txt",
    llmsOk,
    10,
    llmsOk
      ? `Valid Markdown /llms.txt (${llms.text.length} chars)`
      : llmsWaf
      ? `Blocked by WAF / HTTP ${llms.status}`
      : llmsIsHtml
      ? "Soft-404: /llms.txt returned HTML shell instead of Markdown"
      : `Not found (${llms.error || `HTTP ${llms.status}`})`
  );

  const llmsFullWaf = isWafBlocked(llmsFull);
  const llmsFullIsHtml = llmsFull.ok && isHtmlFallback(llmsFull);
  const llmsFullCt = String(llmsFull.contentType || "").toLowerCase();
  const llmsFullCtValid = !llmsFullCt || llmsFullCt.includes("text/plain") || llmsFullCt.includes("text/markdown");
  const llmsFullOk =
    llmsFull.ok &&
    !llmsFullIsHtml &&
    llmsFullCtValid &&
    !/^\s*[\[{]/.test(llmsFull.text || "") &&
    (llmsFull.text || "").trim().length > 100;

  addCheck(
    "llms-full-txt",
    "AI & Agent Readiness",
    "Expanded corpus available at /llms-full.txt",
    llmsFullOk,
    5,
    llmsFullOk
      ? `Valid Markdown /llms-full.txt (${llmsFull.text.length} chars)`
      : llmsFullWaf
      ? `Blocked by WAF / HTTP ${llmsFull.status}`
      : llmsFullIsHtml
      ? "Soft-404: /llms-full.txt returned HTML fallback instead of Markdown"
      : `Not found (${llmsFull.error || `HTTP ${llmsFull.status}`})`
  );

  let mcpValid = false;
  const mcpWaf = isWafBlocked(mcpCard);
  const mcpIsHtml = mcpCard.ok && isHtmlFallback(mcpCard);
  if (mcpCard.ok && !mcpIsHtml && mcpCard.text) {
    try {
      const parsedMcp = JSON.parse(mcpCard.text);
      mcpValid = Boolean(parsedMcp && (parsedMcp.name || parsedMcp.serverInfo || parsedMcp.tools));
    } catch (_) {
      mcpValid = false;
    }
  }
  const hasWebMcpSignals = /modelContext|registerTool|toolname=/i.test(html);
  const hasDiscoveryHeader =
    /rel=["']?(?:mcp-server-card|alternate)["']?/i.test(targetPage.linkHeader || "") ||
    /mcp-server-card/i.test(html) ||
    /text\/markdown/i.test(targetPage.varyHeader || "");
  const agentDiscoveryPassed = mcpValid || hasWebMcpSignals || hasDiscoveryHeader;

  addCheck(
    "agent-discovery",
    "AI & Agent Readiness",
    "MCP server card, WebMCP or agent discovery headers",
    agentDiscoveryPassed,
    5,
    mcpValid
      ? "Valid /.well-known/mcp/server-card.json detected"
      : hasWebMcpSignals
      ? "WebMCP declarative/imperative signals present in HTML"
      : hasDiscoveryHeader
      ? "Agent discovery Link / Vary headers present"
      : mcpWaf
      ? `MCP manifest blocked by WAF / HTTP ${mcpCard.status}`
      : mcpIsHtml
      ? "Soft-404 on MCP manifest and no WebMCP discovery headers"
      : `No MCP manifest (HTTP ${mcpCard.status || "error"}) or WebMCP signals detected`
  );

  const score = checks.reduce((sum, item) => sum + item.points, 0);
  const maxScore = checks.reduce((sum, item) => sum + item.maxPoints, 0);

  return {
    origin,
    auditedUrl: targetUrl,
    score,
    maxScore,
    grade: score >= 85 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "D",
    warnings,
    checks,
    summary: {
      title: titleText,
      descriptionLength: descText.length,
      canonicalUrl,
      h1Count: h1Matches.length,
      h2Count: h2Matches.length,
      schemaTypes: Array.from(schemaTypes),
      targetStatus: isWafBlocked(targetPage) ? `${targetPage.status} (WAF / blocked)` : `${targetPage.status || "timeout"}`,
      robotsStatus: classifyEndpointStatus(robots),
      llmsStatus: classifyEndpointStatus(llms),
      llmsFullStatus: classifyEndpointStatus(llmsFull),
      sitemapStatus: classifyEndpointStatus(sitemap, { expected: "xml" }),
      mcpStatus: classifyEndpointStatus(mcpCard, { expected: "json" }),
    },
  };
}

router.post("/ai-visibility-audit", async (req, res) => {
  const { domain, url } = req.body || {};
  const validated = await normalizeAndValidateTarget(domain || url);
  if (validated.error) {
    return res.status(400).json({ success: false, message: validated.error });
  }

  const { origin, targetUrl } = validated;

  const [robots, llms, llmsFull, sitemap, mcpCard, targetPage] = await Promise.all([
    safeFetchText(`${origin}/robots.txt`),
    safeFetchText(`${origin}/llms.txt`),
    safeFetchText(`${origin}/llms-full.txt`),
    safeFetchText(`${origin}/sitemap.xml`),
    safeFetchText(`${origin}/.well-known/mcp/server-card.json`),
    safeFetchText(targetUrl),
  ]);

  const report = evaluateVisibility({
    robots,
    llms,
    llmsFull,
    sitemap,
    mcpCard,
    targetPage,
    origin,
    targetUrl,
  });

  return res.status(200).json({
    success: true,
    auditedAt: new Date().toISOString(),
    data: report,
  });
});

module.exports = router;
