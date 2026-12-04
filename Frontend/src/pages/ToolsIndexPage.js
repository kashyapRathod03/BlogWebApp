import React from "react";
import { Link } from "react-router-dom";
import { FiActivity, FiArrowRight, FiCheckCircle, FiCpu, FiGlobe } from "react-icons/fi";
import PageHero from "../components/UI/PageHero";
import SEOHead from "../components/UI/SEOHead";
import CTASection from "../components/UI/CTASection";
import "../Css/Pages.css";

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
      description="Practical diagnostics engineered by TechOrcas for verifying GEO/AEO crawlability, llms.txt manifests, JSON-LD Schema.org parity, and WebMCP agent readiness."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Tools" }]}
    />

    <section className="to-section">
      <div className="to-container">
        <div className="to-grid-2">
          <article className="to-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span className="to-icon-box" style={{ marginBottom: 0, width: 42, height: 42 }}>
                  <FiActivity size={19} />
                </span>
                <span className="to-badge">Live &amp; Offline</span>
              </div>
              <h2 style={{ fontSize: "1.45rem", marginBottom: 10 }}>
                AI Visibility, llms.txt &amp; robots.txt Readiness Checker
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: 16 }}>
                Run a real-time multi-endpoint diagnostic against any public domain—or paste your local
                robots.txt, llms.txt, and HTML—to score AI search readiness out of 100 and export a Markdown report.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FiCheckCircle size={15} color="var(--accent-primary)" />
                  <span>Checks /robots.txt AI retrieval vs training bot rules &amp; Sitemap</span>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FiCheckCircle size={15} color="var(--accent-primary)" />
                  <span>Inspects /llms.txt, /llms-full.txt &amp; /.well-known/mcp/server-card.json</span>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FiCheckCircle size={15} color="var(--accent-primary)" />
                  <span>Generates starter robots.txt &amp; llms.txt manifests in one click</span>
                </li>
              </ul>
            </div>

            <Link to="/tools/ai-visibility-checker" className="to-btn to-btn--primary" style={{ alignSelf: "flex-start" }}>
              <span>Launch AI Visibility Checker</span>
              <FiArrowRight size={15} />
            </Link>
          </article>

          <article className="to-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span className="to-icon-box to-icon-box--purple" style={{ marginBottom: 0, width: 42, height: 42 }}>
                  <FiCpu size={19} />
                </span>
                <span className="to-badge to-badge--purple">Protocol Manifest</span>
              </div>
              <h2 style={{ fontSize: "1.45rem", marginBottom: 10 }}>
                TechOrcas Open Discovery Endpoints
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: 16 }}>
                Every engineering service, architecture blueprint, and published article on TechOrcas is exposed
                via machine-readable endpoints for AI retrieval agents and developer workflows.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: "0.88rem" }}>
                <a href="/llms.txt" target="_blank" rel="noreferrer" style={{ color: "var(--accent-primary)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <FiGlobe size={14} /> /llms.txt (Curated Markdown Index)
                </a>
                <a href="/llms-full.txt" target="_blank" rel="noreferrer" style={{ color: "var(--accent-primary)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <FiGlobe size={14} /> /llms-full.txt (Full Engineering Corpus)
                </a>
                <a href="/.well-known/mcp/server-card.json" target="_blank" rel="noreferrer" style={{ color: "var(--accent-primary)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <FiGlobe size={14} /> /.well-known/mcp/server-card.json (MCP Server Card)
                </a>
              </div>
            </div>

            <Link to="/blog" className="to-btn to-btn--secondary" style={{ alignSelf: "flex-start" }}>
              <span>Read Architecture Guides</span>
              <FiArrowRight size={15} />
            </Link>
          </article>
        </div>
      </div>
    </section>

    <CTASection />
  </main>
);

export default ToolsIndexPage;
