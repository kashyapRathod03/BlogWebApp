import React from "react";
import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiMapPin, FiTwitter } from "react-icons/fi";
import {
  WHY_TECHORCAS,
  TECH_STACK_CATEGORIES,
  DEVELOPMENT_PROCESS,
} from "../data/siteData";
import PageHero from "../components/UI/PageHero";
import SectionHeading from "../components/UI/SectionHeading";
import IconResolver from "../components/UI/IconResolver";
import TechnologyBadge from "../components/UI/TechnologyBadge";
import CTASection from "../components/UI/CTASection";
import SEOHead from "../components/UI/SEOHead";
import "../Css/Pages.css";

const CORE_VALUES = [
  {
    title: "Engineering Rigor",
    description:
      "Clean abstractions, explicit contracts, and thoughtful data modeling over quick hacks that create technical debt.",
  },
  {
    title: "Transparency & Clarity",
    description:
      "Honest timelines, direct communication with engineers, and zero inflated claims.",
  },
  {
    title: "Practical AI Adoption",
    description:
      "Deploying LLMs, RAG, and workflow automation only where they produce verifiable operational value.",
  },
  {
    title: "Maintainable Delivery",
    description:
      "Software documented and structured so your internal team or ours can evolve it confidently.",
  },
];

const AboutPage = () => (
  <main>
    <SEOHead
      title="About TechOrcas | B2B SaaS & AI Studio in Surat, India"
      description="Meet TechOrcas in Surat, Gujarat 395010, IN: a full-stack B2B software engineering studio specializing in Java Spring Boot, Spring AI, React, and Node.js."
      canonicalPath="/about"
    />

    <PageHero
      eyebrow="About TechOrcas"
      title="Turning Ideas Into Impactful Digital Experiences."
      description="Founded on innovation, reliability, and engineering clarity in Surat, Gujarat, TechOrcas builds websites, mobile apps, enterprise systems, and intelligent Spring AI workflows."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
    />

    <section className="to-section">
      <div className="to-container to-grid-2">
        <article className="to-card">
          <span className="to-eyebrow">Our Mission</span>
          <h2 style={{ fontSize: "1.45rem", marginBottom: 12 }}>Practical, Valuable Engineering</h2>
          <p style={{ marginBottom: 0, fontSize: "1.02rem" }}>
            To make technology practical, accessible and valuable for businesses through reliable
            software engineering and intelligent digital solutions.
          </p>
        </article>

        <article className="to-card">
          <span className="to-eyebrow to-eyebrow--purple">Our Vision</span>
          <h2 style={{ fontSize: "1.45rem", marginBottom: 12 }}>Trusted Technical Partnership</h2>
          <p style={{ marginBottom: 0, fontSize: "1.02rem" }}>
            To become a trusted technology partner for businesses building the next generation of
            digital products.
          </p>
        </article>
      </div>
    </section>

    <section className="to-section to-section--secondary">
      <div className="to-container">
        <SectionHeading
          eyebrow="Our Approach"
          title="How TechOrcas Approaches Software Engineering."
          subtitle="We combine product clarity with full-stack technical depth so business systems remain reliable under growth."
        />

        <div className="to-grid-4">
          {WHY_TECHORCAS.map((item) => (
            <article key={item.title} className="to-card">
              <div className="to-icon-box">
                <IconResolver name={item.icon} size={20} />
              </div>
              <h3 style={{ fontSize: "1.12rem", marginBottom: 8 }}>{item.title}</h3>
              <p style={{ fontSize: "0.92rem", marginBottom: 0 }}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="to-section">
      <div className="to-container">
        <SectionHeading
          eyebrow="Core Values"
          eyebrowTone="purple"
          title="Principles Behind Every Release."
        />
        <div className="to-grid-2">
          {CORE_VALUES.map((val) => (
            <article key={val.title} className="to-card">
              <h3 style={{ fontSize: "1.2rem", marginBottom: 8 }}>{val.title}</h3>
              <p style={{ marginBottom: 0 }}>{val.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="to-section to-section--elevated">
      <div className="to-container">
        <SectionHeading
          eyebrow="Capabilities & Stack"
          title="Verified Technologies We Build With."
        />
        <div className="to-stack-grid" style={{ marginBottom: 56 }}>
          {TECH_STACK_CATEGORIES.map((group) => (
            <div key={group.category} className="to-card">
              <h3
                style={{
                  fontSize: "0.9rem",
                  fontFamily: "var(--font-mono)",
                  textTransform: "uppercase",
                  color:
                    group.accent === "purple" ? "var(--accent-secondary)" : "var(--accent-primary)",
                  marginBottom: 14,
                }}
              >
                {group.category}
              </h3>
              <div className="to-tech-row">
                {group.items.map((tech) => (
                  <TechnologyBadge key={tech} name={tech} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: "1.6rem", marginBottom: 24 }}>Development Process</h2>
        <div className="to-process-timeline">
          {DEVELOPMENT_PROCESS.map((stage) => (
            <div key={stage.step} className="to-process-step">
              <span className="to-process-step__num">STEP {stage.step}</span>
              <h3 style={{ fontSize: "1.15rem", marginBottom: 8 }}>{stage.title}</h3>
              <p style={{ fontSize: "0.92rem", marginBottom: 0 }}>{stage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="to-section">
      <div className="to-container">
        <SectionHeading
          eyebrow="Engineering Leadership & Entity Identity"
          eyebrowTone="purple"
          title="Verified Studio Presence & Open Architecture."
          subtitle="Direct access to our principal engineering team, verifiable public repositories, and studio location."
        />
        <div className="to-grid-2">
          <article className="to-card">
            <h3 style={{ fontSize: "1.2rem", marginBottom: 10 }}>TechOrcas Engineering Studio</h3>
            <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginBottom: 14 }}>
              Led by full-stack and backend systems engineers specializing in Java Spring Boot,
              Spring AI RAG pipelines, React 18/TypeScript interfaces, and high-availability Node.js architectures.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.92rem", color: "var(--text-primary)", marginBottom: 14 }}>
              <FiMapPin size={16} color="var(--accent-primary)" />
              <span>Surat, Gujarat 395010, IN</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a
                href="https://github.com/kashyapRathod03/BlogWebApp"
                target="_blank"
                rel="noreferrer"
                className="to-btn to-btn--ghost"
              >
                <FiGithub size={15} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/company/techorcas"
                target="_blank"
                rel="noreferrer"
                className="to-btn to-btn--ghost"
              >
                <FiLinkedin size={15} /> LinkedIn
              </a>
              <a
                href="https://x.com/techorcas"
                target="_blank"
                rel="noreferrer"
                className="to-btn to-btn--ghost"
              >
                <FiTwitter size={15} /> X (Twitter)
              </a>
            </div>
          </article>

          <article className="to-card">
            <h3 style={{ fontSize: "1.2rem", marginBottom: 10 }}>Published Engineering Resources</h3>
            <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginBottom: 16 }}>
              Explore our production blueprints, live technical articles, and free AI Visibility &amp; GEO Readiness diagnostic suite.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link to="/blog" className="to-btn to-btn--primary">
                Engineering Blog
              </Link>
              <Link to="/tools/ai-visibility-checker" className="to-btn to-btn--ghost">
                AI Visibility Checker
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>

    <CTASection />
  </main>
);

export default AboutPage;
