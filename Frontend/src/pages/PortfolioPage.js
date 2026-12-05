import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { FiArrowRight, FiCheckCircle, FiLayers } from "react-icons/fi";
import { PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES } from "../data/siteData";
import PortfolioShowcaseCard from "../components/UI/PortfolioShowcaseCard";
import TechnologyBadge from "../components/UI/TechnologyBadge";
import CTASection from "../components/UI/CTASection";
import SEOHead from "../components/UI/SEOHead";
import "../Css/Pages.css";
import "../Css/PortfolioShowcase.css";

const HERO_DECK_SLUGS = [
  "techorcas-engineering-blog-platform",
  "full-stack-client-seo-visibility",
  "restrohub-restaurant-ordering-platform",
];

const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [deckIndex, setDeckIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const heroDeckItems = HERO_DECK_SLUGS.map(
    (slug) => PORTFOLIO_PROJECTS.find((p) => p.slug === slug)
  ).filter(Boolean);

  useEffect(() => {
    if (shouldReduceMotion || heroDeckItems.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setDeckIndex((prev) => (prev + 1) % heroDeckItems.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, heroDeckItems.length]);

  const filteredProjects =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <main>
      <SEOHead
        title="Software Engineering Portfolio & Active Work Showcase"
        description="Explore TechOrcas live production platforms, active client SEO transformations, RestroHub restaurant ordering, enterprise LDAP/SAML systems, and AI evaluation harnesses."
        canonicalPath="/portfolio"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "TechOrcas Portfolio & Active Engineering Work",
              url: "https://techorcas.com/portfolio",
              description:
                "Interactive engineering showcase of TechOrcas live platforms, active SEO engagements, leadership builds, and AI harness blueprints.",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://techorcas.com/" },
                { "@type": "ListItem", position: 2, name: "Portfolio" },
              ],
            },
          ],
        }}
      />

      {/* Interactive Stacked-Card Showcase Hero */}
      <section className="to-portfolio-hero">
        <div className="to-container">
          <div className="to-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="to-breadcrumbs__sep">/</span>
            <span>Portfolio</span>
          </div>

          <div className="to-portfolio-hero__grid">
            <div>
              <span className="to-eyebrow">Active Engagements &amp; Engineering Work</span>
              <h1 className="to-portfolio-hero__title">
                Systems Built to Rank. Engineered to Scale.
              </h1>
              <p className="to-portfolio-hero__desc">
                Explore our live production architecture on techorcas.com, ongoing full-stack client SEO &amp; AI visibility work, the RestroHub hospitality platform, enterprise LDAP/SAML portals, and grounded RAG harnesses.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a href="#work-showcase" className="to-btn to-btn--primary to-btn--lg">
                  <span>Explore Work Showcase</span>
                  <FiArrowRight size={16} aria-hidden="true" />
                </a>
                <Link to="/contact?intent=audit" className="to-btn to-btn--secondary to-btn--lg">
                  <span>Book Strategy Audit</span>
                </Link>
              </div>
            </div>

            <div>
              <div className="to-card-deck" aria-label="Featured Active Work Deck">
                {heroDeckItems.map((item, idx) => {
                  const pos = (idx - deckIndex + heroDeckItems.length) % heroDeckItems.length;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      className={`to-deck-card to-deck-card--pos-${pos}`}
                      onClick={() => setDeckIndex((idx + 1) % heroDeckItems.length)}
                      aria-label={`Bring next featured build forward (currently showing ${item.shortTitle || item.title})`}
                    >
                      <div className="to-deck-card__head">
                        <span className="to-deck-card__label">
                          <span className="to-deck-dot" aria-hidden="true" />
                          <span>{item.badge}</span>
                        </span>
                        <span className="to-badge">{item.category}</span>
                      </div>

                      <div style={{ margin: "12px 0" }}>
                        <h2 style={{ fontSize: "1.22rem", margin: "0 0 8px", color: "#f8fafc" }}>
                          {item.title}
                        </h2>
                        <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                          {item.shortDesc}
                        </p>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        <div className="to-tech-row">
                          {item.technologies.slice(0, 3).map((tech) => (
                            <TechnologyBadge key={tech} name={tech} />
                          ))}
                        </div>
                        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--accent-primary)", display: "inline-flex", alignItems: "center", gap: 4 }}>
                          <FiLayers size={13} aria-hidden="true" />
                          Slide {pos + 1}/{heroDeckItems.length}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="to-deck-hint">Click the stacked deck to cycle active workstreams</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Glowing Carousel Work Gallery */}
      <section id="work-showcase" className="to-section">
        <div className="to-container" style={{ maxWidth: 1120 }}>
          <div style={{ textAlign: "center", maxWidth: 740, margin: "0 auto 28px" }}>
            <span className="to-eyebrow to-eyebrow--purple">Interactive Multi-Slide Showcase</span>
            <h2 style={{ fontSize: "clamp(1.85rem, 3.4vw, 2.75rem)", marginBottom: 10 }}>
              Featured Engineering &amp; SEO Work
            </h2>
            <p style={{ margin: 0, color: "var(--text-secondary)" }}>
              Flip through system views, data-flow architecture blueprints, and verified scope across every project below.
            </p>
          </div>

          <div
            className="to-filter-bar"
            style={{ justifyContent: "center", marginBottom: 42 }}
            role="tablist"
            aria-label="Project Categories"
          >
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`to-filter-pill ${activeCategory === category ? "to-filter-pill--active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="to-showcase-stack">
            {filteredProjects.map((project) => (
              <PortfolioShowcaseCard key={project.slug} project={project} />
            ))}
          </div>

          <div
            className="to-card"
            style={{
              marginTop: 52,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              background: "var(--bg-secondary)",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12, maxWidth: 680 }}>
              <FiCheckCircle size={20} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
              <div>
                <strong style={{ display: "block", fontSize: "1rem", color: "var(--text-primary)", marginBottom: 4 }}>
                  Want Live Production Proof Before Starting?
                </strong>
                <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  Run our live 100-point AI Visibility &amp; Technical SEO Checker against techorcas.com or your own domain before scheduling an architecture review.
                </span>
              </div>
            </div>
            <Link to="/tools/ai-visibility-checker?domain=techorcas.com" className="to-btn to-btn--secondary">
              <span>Inspect Live Site Score</span>
              <FiArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Own Technical Visibility. Ship Systems That Scale."
        description="Bring our engineering, SEO, and automation practices together for your next platform or growth sprint."
        primaryLabel="Let's Build"
        primaryTo="/contact"
        secondaryLabel="Run Free AI Visibility Check"
        secondaryTo="/tools/ai-visibility-checker"
      />
    </main>
  );
};

export default PortfolioPage;
