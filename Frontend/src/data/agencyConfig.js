/**
 * Central configuration for TechOrcas Full-Service Technology, AI Engineering,
 * Automation & Growth Agency pillars, active engagements, leadership enterprise
 * builds, delivery trust architecture, entry sprints, and contact intent routing.
 */

export const AGENCY_PILLARS = [
  {
    slug: "ai-based-systems",
    title: "AI-Based Systems",
    shortTitle: "AI Systems & RAG",
    icon: "sparkles",
    accent: "purple",
    size: "wide",
    description:
      "Enterprise RAG knowledge bases, grounded LLM integrations, document intelligence pipelines, and custom multi-agent systems engineered on Spring AI, Node.js, Python, and vector databases.",
  },
  {
    slug: "ai-harness-engineering",
    title: "AI Harness Engineering",
    shortTitle: "AI Harness & Evals",
    icon: "shield",
    accent: "teal",
    size: "wide",
    description:
      "Production AI reliability infrastructure—automated LLM evaluation harnesses, prompt regression pipelines, deterministic guardrails, hallucination checks, tool/MCP orchestration, and latency observability.",
  },
  {
    slug: "n8n-workflow-automation",
    title: "n8n Workflow Automation",
    shortTitle: "n8n Automation",
    icon: "zap",
    accent: "teal",
    size: "standard",
    description:
      "End-to-end business automation via self-hosted and cloud n8n—connecting CRMs, ERPs, WhatsApp, Slack, webhooks, and AI agents with custom code nodes, retries, and live alerting.",
  },
  {
    slug: "software-and-web-development",
    title: "Full-Stack Software & Web Development",
    shortTitle: "Software & Web",
    icon: "code",
    accent: "teal",
    size: "standard",
    description:
      "Custom web applications, multi-tenant SaaS products, bespoke CRM/ERP platforms, REST/GraphQL APIs, enterprise auth (JWT, LDAP, SAML/CAS), and mobile apps on React, Node.js, and Spring Boot.",
  },
  {
    slug: "seo-and-ai-visibility",
    title: "SEO & AI Visibility (GEO/AEO)",
    shortTitle: "SEO & AI Visibility",
    icon: "globe",
    accent: "purple",
    size: "standard",
    description:
      "Technical SEO audits, Core Web Vitals optimization, JSON-LD @graph schema engineering, llms.txt & AI search readiness (ChatGPT Search, Perplexity, AI Overviews), and organic growth architecture.",
  },
  {
    slug: "digital-and-growth-marketing",
    title: "Digital & Growth Marketing",
    shortTitle: "Growth Marketing",
    icon: "target",
    accent: "purple",
    size: "standard",
    description:
      "B2B & D2C performance marketing, search/social paid acquisition, high-converting landing funnels, automated lead nurturing (integrated with n8n + CRM), and GA4/GTM attribution.",
  },
];

export const ACTIVE_ENGAGEMENTS = [
  {
    id: "techorcas-platform-restructuring",
    title: "TechOrcas Platform Restructuring & AI-Ready Architecture",
    status: "Live Production",
    tone: "teal",
    scope:
      "Complete architectural overhaul of techorcas.com into a unified Node.js 22 + React single-server platform with Cloudinary adaptive image pipelines, server-side metadata & JSON-LD @graph, /llms.txt, WebMCP integration, and strict HTTP 404 engineering.",
    tags: ["Node.js 22", "React", "Cloudinary", "Technical SEO & GEO"],
    to: "/portfolio/techorcas-engineering-blog-platform",
  },
  {
    id: "client-seo-visibility-transformation",
    title: "Full-Stack Client SEO & Search Visibility Transformation",
    status: "Active Client Engagement · In Progress",
    tone: "purple",
    scope:
      "End-to-end search and AI visibility optimization for an active client website—managing technical crawlability, site architecture, on-page keyword strategy, structured schema, and ongoing organic ranking growth.",
    tags: ["Technical SEO", "On-Page Optimization", "AI Visibility", "Organic Growth"],
    to: "/services/seo-and-ai-visibility",
  },
  {
    id: "restrohub-platform",
    title: "RestroHub — Full-Stack Restaurant Ordering Platform",
    status: "Leadership Build · Active Development",
    tone: "teal",
    scope:
      "Full-stack restaurant ordering platform powered by a Spring Boot REST API backend with JWT role-based authentication, live storefront brand color/copy theming, QR-code table ordering directly from menus, and a real-time receptionist dashboard tracking orders and payment status.",
    tags: ["Java", "Spring Boot", "REST APIs", "JWT Auth", "QR Ordering", "Live Theming"],
    to: "/portfolio/restrohub-restaurant-ordering-platform",
  },
];

export const LEADERSHIP_SYSTEMS = [
  {
    slug: "restrohub-restaurant-ordering-platform",
    title: "RestroHub — Full-Stack Restaurant Ordering Platform",
    category: "SaaS & Web Applications",
    badge: "Leadership Build",
    shortDesc:
      "Full-stack restaurant ordering platform with a Spring Boot REST API, JWT role-based auth, dynamic storefront theming, QR-code table ordering, and real-time receptionist order tracking.",
  },
  {
    slug: "enterprise-employee-evaluation-system",
    title: "Enterprise Employee Evaluation & Performance Suite",
    category: "Enterprise Applications",
    badge: "Leadership Engineering Capability",
    shortDesc:
      "Role-based enterprise web portal automating task tracking, performance evaluations, and grievance workflows across Admin, Employee, Manager, and COO dashboards with LDAP SSO.",
  },
  {
    slug: "stanfield-document-media-management",
    title: "Stanfield — Enterprise Document & Media Management Module",
    category: "Enterprise Applications",
    badge: "Leadership Engineering Capability",
    shortDesc:
      "Multi-version file ingestion, automated conversion and snapshot previews across videos and DOCX/PPTX/XLSX files, document version diffing, and SAML SSO with CAS.",
  },
];

export const LIVE_ENGINEERING_PROOFS = [
  {
    title: "Unified Node.js 22 + Cloudinary Engineering",
    description:
      "Our live production site runs on a unified single-server Express + React architecture paired with Cloudinary memory-streamed adaptive delivery (f_auto, q_auto:eco) and async decoding.",
    links: [
      {
        label: "Inspect PageSpeed Live",
        href: "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftechorcas.com",
        external: true,
      },
    ],
  },
  {
    title: "Built-In SEO, @graph Schema & AI Visibility",
    description:
      "Every public route serves pre-injected metadata, strict HTTP 301/404 enforcement, Schema.org graphs, Markdown /llms.txt knowledge feeds, and explicit AI retrieval crawler signals.",
    links: [
      { label: "Inspect /llms.txt", href: "/llms.txt", external: true },
      { label: "Inspect /robots.txt", href: "/robots.txt", external: true },
      { label: "Inspect /sitemap.xml", href: "/sitemap.xml", external: true },
    ],
  },
  {
    title: "Production AI Harness & n8n Reliability",
    description:
      "Machine-readable MCP endpoints, WebMCP in-browser tool registration, SSRF-hardened visibility diagnostics, and deterministic retry/fallback orchestration built to production standards.",
    links: [
      { label: "Inspect MCP Server Card", href: "/.well-known/mcp/server-card.json", external: true },
      { label: "Run AI Visibility Checker", href: "/tools/ai-visibility-checker", external: false },
    ],
  },
];

export const DELIVERY_TIMELINE = [
  {
    step: "01",
    window: "Days 1–2",
    title: "Discovery & Technical Audit",
    description:
      "Map workflows, crawl technical bottlenecks, review AI visibility gaps, and isolate the highest-ROI engineering or growth levers.",
  },
  {
    step: "02",
    window: "Days 3–5",
    title: "Architecture & Growth Blueprint",
    description:
      "Define explicit API contracts, database schemas, LLM eval criteria, n8n workflow maps, or 90-day SEO & funnel plans with fixed sprint milestones.",
  },
  {
    step: "03",
    window: "Weeks 1–3+",
    title: "Sprint Execution & Weekly Staging Demos",
    description:
      "Ship tested React, Spring Boot, Node.js, AI harness, or n8n automation modules every week with live staging reviews and transparent checkpoints.",
  },
  {
    step: "04",
    window: "Launch & Beyond",
    title: "Hardening, Observability & Growth Handover",
    description:
      "Verify production telemetry, Core Web Vitals, GA4/GTM attribution, and documentation before handing over 100% owned IP or continuing growth sprints.",
  },
];

export const ENTRY_SPRINTS = [
  {
    id: "audit",
    badge: "Free",
    title: "Free 20-Min Strategy & Technical Audit",
    description:
      "Focused website SEO/AI visibility review, paid funnel teardown, or manual workflow inspection delivering 3 actionable fixes you can deploy immediately.",
    ctaLabel: "Book Free 20-Min Audit",
    to: "/contact?intent=audit",
  },
  {
    id: "automation-sprint",
    badge: "Fixed-Scope Sprint",
    title: "1-Week n8n & AI Automation Pilot",
    description:
      "Automate 1–2 high-impact business workflows—lead enrichment, CRM sync, WhatsApp/email triage, or AI document parsing—complete with retries and monitoring.",
    ctaLabel: "Scope 1-Week Automation Pilot",
    to: "/contact?intent=automation-sprint",
  },
  {
    id: "blueprint-sprint",
    badge: "Fixed-Scope Sprint",
    title: "1-Week Product / SEO & Growth Blueprint",
    description:
      "Receive a complete technical architecture, LLM evaluation harness plan, clickable prototype, or 90-day SEO + growth roadmap with 100% Client IP Ownership.",
    ctaLabel: "Request 1-Week Blueprint Sprint",
    to: "/contact?intent=blueprint-sprint",
  },
];

export const AGENCY_COMMITMENTS = [
  {
    title: "100% Client IP & Code Ownership",
    detail: "Every repository, workflow JSON, schema, and cloud pipeline belongs outright to your organization.",
  },
  {
    title: "No Black-Box Retainers",
    detail: "Clear weekly staging demos, documented milestones, and direct access to senior engineering leadership.",
  },
  {
    title: "Production Reliability Over Hype",
    detail: "Automated LLM eval harnesses, schema guardrails, retries, and strict 404/latency verification before ship.",
  },
  {
    title: "Integrated Build + Growth Team",
    detail: "Software, AI automation, technical SEO, and demand generation engineered together under one roof.",
  },
];

export const CONTACT_PILLAR_OPTIONS = [
  "SEO & AI Visibility",
  "Digital & Growth Marketing",
  "Software & Web Development",
  "AI-Based Systems",
  "AI Harness Engineering",
  "n8n Workflow Automation",
];

export const CONTACT_INTENTS = {
  audit: {
    label: "Free 20-Min Strategy & Technical Audit",
    defaultPillars: ["SEO & AI Visibility"],
    defaultService: "SEO & AI Visibility (GEO/AEO)",
    placeholder:
      "Share your website URL, current organic/marketing bottleneck, or workflow you would like audited in our 20-minute review...",
  },
  "automation-sprint": {
    label: "1-Week n8n & AI Automation Pilot (Fixed-Scope Sprint)",
    defaultPillars: ["n8n Workflow Automation", "AI-Based Systems"],
    defaultService: "n8n Workflow Automation",
    placeholder:
      "Describe the 1–2 repetitive workflows you want automated (e.g., CRM sync, WhatsApp/email triage, invoice extraction, n8n + AI agent)...",
  },
  "blueprint-sprint": {
    label: "1-Week Product / SEO & Growth Blueprint (Fixed-Scope Sprint)",
    defaultPillars: ["Software & Web Development", "SEO & AI Visibility"],
    defaultService: "Full-Stack Software & Web Development",
    placeholder:
      "Outline the SaaS, CRM/ERP, AI harness architecture, or 90-day SEO + marketing growth roadmap you want scoped in a 1-week blueprint...",
  },
};
