import { AGENCY_PILLARS } from "./agencyConfig";

export const TRUST_LABELS = [
  "SEO & AI Visibility (GEO/AEO)",
  "Digital & Growth Marketing",
  "Full-Stack Software & Web",
  "AI-Based Systems & RAG",
  "AI Harness Engineering",
  "n8n Workflow Automation",
];

export const HOME_SERVICES_BENTO = AGENCY_PILLARS;

export const WHY_TECHORCAS = [
  {
    title: "Business-First Approach",
    description:
      "Every architectural decision starts with measurable operational outcomes, clear domain modeling, and pragmatic scope control.",
    icon: "target",
  },
  {
    title: "Scalable Architecture",
    description:
      "Modular codebases, clean database indexing, and decoupled API boundaries designed to grow cleanly as traffic and teams expand.",
    icon: "layers",
  },
  {
    title: "Modern Technology Stack",
    description:
      "Proven full-stack foundations combining React, Java/Spring Boot, Node.js, PostgreSQL, MongoDB, and Spring AI.",
    icon: "code",
  },
  {
    title: "Long-Term Technical Partnership",
    description:
      "Transparent communication, maintainable documentation, and continuous post-launch support that treats your product as a long-term asset.",
    icon: "shield",
  },
];

export const FEATURED_SOLUTIONS_SUMMARY = [
  {
    id: "enterprise-management",
    title: "Enterprise Management Systems",
    challenge: "Fragmented spreadsheets and disconnected department workflows slow decision-making.",
    outcome: "Unified operational hubs with role-based access, audit trails, and live reporting.",
    category: "Enterprise Software",
    tech: ["Java", "Spring Boot", "PostgreSQL", "React"],
  },
  {
    id: "process-automation",
    title: "Business Process Automation",
    challenge: "Repetitive approvals, manual data entry, and error-prone file handoffs.",
    outcome: "Event-driven pipelines that synchronize systems, validate data, and route exceptions.",
    category: "Automation",
    tech: ["Node.js", "REST APIs", "Workflow Automation", "Docker"],
  },
  {
    id: "crm-systems",
    title: "Customer Relationship Management Systems",
    challenge: "Off-the-shelf CRMs rarely match specialized sales and onboarding pipelines.",
    outcome: "Custom CRM workspaces tailored to your account lifecycle, billing, and support SLAs.",
    category: "Customer Operations",
    tech: ["React", "TypeScript", "Spring Boot", "MySQL"],
  },
  {
    id: "ecommerce-platforms",
    title: "E-commerce Platforms",
    challenge: "Performance bottlenecks, rigid checkout flows, and out-of-sync inventory.",
    outcome: "High-conversion storefronts integrated directly with catalog, payment, and fulfillment APIs.",
    category: "Commerce",
    tech: ["React", "Node.js", "PostgreSQL", "Nginx"],
  },
  {
    id: "ai-applications",
    title: "AI-Powered Applications",
    challenge: "Unstructured knowledge bases, slow document triage, and manual support queues.",
    outcome: "RAG knowledge assistants, structured extraction, and guarded AI agent workflows.",
    category: "AI & Automation",
    tech: ["Spring AI", "LLM Integration", "RAG", "AI Agents"],
  },
  {
    id: "custom-saas",
    title: "Custom SaaS Platforms",
    challenge: "Turning a domain-specific service offering into a secure multi-tenant subscription product.",
    outcome: "Production SaaS platforms with tenant isolation, observability, and clean onboarding.",
    category: "SaaS Products",
    tech: ["React", "Express.js", "MongoDB", "Docker"],
  },
];

export const TECH_STACK_CATEGORIES = [
  {
    category: "Frontend",
    accent: "teal",
    items: ["React", "TypeScript", "JavaScript", "Angular", "Vue.js", "HTML", "CSS"],
  },
  {
    category: "Backend & Mobile",
    accent: "teal",
    items: ["Java", "Spring Boot", "Node.js", "Express.js", "Django", "Kotlin", "Dart"],
  },
  {
    category: "Database",
    accent: "teal",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Oracle DB", "Firebase"],
  },
  {
    category: "AI & Automation",
    accent: "purple",
    items: ["Spring AI", "LLM Integration", "RAG", "AI Agents", "Workflow Automation"],
  },
  {
    category: "Cloud & Infrastructure",
    accent: "teal",
    items: ["Docker", "Kubernetes", "AWS", "Google Cloud", "Nginx", "Git", "REST APIs"],
  },
];

export const HOME_FAQS = [
  {
    q: "What 6 core agency practices does TechOrcas deliver under one roof?",
    a: "TechOrcas delivers SEO & AI Visibility (GEO/AEO), Digital & Growth Marketing, Full-Stack Software & Web Development, AI-Based Systems (RAG & Agents), AI Harness Engineering (Evals, Guardrails & MCP), and n8n Workflow Automation.",
  },
  {
    q: "How can clients start working with TechOrcas without long-term lock-in?",
    a: "Start with a Free 20-Min Strategy & Technical Audit, a fixed-scope 1-Week n8n & AI Automation Pilot, or a 1-Week Product / SEO & Growth Blueprint with 100% Client IP Ownership.",
  },
  {
    q: "What enterprise technologies and auth standards do your leadership teams build with?",
    a: "Our team engineers systems on React, TypeScript, Node.js 22, Java Spring Boot, Spring AI, PostgreSQL/pgvector, MongoDB, n8n, Docker, JWT RBAC, enterprise LDAP, and SAML/CAS SSO.",
  },
  {
    q: "Why does TechOrcas include AI Harness Engineering alongside AI agents and RAG?",
    a: "Production AI systems require automated LLM evaluation suites, schema guardrails, citation thresholds, fallback routing, and latency telemetry so model updates or edge-case prompts never break live workflows.",
  },
  {
    q: "Why build a custom CRM, ERP, or self-hosted n8n pipeline over per-seat SaaS?",
    a: "Custom portals and self-hosted n8n workflows eliminate escalating per-seat or per-task fees while automating exact enterprise approvals, QR/self-service ordering, document versioning, and billing attribution in owned infrastructure.",
  },
];

export const DEVELOPMENT_PROCESS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand the business problem, operational constraints, user roles, and integration requirements.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Plan domain models, system architecture, API contracts, and clean user experience flows.",
  },
  {
    step: "03",
    title: "Develop",
    description:
      "Build modular frontend and backend components with automated checks and iterative demos.",
  },
  {
    step: "04",
    title: "Deploy & Scale",
    description:
      "Launch with containerized infrastructure, monitor production health, and continuously improve.",
  },
];

export const ALL_SERVICES = [
  {
    slug: "ai-based-systems",
    title: "AI-Based Systems",
    category: "AI & Automation",
    shortDesc:
      "Enterprise AI systems development, custom RAG knowledge bases, grounded LLM integrations, document intelligence, and multi-agent systems engineered on Java Spring AI, Node.js, Python, and pgvector with source citations and RBAC.",
    deliverables: [
      "Custom enterprise RAG knowledge bases",
      "Java Spring AI & Node.js LLM integrations",
      "Multi-agent workflow systems & tool orchestration",
      "Intelligent document parsing & extraction",
      "Tenant-isolated pgvector & vector DB indexing",
    ],
    problems: [
      "Company manuals, SOPs, and support knowledge trapped in scattered PDFs and shared drives.",
      "Uncontrolled generic AI wrappers fabricating answers without verified document citations.",
      "AI experiments leaking confidential data across departments due to missing permission filters.",
    ],
    features: [
      "Metadata-scoped PostgreSQL pgvector retrieval enforcing tenant & role access",
      "Mandatory source citations and confidence thresholds before answering",
      "Structured JSON extraction connected directly into ERP/CRM services",
      "Human-in-the-loop approval queues for critical operational writes",
    ],
    useCases: [
      "Internal Engineering & Support SOP Knowledge Assistant",
      "Automated Vendor Invoice, PO & Contract Extraction Engine",
      "Multi-Agent Triage & Customer Support Escalation System",
    ],
    technologies: ["Spring AI", "Java", "Node.js", "Python", "PostgreSQL pgvector", "RAG", "LLM APIs"],
    approach:
      "We treat enterprise AI as grounded software engineering—pairing clean chunk pipelines, RBAC vector pre-filtering, and cited responses cleanly inside your Spring Boot or Node.js backend.",
    faqs: [
      {
        q: "How does your custom RAG development agency prevent AI hallucinations?",
        a: "We combine semantic section chunking, tenant and role metadata pre-filtering before similarity search, explicit cosine-distance floor thresholds, and strict system prompts enforcing source citations so unsupported answers short-circuit cleanly.",
      },
      {
        q: "Which backend stacks do you build enterprise AI systems on?",
        a: "Depending on your core infrastructure, we engineer production RAG and AI agent pipelines inside Java Spring Boot with Spring AI, TypeScript/Node.js services, or Python FastAPI workers integrated with pgvector.",
      },
      {
        q: "How do you keep confidential company files safe inside LLM systems?",
        a: "User permissions filter allowed vector records at query time inside the database before any chunk reaches the model, PII is redacted upstream, and zero-data-retention enterprise endpoints or self-hosted models guard sensitive payloads.",
      },
      {
        q: "What business workflows get immediate value from AI agent integration?",
        a: "Internal SOP technical search, vendor invoice reconciliation, multi-page PDF contract extraction, automated support ticket drafting, and catalog classification deliver fast ROI when paired with human approval queues.",
      },
    ],
  },
  {
    slug: "ai-harness-engineering",
    title: "AI Harness Engineering",
    category: "AI Reliability & Evals",
    shortDesc:
      "Production AI reliability infrastructure: automated LLM evaluation harnesses, prompt and model regression pipelines, deterministic guardrails, hallucination checks, tool-calling and MCP server orchestration, and token/latency observability.",
    tldrBullets: [
      "Deterministic LLM reliability: Wrap Spring AI, Node.js, and Python model calls with typed JSON Schema validators, citation checks, and fallback routing.",
      "CI regression gates: Score every prompt and model change against curated golden Q&A datasets before code ships to production.",
      "Auditable MCP & cost telemetry: Enforce scoped Model Context Protocol (MCP) tool permissions, per-tenant token budgets, and OpenTelemetry latency tracing.",
    ],
    comparisonTable: {
      title: "Ad-Hoc AI Wrappers vs. Production AI Harness Engineering",
      headers: ["Engineering Dimension", "Ad-Hoc AI Wrapper", "TechOrcas AI Harness Engineering"],
      rows: [
        ["Evaluation Gates", "Manual spot checks after prompt edits", "Automated CI regression suite on golden datasets (faithfulness, recall, JSON validity)"],
        ["Deterministic Tool Guardrails", "Unvalidated text parsing and open tool access", "Strict JSON Schema validation, scoped auth, read/write separation, and approval checkpoints"],
        ["Latency & Cost Telemetry", "Aggregate monthly provider billing only", "Per-request OpenTelemetry spans, tenant token budgets, and normalized query caching"],
        ["Failure Recovery", "Unhandled timeouts or HTTP 429 errors", "Automated secondary model failover and deterministic fallback execution paths"],
      ],
    },
    ctaPrimary: { label: "Book Free 20-Min Audit", to: "/contact?intent=audit" },
    ctaSecondary: { label: "AI Visibility Checker", to: "/tools/ai-visibility-checker" },
    deliverables: [
      "Automated LLM evaluation harnesses & golden datasets",
      "Prompt, model & retrieval regression testing CI",
      "Deterministic schema & hallucination guardrails",
      "MCP server integration & tool-calling orchestration",
      "Token cost, latency telemetry & fallback model routing",
    ],
    problems: [
      "Silent AI accuracy drops whenever prompts, embeddings, or upstream LLM versions change.",
      "Unvalidated tool-calling outputs crashing downstream APIs or mutating wrong records.",
      "Zero visibility into per-tenant token spend, tail latency spikes, or provider outages.",
    ],
    features: [
      "CI/CD golden dataset evals measuring faithfulness, recall, and tool-call precision",
      "Strict JSON Schema / typed DTO validation around every LLM response",
      "Hardened Model Context Protocol (MCP) & WebMCP read/write tool boundaries",
      "Circuit breakers, provider fallback routing, and real-time cost observability",
    ],
    useCases: [
      "Pre-Release LLM Regression Testing Pipeline for SaaS Copilots",
      "Scoped MCP Server & Browser WebMCP Tool Gateway for Enterprise Data",
      "Multi-Provider LLM Router with Latency Caps & Schema Guardrails",
    ],
    technologies: ["LLM Evals", "MCP Servers", "JSON Schema Guardrails", "OpenTelemetry", "Spring AI", "Node.js"],
    approach:
      "We surround every probabilistic LLM feature with deterministic verification harnesses, typed contracts, automated regression benchmarks, and resilient fallback routing.",
    faqs: [
      {
        q: "What is AI harness engineering for production LLM systems?",
        a: "AI harness engineering wraps nondeterministic language models in deterministic software controls before traffic reaches users. TechOrcas builds versioned evaluation suites, typed JSON Schema validators, citation checks, fallback model routers, and OpenTelemetry tracing around Spring AI, Node.js, and Python services so prompt or model updates ship without silent regressions.",
      },
      {
        q: "How do automated LLM evaluation gates prevent prompt and model regressions?",
        a: "Automated evaluation gates run curated golden Q&A datasets and retrieval test cases in CI before every prompt or model deployment. Each build is scored for faithfulness, retrieval recall, JSON validity, and latency budgets. If accuracy drops or schema checks fail, the pipeline blocks release before broken outputs reach production.",
      },
      {
        q: "How does TechOrcas secure Model Context Protocol (MCP) tool calling?",
        a: "TechOrcas isolates MCP servers and tool-calling agents behind strict input schemas, scoped authentication tokens, rate limits, and read-versus-write separation. Read tools query tenant-filtered records directly, while state-changing writes require explicit human approval checkpoints and produce auditable execution logs across internal APIs, databases, and webhooks.",
      },
      {
        q: "How do fallback routing and cost guardrails handle LLM rate limits?",
        a: "Every request passes through a budget and health gateway that tracks token usage per tenant, caches repeated normalized queries, and monitors provider timeouts or HTTP 429 errors. When a primary model degrades, traffic routes automatically to a secondary model or deterministic rule path without blocking users.",
      },
      {
        q: "When should a team choose AI harness engineering over an ad-hoc AI wrapper?",
        a: "Choose AI harness engineering as soon as an LLM feature affects customer answers, internal operations, or external system writes. Ad-hoc wrappers suffice for prototypes, but production teams need regression CI, schema enforcement, token telemetry, and automated failover to keep costs predictable and prevent silent output drift.",
      },
    ],
  },
  {
    slug: "n8n-workflow-automation",
    title: "n8n Workflow Automation",
    category: "Workflow Automation",
    shortDesc:
      "End-to-end business process automation using self-hosted Docker n8n and cloud n8n—connecting CRMs, ERPs, WhatsApp, Slack, webhooks, SQL databases, and AI agents with custom code nodes, retries, and monitoring.",
    deliverables: [
      "Self-hosted n8n Docker + queue-mode infrastructure",
      "Custom n8n CRM, ERP, Slack & WhatsApp workflows",
      "Custom JavaScript & Python n8n transformation nodes",
      "AI-driven lead enrichment & ticket routing agents",
      "Idempotent error workflows, retries & health alerts",
    ],
    problems: [
      "High Zapier/Make per-task bills limiting operational automation at scale.",
      "Sales leads, WhatsApp inquiries, and invoice files waiting for manual copy-pasting.",
      "Brittle no-code workflows silently dropping records when third-party webhooks timeout.",
    ],
    features: [
      "Self-hosted n8n on PostgreSQL + Redis queue workers under full data sovereignty",
      "Custom JavaScript/Python code nodes for complex ERP data mapping",
      "Idempotency locks, Error Trigger workflows, and Slack/email exception alerts",
      "Wait-for-approval gates combining AI triage with human oversight",
    ],
    useCases: [
      "Lead Capture -> Enrichment -> CRM Assignment + Instant WhatsApp/Email Follow-Up",
      "E-Commerce Order -> Invoice PDF Generation -> Accounting & Warehouse ERP Sync",
      "Support Email/Slack Triage -> AI Draft Response -> Human Approval Loop",
    ],
    technologies: ["n8n", "Docker", "JavaScript", "Python", "Webhooks", "PostgreSQL", "REST APIs"],
    approach:
      "We engineer n8n workflows like production microservices—version-controlled, idempotent, secured on private infrastructure, and wired with clear retry and monitoring paths.",
    faqs: [
      {
        q: "Why choose self-hosted n8n over SaaS automation tools like Zapier?",
        a: "Self-hosted n8n eliminates compounding per-task pricing spikes on high-volume workflows, keeps sensitive customer payloads on your private servers, supports custom JavaScript/Python nodes, and integrates directly with internal databases and AI models.",
      },
      {
        q: "Can TechOrcas set up scalable self-hosted n8n infrastructure cleanly?",
        a: "Yes. We deploy hardened Dockerized n8n instances backed by PostgreSQL, Redis queue-mode workers, encrypted credential stores, TLS reverse proxies, and automated workflow Git/JSON backups for high reliability.",
      },
      {
        q: "What happens if a CRM or ERP API fails mid-execution inside n8n?",
        a: "Every workflow is built with idempotency keys, structured backoff retries, dedicated Error Trigger sub-workflows, dead-letter logging tables, and instant Slack or email alerts so operational records never duplicate or vanish.",
      },
      {
        q: "Can n8n orchestrate AI agents alongside human approval steps?",
        a: "Yes. We combine n8n AI Agent and webhook wait nodes so LLMs classify leads or draft proposals automatically while pausing cleanly for a team member's Slack or email approval before triggering external writes.",
      },
    ],
  },
  {
    slug: "software-and-web-development",
    title: "Full-Stack Software & Web Development",
    category: "Core Engineering",
    shortDesc:
      "Full-stack software development agency building custom web applications, multi-tenant SaaS products, bespoke CRM/ERP platforms, REST/GraphQL APIs, enterprise auth (JWT, LDAP, SAML/CAS), and mobile apps on React, Node.js, and Spring Boot.",
    deliverables: [
      "Custom React & TypeScript SaaS web applications",
      "Java Spring Boot & Node.js REST/GraphQL APIs",
      "Bespoke CRM, ERP & operations portals",
      "Enterprise SSO (JWT, LDAP & SAML/CAS)",
      "Cross-platform mobile apps & cloud deployment",
    ],
    problems: [
      "Off-the-shelf SaaS subscriptions charging steep per-seat fees without fitting workflows.",
      "Fragmented internal tools lacking enterprise SSO (LDAP/SAML) or role-tiered dashboards.",
      "Slow, tightly coupled codebases unable to scale new customer portals or mobile clients.",
    ],
    features: [
      "Unified React/TypeScript UI paired with Java Spring Boot or Node.js REST APIs",
      "Enterprise JWT RBAC, LDAP organizational hierarchies, and SAML/CAS SSO",
      "QR self-service ordering, real-time operations tracking & document version diffing",
      "Server-side pagination, normalized SQL schemas, and Dockerized CI/CD",
    ],
    useCases: [
      "B2B Multi-Tenant SaaS & Live Storefront Customizer Platforms",
      "Role-Tiered Enterprise Evaluation, HR & Operations Portals",
      "High-Throughput Document Versioning & Media Conversion Portals",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Java", "Spring Boot", "PostgreSQL", "MongoDB"],
    approach:
      "We start with clean domain schemas, explicit API contracts, and enterprise security boundaries so products ship rapidly in weekly staging sprints with 100% client code ownership.",
    faqs: [
      {
        q: "What software platforms does your full-stack agency specialize in?",
        a: "We engineer multi-tenant SaaS control planes, custom CRM and ERP portals eliminating per-seat fees, high-throughput REST/GraphQL API backends, and customer web/mobile platforms across React, TypeScript, Node.js, Java Spring Boot, PostgreSQL, and MongoDB.",
      },
      {
        q: "Do you support enterprise authentication standards like LDAP and SAML?",
        a: "Yes. Beyond signed JWT RBAC flows, our engineering leadership has shipped enterprise LDAP directory authentication for role hierarchies and SAML/CAS single sign-on integration alongside multi-tenant data isolation.",
      },
      {
        q: "How fast can TechOrcas launch an initial production SaaS or portal MVP?",
        a: "Focused production MVPs typically reach launch in 4 to 8 weeks. We define explicit database schemas and REST API contracts in week one so early iterations ship cleanly without incurring technical debt or later rewrites.",
      },
      {
        q: "Do clients receive full source code and infrastructure ownership?",
        a: "Yes. You retain 100% ownership of all source code repositories, schema migrations, Docker configs, and technical documentation with zero proprietary runtime lock-in.",
      },
    ],
  },
  {
    slug: "seo-and-ai-visibility",
    title: "SEO & AI Visibility (GEO/AEO)",
    category: "SEO & GEO",
    shortDesc:
      "Technical SEO & AI visibility agency engineering Core Web Vitals optimization, @graph JSON-LD schema, llms.txt & MCP readiness (ChatGPT Search, Perplexity, AI Overviews), programmatic SEO architecture, and authority growth.",
    deliverables: [
      "Deep technical SEO & soft-404 remediation audits",
      "Core Web Vitals (LCP, CLS, INP) engineering fixes",
      "JSON-LD @graph Entity, FAQPage & Breadcrumb schema",
      "/llms.txt, /robots.txt & AI citation readiness setup",
      "Programmatic/content SEO & DA/PA recovery 301 maps",
    ],
    problems: [
      "React/Vite SPAs serving blank CSR shells and soft 200 OK statuses on nonexistent pages.",
      "Dropped organic rankings after site redesigns caused by missing legacy 301 redirect maps.",
      "Zero brand citations inside ChatGPT Search, Perplexity, or Google AI Overviews.",
    ],
    features: [
      "Server-rendered unique titles, canonicals, clean <noscript> & strict HTTP 404s",
      "Aligned robots.txt allowing retrieval crawlers alongside /llms.txt & WebMCP hooks",
      "Schema.org @graph Organization, Service, FAQPage & BlogPosting parity",
      "Cloudinary adaptive imagery + pointer/reduced-motion CWV performance guards",
    ],
    useCases: [
      "Legacy Redesign DA/PA Recovery & Technical Crawl Overhaul",
      "React/Node.js SPA AI Search & Citation Readiness Transformation",
      "B2B Programmatic Landing Architecture & Editorial Pillar Clustering",
    ],
    technologies: ["Technical SEO", "GEO / AEO", "JSON-LD @graph", "llms.txt", "WebMCP", "Core Web Vitals"],
    approach:
      "Rather than writing superficial meta tags, our engineers fix crawlability, Core Web Vitals, 301 equity redirects, schema parity, and answer-first content directly in application code.",
    faqs: [
      {
        q: "How is AI Visibility (GEO/AEO) different from traditional SEO?",
        a: "Traditional SEO targets ranked blue links, whereas Generative Engine Optimization (GEO/AEO) structures entities via @graph JSON-LD, answer-first content capsules, /llms.txt feeds, and clean SSR HTML so ChatGPT Search, Perplexity, and AI Overviews cite your brand directly.",
      },
      {
        q: "Can you optimize Single-Page React apps without rebuilding in Next.js?",
        a: "Yes. When paired with Express or reverse-proxy SSR injection, we serve unique route titles, canonicals, structured metadata, clean semantic fallback content, strict 404s, and /llms.txt directly on React SPAs while preserving client animations.",
      },
      {
        q: "How do you recover lost rankings after a domain or website redesign?",
        a: "We audit legacy indexed URLs and backlinks, deploy a complete permanent 301 redirect map before SPA fallback routing, unify www-to-apex canonicals, and re-submit updated XML sitemaps to preserve link equity cleanly.",
      },
      {
        q: "How do you configure robots.txt for ChatGPT Search without allowing model training?",
        a: "We separate search retrieval bots (OAI-SearchBot, ChatGPT-User, PerplexityBot, Googlebot) with explicit Allow rules from bulk training scrapers (GPTBot, Google-Extended, CCBot) aligned with Content-Signal directives.",
      },
    ],
  },
  {
    slug: "digital-and-growth-marketing",
    title: "Digital & Growth Marketing",
    category: "Growth & Demand",
    shortDesc:
      "B2B & D2C performance marketing, search and social paid acquisition, conversion-engineered landing funnels, automated lead-nurturing pipelines wired into n8n + CRM, GA4/GTM attribution, and scalable content growth engines.",
    deliverables: [
      "Search & social paid acquisition campaigns",
      "High-converting interactive landing page funnels",
      "n8n + CRM automated lead capture & follow-up",
      "GA4, Google Tag Manager & conversion attribution",
      "Editorial SEO & organic demand growth programs",
    ],
    problems: [
      "Paid ad clicks landing on slow, generic pages with low inquiry conversion rates.",
      "High-intent inbound leads going cold due to missing CRM & n8n instant follow-up.",
      "Broken GA4/GTM conversion tracking hiding which channels generate qualified pipeline.",
    ],
    features: [
      "Intent-routed landing pages wired with multi-pillar inquiry capture & UTM tracking",
      "Instant n8n lead enrichment, CRM creation, and multi-channel nurture triggers",
      "Clean GTM / GA4 server & client conversion event instrumentation",
      "Search-intent content clusters compounding organic + paid acquisition ROI",
    ],
    useCases: [
      "B2B SaaS Demo Funnel + n8n Automated Lead Qualification Engine",
      "Search Paid Acquisition + Custom Interactive ROI Calculator Landing Pages",
      "D2C Retargeting & Conversion Rate Optimization Overhaul",
    ],
    technologies: ["GA4 / GTM", "Conversion CRO", "n8n Lead Routing", "CRM Pipelines", "Search Ads", "Landing Funnels"],
    approach:
      "We unite conversion engineering, analytics attribution, n8n CRM automation, and targeted acquisition so every visitor journey is measurable and friction-free.",
    faqs: [
      {
        q: "How does combining engineering, n8n, and marketing improve lead conversion?",
        a: "Most marketing agencies drop leads inside unmonitored spreadsheets. We wire every landing page form, GTM event, and paid ad source directly into n8n and your CRM so prospects are enriched, scored, and routed cleanly within seconds.",
      },
      {
        q: "Do you build custom high-speed landing pages alongside paid campaigns?",
        a: "Yes. Because our full-stack engineers work alongside growth strategists, we ship fast, mobile-first landing pages, dynamic calculators, and intent-specific contact flows engineered for speed and higher conversion rates.",
      },
      {
        q: "How do you measure ROI across search, social, and organic channels?",
        a: "We configure clean Google Tag Manager conversion triggers, GA4 funnel events, UTM persistence across forms, and CRM deal attribution so every marketing dollar ties directly to qualified pipeline inquiries.",
      },
      {
        q: "Can we start with an audit of our current site funnel and ads before scaling spend?",
        a: "Yes. Our Free 20-Min Strategy & Technical Audit or 1-Week Growth Blueprint identifies tracking leaks, slow landing bottlenecks, and wasted ad intent before increasing monthly acquisition budgets.",
      },
    ],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    category: "Core Engineering",
    shortDesc:
      "Custom enterprise software development, legacy application modernization in Java Spring Boot, and internal operational systems engineered in Surat, Gujarat for global B2B teams.",
    deliverables: [
      "Enterprise web applications",
      "Business management systems",
      "Custom approval workflows",
      "Internal engineering tools",
      "Legacy Java & Spring Boot modernization",
    ],
    problems: [
      "Disconnected spreadsheets and manual workarounds limiting team velocity.",
      "Legacy software that is expensive to maintain and cannot integrate with modern APIs.",
      "Off-the-shelf tools forcing compromises on core operational workflows.",
    ],
    features: [
      "Clean domain-driven architecture and maintainable codebases",
      "Role-based access control and audit logging",
      "Incremental migration paths from legacy systems",
      "Comprehensive API and operational documentation",
    ],
    technologies: ["Java", "Spring Boot", "Node.js", "React", "TypeScript", "PostgreSQL"],
    approach:
      "We map your existing operational bottlenecks first, define strict data and API boundaries, and ship functional milestones in tight engineering cycles.",
    faqs: [
      {
        q: "How does TechOrcas modernize legacy enterprise software safely?",
        a: "We begin by auditing your live relational schemas, reporting bottlenecks, and critical business rules before wrapping high-risk monoliths behind clean REST API boundaries so new Java Spring Boot or React modules ship incrementally without operational downtime.",
      },
      {
        q: "Why choose a custom software development company in Surat Gujarat?",
        a: "Working directly with our Surat engineering studio pairs senior Java Spring Boot, Node.js, and React architecture talent with transparent milestone pricing, overlapping global time-zone collaboration, and direct engineer access without agency account-manager bloat.",
      },
      {
        q: "Do clients retain 100% ownership of source code and IP?",
        a: "Yes. Every custom enterprise software project includes full Git repository ownership, infrastructure setup scripts, database migration history, and comprehensive architecture documentation so your internal engineers can maintain and evolve every module independently.",
      },
      {
        q: "What systems can replace disconnected company spreadsheets?",
        a: "We replace fragile spreadsheet processes with centralized role-based web portals combining normalized PostgreSQL or MySQL storage, automated validation rules, instant search, audit trails, and real-time operational dashboards customized around your team.",
      },
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    category: "Digital Presence",
    shortDesc:
      "SEO-first corporate websites, product landing pages, brand identity refreshes, and editorial CMS platforms engineered for Core Web Vitals and AI search readiness.",
    deliverables: [
      "Corporate websites & SEO architecture",
      "Brand-aligned visual & UX systems",
      "High-converting landing pages",
      "Editorial CMS & publishing workflows",
      "Core Web Vitals & llms.txt optimization",
    ],
    problems: [
      "Slow, outdated websites that fail to communicate technical capability.",
      "Rigid templates that make publishing product updates and articles difficult.",
      "Poor mobile responsiveness and weak technical SEO structure.",
    ],
    features: [
      "Semantic HTML, structured metadata, and clean URL architecture",
      "Fast initial load times and responsive grid layouts",
      "Editorial publishing workflows for engineering and product teams",
      "Accessible navigation and keyboard-friendly interactions",
    ],
    technologies: ["React", "HTML", "CSS", "JavaScript", "Cloudinary", "Nginx"],
    approach:
      "We pair deliberate design systems with lightweight frontend delivery so your public presence communicates authority within seconds.",
    faqs: [
      {
        q: "Can our marketing team publish blog articles without developer assistance?",
        a: "Yes. Every website build includes a structured editorial dashboard supporting search descriptions, custom permalinks, rich formatting, TL;DR summaries, and adaptive Cloudinary image delivery so your team publishes SEO-ready articles independently.",
      },
      {
        q: "How do you make React websites crawlable by Google and AI search engines?",
        a: "We serve dynamic server-side HTML metadata, semantic noscript summaries, canonical tags, automated XML sitemaps, llms.txt Markdown directories, and Schema.org JSON-LD graphs directly from Express so crawlers index complete content immediately.",
      },
      {
        q: "Do you handle technical SEO audits and Core Web Vitals tuning?",
        a: "Yes. We eliminate layout shifts, configure responsive srcset images via Cloudinary f_auto transforms, implement permanent 301 redirect maps to protect backlinks, and optimize server caching so pages load smoothly on desktop and mobile.",
      },
      {
        q: "Can we refresh our brand visual system alongside website development?",
        a: "Yes. Our website engineering engagements cover typography systems, responsive UI component libraries, vector brand assets, and accessible dark or light color tokens tailored to turn ideas into memorable digital experiences.",
      },
    ],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    category: "Product Engineering",
    shortDesc:
      "React TypeScript web application development, enterprise dashboards, customer self-service portals, and resilient Node.js or Java Spring Boot backends.",
    deliverables: [
      "React & TypeScript web applications",
      "Enterprise analytics dashboards",
      "Customer & partner self-service portals",
      "Role-scoped admin control panels",
      "Real-time search, filtering & export pipelines",
    ],
    problems: [
      "Complex operational data buried in static reports instead of actionable interfaces.",
      "Customer onboarding and self-service tasks still handled manually over email.",
      "Frontends that degrade in performance as data volume grows.",
    ],
    features: [
      "Component-driven React & TypeScript interfaces",
      "Real-time filtering, pagination, and state synchronization",
      "Secure JWT and session-based authentication flows",
      "Responsive layouts optimized for desktop and tablet operations",
    ],
    technologies: ["React", "TypeScript", "JavaScript", "Node.js", "Express.js", "Spring Boot"],
    approach:
      "We design around real user tasks, establish predictable API contracts early, and verify every interactive workflow end-to-end.",
    faqs: [
      {
        q: "Why does TechOrcas pair React TypeScript with Node.js or Spring Boot?",
        a: "TypeScript catches API contract mismatches at compile time, while React renders responsive dashboards with low interaction latency. On the backend, Node.js and Java Spring Boot deliver proven security, structured validation, and reliable concurrent throughput.",
      },
      {
        q: "Can a new React web portal connect to our existing database?",
        a: "Yes. We design clean versioned REST API layers on top of existing PostgreSQL, MySQL, Oracle, or MongoDB instances so your new web application unifies live records without duplicating data or breaking legacy tools.",
      },
      {
        q: "How do you ensure fast INP and smooth UI performance on data-heavy screens?",
        a: "We enforce server-backed pagination, virtualized or filtered views, pointer-gated animations for desktop hover states, async image decoding, and strict bundle splitting so interactive tables remain responsive even on mid-range mobile devices.",
      },
      {
        q: "Do you build authentication and role-based permissions out of the box?",
        a: "Yes. Every enterprise web portal includes hardened JWT or session authentication, bcrypt password hashing, email reset workflows, granular admin/editor/viewer roles, and server-side ownership guards protecting sensitive records.",
      },
    ],
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    category: "Mobile Engineering",
    shortDesc:
      "Android, iOS, and cross-platform business mobile apps built with Kotlin, Dart/Flutter, or React Native connected seamlessly to secure cloud REST APIs.",
    deliverables: [
      "Native Android & Kotlin applications",
      "Cross-platform iOS & Android apps",
      "Field-operations & inspection tools",
      "Unified backend API synchronization",
      "Push notifications & offline-tolerant sync",
    ],
    problems: [
      "Field teams and customers lacking reliable mobile access to core workflows.",
      "Inconsistent user experiences between web dashboards and mobile tools.",
      "Fragile sync behavior when mobile networks are intermittent.",
    ],
    features: [
      "Shared API contracts with web platforms for consistent business logic",
      "Secure token authentication and encrypted data transport",
      "Clean, responsive mobile UI patterns",
      "Push notifications and background sync readiness",
    ],
    technologies: ["React", "Kotlin", "Dart", "TypeScript", "REST APIs", "Node.js", "Spring Boot"],
    approach:
      "We unify mobile and web around a single well-documented backend API so business rules stay consistent across every device.",
    faqs: [
      {
        q: "Can Android, iOS, and web dashboards share one backend API?",
        a: "Yes. We architect unified REST API services in Node.js or Spring Boot that power web admin portals and Android/iOS mobile clients simultaneously, ensuring pricing, permissions, and validation logic stay strictly consistent.",
      },
      {
        q: "How do you handle unreliable connectivity for field or logistics mobile apps?",
        a: "We design idempotent mutation endpoints, optimistic client status feedback, local request queueing, and resumable image uploads so field workers can submit inspection checklists even under intermittent cellular coverage.",
      },
      {
        q: "Which mobile frameworks do you support for cross-platform delivery?",
        a: "Depending on your team and native hardware needs, we deliver cross-platform apps using React Native or Flutter (Dart) alongside native Android modules in Kotlin backed by Firebase messaging and cloud storage.",
      },
      {
        q: "What happens after our mobile application goes live on app stores?",
        a: "We provide structured release engineering, crash telemetry review, OS compatibility updates, and backend API versioning so your mobile users receive seamless updates without breaking older app versions.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    category: "Commerce",
    shortDesc:
      "Custom B2B and D2C e-commerce storefronts backed by atomic inventory control, custom pricing tiers, payment webhooks, and warehouse ERP synchronization.",
    deliverables: [
      "Custom high-speed storefronts",
      "Multi-tier catalog & pricing management",
      "Payment gateway & webhook verification",
      "Real-time inventory reservation systems",
      "Order fulfillment & invoice workflows",
    ],
    problems: [
      "Template storefronts struggling with custom pricing rules or B2B ordering.",
      "Inventory mismatches between warehouse counts and online availability.",
      "Slow checkout flows that hurt conversion on mobile devices.",
    ],
    features: [
      "Flexible catalog modeling and search filtering",
      "Transactional order and inventory state integrity",
      "Secure payment gateway webhooks and reconciliation",
      "Admin dashboards for fulfillment and order tracking",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "MySQL", "REST APIs", "Docker"],
    approach:
      "We prioritize transactional accuracy, fast storefront rendering, and reliable payment/inventory synchronization.",
    faqs: [
      {
        q: "When should a business choose custom e-commerce over template plugins?",
        a: "Custom e-commerce pays off when off-the-shelf plugins struggle with B2B wholesale pricing tiers, bulk CSV quoting, multi-warehouse inventory locks, slow checkout speed, or bidirectional synchronization with internal ERP and accounting software.",
      },
      {
        q: "Can our online store sync stock with existing warehouse or accounting APIs?",
        a: "Yes. We build resilient webhook listeners and scheduled API reconciliation adapters that keep SKUs, stock counts, GST/tax invoices, and shipment tracking aligned between your storefront and warehouse tools.",
      },
      {
        q: "How do you prevent overselling during concurrent checkout traffic?",
        a: "We implement transactional PostgreSQL or MySQL stock reservations, idempotent payment confirmation webhooks, and clean order state machines so concurrent buyers never double-claim limited inventory.",
      },
      {
        q: "How do you optimize e-commerce pages for SEO and fast mobile checkout?",
        a: "Every category and product page receives server-rendered structured metadata, canonical links, adaptive WebP/AVIF imagery via Cloudinary, and streamlined mobile-first checkout steps minimizing drop-offs.",
      },
    ],
  },
  {
    slug: "saas-product-development",
    title: "SaaS Product Development",
    category: "Product Engineering",
    shortDesc:
      "Multi-tenant SaaS product development featuring strict tenant isolation, RBAC architecture, subscription workflows, and containerized cloud deployment.",
    deliverables: [
      "Multi-tenant SaaS architecture & data isolation",
      "Tenant isolation & RBAC authorization",
      "Subscription billing & entitlement workflows",
      "Founder MVP launch & scale roadmap",
      "Dockerized CI/CD & cloud deployment",
    ],
    problems: [
      "Early prototypes that break when onboarding multiple enterprise tenants.",
      "Missing role permissions, billing hooks, or tenant data isolation.",
      "Deployment pipelines that require manual intervention for every release.",
    ],
    features: [
      "Strict tenant data isolation and RBAC enforcement",
      "Modular subscription & entitlement architecture",
      "Containerized deployment with Docker and Nginx",
      "Clean API design ready for customer integrations",
    ],
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    approach:
      "We structure multi-tenancy, authentication, and observability from day one so your SaaS product scales smoothly.",
    faqs: [
      {
        q: "How do you enforce strict tenant isolation in multi-tenant SaaS apps?",
        a: "Every authenticated request extracts tenant context from verified tokens on the server, scoping all PostgreSQL or MongoDB queries, cache keys, and file uploads strictly by tenant ID rather than trusting client-supplied parameters.",
      },
      {
        q: "Should startups launch an MVP first or build full multi-tenancy on day one?",
        a: "We launch focused MVPs on clean multi-tenant auth and RBAC foundations from day one so founders reach market in weeks without enduring a costly database rewrite when onboarding enterprise tenants later.",
      },
      {
        q: "Why partner with TechOrcas as a B2B SaaS engineering partner?",
        a: "You collaborate directly with senior full-stack architects experienced in React TypeScript, Spring Boot, Node.js, and Docker deployments, gaining clean modular codebases, automated health checks, and predictable sprint velocity.",
      },
      {
        q: "Can our SaaS product include public APIs and AI copilot features?",
        a: "Yes. We design clean REST API contracts alongside scoped webhook keys, rate controls, and grounded Spring AI RAG assistants so enterprise customers can integrate and automate safely inside their tenant boundaries.",
      },
    ],
  },
  {
    slug: "crm-and-erp-development",
    title: "CRM & ERP Development",
    category: "Enterprise Systems",
    shortDesc:
      "Custom CRM and ERP software development tailored to eliminate per-seat SaaS fees while unifying inventory, order management, sales pipelines, and executive reporting.",
    deliverables: [
      "Custom CRM software tailored to sales flows",
      "Modular ERP & operational management portals",
      "Inventory & order management systems",
      "Role-scoped financial & executive reporting",
      "Eliminate recurring per-seat SaaS licensing fees",
    ],
    problems: [
      "High per-seat licensing costs for rigid tools that teams barely adopt.",
      "Sales, inventory, and finance operating in disconnected data silos.",
      "Lack of accurate real-time reporting across operational departments.",
    ],
    features: [
      "Custom pipeline stages, approvals, and activity timelines",
      "Unified customer, order, and inventory ledgers",
      "Exportable operational reports and role-scoped views",
      "Audit logs across critical financial and inventory mutations",
    ],
    technologies: ["Java", "Spring Boot", "PostgreSQL", "MySQL", "React", "TypeScript"],
    approach:
      "We interview operational stakeholders to model exact workflows before writing schema migrations, ensuring high team adoption.",
    faqs: [
      {
        q: "How does custom CRM/ERP software eliminate per-seat SaaS fees?",
        a: "Instead of paying escalating monthly per-user licenses for generic platforms your staff barely uses, a custom CRM or ERP runs on owned infrastructure with unlimited internal seats and workflows matching your exact sales and operations.",
      },
      {
        q: "Can we roll out a custom ERP module by module without disrupting operations?",
        a: "Yes. We recommend phased rollouts—starting with your highest-friction bottleneck such as inventory management or sales quoting—connected cleanly to existing accounting software so staff transition smoothly with zero downtime.",
      },
      {
        q: "How do you track stock movements and audit financial approvals safely?",
        a: "Every stock adjustment, purchase order, and quote approval writes an immutable timestamped ledger entry tied to the authenticated user ID, powered by transactional PostgreSQL or MySQL constraints for full auditability.",
      },
      {
        q: "Can our custom CRM connect to WhatsApp, email, or external billing tools?",
        a: "Yes. We integrate SMTP transactional notifications, webhook adapters, invoice PDF generation, and REST connectors to accounting or communication APIs so lead follow-ups stay automated in one hub.",
      },
    ],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    category: "Automation",
    shortDesc:
      "Event-driven workflow automation pipelines, automated document ingestion, cross-system data sync, scheduled reporting, and resilient third-party connectors.",
    deliverables: [
      "Event-driven workflow automation",
      "Automated document & CSV ingestion",
      "Bidirectional cross-system data sync",
      "Scheduled executive & ops reporting",
      "Dead-letter retry & failure alerting",
    ],
    problems: [
      "Teams spending hours copying data between spreadsheets, emails, and internal apps.",
      "Delayed weekly or monthly reporting assembled manually.",
      "Human errors introduced during repetitive multi-step handoffs.",
    ],
    features: [
      "Idempotent background jobs with retry and failure alerting",
      "Automated document ingestion and structured parsing",
      "Scheduled and event-driven cross-system synchronization",
      "Clear execution logs for operational visibility",
    ],
    technologies: ["Node.js", "Java", "Spring Boot", "Workflow Automation", "REST APIs", "Docker"],
    approach:
      "We identify high-volume manual steps, design deterministic automation with clear exception paths, and monitor every run.",
    faqs: [
      {
        q: "What manual workflows produce the highest ROI when automated?",
        a: "Copying invoice or order data across spreadsheets, chasing email approvals, reconciling warehouse counts with accounting systems, and compiling weekly PDF/CSV KPI packs regularly save teams 10 to 30 hours per week once automated cleanly.",
      },
      {
        q: "What happens if a third-party API goes down during an automated sync?",
        a: "We design idempotent worker queues with exponential backoff retries, dead-letter logging, and instant email or dashboard alerts so partial network outages never create duplicate invoices or silently drop operational records.",
      },
      {
        q: "Do we need to replace our existing software to automate cross-system handoffs?",
        a: "No. Our Node.js and Spring Boot integration workers connect directly to your current databases, webhooks, cloud storage, and vendor REST APIs, orchestrating automation cleanly around the tools your team already relies on.",
      },
      {
        q: "How do operators monitor automated workflows after deployment?",
        a: "Every automation suite includes an operational run-history log showing processed record counts, validation exceptions requiring human review, latency metrics, and one-click manual replay controls.",
      },
    ],
  },
  {
    slug: "api-development-and-integration",
    title: "API Development & Integration",
    category: "Core Engineering",
    shortDesc:
      "Node.js and Spring Boot REST API development, third-party ERP/CRM/payment integrations, hardened webhook consumers, and query performance optimization.",
    deliverables: [
      "Node.js & Spring Boot REST API development",
      "Third-party ERP, CRM & payment integration",
      "Verified webhook pipelines & adapters",
      "JWT/OAuth2 API security & rate controls",
      "Pagination & query performance tuning",
    ],
    problems: [
      "Brittle point-to-point scripts that break when external vendors update payloads.",
      "Unsecured or undocumented internal endpoints slowing partner integrations.",
      "Slow API responses caused by N+1 queries or missing pagination.",
    ],
    features: [
      "Contract-first REST API design with consistent error envelopes",
      "JWT/OAuth2 authentication, rate controls, and input validation",
      "Adapter layers isolating third-party API changes",
      "Query tuning, indexing, and payload optimization",
    ],
    technologies: ["Java", "Spring Boot", "Node.js", "Express.js", "REST APIs", "Nginx"],
    approach:
      "We establish explicit request/response schemas and build resilient integration adapters backed by automated contract tests.",
    faqs: [
      {
        q: "How do you protect third-party integrations from breaking on vendor API updates?",
        a: "We isolate external vendors inside dedicated adapter services with strict payload schema validation, clear error mapping, and automated contract checks so upstream format changes never corrupt core application tables.",
      },
      {
        q: "How do you secure public and internal REST API endpoints?",
        a: "We enforce signed JWT or OAuth2 authentication, cryptographic webhook signature checks, strict input sanitization, role-based authorization middleware, rate limiting, and explicit CORS allowlists across every API gateway.",
      },
      {
        q: "Can you fix slow API endpoints caused by N+1 queries or heavy payloads?",
        a: "Yes. We profile database execution plans, add targeted composite indexes, eliminate N+1 loops with batched queries or aggregations, and enforce paginated DTO projections so API latencies stay fast under growth.",
      },
      {
        q: "Do you provide clean API documentation for partner or frontend teams?",
        a: "Yes. Every API delivery ships with structured endpoint contracts, request/response payload examples, status code guarantees, and machine-readable specifications ready for internal frontend and external partner onboarding.",
      },
    ],
  },
  {
    slug: "database-design-and-development",
    title: "Database Design & Development",
    category: "Data Engineering",
    shortDesc:
      "Production database architecture, schema modeling in PostgreSQL, MySQL, Oracle DB, and MongoDB, slow-query optimization, and zero-loss data migrations.",
    deliverables: [
      "Relational & document schema modeling",
      "SQL & aggregation query optimization",
      "Zero-downtime schema & data migrations",
      "Indexing strategy & connection pooling",
      "Automated backup & health maintenance",
    ],
    problems: [
      "Slow application screens caused by unindexed queries and poor schema design.",
      "Data integrity issues from missing constraints or ad-hoc migrations.",
      "Risky database upgrades or transfers between legacy and modern engines.",
    ],
    features: [
      "Normalized PostgreSQL/MySQL schemas and purposeful MongoDB document models",
      "Execution plan analysis and composite index optimization",
      "Repeatable, reversible schema and data migration scripts",
      "Backup, retention, and connection pooling configuration",
    ],
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Oracle DB", "Java", "Node.js"],
    approach:
      "We model schemas around actual query access patterns and integrity rules rather than treating the database as a dumb dump.",
    faqs: [
      {
        q: "How do you choose between PostgreSQL, MySQL, and MongoDB?",
        a: "We select based on data consistency and access patterns: financial ledgers, inventory locks, and relational joins favor PostgreSQL or MySQL, while variable nested documents and rapid editorial schemas benefit cleanly from MongoDB.",
      },
      {
        q: "Can you diagnose and speed up sluggish production database queries?",
        a: "Yes. Using EXPLAIN ANALYZE profiling and slow-query logs, we redesign blocking scans into indexed lookups, tune connection pools, and restructure overly nested aggregations to cut dashboard load times dramatically.",
      },
      {
        q: "How do you execute risky migrations from legacy databases without losing data?",
        a: "We write repeatable, idempotent ETL migration scripts tested on anonymized staging snapshots with automated row-count, checksum, and foreign-key reconciliation before switching live production reads and writes cleanly.",
      },
      {
        q: "Do you configure vector extensions for AI RAG workloads inside PostgreSQL?",
        a: "Yes. We set up PostgreSQL with pgvector indexing alongside Spring AI chunk metadata schemas so transactional business records and semantic vector embeddings live safely inside one auditable database cluster.",
      },
    ],
  },
  {
    slug: "ai-powered-business-automation",
    title: "AI-Powered Business Automation",
    category: "AI & Automation",
    shortDesc:
      "Spring AI & enterprise RAG development, Java Spring AI LLM integration, intelligent document processing, and deterministic AI workflow automation with audit guardrails.",
    deliverables: [
      "Spring AI & enterprise RAG development",
      "Java Spring AI LLM integration",
      "Intelligent document processing & extraction",
      "Source-cited knowledge assistants",
      "Guarded human-in-the-loop AI agents",
    ],
    problems: [
      "Teams unable to quickly surface accurate answers across large internal document sets.",
      "Manual triage of inbound support tickets, invoices, and unstructured forms.",
      "Uncontrolled LLM experiments lacking grounded citations or guardrails.",
    ],
    features: [
      "Retrieval-Augmented Generation (RAG) grounded in your verified documents",
      "Structured LLM tool-calling and human-in-the-loop approval flows",
      "Spring AI and Node.js orchestration layers integrated into existing backends",
      "Deterministic validation and fallback handling around model outputs",
    ],
    technologies: ["Spring AI", "Java", "Spring Boot", "LLM Integration", "RAG", "PostgreSQL"],
    approach:
      "We treat AI as an engineered system component—with grounded retrieval, strict schema validation, and clear evaluation criteria.",
    faqs: [
      {
        q: "How does Spring AI RAG prevent enterprise AI assistants from hallucinating?",
        a: "We combine structured document chunking, metadata pre-filtering, pgvector similarity search, and strict prompt grounding rules requiring explicit source citations alongside low confidence fallback thresholds before responses reach staff.",
      },
      {
        q: "How do you keep sensitive corporate data private in LLM integrations?",
        a: "Access permissions are enforced before vector retrieval so users only query documents they are authorized to read, while personally identifiable data is redacted and enterprise zero-retention API endpoints or self-hosted models protect proprietary records.",
      },
      {
        q: "Can Java Spring Boot backends orchestrate AI agents safely into workflows?",
        a: "Yes. Java Spring AI exposes strictly typed function/tool callbacks with deterministic input validation and human approval checkpoints, allowing AI workflows to summarize invoices or triage tickets without executing unverified writes.",
      },
      {
        q: "What business workflows see immediate impact from intelligent document processing?",
        a: "Purchase order parsing, vendor invoice reconciliation, internal technical support search, HR/SOP policy Q&A, and automated lead qualification routinely cut manual triage time while retaining full human audit trails.",
      },
    ],
  },
  {
    slug: "maintenance-and-technical-support",
    title: "Maintenance & Technical Support",
    category: "Operations",
    shortDesc:
      "Proactive application monitoring, Node.js and Java dependency patching, root-cause bug fixing, Hostinger/Docker ops hardening, and continuous feature delivery.",
    deliverables: [
      "Root-cause bug diagnosis & resolution",
      "Runtime & npm/Maven security patching",
      "Latency profiling & Core Web Vitals checks",
      "Hostinger, Docker & Nginx deployment support",
      "Iterative post-launch feature releases",
    ],
    problems: [
      "Production apps left without active dependency updates or security patches.",
      "Recurring bugs without root-cause diagnosis or regression safeguards.",
      "Lack of engineering capacity to ship steady post-launch improvements.",
    ],
    features: [
      "Structured issue triage and root-cause remediation",
      "Dependency, runtime, and security patch management",
      "Log monitoring and API latency profiling",
      "Predictable monthly enhancement velocity",
    ],
    technologies: ["Docker", "Nginx", "AWS", "Git", "React", "Java", "Node.js"],
    approach:
      "We stabilize critical paths first, establish clean release hygiene, and iterate systematically based on production telemetry.",
    faqs: [
      {
        q: "Can TechOrcas take over maintenance of an app built by another agency?",
        a: "Yes. Every takeover begins with a structured codebase, security, and hosting audit mapping missing tests, dependency vulnerabilities, and database bottlenecks so stabilization happens systematically with full transparency.",
      },
      {
        q: "What is included in ongoing technical support retainers?",
        a: "Retainers cover runtime error monitoring, security and framework patching, cloud/Hostinger backup checks, performance profiling, bug remediation, and dedicated engineering hours each month for iterative feature enhancements.",
      },
      {
        q: "How do you verify bug fixes without breaking live production features?",
        a: "We reproduce issues in isolated staging environments, add verification scripts or automated checks covering edge cases, validate production bundles before deployment, and monitor live health telemetry immediately after release.",
      },
      {
        q: "Can you stabilize Node.js, Java Spring Boot, and React hosting architectures?",
        a: "Yes. We routinely troubleshoot memory leaks, slow queries, Nginx/reverse-proxy misconfigurations, TLS/redirect loops, and CI/CD bottlenecks across AWS, GCP, Azure, Docker, and Hostinger Managed Node.js environments.",
      },
    ],
  },
];

export const SOLUTIONS_DATA = [
  {
    id: "business-process-automation",
    title: "Business Process Automation",
    sector: "Cross-Industry Operations",
    challenge:
      "Manual handoffs across emails, spreadsheets, and disconnected tools slow execution and introduce costly human errors.",
    solution:
      "Event-driven automation pipelines and intelligent document workflows that validate, route, and sync operational data automatically.",
    benefits: [
      "Eliminates repetitive manual data entry",
      "Enforces consistent approval and audit rules",
      "Provides real-time visibility into pending exceptions",
    ],
    technologies: ["Node.js", "Spring Boot", "Workflow Automation", "REST APIs", "Docker"],
    serviceSlug: "business-process-automation",
  },
  {
    id: "enterprise-software-solutions",
    title: "Enterprise Software Solutions",
    sector: "Enterprise Operations",
    challenge:
      "Growing organizations outgrow generic SaaS tools and face fragmented workflows across departments.",
    solution:
      "Custom internal management systems and unified web portals engineered around exact governance, permissions, and reporting rules.",
    benefits: [
      "Consolidates fragmented tools into one source of truth",
      "Granular role-based access control across teams",
      "Long-term adaptability without per-seat license bloat",
    ],
    technologies: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL"],
    serviceSlug: "custom-software-development",
  },
  {
    id: "ai-powered-business-solutions",
    title: "AI-Powered Business Solutions",
    sector: "Knowledge & Support",
    challenge:
      "High volumes of unstructured documents, support inquiries, and internal SOPs strain operational teams.",
    solution:
      "Grounded RAG knowledge bases, intelligent document extraction, and guarded AI agents embedded directly in business tools.",
    benefits: [
      "Faster, source-backed answers from internal documentation",
      "Automated triage and structured extraction from incoming files",
      "Human-in-the-loop safeguards for sensitive decisions",
    ],
    technologies: ["Spring AI", "LLM Integration", "RAG", "AI Agents", "PostgreSQL"],
    serviceSlug: "ai-powered-business-automation",
  },
  {
    id: "customer-management-solutions",
    title: "Customer Management Solutions",
    sector: "Sales & Client Services",
    challenge:
      "Standard CRMs force rigid workflows that do not reflect specialized onboarding, quoting, or service SLAs.",
    solution:
      "Bespoke CRM platforms and client self-service portals synchronizing communications, contracts, and account health.",
    benefits: [
      "Tailored pipeline stages matching how your team actually sells",
      "Unified client portal for documents, status, and requests",
      "Clean API sync with billing and support systems",
    ],
    technologies: ["React", "JavaScript", "Spring Boot", "MySQL", "REST APIs"],
    serviceSlug: "crm-and-erp-development",
  },
  {
    id: "inventory-operations-management",
    title: "Inventory & Operations Management",
    sector: "Logistics & Manufacturing",
    challenge:
      "Delayed stock updates and disconnected warehouse, procurement, and fulfillment records cause stockouts or over-ordering.",
    solution:
      "Real-time inventory ledgers, barcode/API-ready tracking workflows, and automated reorder threshold alerts.",
    benefits: [
      "Accurate real-time stock visibility across locations",
      "Traceable movement logs for audits and compliance",
      "Automated procurement triggers and vendor sync",
    ],
    technologies: ["Java", "Spring Boot", "PostgreSQL", "React", "Docker"],
    serviceSlug: "crm-and-erp-development",
  },
  {
    id: "ecommerce-solutions",
    title: "E-commerce Solutions",
    sector: "Retail & E-commerce",
    challenge:
      "Off-the-shelf commerce plugins struggle with complex B2B catalogs, custom pricing tiers, and ERP integration.",
    solution:
      "Custom React storefronts backed by transactional order, catalog, payment, and inventory services.",
    benefits: [
      "Fast page loads and frictionless mobile checkout",
      "Real-time catalog and inventory accuracy",
      "Direct integration with fulfillment and accounting tools",
    ],
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "Nginx"],
    serviceSlug: "ecommerce-development",
  },
  {
    id: "data-reporting-solutions",
    title: "Data & Reporting Solutions",
    sector: "Financial & Real Estate Operations",
    challenge:
      "Decision-makers wait days for manual spreadsheet exports compiled from multiple operational databases.",
    solution:
      "Automated data aggregation pipelines and role-scoped analytics dashboards powered by tuned SQL and document queries.",
    benefits: [
      "Live operational KPIs instead of stale weekly exports",
      "Consistent definitions across departments",
      "Fast query performance even on growing datasets",
    ],
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "React", "Spring Boot"],
    serviceSlug: "database-design-and-development",
  },
  {
    id: "saas-product-solutions",
    title: "SaaS Product Solutions",
    sector: "Education & Digital Platforms",
    challenge:
      "Launching a scalable multi-tenant SaaS platform requires rock-solid auth, tenant isolation, and automated delivery.",
    solution:
      "End-to-end SaaS architecture combining React interfaces, secure REST backends, multi-tenant data models, and Dockerized ops.",
    benefits: [
      "Faster time from validated concept to production launch",
      "Built-in multi-tenant security and role management",
      "Containerized deployment ready for horizontal scaling",
    ],
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Docker", "Nginx"],
    serviceSlug: "saas-product-development",
  },
];

export const SOLUTION_INDUSTRIES = [
  {
    name: "Manufacturing",
    focus: "Production tracking, BOM/inventory workflows, and vendor coordination tools.",
  },
  {
    name: "Healthcare",
    focus: "Secure patient/admin portals, structured document processing, and scheduling systems.",
  },
  {
    name: "Logistics",
    focus: "Shipment visibility, warehouse operations, and API-connected dispatch dashboards.",
  },
  {
    name: "Retail & E-commerce",
    focus: "Custom storefronts, omnichannel inventory sync, and order management platforms.",
  },
  {
    name: "Real Estate",
    focus: "Property management portals, lead pipelines, and automated lease/document workflows.",
  },
  {
    name: "Financial Services",
    focus: "Audit-ready internal portals, automated reporting, and high-integrity data pipelines.",
  },
  {
    name: "Education",
    focus: "Learning portals, student/admin management systems, and AI-assisted knowledge search.",
  },
];

export const PORTFOLIO_PROJECTS = [
  {
    slug: "techorcas-engineering-blog-platform",
    title: "TechOrcas Platform Restructuring & AI-Ready Architecture",
    shortTitle: "TechOrcas Platform & GEO",
    category: "Web & AI Architecture",
    badge: "Live Production",
    accentTone: "cyan",
    shortDesc:
      "Unified Node.js 22 single-server and React platform powered by Cloudinary cloud storage (multer.memoryStorage()), <OptimizedImage/> adaptive delivery, @graph JSON-LD, /llms.txt, WebMCP tools, and strict HTTP 404s.",
    overview:
      "Complete architectural overhaul of techorcas.com into a unified Node.js 22 + React single-server Hostinger deployment with MongoDB Atlas, Cloudinary adaptive image pipelines, server-side metadata & JSON-LD @graph injection, and strict 404 route integrity.",
    challenge:
      "Modern B2B platforms must balance interactive animations and rich editorial media speed with full HTML SSR crawls, AI citation readiness, and strict HTTP status accuracy.",
    solution:
      "Engineered a unified single-server Express.js gateway serving pre-rendered SEO metadata, Cloudinary cloud storage (multer.memoryStorage()) + <OptimizedImage/> adaptive delivery, JWT editorial controls, /llms.txt + WebMCP discovery, and pointer-gated Core Web Vitals optimization.",
    functionalities: [
      "Node.js 22 single-server Hostinger architecture with permanent 301 canonical & legacy URL maps",
      "Cloudinary cloud storage (multer.memoryStorage()) + <OptimizedImage/> adaptive delivery",
      "Server-side @graph JSON-LD, /llms.txt, /llms-full.txt, and WebMCP tooling",
      "JWT-authenticated editorial studio with TL;DR takeaways, custom permalinks, and TOC generation",
      "Strict HTTP 404 enforcement eliminating SPA soft-404 crawl leaks",
    ],
    technologies: ["Node.js 22", "React", "Express.js", "MongoDB", "Cloudinary", "WebMCP", "Technical SEO"],
    liveUrl: "/blog",
  },
  {
    slug: "full-stack-client-seo-visibility",
    title: "Full-Stack Client SEO & Search Visibility Transformation",
    shortTitle: "Client SEO & AI Visibility",
    category: "Web & AI Architecture",
    badge: "Active Client Engagement",
    accentTone: "violet",
    shortDesc:
      "End-to-end technical crawlability, site architecture, on-page keyword strategy, structured Schema.org graphs, and ongoing organic & AI citation growth for an active client platform.",
    overview:
      "Ongoing full-stack search and AI visibility engagement aligning crawl architecture, canonical hygiene, semantic HTML headings, structured JSON-LD entities, and answer-engine discovery feeds.",
    challenge:
      "Fragmented URL hierarchies, thin semantic markup, and missing structured entities limit both Google organic rankings and citations inside AI search assistants.",
    solution:
      "Executing a structured technical SEO and GEO/AEO roadmap—eliminating crawl waste, enforcing clean canonicals and internal topic clusters, optimizing on-page search intent coverage, and deploying rich Schema.org markup.",
    functionalities: [
      "Technical crawlability remediation, canonical unification, and XML sitemap optimization",
      "On-page keyword targeting, semantic heading hierarchy, and internal linking architecture",
      "Rich Schema.org JSON-LD entity structuring for Google Search & AI Overviews",
      "AI search readiness aligned for ChatGPT Search, Perplexity, and Google Gemini discovery",
    ],
    technologies: ["Technical SEO", "GEO / AEO", "Schema.org", "On-Page Strategy", "Search Console", "Core Web Vitals"],
    liveUrl: "/services/seo-and-ai-visibility",
  },
  {
    slug: "restrohub-restaurant-ordering-platform",
    title: "RestroHub — Full-Stack Restaurant Ordering Platform",
    shortTitle: "RestroHub Platform",
    category: "SaaS & Web Applications",
    badge: "Leadership Build",
    accentTone: "emerald",
    shortDesc:
      "Full-stack restaurant ordering platform powered by a Spring Boot REST API backend with JWT RBAC, live storefront brand color & copy theming, QR-code table ordering, and a real-time receptionist dashboard.",
    overview:
      "Engineered by TechOrcas leadership to modernize dine-in and digital hospitality ordering, RestroHub connects customer QR table menus, customizable white-label restaurant storefronts, and live front-desk order tracking inside one unified Spring Boot platform.",
    challenge:
      "Independent and multi-branch restaurants either pay steep third-party aggregator commissions or struggle with rigid QR menu apps that lack brand customization and live kitchen/receptionist order-payment synchronization.",
    solution:
      "Built a hardened Spring Boot REST API with JWT role-based authentication, a dynamic live theming engine rendering admin-chosen colors and copy instantly on storefronts, direct QR-code menu ordering, and a real-time receptionist dashboard tracking pending, in-progress, and completed orders alongside payment status.",
    functionalities: [
      "Spring Boot REST API backend with JWT-based authentication and role-based access control",
      "Dynamic live theming engine enabling admins to customize brand colors and copy on customer storefronts",
      "QR-code-based table ordering so diners browse live digital menus and submit orders from their table",
      "Real-time receptionist operations dashboard tracking pending, in-progress, and completed orders plus payment status",
      "End-to-end REST API validation suite covering order transitions, RBAC, and theming updates",
    ],
    technologies: ["Java", "Spring Boot", "REST APIs", "JWT Auth", "QR Ordering", "Live Theming"],
  },
  {
    slug: "enterprise-employee-evaluation-system",
    title: "Enterprise Employee Evaluation & Performance Suite",
    shortTitle: "Enterprise Evaluation Suite",
    category: "Enterprise Applications",
    badge: "Leadership Engineering Capability",
    accentTone: "amber",
    shortDesc:
      "Role-based enterprise web portal automating task tracking, structured performance evaluations, and grievance workflows across Admin, Employee, Manager, and COO dashboards with server-side pagination and LDAP auth.",
    overview:
      "An enterprise governance platform engineered by TechOrcas leadership to replace manual spreadsheet appraisals and email-based escalations with structured, role-tiered workflows mapped directly to corporate reporting hierarchies.",
    challenge:
      "Large organizations require strict separation between operational roles, responsive data tables under heavy employee rosters, and seamless integration with corporate directory permissions rather than isolated password silos.",
    solution:
      "Implemented a Spring Boot and Thymeleaf web application backed by enterprise LDAP authentication and RBAC authorization, dedicated Admin, Employee, Manager, and COO operational dashboards, automated evaluation & grievance workflows, and server-side pagination.",
    functionalities: [
      "Multi-tier role dashboards tailored specifically for Admin, Employee, Manager, and COO stakeholders",
      "Automated task tracking, structured review cycles, and traceable grievance resolution workflows",
      "Enterprise LDAP-based directory authentication and strict role-based authorization controls",
      "Server-side SQL pagination and filtering keeping high-volume employee tables fast",
    ],
    technologies: ["Java", "Spring Boot", "Thymeleaf", "LDAP Auth", "RBAC", "Server Pagination"],
  },
  {
    slug: "stanfield-document-media-management",
    title: "Stanfield — Enterprise Document & Media Management Module",
    shortTitle: "Stanfield Document Suite",
    category: "Enterprise Applications",
    badge: "Leadership Engineering Capability",
    accentTone: "cyan",
    shortDesc:
      "Enterprise multi-version file upload module featuring automated snapshot & preview conversion across videos and DOCX/PPTX/XLSX documents, document revision diffing engine, and SAML SSO using CAS.",
    overview:
      "Engineered by TechOrcas leadership for compliance-sensitive document collaboration, Stanfield automates ingestion, cross-format conversion, preview rendering, revision comparison, and enterprise SSO access control for media and office files.",
    challenge:
      "Enterprise teams collaborating on contracts, slide decks, spreadsheets, and training videos struggle with fragmented versions, insecure browser downloads just to inspect revisions, and redundant login credentials.",
    solution:
      "Delivered a multi-version Spring Boot document and media module featuring automated server-side conversion, snapshot preview generation across video/DOCX/PPTX/XLSX assets, relational storage, a document diffing engine highlighting revision deltas, and SAML-based SSO via CAS.",
    functionalities: [
      "Multi-version file upload with automated snapshot & preview generation for videos, DOCX, PPTX, and XLSX",
      "Server-side file conversion pipeline paired with relational persistence and inline UI preview rendering",
      "Custom document version comparison engine detecting and highlighting changes across revisions",
      "Enterprise SAML single sign-on (SSO) integration using CAS alongside extensible RBAC controls",
    ],
    technologies: ["Java", "Spring Boot", "SAML / CAS SSO", "Media Processing", "Document Diffing", "SQL"],
  },
  {
    slug: "spring-ai-rag-workflow-accelerator",
    title: "Enterprise RAG & AI Evaluation Harness Blueprint",
    shortTitle: "RAG & AI Eval Harness",
    category: "AI & Automation",
    badge: "Reference Architecture",
    accentTone: "violet",
    shortDesc:
      "Reference architecture for grounded Retrieval-Augmented Generation (RAG), automated LLM evaluation harnesses, deterministic guardrails, and Spring AI / pgvector orchestration.",
    overview:
      "A modular engineering blueprint demonstrating how enterprise teams connect internal SOPs and SQL databases to LLMs with strict citations, automated eval regression tests, and human approval guardrails.",
    challenge:
      "Organizations adopting LLMs struggle with silent accuracy regressions, hallucinated responses, and unsafe autonomous tool calls across operational systems.",
    solution:
      "Structured a Spring AI orchestration service paired with PostgreSQL pgvector storage, golden-dataset evaluation harnesses, metadata pre-filtering, and approval gates around workflow mutations.",
    functionalities: [
      "Source-grounded document chunk ingestion and tenant-scoped pgvector retrieval",
      "Automated LLM evaluation harness checking faithfulness, recall, and JSON schema validity",
      "Audit logging of prompts, retrieved context citations, token usage, and tool executions",
      "Containerized deployment blueprint using Docker and Nginx",
    ],
    technologies: ["Java", "Spring Boot", "Spring AI", "LLM Evals", "RAG", "PostgreSQL", "Docker"],
  },
  {
    slug: "multi-tenant-saas-control-plane",
    title: "Multi-Tenant SaaS Control Plane Blueprint",
    shortTitle: "Multi-Tenant SaaS Plane",
    category: "SaaS & Web Applications",
    badge: "Reference Architecture",
    accentTone: "emerald",
    shortDesc:
      "Production-ready B2B SaaS foundation featuring tenant isolation, role-based access control, n8n webhook triggers, admin analytics, and clean REST API boundaries.",
    overview:
      "Designed to accelerate B2B SaaS launches by establishing clean separation between tenant data, authentication middleware, automated n8n integrations, and modular React dashboards.",
    challenge:
      "SaaS teams frequently lose months rebuilding authentication, tenant isolation, pagination, and webhook integrations from scratch.",
    solution:
      "Combined a TypeScript-ready React dashboard shell with a layered backend API supporting strict tenant enforcement, n8n webhook events, and containerized cloud parity.",
    functionalities: [
      "Tenant-scoped authorization middleware and role-based access control",
      "Modular dashboard layout with Bento metric and operational cards",
      "Centralized error handling, n8n event hooks, and consistent API contracts",
      "Docker Compose and Nginx reverse-proxy configuration",
    ],
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "n8n", "PostgreSQL", "Docker"],
  },
];

export const PORTFOLIO_CATEGORIES = [
  "All",
  "SaaS & Web Applications",
  "Web & AI Architecture",
  "Enterprise Applications",
  "AI & Automation",
];

export const BLOG_CATEGORIES = [
  "All",
  "AI & Machine Learning",
  "Software Development",
  "Web Development",
  "Java & Spring Boot",
  "Cloud & DevOps",
  "Business Automation",
  "Technology Trends",
  "Engineering Insights",
];
