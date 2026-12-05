import React from "react";
import { Link } from "react-router-dom";
import {
  FiActivity,
  FiArrowRight,
  FiCheckCircle,
  FiCpu,
  FiExternalLink,
  FiGlobe,
  FiShield,
} from "react-icons/fi";
import PageHero from "../components/UI/PageHero";
import SectionHeading from "../components/UI/SectionHeading";
import SEOHead from "../components/UI/SEOHead";
import CTASection from "../components/UI/CTASection";
import "../Css/Pages.css";

const RUBRIC_PILLARS = [
  { label: "Crawlability & AI Bots", pts: "30 pts", desc: "Plain-text robots.txt, AI retrieval access & XML sitemaps" },
  { label: "On-Page SEO & Semantic HTML", pts: "30 pts", desc: "<title>, meta description, canonical, <h1>/<h2> & SSR text" },
  { label: "Structured Data & Brand", pts: "20 pts", desc: "Schema.org JSON-LD @graph, Open Graph & favicon icons" },
  { label: "AI & Agent Readiness", pts: "20 pts", desc: "Real Markdown /llms.txt, /llms-full.txt & MCP/WebMCP" },
];

const MANIFEST_ENDPOINTS = [
  { path: "/llms.txt", label: "Curated Markdown Directory" },
  { path: "/llms-full.txt", label: "Full Engineering Knowledge Corpus" },
  { path: "/.well-known/mcp/server-card.json", label: "MCP Server Discovery Card" },
  { path: "/.well-known/api-catalog", label: "RFC Linkset API Catalog" },
  { path: "/sitemap.xml", label: "Dynamic XML Sitemap" },
  { path: "/robots.txt", label: "Crawler & AI Retrieval Rules" },
];

const ToolsIndexPage = () => (
  <main>
    <SEOHead
      title="Free Developer & AI Visibility Engineering Tools Suite"
      description="Use free developer utilities by TechOrcas to audit llms.txt, robots.txt, JSON-LD schema, WebMCP readiness, and technical SEO signals across domains."
      canonicalPath="/tools"
      jsonLd={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            name: "TechOrcas Developer & AI Visibility Engineering Tools",
            url: "https://techorcas.com/tools",
            description:
              "Free technical SEO, GEO, AEO, and agentic-web diagnostic utilities engineered by TechOrcas.",
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://techorcas.com/" },
              { "@type": "ListItem", position: 2, name: "Tools" },
            ],
          },
        ],
      }}
    />

    <PageHero
      eyebrow="Interactive Engineering Utilities"
      title="Free Developer & AI Visibility Tools."
      description="Inspect live HTTP crawlability, soft-404 integrity, Schema.org entities, /llms.txt manifests, and agentic discovery protocols built by TechOrcas."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Tools" }]}
    >
      <Link to="/tools/ai-visibility-checker" className="to-btn to-btn--primary to-btn--lg">
        <span>Launch AI Visibility Checker</span>
        <FiArrowRight size={16} aria-hidden="true" />
      </Link>
      <Link to="/contact?intent=audit" className="to-btn to-btn--secondary to-btn--lg">
        <span>Free 20-Min SEO &amp; GEO Audit</span>
      </Link>
    </PageHero>

    <section className="to-section">
      <div className="to-container">
        <div className="to-grid-2" style={{ marginBottom: 36 }}>
          <article className="to-card to-card--interactive" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 14 }}>
                <span className="to-icon-box" style={{ marginBottom: 0, width: 42, height: 42 }}>
                  <FiActivity size={19} />
                </span>
                <span className="to-badge to-badge--teal">100-Pt Live &amp; Offline Audit</span>
              </div>
              <h2 style={{ fontSize: "1.45rem", marginBottom: 10 }}>
                AI Visibility, llms.txt &amp; robots.txt Readiness Checker
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: 16 }}>
                Run a real-time diagnostic against any public URL—or validate snippets offline—with automatic HTML soft-404 rejection, WAF detection, Markdown report export, and shareable results.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FiCheckCircle size={15} color="var(--accent-primary)" />
                  <span>Audits submitted page URL HTML, Schema.org, Open Graph &amp; headings</span>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FiCheckCircle size={15} color="var(--accent-primary)" />
                  <span>Catches SPA HTML soft-404s on /llms.txt, /sitemap.xml &amp; MCP manifests</span>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FiCheckCircle size={15} color="var(--accent-primary)" />
                  <span>Exports starter /robots.txt, /llms.txt &amp; copyable Markdown scorecards</span>
                </li>
              </ul>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 6 }}>
              <Link to="/tools/ai-visibility-checker" className="to-btn to-btn--primary">
                <span>Open AI Visibility Checker</span>
                <FiArrowRight size={15} />
              </Link>
              <Link to="/tools/ai-visibility-checker?domain=techorcas.com" className="to-btn to-btn--ghost">
                <span>Demo: techorcas.com</span>
              </Link>
            </div>
          </article>

          <article className="to-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 14 }}>
                <span className="to-icon-box to-icon-box--purple" style={{ marginBottom: 0, width: 42, height: 42 }}>
                  <FiCpu size={19} />
                </span>
                <span className="to-badge to-badge--purple">Live Production Manifests</span>
              </div>
              <h2 style={{ fontSize: "1.45rem", marginBottom: 10 }}>
                TechOrcas Open Discovery Endpoints
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: 16 }}>
                Every service, leadership system, and engineering article on TechOrcas is exposed via live machine-readable standards ready for inspection by developers and AI agents.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 10, fontSize: "0.86rem" }}>
                {MANIFEST_ENDPOINTS.map((ep) => (
                  <a
                    key={ep.path}
                    href={ep.path}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      padding: "10px 12px",
                      borderRadius: 10,
                      background: "var(--bg-secondary)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ display: "block", fontSize: "0.82rem", fontFamily: "var(--font-mono)", color: "var(--accent-primary)", overflowWrap: "anywhere" }}>
                        {ep.path}
                      </strong>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>{ep.label}</span>
                    </div>
                    <FiExternalLink size={13} color="var(--text-muted)" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link to="/services/seo-and-ai-visibility" className="to-btn to-btn--secondary">
                <FiGlobe size={15} />
                <span>Explore SEO &amp; AI Visibility Practice</span>
              </Link>
            </div>
          </article>
        </div>

        {/* How Scoring Works Overview */}
        <div className="to-card">
          <SectionHeading
            eyebrow="Diagnostic Rubric"
            eyebrowTone="purple"
            title="What Our AI Visibility Checker Evaluates."
            subtitle="Designed to reflect real-world technical SEO and generative search readiness—without false positives from SPA soft-404s or hidden WAF blocks."
          />

          <div className="to-grid-4" style={{ gap: 14 }}>
            {RUBRIC_PILLARS.map((item) => (
              <div
                key={item.label}
                style={{
                  padding: "16px",
                  borderRadius: 12,
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <FiShield size={16} color="var(--accent-primary)" aria-hidden="true" />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--accent-primary)" }}>
                    {item.pts}
                  </span>
                </div>
                <h3 style={{ fontSize: "1.04rem", marginBottom: 6 }}>{item.label}</h3>
                <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--text-secondary)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <CTASection
      title="Want a Full Technical SEO & AI Visibility Overhaul?"
      description="Book a free 20-minute strategy audit or fixed-scope sprint to fix soft-404s, Core Web Vitals, JSON-LD entities, and AI search discovery on your platform."
      primaryLabel="Book Free 20-Min Audit"
      primaryTo="/contact?intent=audit"
      secondaryLabel="Explore SEO & AI Practice"
      secondaryTo="/services/seo-and-ai-visibility"
    />
  </main>
);

export default ToolsIndexPage;
