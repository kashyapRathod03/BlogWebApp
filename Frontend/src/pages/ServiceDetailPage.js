import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiCheckCircle, FiAlertCircle, FiArrowRight } from "react-icons/fi";
import { ALL_SERVICES, PORTFOLIO_PROJECTS } from "../data/siteData";
import PageHero from "../components/UI/PageHero";
import Button from "../components/UI/Button";
import TechnologyBadge from "../components/UI/TechnologyBadge";
import ProjectCard from "../components/UI/ProjectCard";
import CTASection from "../components/UI/CTASection";
import SEOHead from "../components/UI/SEOHead";
import NotFound from "../components/GeneralScreens/NotFound";
import RelatedClusterLinks from "../components/UI/RelatedClusterLinks";
import "../Css/Pages.css";

const MOTION_EASE = [0.22, 1, 0.36, 1];

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const shouldReduceMotion = useReducedMotion();
  const service = ALL_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <NotFound />;
  }

  const relevantProjects = PORTFOLIO_PROJECTS.filter((project) =>
    project.technologies.some((t) => service.technologies.includes(t))
  ).slice(0, 2);

  return (
    <main>
      <SEOHead
        title={service.title}
        description={service.shortDesc}
        canonicalPath={`/services/${service.slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `https://techorcas.com/services/${service.slug}#service`,
              name: service.title,
              serviceType: service.category,
              description: service.shortDesc,
              url: `https://techorcas.com/services/${service.slug}`,
              areaServed: "Worldwide",
              provider: {
                "@type": "Organization",
                "@id": "https://techorcas.com/#organization",
                name: "TechOrcas",
                url: "https://techorcas.com",
                email: "partners@techorcas.com",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://techorcas.com/" },
                { "@type": "ListItem", position: 2, name: "Services", item: "https://techorcas.com/services" },
                { "@type": "ListItem", position: 3, name: service.title, item: `https://techorcas.com/services/${service.slug}` },
              ],
            },
            ...(service.faqs?.length
              ? [
                  {
                    "@type": "FAQPage",
                    mainEntity: service.faqs.map((faq) => ({
                      "@type": "Question",
                      name: faq.q,
                      acceptedAnswer: { "@type": "Answer", text: faq.a },
                    })),
                  },
                ]
              : []),
          ],
        }}
      />

      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.shortDesc}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: service.title },
        ]}
        ambientMode="service-detail"
      >
        <Button to={`/contact?service=${encodeURIComponent(service.slug)}`} variant="primary" size="lg">
          <span>Discuss {service.title}</span>
          <FiArrowRight size={16} aria-hidden="true" />
        </Button>
        <Button to="/services" variant="secondary" size="lg">
          All Services
        </Button>
      </PageHero>

      <section className="to-section" style={{ paddingBottom: 0 }}>
        <div className="to-container">
          <motion.div
            className="to-card"
            style={{ borderColor: "rgba(56, 189, 248, 0.25)", background: "rgba(37, 99, 235, 0.06)" }}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: MOTION_EASE }}
          >
            <span className="to-eyebrow">Answer-First Engineering Brief</span>
            <h2 style={{ fontSize: "1.45rem", marginBottom: 10 }}>
              How does TechOrcas deliver {service.title}?
            </h2>
            {Array.isArray(service.tldrBullets) && service.tldrBullets.length > 0 ? (
              <ul style={{ marginBottom: 16, paddingLeft: 20, color: "var(--text-primary)", lineHeight: 1.65 }}>
                {service.tldrBullets.map((bullet) => (
                  <li key={bullet} style={{ marginBottom: 6 }}>{bullet}</li>
                ))}
              </ul>
            ) : (
              <p style={{ marginBottom: 16, fontSize: "0.98rem", color: "var(--text-primary)", lineHeight: 1.6 }}>
                {service.approach} Each {service.title.toLowerCase()} engagement pairs clean modular code
                with verifiable production milestones using {(service.technologies || []).slice(0, 4).join(", ")},
                eliminating technical debt and maintaining strict operational visibility.
              </p>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
              {(service.deliverables || []).slice(0, 3).map((item, idx) => (
                <motion.div
                  key={item}
                  className="to-list-slide-row"
                  initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.32, delay: idx * 0.06, ease: MOTION_EASE }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: "0.9rem",
                    color: "var(--text-secondary)",
                    background: "rgba(15, 23, 42, 0.55)",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <FiCheckCircle size={15} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="to-section">
        <div className="to-container to-grid-2">
          <motion.div
            className="to-card"
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.44, ease: MOTION_EASE }}
          >
            <span className="to-eyebrow to-eyebrow--purple">Business Problems Addressed</span>
            <h2 style={{ fontSize: "1.45rem", marginBottom: 16 }}>Challenges We Solve</h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {service.problems.map((problem) => (
                <li key={problem} className="to-list-slide-row" style={{ display: "flex", gap: 10, color: "var(--text-secondary)" }}>
                  <FiAlertCircle size={18} color="var(--metallic-mid)" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="to-card"
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.44, delay: 0.06, ease: MOTION_EASE }}
          >
            <span className="to-eyebrow">What We Deliver</span>
            <h2 style={{ fontSize: "1.45rem", marginBottom: 16 }}>Deliverables &amp; Scope</h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {service.deliverables.map((item) => (
                <li key={item} className="to-list-slide-row" style={{ display: "flex", gap: 10, color: "var(--text-primary)", fontWeight: 500 }}>
                  <FiCheckCircle size={18} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="to-section to-section--secondary">
        <div className="to-container to-grid-2">
          <motion.div
            className="to-card"
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: MOTION_EASE }}
          >
            <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>Key Engineering Features</h2>
            <ul className="to-solution-card__benefits" style={{ fontSize: "0.96rem" }}>
              {service.features.map((feat) => (
                <li key={feat} className="to-list-slide-row" style={{ marginBottom: 10 }}>{feat}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="to-card"
            style={{ display: "flex", flexDirection: "column", gap: 18 }}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.08, ease: MOTION_EASE }}
          >
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: 10 }}>Development Approach</h2>
              <p style={{ marginBottom: 0 }}>{service.approach}</p>
            </div>

            {Array.isArray(service.useCases) && service.useCases.length > 0 && (
              <div>
                <span className="to-solution-card__block-label" style={{ marginBottom: 8 }}>
                  Target Use Cases
                </span>
                <ul className="to-solution-card__benefits" style={{ fontSize: "0.92rem", margin: 0 }}>
                  {service.useCases.map((uc) => (
                    <li key={uc} className="to-list-slide-row">{uc}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <span className="to-solution-card__block-label" style={{ marginBottom: 10 }}>
                Technologies &amp; Stack
              </span>
              <div className="to-tech-row">
                {service.technologies.map((tech) => (
                  <TechnologyBadge key={tech} name={tech} tone="teal" />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="to-container" style={{ marginTop: 32 }}>
          <motion.div
            className="to-card"
            initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.985 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: MOTION_EASE }}
          >
            <span className="to-eyebrow to-eyebrow--purple">Architecture Comparison</span>
            <h2 style={{ fontSize: "1.35rem", marginBottom: 14 }}>
              {service.comparisonTable?.title || `Ad-Hoc Build vs. TechOrcas ${service.title}`}
            </h2>
            <table className="to-geo-table" style={{ margin: 0 }}>
              <thead>
                <tr>
                  {(service.comparisonTable?.headers || ["Dimension", "Unstructured Outsourcing", "TechOrcas Engineering Delivery"]).map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {service.comparisonTable?.rows ? (
                  service.comparisonTable.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, idx) => (
                        <td key={idx}>{cell}</td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <>
                    <tr>
                      <td>Architecture &amp; Contracts</td>
                      <td>Undocumented endpoints and tightly coupled logic</td>
                      <td>Explicit REST/API schemas and typed boundaries</td>
                    </tr>
                    <tr>
                      <td>Core Stack</td>
                      <td>Fragile script patches</td>
                      <td>{(service.technologies || []).slice(0, 4).join(" · ")}</td>
                    </tr>
                    <tr>
                      <td>Maintainability</td>
                      <td>High regression risk on updates</td>
                      <td>Modular deliverables ready for internal handoff</td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </motion.div>

          <RelatedClusterLinks
            serviceSlug={service.slug}
            heading={`Explore Related ${service.category} Resources`}
          />
        </div>
      </section>

      {relevantProjects.length > 0 && (
        <section className="to-section">
          <div className="to-container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28, flexWrap: "wrap", gap: 14 }}>
              <h2 style={{ fontSize: "1.75rem", marginBottom: 0 }}>Relevant Reference Builds</h2>
              <Link to="/portfolio" className="to-service-card__link">
                <span>View Full Portfolio</span>
                <FiArrowRight size={15} />
              </Link>
            </div>
            <div className="to-grid-2">
              {relevantProjects.map((proj, idx) => (
                <motion.div
                  key={proj.slug}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: MOTION_EASE }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                >
                  <ProjectCard project={proj} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.faqs && service.faqs.length > 0 && (
        <section className="to-section to-section--elevated">
          <div className="to-container" style={{ maxWidth: 880 }}>
            <h2 style={{ fontSize: "1.75rem", marginBottom: 24 }}>Frequently Asked Questions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {service.faqs.map((faq, idx) => (
                <motion.div
                  key={faq.q}
                  className="to-card"
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: MOTION_EASE }}
                >
                  <h3 style={{ fontSize: "1.1rem", marginBottom: 8 }}>{faq.q}</h3>
                  <p style={{ marginBottom: 0, fontSize: "0.95rem" }}>{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title={`Ready to Start ${service.title}?`}
        description="Speak directly with our engineers to scope architecture, milestones, and integration details."
        primaryLabel={service.ctaPrimary?.label || "Request Consultation"}
        primaryTo={service.ctaPrimary?.to || "/contact"}
        secondaryLabel={service.ctaSecondary?.label || "Explore All Services"}
        secondaryTo={service.ctaSecondary?.to || "/services"}
      />
    </main>
  );
};

export default ServiceDetailPage;
