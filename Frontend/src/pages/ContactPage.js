import React from "react";
import { FiMail, FiLinkedin, FiMapPin, FiClock, FiShield } from "react-icons/fi";
import PageHero from "../components/UI/PageHero";
import ContactForm from "../components/UI/ContactForm";
import SEOHead from "../components/UI/SEOHead";
import "../Css/Pages.css";

const ContactPage = () => (
  <main>
    <SEOHead
      title="Contact TechOrcas | Request a Software or AI Proposal"
      description="Contact TechOrcas at partners@techorcas.com or Surat, Gujarat 395010, IN to scope AI systems, AI evaluation harnesses, n8n automation, web development, or SEO/growth sprints."
      canonicalPath="/contact"
    />

    <PageHero
      eyebrow="Get In Touch"
      title="Let's Build, Automate & Grow What Matters."
      description="Start with a Free 20-Min Strategy & Technical Audit, a 1-week n8n/AI pilot, or a full engineering roadmap—with 100% client IP ownership."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
    />

    <section className="to-section">
      <div className="to-container to-contact-grid">
        <ContactForm />

        <aside style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="to-card">
            <span className="to-eyebrow">Direct Channels</span>
            <h3 style={{ fontSize: "1.25rem", marginBottom: 16 }}>Contact Information</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <a
                href="mailto:partners@techorcas.com"
                style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--text-primary)" }}
              >
                <span className="to-icon-box" style={{ marginBottom: 0, width: 40, height: 40 }}>
                  <FiMail size={17} />
                </span>
                <div>
                  <span style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    Email
                  </span>
                  <strong>partners@techorcas.com</strong>
                </div>
              </a>

              <div style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--text-primary)" }}>
                <span className="to-icon-box" style={{ marginBottom: 0, width: 40, height: 40 }}>
                  <FiMapPin size={17} />
                </span>
                <div>
                  <span style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    Engineering Studio
                  </span>
                  <strong>Surat, Gujarat 395010, IN</strong>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/company/techorcas"
                target="_blank"
                rel="noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--text-primary)" }}
              >
                <span
                  className="to-icon-box to-icon-box--purple"
                  style={{ marginBottom: 0, width: 40, height: 40 }}
                >
                  <FiLinkedin size={17} />
                </span>
                <div>
                  <span style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    LinkedIn
                  </span>
                  <strong>TechOrcas Agency Profile</strong>
                </div>
              </a>
            </div>
          </div>

          <div className="to-card">
            <h3 style={{ fontSize: "1.1rem", marginBottom: 12 }}>What Happens Next</h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                fontSize: "0.92rem",
                color: "var(--text-secondary)",
              }}
            >
              <li style={{ display: "flex", gap: 10 }}>
                <FiClock size={17} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Our engineering team reviews your inquiry and prepares focused technical questions.</span>
              </li>
              <li style={{ display: "flex", gap: 10 }}>
                <FiShield size={17} color="var(--metallic-mid)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>We align on architecture, scope, and practical milestones before writing code.</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  </main>
);

export default ContactPage;
