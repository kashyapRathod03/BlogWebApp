import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiLayers,
  FiShield,
} from "react-icons/fi";
import TechnologyBadge from "./TechnologyBadge";
import OptimizedImage from "../common/OptimizedImage";

const SLIDE_PREVIEW_CONFIG = {
  "techorcas-engineering-blog-platform": {
    label: "Production Platform & GEO Stack",
    panels: [
      {
        title: "Single-Server Express + React Gateway",
        items: [
          { k: "Runtime Architecture", v: "Node.js 22 + React Unified Hostinger App" },
          { k: "Media Storage", v: "Cloudinary (multer.memoryStorage() + <OptimizedImage/>)" },
          { k: "Routing & Status", v: "301 Canonical Host + Strict HTTP 404" },
          { k: "Editorial Auth", v: "JWT Studio · TL;DR + TOC Generation" },
        ],
      },
      {
        title: "Crawler & AI Discovery Surfaces",
        items: [
          { k: "SSR & Schema", v: "Pre-rendered HTML + JSON-LD @graph" },
          { k: "AI Feeds", v: "/llms.txt & /llms-full.txt (text/markdown)" },
          { k: "Agent Discovery", v: "WebMCP Tools & MCP server-card.json" },
          { k: "Site Audit Score", v: "100 / 100 Technical AI Visibility Verified" },
        ],
      },
    ],
  },
  "full-stack-client-seo-visibility": {
    label: "Active SEO & Search Growth Roadmap",
    panels: [
      {
        title: "Technical Crawlability & Architecture",
        items: [
          { k: "URL & Canonicals", v: "Clean URL hierarchy & duplicate suppression" },
          { k: "HTML & Headings", v: "Semantic H1–H3 structure & SSR indexability" },
          { k: "Performance", v: "Core Web Vitals & script/media weight tuning" },
          { k: "Engagement State", v: "Active Client Engagement · In Progress" },
        ],
      },
      {
        title: "Structured Entities & AI Citations",
        items: [
          { k: "On-Page Strategy", v: "Search-intent keyword mapping & internal links" },
          { k: "Schema.org Graph", v: "Organization, Service, Article & FAQPage JSON-LD" },
          { k: "AI Search Engines", v: "Formatted for Google AI Overviews, ChatGPT & Perplexity" },
          { k: "Tracking", v: "Search Console indexing & organic visibility monitoring" },
        ],
      },
    ],
  },
  "restrohub-restaurant-ordering-platform": {
    label: "Storefront Theming, QR Menu & Operations View",
    panels: [
      {
        title: "Diner Storefront & Live Brand Theming",
        items: [
          { k: "Dine-In QR Flow", v: "Table QR Scan -> Live Digital Menu -> Direct Order" },
          { k: "Dynamic Theming", v: "Admin configures brand colors & copy live per branch" },
          { k: "API Security", v: "Spring Boot REST APIs + JWT RBAC Authorization" },
          { k: "Commission Zero", v: "Direct hospitality ordering with no aggregator cut" },
        ],
      },
      {
        title: "Real-Time Receptionist Console",
        items: [
          { k: "Queue Stages", v: "Pending -> In Progress -> Completed Live Transitions" },
          { k: "Payment Tracking", v: "Per-order payment confirmation alongside status" },
          { k: "Validation Suite", v: "End-to-end REST tests for order & RBAC flows" },
          { k: "Build Status", v: "Leadership Build · Active Development" },
        ],
      },
    ],
  },
  "enterprise-employee-evaluation-system": {
    label: "4-Tier Role Dashboards & LDAP Governance",
    panels: [
      {
        title: "Role-Scoped Enterprise Portals",
        items: [
          { k: "COO View", v: "Organization-wide review completion & escalations" },
          { k: "Manager View", v: "Team task tracking & appraisal sign-offs" },
          { k: "Employee View", v: "Self-assessments, assigned goals & grievance filings" },
          { k: "Admin View", v: "Cycle setup, role mapping & audit controls" },
        ],
      },
      {
        title: "Directory Security & Data Scale",
        items: [
          { k: "Enterprise Login", v: "Corporate LDAP directory auth + strict RBAC" },
          { k: "High-Volume UI", v: "Server-side SQL pagination & filtered tables" },
          { k: "Tech Stack", v: "Java · Spring Boot · Thymeleaf Server Views" },
          { k: "Traceability", v: "Structured appraisal & grievance workflow audit logs" },
        ],
      },
    ],
  },
  "stanfield-document-media-management": {
    label: "Multi-Format Conversion, Revision Diff & SSO",
    panels: [
      {
        title: "Media Ingestion & Snapshot Pipeline",
        items: [
          { k: "Supported Assets", v: "Video + DOCX, PPTX & XLSX Office Documents" },
          { k: "Preview Engine", v: "Automated server-side conversion & thumbnail snapshots" },
          { k: "Versioning", v: "Multi-version upload history stored relationally in SQL" },
          { k: "Revision Diffing", v: "Clause & change comparison highlighted across versions" },
        ],
      },
      {
        title: "Enterprise Identity & Access",
        items: [
          { k: "Single Sign-On", v: "SAML 2.0 Enterprise SSO powered by CAS" },
          { k: "Zero Unsafe Downloads", v: "Inline browser document & video inspection UI" },
          { k: "Permission Model", v: "Extensible RBAC scoped by document workspace" },
          { k: "Core Stack", v: "Java · Spring Boot · SQL · SAML / CAS SSO" },
        ],
      },
    ],
  },
  "spring-ai-rag-workflow-accelerator": {
    label: "Grounded RAG & Automated Eval Harness",
    panels: [
      {
        title: "Tenant-Scoped Retrieval Pipeline",
        items: [
          { k: "Ingestion", v: "SOP & SQL chunking with metadata taxonomy" },
          { k: "Vector Store", v: "PostgreSQL pgvector with pre-filtered tenant ACLs" },
          { k: "Orchestration", v: "Java · Spring Boot · Spring AI Service Layer" },
          { k: "Grounding Gate", v: "Strict source citation verification per response" },
        ],
      },
      {
        title: "Evaluation & Safety Harness",
        items: [
          { k: "Golden Evals", v: "Automated checks for faithfulness, recall & JSON schema" },
          { k: "Guardrails", v: "Human-in-the-loop approval before state mutations" },
          { k: "Observability", v: "Logged prompts, retrieved chunks, tokens & tool calls" },
          { k: "Deployment", v: "Containerized blueprint via Docker + Nginx" },
        ],
      },
    ],
  },
  "multi-tenant-saas-control-plane": {
    label: "Multi-Tenant RBAC & n8n Webhook Plane",
    panels: [
      {
        title: "Tenant Isolation & Admin Foundation",
        items: [
          { k: "Middleware", v: "Tenant-scoped authorization & RBAC enforcement" },
          { k: "Frontend UI", v: "React + TypeScript Bento metric & ops dashboard" },
          { k: "API Contracts", v: "Spring Boot REST layer with centralized validation" },
          { k: "Data Isolation", v: "PostgreSQL relational schema keyed by tenant boundary" },
        ],
      },
      {
        title: "Automation & Infrastructure",
        items: [
          { k: "n8n Event Hooks", v: "Signed webhooks syncing billing, CRM & notifications" },
          { k: "Cloud Parity", v: "Docker Compose + Nginx reverse proxy setup" },
          { k: "Launch Speed", v: "Eliminates repetitive auth & table boilerplate" },
          { k: "IP Model", v: "100% Client IP Ownership ready blueprint" },
        ],
      },
    ],
  },
};

function renderVisualSlide(project) {
  const cfg = SLIDE_PREVIEW_CONFIG[project.slug];
  const panels = cfg?.panels || [
    {
      title: "Architecture Overview",
      items: [
        { k: "Category", v: project.category },
        { k: "Status", v: project.badge },
        { k: "Primary Stack", v: (project.technologies || []).slice(0, 3).join(" · ") },
      ],
    },
    {
      title: "Implemented Scope",
      items: (project.functionalities || []).slice(0, 3).map((fn, i) => ({
        k: `Capability 0${i + 1}`,
        v: fn,
      })),
    },
  ];

  return (
    <div className="to-mockup-grid">
      {panels.map((panel) => (
        <div key={panel.title} className="to-mockup-panel">
          <span className="to-mockup-panel__title">{panel.title}</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {panel.items.map((row) => (
              <div
                key={row.k}
                style={{
                  paddingBottom: 8,
                  borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontSize: "0.73rem",
                    color: "var(--text-muted)",
                    marginBottom: 2,
                  }}
                >
                  {row.k}
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: "0.86rem",
                    color: "#f1f5f9",
                    lineHeight: 1.4,
                    overflowWrap: "anywhere",
                  }}
                >
                  {row.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function renderArchitectureSlide(project) {
  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      <svg
        viewBox="0 0 820 175"
        role="img"
        aria-label={`${project.title} architecture blueprint`}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          background: "rgba(5, 8, 22, 0.72)",
          borderRadius: 12,
          border: "1px solid rgba(148, 163, 184, 0.2)",
          marginBottom: 14,
        }}
      >
        <rect x="24" y="45" width="165" height="82" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="106" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">Client &amp; Crawlers</text>
        <text x="106" y="102" textAnchor="middle" fill="#94A3B8" fontSize="11">{project.technologies[0] || "React / UI"}</text>

        <line x1="189" y1="86" x2="232" y2="86" stroke="#38BDF8" strokeWidth="2" />
        <polygon points="232,81 242,86 232,91" fill="#38BDF8" />

        <rect x="242" y="45" width="175" height="82" rx="10" fill="#0F172A" stroke="#A78BFA" strokeWidth="1.5" />
        <text x="329" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">API &amp; SSR Gateway</text>
        <text x="329" y="102" textAnchor="middle" fill="#94A3B8" fontSize="11">{project.technologies[1] || "Node.js / Java"}</text>

        <line x1="417" y1="86" x2="460" y2="86" stroke="#A78BFA" strokeWidth="2" />
        <polygon points="460,81 470,86 460,91" fill="#A78BFA" />

        <rect x="470" y="45" width="165" height="82" rx="10" fill="#0F172A" stroke="#34D399" strokeWidth="1.5" />
        <text x="552" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">Domain Services</text>
        <text x="552" y="102" textAnchor="middle" fill="#94A3B8" fontSize="11">{project.technologies[2] || project.category}</text>

        <line x1="635" y1="86" x2="672" y2="86" stroke="#34D399" strokeWidth="2" />
        <polygon points="672,81 682,86 672,91" fill="#34D399" />

        <rect x="682" y="45" width="115" height="82" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="739" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">Storage &amp; CDN</text>
        <text x="739" y="102" textAnchor="middle" fill="#94A3B8" fontSize="11">DB + Edge Assets</text>
      </svg>

      <div className="to-mockup-panel">
        <span className="to-mockup-panel__title">Solution Summary</span>
        <p style={{ margin: 0, fontSize: "0.88rem", color: "#e2e8f0", lineHeight: 1.55 }}>
          {project.solution}
        </p>
      </div>
    </div>
  );
}

function renderCapabilitiesSlide(project) {
  return (
    <div className="to-mockup-grid">
      <div className="to-mockup-panel">
        <span className="to-mockup-panel__title">Problem Solved</span>
        <p style={{ margin: "0 0 12px", fontSize: "0.88rem", color: "#e2e8f0", lineHeight: 1.55 }}>
          {project.challenge}
        </p>
        <span className="to-mockup-panel__title">Scope Overview</span>
        <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
          {project.overview}
        </p>
      </div>

      <div className="to-mockup-panel">
        <span className="to-mockup-panel__title">Verified Capabilities</span>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 9 }}>
          {project.functionalities.map((fn) => (
            <li key={fn} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: "0.85rem", color: "#f1f5f9" }}>
              <FiCheckCircle size={15} color="var(--card-accent)" style={{ flexShrink: 0, marginTop: 3 }} />
              <span style={{ lineHeight: 1.45, overflowWrap: "anywhere" }}>{fn}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const PortfolioShowcaseCard = ({ project }) => {
  const customImageSlides = Array.isArray(project.slides)
    ? project.slides.map((s) => ({
        key: s.caption || s.src,
        label: s.caption || "Platform Preview",
        render: () => (
          <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(148, 163, 184, 0.2)" }}>
            <OptimizedImage
              src={s.src}
              alt={s.caption || project.title}
              width={1060}
              height={540}
              sizes="(max-width: 768px) 92vw, 960px"
              style={{ width: "100%", height: "auto", maxHeight: 380, objectFit: "cover", display: "block" }}
            />
          </div>
        ),
      }))
    : [];

  const slides =
    customImageSlides.length > 0
      ? customImageSlides
      : [
          {
            key: "visual",
            label: SLIDE_PREVIEW_CONFIG[project.slug]?.label || "System & UI Overview",
            render: () => renderVisualSlide(project),
          },
          {
            key: "architecture",
            label: "System Architecture & Data Flow",
            render: () => renderArchitectureSlide(project),
          },
          {
            key: "capabilities",
            label: "Challenge, Scope & Verified Capabilities",
            render: () => renderCapabilitiesSlide(project),
          },
        ];

  const [slideIdx, setSlideIdx] = useState(0);
  const totalSlides = slides.length;
  const activeSlide = slides[slideIdx] || slides[0];

  const toneClass = project.accentTone ? `to-showcase-card--${project.accentTone}` : "";

  const goPrev = () => setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  const goNext = () => setSlideIdx((prev) => (prev + 1) % totalSlides);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <article
      className={`to-showcase-card ${toneClass}`}
      aria-label={project.title}
      onKeyDown={handleKeyDown}
    >
      {/* Floating Top Pill Title Overlapping Card Border */}
      <div className="to-showcase-pill">
        <h2 className="to-showcase-pill__title">{project.shortTitle || project.title}</h2>
        <span className="to-showcase-pill__status">{project.badge}</span>
      </div>

      {/* High-Contrast Interactive Slide Viewport */}
      <div className="to-showcase-stage">
        <div className="to-showcase-stage__topbar">
          <span className="to-showcase-stage__slide-label">
            <FiLayers size={13} style={{ marginRight: 6, verticalAlign: "-2px" }} aria-hidden="true" />
            {activeSlide.label}
          </span>
          <span className="to-showcase-counter" aria-live="polite">
            {slideIdx + 1} / {totalSlides}
          </span>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0 }}>
          {activeSlide.render()}
        </div>

        {/* Corner Circular Controls & Slide Indicators */}
        <div className="to-showcase-controls">
          <button
            type="button"
            className="to-carousel-btn"
            aria-label={`Previous slide for ${project.shortTitle || project.title}`}
            onClick={goPrev}
          >
            <FiChevronLeft size={19} />
          </button>

          <div className="to-carousel-dots" role="tablist" aria-label={`Slides for ${project.shortTitle || project.title}`}>
            {slides.map((sl, idx) => (
              <button
                key={sl.key}
                type="button"
                role="tab"
                aria-selected={idx === slideIdx}
                aria-label={`Slide ${idx + 1}: ${sl.label}`}
                className={`to-carousel-dot ${idx === slideIdx ? "to-carousel-dot--active" : ""}`}
                onClick={() => setSlideIdx(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="to-carousel-btn"
            aria-label={`Next slide for ${project.shortTitle || project.title}`}
            onClick={goNext}
          >
            <FiChevronRight size={19} />
          </button>
        </div>
      </div>

      {/* Footer Meta, Tech Pills & Case Study CTA */}
      <div className="to-showcase-footer">
        <div className="to-showcase-footer__summary">
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
            <span className="to-badge to-badge--teal">{project.category}</span>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "inline-flex", alignItems: "center", gap: 4 }}>
              <FiShield size={12} aria-hidden="true" />
              Verified Scope
            </span>
          </div>
          <p style={{ margin: "0 0 12px", fontSize: "0.93rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
            {project.shortDesc}
          </p>
          <div className="to-tech-row">
            {project.technologies.map((tech) => (
              <TechnologyBadge key={tech} name={tech} />
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          {project.liveUrl && (
            <Link to={project.liveUrl} className="to-btn to-btn--secondary to-btn--sm">
              <span>Inspect Live</span>
              <FiExternalLink size={14} aria-hidden="true" />
            </Link>
          )}
          <Link to={`/portfolio/${project.slug}`} className="to-btn to-btn--primary to-btn--sm">
            <span>View Full Case Study</span>
            <FiArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PortfolioShowcaseCard;
