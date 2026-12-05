import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { ALL_SERVICES } from "../data/siteData";
import PageHero from "../components/UI/PageHero";
import TechnologyBadge from "../components/UI/TechnologyBadge";
import CTASection from "../components/UI/CTASection";
import SEOHead from "../components/UI/SEOHead";
import "../Css/Pages.css";

const ServicesPage = () => {
  const categories = ["All", ...Array.from(new Set(ALL_SERVICES.map((s) => s.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const shouldReduceMotion = useReducedMotion();

  const visibleServices =
    selectedCategory === "All"
      ? ALL_SERVICES
      : ALL_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <main>
      <SEOHead
        title="Custom Software, Spring AI & React Engineering Services"
        description="Explore 12 TechOrcas services including Spring AI RAG architecture, React TypeScript web apps, Node.js microservices, SaaS platforms, and API delivery."
        canonicalPath="/services"
      />

      <PageHero
        eyebrow="Engineering Capabilities"
        title="End-to-End Technology Services for Growing Businesses."
        description="From software engineering to intelligent automation, we develop digital solutions that solve real business challenges."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
        ambientMode="services"
      />

      <section className="to-section">
        <div className="to-container">
          <div className="to-filter-bar" style={{ marginBottom: 32 }} role="tablist" aria-label="Service Categories">
            {categories.map((cat, idx) => {
              const isActive = selectedCategory === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`to-filter-pill ${isActive ? "to-filter-pill--active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: Math.min(idx, 5) * 0.04 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      className="to-filter-pill__bg"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="to-filter-pill__label">{cat}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence exitBeforeEnter initial={false}>
            <motion.div
              key={selectedCategory}
              className="to-grid-2"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {visibleServices.map((srv, idx) => (
                <motion.article
                  key={srv.slug}
                  className="to-card to-card--interactive to-card--motion"
                  style={{ display: "flex", flexDirection: "column", gap: 16 }}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.38, delay: Math.min(idx, 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                    <span className="to-badge to-badge--teal">{srv.category}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div>
                    <h2 style={{ fontSize: "1.4rem", marginBottom: 8 }}>{srv.title}</h2>
                    <p style={{ fontSize: "0.95rem", marginBottom: 0 }}>{srv.shortDesc}</p>
                  </div>

                  <div>
                    <span className="to-solution-card__block-label">What We Deliver</span>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: "8px 0 0",
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                        gap: "6px 14px",
                      }}
                    >
                      {srv.deliverables.map((item) => (
                        <li
                          key={item}
                          className="to-list-slide-row"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            fontSize: "0.88rem",
                            color: "var(--text-secondary)",
                          }}
                        >
                          <FiCheck size={14} color="var(--accent-primary)" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="to-tech-row" style={{ marginTop: "auto", paddingTop: 6 }}>
                    {srv.technologies.map((tech) => (
                      <TechnologyBadge key={tech} name={tech} />
                    ))}
                  </div>

                  <div style={{ paddingTop: 6, borderTop: "1px solid var(--border-subtle)" }}>
                    <Link to={`/services/${srv.slug}`} className="to-service-card__link">
                      <span>Explore {srv.title}</span>
                      <FiArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <CTASection
        title="Need a Tailored Engineering Team?"
        description="Tell us about your technical goals and we will map the right architecture, timeline, and delivery model."
        primaryLabel="Discuss Your Requirements"
        primaryTo="/contact"
        secondaryLabel="Explore Business Solutions"
        secondaryTo="/solutions"
      />
    </main>
  );
};

export default ServicesPage;
