import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FiActivity,
  FiAlertCircle,
  FiArrowRight,
  FiCheckCircle,
  FiCopy,
  FiDownload,
  FiInfo,
  FiPlay,
  FiSearch,
  FiShare2,
} from "react-icons/fi";
import PageHero from "../components/UI/PageHero";
import SEOHead from "../components/UI/SEOHead";
import RelatedClusterLinks from "../components/UI/RelatedClusterLinks";
import "../Css/Pages.css";

const SCORING_RUBRIC = [
  {
    category: "Crawlability",
    points: 30,
    summary: "Non-HTML robots.txt (10), AI search bots like OAI-SearchBot/PerplexityBot permitted (10), valid XML sitemap or robots Sitemap line (10).",
  },
  {
    category: "On-Page SEO",
    points: 30,
    summary: "<title> 15–70 chars (8), meta description 70–170 chars (7), canonical URL (5), single <h1> + <h2>s (5), SSR HTML text without JS-only boilerplate (5).",
  },
  {
    category: "Structured Data",
    points: 20,
    summary: "Valid Schema.org JSON-LD @graph entity definitions (12), plus Open Graph (og:title, og:description) & favicon brand signals (8).",
  },
  {
    category: "AI & Agent Readiness",
    points: 20,
    summary: "Real Markdown /llms.txt (10), expanded /llms-full.txt (5), and /.well-known/mcp/server-card.json, WebMCP, or Link discovery headers (5).",
  },
];

const QUICK_SAMPLE_DOMAINS = [
  { label: "techorcas.com", value: "techorcas.com" },
  { label: "stripe.com", value: "https://stripe.com/" },
  { label: "hostinger.com", value: "https://www.hostinger.com/" },
];

const TOOL_FAQS = [
  {
    q: "How does the AI Visibility Readiness Checker score a website?",
    a: "It fetches the live target URL along with /robots.txt, /sitemap.xml, /llms.txt, /llms-full.txt, and /.well-known/mcp/server-card.json, rejecting SPA HTML soft-404s and scoring 100 points across Crawlability (30), On-Page SEO (30), Structured Data (20), and AI & Agent Readiness (20).",
  },
  {
    q: "Why do llms.txt, WAF checks, and soft-404 detection matter for GEO?",
    a: "AI retrieval crawlers rely on plain-text Markdown manifests, clean SSR HTML, and Schema.org JSON-LD. If a server blocks crawlers with a 403 WAF challenge or returns an HTML error page with status 200 on /llms.txt, AI search bots cannot verify or cite your pages accurately.",
  },
];

function evaluateOfflineInputs({ domainLabel, robotsText, llmsText, htmlText }) {
  const checks = [];
  const add = (id, category, label, passed, maxPoints, details) => {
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

  const robotsOk = /user-agent\s*:/i.test(robotsText);
  const searchAllowed =
    robotsOk && !/user-agent:\s*\*\s*[\r\n]+disallow:\s*\/\s*$/im.test(robotsText);
  const hasSitemapInRobots = /sitemap\s*:\s*https?:\/\//i.test(robotsText);

  add("robots-txt", "Crawlability", "Valid robots.txt directives", robotsOk, 10, robotsOk ? "User-agent rules found" : "Paste valid User-agent rules");
  add("ai-search-bots", "Crawlability", "AI search crawlers not blocked", searchAllowed, 10, searchAllowed ? "Search crawlers permitted" : "Avoid global Disallow: /");
  add("robots-sitemap", "Crawlability", "Sitemap declared in robots.txt", hasSitemapInRobots, 10, hasSitemapInRobots ? "Sitemap directive found" : "Add Sitemap: https://...");

  const hasTitle = /<title[^>]*>[\s\S]{15,70}<\/title>/i.test(htmlText);
  const hasCanonical = /<link[^>]+rel=["']canonical["'][^>]+href=["']https?:\/\//i.test(htmlText);
  const noCraShell = htmlText.trim().length > 0 && !/You need to enable JavaScript to run this application/i.test(htmlText);
  add("html-title", "On-Page SEO", "HTML <title> present (15–70 chars)", hasTitle, 10, hasTitle ? "Title tag verified" : "Missing or outside 15–70 chars");
  add("canonical-tag", "On-Page SEO", "Absolute <link rel=\"canonical\"> present", hasCanonical, 10, hasCanonical ? "Canonical link found" : "Missing absolute canonical URL");
  add("no-cra-noscript", "On-Page SEO", "Clean HTML without JS-only boilerplate", noCraShell, 10, noCraShell ? "Clean HTML" : "Remove CRA enable-JS boilerplate");

  const hasJsonLd = /<script[^>]+type=["']application\/ld\+json["'][^>]*>/i.test(htmlText);
  add("json-ld-schema", "Structured Data", "Schema.org JSON-LD graph present", hasJsonLd, 20, hasJsonLd ? "application/ld+json found" : "Embed Organization/Article JSON-LD");

  const llmsOk = /^#\s+.+/m.test(llmsText) && llmsText.trim().length > 40;
  add("llms-txt", "AI & Agent Readiness", "Valid Markdown /llms.txt structure", llmsOk, 20, llmsOk ? `Structured Markdown (${llmsText.length} chars)` : "Start with # Site Title and Markdown links");

  const score = checks.reduce((sum, item) => sum + item.points, 0);
  const maxScore = checks.reduce((sum, item) => sum + item.maxPoints, 0);

  return {
    origin: domainLabel || "offline-snippet",
    auditedUrl: domainLabel || "offline-snippet",
    score,
    maxScore,
    grade: score >= 85 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "D",
    warnings: [],
    checks,
  };
}

function buildMarkdownReport(report) {
  if (!report) return "";
  const lines = [
    `# AI Visibility & GEO Audit Report — ${report.auditedUrl || report.origin}`,
    ``,
    `- **Score:** ${report.score} / ${report.maxScore} (Grade ${report.grade})`,
    `- **Generated By:** https://techorcas.com/tools/ai-visibility-checker`,
    ``,
    `| Check | Category | Status | Points | Details |`,
    `| :--- | :--- | :--- | :--- | :--- |`,
    ...report.checks.map(
      (c) =>
        `| ${c.label} | ${c.category} | ${c.passed ? "PASS" : "FAIL"} | ${c.points}/${c.maxPoints} | ${c.details} |`
    ),
  ];
  return lines.join("\n");
}

function generateStarterFiles(domainInput) {
  const cleanHost = (domainInput || "techorcas.com")
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "")
    .trim() || "techorcas.com";
  const baseUrl = `https://${cleanHost}`;

  const robotsTxt = `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: GPTBot
Disallow: /

Sitemap: ${baseUrl}/sitemap.xml`;

  const llmsTxt = `# ${cleanHost}

> Concise summary of your engineering expertise, core services, and verified contact channels.

## Core Pages
- [Home](${baseUrl}/): Primary overview and capabilities
- [Services](${baseUrl}/services): Engineering and automation offerings
- [Blog](${baseUrl}/blog): Technical guides and architecture deep-dives
- [Contact](${baseUrl}/contact): Verified business inquiry details`;

  return { robotsTxt, llmsTxt };
}

function getGradeColor(grade) {
  if (grade === "A") return "#34D399";
  if (grade === "B") return "var(--accent-primary)";
  if (grade === "C") return "#FBBF24";
  return "#F87171";
}

function computeCategoryTotals(checks = []) {
  const map = new Map();
  for (const c of checks) {
    const prev = map.get(c.category) || { points: 0, maxPoints: 0 };
    map.set(c.category, {
      points: prev.points + (c.points || 0),
      maxPoints: prev.maxPoints + (c.maxPoints || 0),
    });
  }
  return Array.from(map.entries()).map(([category, vals]) => ({ category, ...vals }));
}

const AiVisibilityToolPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const initialDomain = new URLSearchParams(location.search).get("domain") || "techorcas.com";
  const [mode, setMode] = useState("live"); // "live" | "offline"
  const [domainInput, setDomainInput] = useState(initialDomain);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState(null);
  const [copiedKey, setCopiedKey] = useState("");
  const auditRequestIdRef = useRef(0);

  // Offline paste fields
  const [offlineRobots, setOfflineRobots] = useState(
    `User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: https://techorcas.com/sitemap.xml`
  );
  const [offlineLlms, setOfflineLlms] = useState(
    `# Example Studio\n\n> Full-stack AI and web engineering guides.\n\n## Links\n- [Home](https://example.com/)`
  );
  const [offlineHtml, setOfflineHtml] = useState(
    `<title>Example Studio | React & AI Engineering</title>\n<link rel="canonical" href="https://example.com/" />\n<script type="application/ld+json">{"@type":"Organization","name":"Example"}</script>`
  );

  const runLiveAudit = async (targetDomain, { skipNavigate = false } = {}) => {
    const clean = (targetDomain || "").trim();
    if (!clean) {
      setError("Enter a public domain or URL such as techorcas.com.");
      return;
    }
    const reqId = ++auditRequestIdRef.current;
    setLoading(true);
    setError("");
    setReport(null);

    if (!skipNavigate) {
      navigate(`/tools/ai-visibility-checker?domain=${encodeURIComponent(clean)}`, { replace: true });
    }

    try {
      const { data } = await axios.post("/api/tools/ai-visibility-audit", { domain: clean });
      if (reqId !== auditRequestIdRef.current) return;
      if (data?.success && data?.data) {
        setReport(data.data);
      } else {
        setError(data?.message || "Audit failed.");
      }
    } catch (err) {
      if (reqId !== auditRequestIdRef.current) return;
      setError(
        err.response?.data?.message ||
          "Could not reach domain cleanly. Try Offline Snippet Mode below to validate pasted files."
      );
    } finally {
      if (reqId === auditRequestIdRef.current) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const domainParam = new URLSearchParams(location.search).get("domain");
    if (domainParam && domainParam.trim()) {
      const cleanParam = domainParam.trim();
      setDomainInput(cleanParam);
      setMode("live");
      runLiveAudit(cleanParam, { skipNavigate: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const handleLiveSubmit = (e) => {
    e.preventDefault();
    runLiveAudit(domainInput);
  };

  const handleOfflineAudit = (e) => {
    e.preventDefault();
    setError("");
    setReport(
      evaluateOfflineInputs({
        domainLabel: domainInput || "offline-preview",
        robotsText: offlineRobots,
        llmsText: offlineLlms,
        htmlText: offlineHtml,
      })
    );
  };

  const handleCopy = (key, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  const starter = generateStarterFiles(domainInput);
  const markdownReport = buildMarkdownReport(report);
  const categoryTotals = report ? computeCategoryTotals(report.checks) : [];

  return (
    <main>
      <SEOHead
        title="llms.txt Checker & AI Visibility Audit Tool | TechOrcas"
        description="Free llms.txt checker and AI visibility readiness tool for React & web apps. Audit robots.txt AI crawlers, JSON-LD schema, canonicals, and WebMCP signals."
        canonicalPath="/tools/ai-visibility-checker"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              name: "TechOrcas AI Visibility, llms.txt & robots.txt Readiness Checker",
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Any",
              url: "https://techorcas.com/tools/ai-visibility-checker",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              publisher: { "@type": "Organization", name: "TechOrcas", url: "https://techorcas.com" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://techorcas.com/" },
                { "@type": "ListItem", position: 2, name: "Tools", item: "https://techorcas.com/tools" },
                { "@type": "ListItem", position: 3, name: "AI Visibility Checker" },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: TOOL_FAQS.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            },
          ],
        }}
      />

      <PageHero
        eyebrow="Free GEO / AEO Diagnostic"
        title="AI Visibility, llms.txt & robots.txt Readiness Checker."
        description="Check whether ChatGPT Search, Perplexity, Claude, Google, and MCP agents can crawl, verify, and cite your pages cleanly from raw HTTP endpoints and initial HTML."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Tools", to: "/tools" },
          { label: "AI Visibility Checker" },
        ]}
      />

      <section className="to-section">
        <div className="to-container" style={{ maxWidth: 1000 }}>
          {/* Mode Tabs */}
          <div className="to-filter-bar" style={{ marginBottom: 22 }} role="tablist" aria-label="Audit Mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "live"}
              className={`to-filter-pill ${mode === "live" ? "to-filter-pill--active" : ""}`}
              onClick={() => setMode("live")}
            >
              <span className="to-filter-pill__label">Live URL Audit</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "offline"}
              className={`to-filter-pill ${mode === "offline" ? "to-filter-pill--active" : ""}`}
              onClick={() => setMode("offline")}
            >
              <span className="to-filter-pill__label">Offline Snippet Validator</span>
            </button>
          </div>

          {mode === "live" ? (
            <form onSubmit={handleLiveSubmit} className="to-card" style={{ marginBottom: 24 }}>
              <label htmlFor="audit-domain-input" style={{ display: "block", fontWeight: 600, marginBottom: 10 }}>
                Public Domain or Full Page URL to Audit
              </label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <div className="to-search-bar" style={{ flex: 1, minWidth: 240 }}>
                  <FiSearch size={17} color="var(--text-muted)" aria-hidden="true" />
                  <input
                    id="audit-domain-input"
                    type="text"
                    placeholder="e.g. techorcas.com or https://stripe.com/"
                    value={domainInput}
                    onChange={(e) => {
                      setDomainInput(e.target.value);
                      if (error) setError("");
                    }}
                  />
                </div>
                <button type="submit" className="to-btn to-btn--primary" disabled={loading}>
                  <FiPlay size={15} />
                  <span>{loading ? "Auditing Endpoints..." : "Run AI Visibility Audit"}</span>
                </button>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 14 }}>
                <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>Quick test:</span>
                {QUICK_SAMPLE_DOMAINS.map((sample) => (
                  <button
                    key={sample.value}
                    type="button"
                    className="to-badge"
                    style={{ cursor: "pointer" }}
                    disabled={loading}
                    onClick={() => {
                      setDomainInput(sample.value);
                      runLiveAudit(sample.value);
                    }}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </form>
          ) : (
            <form onSubmit={handleOfflineAudit} className="to-card" style={{ marginBottom: 24, display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label htmlFor="offline-robots" style={{ display: "block", fontWeight: 600, marginBottom: 6 }}>
                  robots.txt Content
                </label>
                <textarea
                  id="offline-robots"
                  rows={4}
                  className="to-input"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}
                  value={offlineRobots}
                  onChange={(e) => setOfflineRobots(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="offline-llms" style={{ display: "block", fontWeight: 600, marginBottom: 6 }}>
                  llms.txt Markdown Content
                </label>
                <textarea
                  id="offline-llms"
                  rows={4}
                  className="to-input"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}
                  value={offlineLlms}
                  onChange={(e) => setOfflineLlms(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="offline-html" style={{ display: "block", fontWeight: 600, marginBottom: 6 }}>
                  Homepage HTML &lt;head&gt; Snippet
                </label>
                <textarea
                  id="offline-html"
                  rows={4}
                  className="to-input"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}
                  value={offlineHtml}
                  onChange={(e) => setOfflineHtml(e.target.value)}
                />
              </div>
              <button type="submit" className="to-btn to-btn--primary" style={{ alignSelf: "flex-start" }}>
                <FiActivity size={15} />
                <span>Score Offline Snippets</span>
              </button>
            </form>
          )}

          {loading && (
            <div className="to-card" role="status" style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 12 }}>
              <FiActivity size={18} color="var(--accent-primary)" />
              <span style={{ color: "var(--text-secondary)" }}>
                Fetching target URL, robots.txt, XML sitemap, /llms.txt, and MCP server card...
              </span>
            </div>
          )}

          {error && (
            <div
              className="to-card"
              role="alert"
              style={{
                marginBottom: 24,
                borderColor: "rgba(239, 68, 68, 0.45)",
                background: "rgba(239, 68, 68, 0.08)",
                color: "#FCA5A5",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <FiAlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {report && (
            <div className="to-card" style={{ marginBottom: 28 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 18 }}>
                <div style={{ minWidth: 0 }}>
                  <span
                    className="to-eyebrow"
                    style={{ maxWidth: "100%", overflowWrap: "anywhere" }}
                  >
                    Audit Result · {report.auditedUrl || report.origin}
                  </span>
                  <h2 style={{ fontSize: "1.65rem", margin: 0, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                    <span>
                      Score: {report.score} / {report.maxScore}
                    </span>
                    <span
                      className="to-badge"
                      style={{
                        borderColor: getGradeColor(report.grade),
                        color: getGradeColor(report.grade),
                        fontSize: "0.9rem",
                      }}
                    >
                      Grade {report.grade}
                    </span>
                  </h2>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  <button
                    type="button"
                    className="to-btn to-btn--secondary to-btn--sm"
                    onClick={() => handleCopy("markdown", markdownReport)}
                  >
                    <FiCopy size={14} />
                    <span>{copiedKey === "markdown" ? "Copied Markdown!" : "Copy Markdown Report"}</span>
                  </button>
                  <button
                    type="button"
                    className="to-btn to-btn--ghost to-btn--sm"
                    onClick={() => handleCopy("share", window.location.href)}
                  >
                    <FiShare2 size={14} />
                    <span>{copiedKey === "share" ? "Copied Link!" : "Share Result URL"}</span>
                  </button>
                </div>
              </div>

              {/* Per-Pillar Category Bars */}
              <div className="to-grid-4" style={{ gap: 12, marginBottom: 18 }}>
                {categoryTotals.map((cat) => (
                  <div
                    key={cat.category}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 10,
                      background: "var(--bg-secondary)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      {cat.category}
                    </span>
                    <strong style={{ fontSize: "1.02rem", color: "var(--text-primary)", fontFamily: "var(--font-mono)" }}>
                      {cat.points} / {cat.maxPoints}
                    </strong>
                  </div>
                ))}
              </div>

              {Array.isArray(report.warnings) && report.warnings.length > 0 && (
                <div
                  role="status"
                  style={{
                    marginBottom: 16,
                    padding: "12px 14px",
                    borderRadius: 10,
                    background: "rgba(245, 158, 11, 0.12)",
                    border: "1px solid rgba(245, 158, 11, 0.35)",
                    color: "#FCD34D",
                    fontSize: "0.88rem",
                  }}
                >
                  {report.warnings.map((w, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <FiAlertCircle size={15} style={{ flexShrink: 0 }} />
                      <span>{w}</span>
                    </div>
                  ))}
                </div>
              )}

              {report.summary && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
                  <span className="to-badge">Page: {report.summary.targetStatus}</span>
                  <span className="to-badge">robots.txt: {report.summary.robotsStatus}</span>
                  <span className="to-badge">sitemap.xml: {report.summary.sitemapStatus}</span>
                  <span className="to-badge">llms.txt: {report.summary.llmsStatus}</span>
                  <span className="to-badge">llms-full.txt: {report.summary.llmsFullStatus}</span>
                  <span className="to-badge">MCP: {report.summary.mcpStatus}</span>
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {report.checks.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 12,
                      padding: "12px 14px",
                      borderRadius: 10,
                      background: "var(--bg-secondary)",
                      border: `1px solid ${item.passed ? "rgba(52, 211, 153, 0.25)" : "rgba(248, 113, 113, 0.25)"}`,
                    }}
                  >
                    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", minWidth: 0 }}>
                      {item.passed ? (
                        <FiCheckCircle size={17} color="#34D399" style={{ marginTop: 2, flexShrink: 0 }} />
                      ) : (
                        <FiAlertCircle size={17} color="#F87171" style={{ marginTop: 2, flexShrink: 0 }} />
                      )}
                      <div style={{ minWidth: 0 }}>
                        <strong style={{ display: "block", fontSize: "0.94rem", color: "var(--text-primary)", overflowWrap: "anywhere" }}>
                          {item.label}
                        </strong>
                        <span style={{ fontSize: "0.84rem", color: "var(--text-secondary)", overflowWrap: "anywhere" }}>
                          [{item.category}] {item.details}
                        </span>
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.82rem",
                        color: item.passed ? "#34D399" : "#FCA5A5",
                        whiteSpace: "nowrap",
                      }}
                    >
                      +{item.points}/{item.maxPoints}
                    </span>
                  </div>
                ))}
              </div>

              {report.score < 85 && (
                <div
                  style={{
                    marginTop: 20,
                    padding: "14px 16px",
                    borderRadius: 12,
                    background: "rgba(56, 189, 248, 0.08)",
                    border: "1px solid var(--border-accent)",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: "0.9rem", color: "var(--text-primary)" }}>
                    Want TechOrcas engineers to fix soft-404s, SSR metadata, JSON-LD, and AI discovery on your site?
                  </span>
                  <Link to="/contact?intent=audit" className="to-btn to-btn--primary to-btn--sm">
                    <span>Book Free 20-Min SEO &amp; GEO Audit</span>
                    <FiArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Concise 100-Point Scoring Methodology Guide */}
          <div className="to-card" style={{ marginBottom: 28 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 12 }}>
              <div>
                <span className="to-eyebrow">What This Tool Measures (100 Points)</span>
                <h2 style={{ fontSize: "1.32rem", margin: 0 }}>
                  How Technical AI Visibility Is Scored
                </h2>
              </div>
              <span className="to-badge to-badge--teal">GEO · AEO · SEO · MCP</span>
            </div>

            <div className="to-grid-2" style={{ gap: 14, marginBottom: 14 }}>
              {SCORING_RUBRIC.map((pillar) => (
                <div
                  key={pillar.category}
                  style={{
                    padding: "14px 16px",
                    borderRadius: 12,
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <strong style={{ fontSize: "0.96rem", color: "var(--text-primary)" }}>{pillar.category}</strong>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--accent-primary)" }}>
                      {pillar.points} pts
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                    {pillar.summary}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
                fontSize: "0.83rem",
                color: "var(--text-muted)",
                paddingTop: 10,
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              <FiInfo size={15} style={{ flexShrink: 0, marginTop: 2, color: "var(--accent-primary)" }} />
              <span>
                <strong>Scope Note:</strong> Evaluates live HTTP crawlability, soft-404 safety, initial HTML, Schema.org JSON-LD, and AI manifests. Does not measure prompt share-of-voice inside ChatGPT/Perplexity or bypass 403 WAF challenges.
              </span>
            </div>
          </div>

          {/* Starter Manifest Export */}
          <div className="to-grid-2" style={{ marginBottom: 32 }}>
            <div className="to-card" style={{ minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <h3 style={{ fontSize: "1.1rem", margin: 0 }}>Recommended robots.txt</h3>
                <button
                  type="button"
                  className="to-btn to-btn--ghost to-btn--sm"
                  style={{ flexShrink: 0 }}
                  onClick={() => handleCopy("robots", starter.robotsTxt)}
                >
                  <FiDownload size={14} />
                  <span>{copiedKey === "robots" ? "Copied!" : "Copy"}</span>
                </button>
              </div>
              <pre
                style={{
                  fontSize: "0.8rem",
                  margin: 0,
                  maxWidth: "100%",
                  overflowX: "auto",
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  wordBreak: "break-word",
                  color: "var(--text-secondary)",
                }}
              >
                <code>{starter.robotsTxt}</code>
              </pre>
            </div>

            <div className="to-card" style={{ minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <h3 style={{ fontSize: "1.1rem", margin: 0 }}>Starter /llms.txt Manifest</h3>
                <button
                  type="button"
                  className="to-btn to-btn--ghost to-btn--sm"
                  style={{ flexShrink: 0 }}
                  onClick={() => handleCopy("llms", starter.llmsTxt)}
                >
                  <FiDownload size={14} />
                  <span>{copiedKey === "llms" ? "Copied!" : "Copy"}</span>
                </button>
              </div>
              <pre
                style={{
                  fontSize: "0.8rem",
                  margin: 0,
                  maxWidth: "100%",
                  overflowX: "auto",
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  wordBreak: "break-word",
                  color: "var(--text-secondary)",
                }}
              >
                <code>{starter.llmsTxt}</code>
              </pre>
            </div>
          </div>

          {/* Visible FAQ matching FAQPage JSON-LD */}
          <div className="to-card" style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: "1.45rem", marginBottom: 18 }}>Frequently Asked Questions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {TOOL_FAQS.map((faq) => (
                <div key={faq.q}>
                  <h3 style={{ fontSize: "1.05rem", marginBottom: 6 }}>{faq.q}</h3>
                  <p style={{ margin: 0, fontSize: "0.93rem", color: "var(--text-secondary)" }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <RelatedClusterLinks
            title="AI Visibility llms.txt & WebMCP Engineering"
            category="AI & Automation"
            labels={["llms.txt", "webmcp", "geo", "spring ai"]}
            heading="Continue With TechOrcas Engineering"
          />
        </div>
      </section>
    </main>
  );
};

export default AiVisibilityToolPage;
