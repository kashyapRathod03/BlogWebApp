import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiArrowRight,
  FiCheckCircle,
  FiExternalLink,
  FiLayers,
  FiShield,
  FiZap,
} from "react-icons/fi";
import {
  ACTIVE_ENGAGEMENTS,
  AGENCY_COMMITMENTS,
  DELIVERY_TIMELINE,
  ENTRY_SPRINTS,
  LIVE_ENGINEERING_PROOFS,
} from "../../data/agencyConfig";
import { PORTFOLIO_PROJECTS } from "../../data/siteData";
import SectionHeading from "./SectionHeading";
import TechnologyBadge from "./TechnologyBadge";
import Button from "./Button";
import useCanHover from "../../hooks/useCanHover";

const APPLE_EASE = [0.22, 1, 0.36, 1];

export const ActiveEngagementsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const canHover = useCanHover();

  return (
    <section className="to-section to-section--secondary" id="active-engagements">
      <div className="to-container">
        <SectionHeading
          eyebrow="Active Track Record"
          eyebrowTone="purple"
          title="Active Engagements & Live Builds."
          subtitle="Verified live platforms, ongoing client search transformations, and full-stack software systems currently engineered and maintained by TechOrcas."
        />

        <div className="to-grid-3">
          {ACTIVE_ENGAGEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              className="to-card to-card--interactive to-card--motion"
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.44, delay: idx * 0.07, ease: APPLE_EASE }}
              whileHover={canHover && !shouldReduceMotion ? { y: -5 } : undefined}
            >
              <span
                className={`to-badge ${item.tone === "teal" ? "to-badge--teal" : "to-badge--purple"}`}
                style={{ alignSelf: "flex-start" }}
              >
                {item.status}
              </span>
              <h3 style={{ fontSize: "1.2rem", marginBottom: 0 }}>{item.title}</h3>
              <p style={{ fontSize: "0.93rem", color: "var(--text-secondary)", marginBottom: 0, flex: 1 }}>
                {item.scope}
              </p>

              <div className="to-tech-row">
                {item.tags.map((tag) => (
                  <TechnologyBadge key={tag} name={tag} />
                ))}
              </div>

              <div style={{ paddingTop: 10, borderTop: "1px solid var(--border-subtle)" }}>
                <Link to={item.to} className="to-service-card__link">
                  <span>Inspect Engagement Architecture</span>
                  <FiArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const LeadershipEnterpriseSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const canHover = useCanHover();

  const leadershipSlugs = [
    "restrohub-restaurant-ordering-platform",
    "enterprise-employee-evaluation-system",
    "stanfield-document-media-management",
  ];
  const systems = PORTFOLIO_PROJECTS.filter((p) => leadershipSlugs.includes(p.slug));

  return (
    <section className="to-section to-section--secondary" id="leadership-systems">
      <div className="to-container">
        <SectionHeading
          eyebrow="Proven Agency Capabilities"
          eyebrowTone="purple"
          title="Enterprise Systems Engineered by TechOrcas Leadership."
          subtitle="Production architectures built by our founding engineering leadership—spanning JWT multi-role hospitality SaaS, LDAP evaluation suites, and SAML/CAS document conversion platforms."
        />

        <div className="to-grid-3">
          {systems.map((sys, idx) => (
            <motion.article
              key={sys.slug}
              className="to-card to-card--interactive"
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.44, delay: idx * 0.07, ease: APPLE_EASE }}
              whileHover={canHover && !shouldReduceMotion ? { y: -5 } : undefined}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                <span className="to-badge to-badge--teal">{sys.category}</span>
                <span className="to-badge">{sys.badge}</span>
              </div>
              <h3 style={{ fontSize: "1.18rem", marginBottom: 0 }}>{sys.title}</h3>
              <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", marginBottom: 0 }}>
                {sys.shortDesc}
              </p>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "4px 0 0",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  fontSize: "0.86rem",
                  color: "var(--text-secondary)",
                  flex: 1,
                }}
              >
                {sys.functionalities.slice(0, 3).map((fn) => (
                  <li key={fn} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <FiCheckCircle
                      size={14}
                      color="var(--accent-primary)"
                      style={{ flexShrink: 0, marginTop: 3 }}
                      aria-hidden="true"
                    />
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>

              <div className="to-tech-row">
                {sys.technologies.slice(0, 5).map((t) => (
                  <TechnologyBadge key={t} name={t} />
                ))}
              </div>

              <div style={{ paddingTop: 10, borderTop: "1px solid var(--border-subtle)" }}>
                <Link to={`/portfolio/${sys.slug}`} className="to-service-card__link">
                  <span>View Architecture Specification</span>
                  <FiArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const LiveEngineeringProof = () => (
  <section className="to-section" id="verifiable-standards">
    <div className="to-container">
      <SectionHeading
        eyebrow="Verifiable Proof"
        title="Verifiable Standards — Inspect Our Own Stack."
        subtitle="Instead of generic claims, inspect the live technical infrastructure, AI discovery manifests, and diagnostics powering techorcas.com today."
      />

      <div className="to-grid-3">
        {LIVE_ENGINEERING_PROOFS.map((proof, idx) => (
          <article
            key={proof.title}
            className="to-card"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <div className="to-icon-box" style={{ marginBottom: 0 }}>
              {idx === 0 ? <FiLayers size={20} /> : idx === 1 ? <FiShield size={20} /> : <FiZap size={20} />}
            </div>
            <h3 style={{ fontSize: "1.16rem", marginBottom: 0 }}>{proof.title}</h3>
            <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", marginBottom: 0, flex: 1 }}>
              {proof.description}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 6 }}>
              {proof.links.map((lnk) =>
                lnk.external ? (
                  <a
                    key={lnk.href}
                    href={lnk.href}
                    target="_blank"
                    rel="noreferrer"
                    className="to-badge to-badge--teal"
                    style={{ textDecoration: "none" }}
                  >
                    <span>{lnk.label}</span>
                    <FiExternalLink size={12} aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    key={lnk.href}
                    to={lnk.href}
                    className="to-badge to-badge--teal"
                    style={{ textDecoration: "none" }}
                  >
                    <span>{lnk.label}</span>
                    <FiArrowRight size={12} aria-hidden="true" />
                  </Link>
                )
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const AgencyDeliveryFramework = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="to-section to-section--elevated" id="delivery-framework">
      <div className="to-container">
        <SectionHeading
          eyebrow="Agency Execution Model"
          title="How TechOrcas Delivers — From Audit to Production."
          subtitle="Structured discovery, explicit architectural blueprints, weekly staging demos, and production observability with zero agency opacity."
        />

        <div className="to-process-timeline">
          {DELIVERY_TIMELINE.map((stage, idx) => (
            <motion.article
              key={stage.step}
              className="to-process-step"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.44, delay: idx * 0.07, ease: APPLE_EASE }}
            >
              <span className="to-process-step__num">
                {stage.step} · {stage.window}
              </span>
              <h3 style={{ fontSize: "1.16rem", marginBottom: 8 }}>{stage.title}</h3>
              <p style={{ fontSize: "0.91rem", color: "var(--text-secondary)", marginBottom: 0 }}>
                {stage.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const AgencyEntrySprints = () => (
  <section className="to-section" id="entry-sprints">
    <div className="to-container">
      <SectionHeading
        eyebrow="Low-Risk Starting Points"
        eyebrowTone="purple"
        title="Start With a Focused Sprint — Zero Long-Term Lock-In."
        subtitle="Validate our engineering and growth execution speed through a focused audit or 1-week sprint before committing to a multi-month roadmap."
      />

      <div className="to-grid-3">
        {ENTRY_SPRINTS.map((sprint) => (
          <article
            key={sprint.id}
            className="to-card to-card--interactive"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <span
              className={`to-badge ${sprint.id === "audit" ? "to-badge--teal" : "to-badge--purple"}`}
              style={{ alignSelf: "flex-start" }}
            >
              {sprint.badge}
            </span>
            <h3 style={{ fontSize: "1.22rem", marginBottom: 0 }}>{sprint.title}</h3>
            <p style={{ fontSize: "0.93rem", color: "var(--text-secondary)", marginBottom: 0, flex: 1 }}>
              {sprint.description}
            </p>
            <div style={{ paddingTop: 8 }}>
              <Button
                to={sprint.to}
                variant={sprint.id === "audit" ? "primary" : "secondary"}
                style={{ width: "100%" }}
              >
                <span>{sprint.ctaLabel}</span>
                <FiArrowRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const AgencyCommitments = () => (
  <section className="to-section to-section--secondary" id="agency-standards">
    <div className="to-container">
      <SectionHeading
        eyebrow="Client Guarantees"
        title="Our Engineering & Growth Standards."
        subtitle="Every software build, AI evaluation harness, n8n pipeline, and SEO growth campaign is governed by clear ownership and reliability guarantees."
      />

      <div className="to-grid-4">
        {AGENCY_COMMITMENTS.map((item) => (
          <article key={item.title} className="to-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--accent-primary)" }}>
              <FiCheckCircle size={18} aria-hidden="true" />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", textTransform: "uppercase" }}>
                Standard
              </span>
            </div>
            <h3 style={{ fontSize: "1.08rem", marginBottom: 0 }}>{item.title}</h3>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: 0 }}>{item.detail}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
