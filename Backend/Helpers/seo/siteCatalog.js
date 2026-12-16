const STUDIO_INFO = {
  name: "TechOrcas",
  legalName: "TechOrcas Engineering Studio",
  tagline: "Full-Service Technology, AI Engineering, Automation & Growth Agency",
  description:
    "TechOrcas is a full-service Technology, AI Engineering, n8n Automation, Technical SEO (GEO/AEO), and Growth Marketing agency in Surat, Gujarat, India building React, Node.js, Java Spring Boot, Spring AI RAG, and production AI harness systems.",
  email: "partners@techorcas.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    postalCode: "395010",
    addressCountry: "IN",
  },
  addressLabel: "Surat, Gujarat 395010, IN",
  url: "https://techorcas.com",
  sameAs: [
    "https://www.linkedin.com/company/techorcas",
  ],
  knowsAbout: [
    "AI-Based Systems",
    "Enterprise RAG",
    "AI Harness Engineering",
    "LLM Evaluation Harnesses",
    "Model Context Protocol (MCP)",
    "n8n Workflow Automation",
    "Full-Stack Software Development",
    "Java Spring Boot",
    "Spring AI",
    "React",
    "Node.js",
    "Technical SEO",
    "Generative Engine Optimization (GEO)",
    "Digital & Growth Marketing",
    "RestroHub QR Restaurant Ordering SaaS",
  ],
};

const SERVICES_CATALOG = [
  {
    slug: "ai-based-systems",
    title: "AI-Based Systems",
    seoTitle: "Spring AI Enterprise RAG & Custom AI Agents | TechOrcas",
    seoDescription:
      "Spring AI enterprise RAG development and custom RAG knowledge base agency. Build grounded AI agent integrations for business with pgvector and RBAC.",
    category: "AI & Automation",
    isCorePillar: true,
    shortDesc:
      "Enterprise AI systems development, custom RAG knowledge bases, grounded LLM integrations, document intelligence, and multi-agent systems engineered on Java Spring AI, Node.js, Python, and pgvector with source citations and RBAC.",
    deliverables: [
      "Custom enterprise RAG knowledge bases",
      "Java Spring AI & Node.js LLM integrations",
      "Multi-agent workflow systems & tool orchestration",
      "Intelligent document parsing & extraction",
      "Tenant-isolated pgvector & vector DB indexing",
    ],
    tldr:
      "TechOrcas builds production enterprise RAG knowledge bases, document intelligence pipelines, and multi-agent systems on Java Spring AI, Node.js, Python, and PostgreSQL pgvector with tenant-scoped RBAC, citation floors, and zero-data-retention model routing.",
    comparisonTable: {
      caption: "Custom Enterprise RAG vs. Generic Off-the-Shelf Chatbots",
      headers: ["Capability", "TechOrcas Custom RAG", "Generic No-Code Chatbot"],
      rows: [
        ["Tenant & RBAC Isolation", "Database-level pgvector pre-filtering", "Shared index or coarse folder ACLs"],
        ["Hallucination Control", "Cosine distance floor + mandatory citations", "Best-effort prompt instructions"],
        ["Backend Ownership", "100% client-owned Spring AI / Node.js code", "Proprietary SaaS lock-in & per-seat fees"],
      ],
    },
    technologies: ["Spring AI", "Java", "Node.js", "Python", "PostgreSQL pgvector", "RAG", "LLM APIs"],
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
    seoTitle: "AI Harness Engineering & LLM Guardrails Agency | TechOrcas",
    seoDescription:
      "AI harness engineering agency for production AI agent testing, automated LLM evaluation suites, JSON Schema guardrails, MCP tools, and OpenTelemetry.",
    category: "AI Reliability & Evals",
    isCorePillar: true,
    shortDesc:
      "Production AI reliability infrastructure: automated LLM evaluation harnesses, prompt and model regression pipelines, deterministic guardrails, hallucination checks, tool-calling and MCP server orchestration, and token/latency observability.",
    deliverables: [
      "Automated LLM evaluation harnesses & golden datasets",
      "Prompt, model & retrieval regression testing CI",
      "Deterministic schema & hallucination guardrails",
      "MCP server integration & tool-calling orchestration",
      "Token cost, latency telemetry & fallback model routing",
    ],
    tldr:
      "TechOrcas engineers deterministic AI reliability harnesses with golden Q&A regression suites, JSON Schema guardrails, Model Context Protocol (MCP) tool servers, and OpenTelemetry cost/latency routing so LLM updates never silently break production workflows.",
    tldrBullets: [
      "Deterministic LLM reliability: Wrap Spring AI, Node.js, and Python model calls with typed JSON Schema validators, citation checks, and fallback routing.",
      "CI regression gates: Score every prompt and model change against curated golden Q&A datasets before code ships to production.",
      "Auditable MCP & cost telemetry: Enforce scoped Model Context Protocol (MCP) tool permissions, per-tenant token budgets, and OpenTelemetry latency tracing.",
    ],
    comparisonTable: {
      caption: "Ad-Hoc AI Wrappers vs. Production AI Harness Engineering",
      headers: ["Engineering Dimension", "Ad-Hoc AI Wrapper", "TechOrcas AI Harness Engineering"],
      rows: [
        ["Evaluation Gates", "Manual spot checks after prompt edits", "Automated CI regression suite on golden datasets (faithfulness, recall, JSON validity)"],
        ["Deterministic Tool Guardrails", "Unvalidated text parsing and open tool access", "Strict JSON Schema validation, scoped auth, read/write separation, and approval checkpoints"],
        ["Latency & Cost Telemetry", "Aggregate monthly provider billing only", "Per-request OpenTelemetry spans, tenant token budgets, and normalized query caching"],
        ["Failure Recovery", "Unhandled timeouts or HTTP 429 errors", "Automated secondary model failover and deterministic fallback execution paths"],
      ],
    },
    technologies: ["LLM Evals", "MCP Servers", "JSON Schema Guardrails", "OpenTelemetry", "Spring AI", "Node.js"],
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
    seoTitle: "n8n Workflow Automation Agency & CRM AI Agents | TechOrcas",
    seoDescription:
      "Self-hosted n8n workflow automation agency building CRM integrations, n8n AI agent lead pipelines, Docker queue workers, and webhook error recovery.",
    category: "Workflow Automation",
    isCorePillar: true,
    shortDesc:
      "End-to-end business process automation using self-hosted Docker n8n and cloud n8n—connecting CRMs, ERPs, WhatsApp, Slack, webhooks, SQL databases, and AI agents with custom code nodes, retries, and monitoring.",
    deliverables: [
      "Self-hosted n8n Docker + queue-mode infrastructure",
      "Custom n8n CRM, ERP, Slack & WhatsApp workflows",
      "Custom JavaScript & Python n8n transformation nodes",
      "AI-driven lead enrichment & ticket routing agents",
      "Idempotent error workflows, retries & health alerts",
    ],
    tldr:
      "TechOrcas deploys hardened self-hosted Docker n8n (PostgreSQL + Redis queue mode) and custom workflow pipelines connecting CRMs, ERPs, WhatsApp, Slack, and AI agents with idempotent retries, dead-letter logging, and zero per-task SaaS markups.",
    comparisonTable: {
      caption: "Self-Hosted n8n vs. Per-Task SaaS Automation (Zapier/Make)",
      headers: ["Factor", "Self-Hosted n8n (TechOrcas)", "Per-Task SaaS Tools"],
      rows: [
        ["High-Volume Pricing", "Fixed VPS/Docker infra cost", "Compounding per-task/operation fees"],
        ["Data Residency", "Private server & internal DB access", "Third-party cloud payload transit"],
        ["Custom Logic", "Full JS/Python nodes + AI agent waits", "Limited code steps & rigid webhooks"],
      ],
    },
    technologies: ["n8n", "Docker", "JavaScript", "Python", "Webhooks", "PostgreSQL", "REST APIs"],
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
    seoTitle: "Multi-Tenant SaaS & Custom CRM/ERP Development | TechOrcas",
    seoDescription:
      "React, Node.js, and Spring Boot agency for multi-tenant SaaS development, custom CRM and ERP software, REST/GraphQL APIs, and enterprise SSO.",
    category: "Core Engineering",
    isCorePillar: true,
    shortDesc:
      "Full-stack software development agency building custom web applications, multi-tenant SaaS products, bespoke CRM/ERP platforms, REST/GraphQL APIs, enterprise auth (JWT, LDAP, SAML/CAS), and mobile apps on React, Node.js, and Spring Boot.",
    deliverables: [
      "Custom React & TypeScript SaaS web applications",
      "Java Spring Boot & Node.js REST/GraphQL APIs",
      "Bespoke CRM, ERP & operations portals",
      "Enterprise SSO (JWT, LDAP & SAML/CAS)",
      "Cross-platform mobile apps & cloud deployment",
    ],
    tldr:
      "TechOrcas architects full-stack multi-tenant SaaS products, custom CRM/ERP portals, and high-throughput REST/GraphQL APIs using React, TypeScript, Node.js, Java Spring Boot, PostgreSQL, and MongoDB—delivering 4–8 week MVPs with 100% client IP ownership.",
    comparisonTable: {
      caption: "Bespoke Portal & SaaS Engineering vs. Per-Seat Off-the-Shelf Software",
      headers: ["Criteria", "TechOrcas Custom Build", "Per-Seat SaaS Subscriptions"],
      rows: [
        ["Licensing Cost", "Zero per-seat fees; 100% IP owned", "Escalating monthly per-user pricing"],
        ["Enterprise Auth", "Native JWT RBAC, LDAP & SAML/CAS SSO", "Gated behind enterprise pricing tiers"],
        ["Workflow Fit", "Exact domain schemas & audit ledgers", "Manual workarounds & spreadsheets"],
      ],
    },
    technologies: ["React", "TypeScript", "Node.js", "Java", "Spring Boot", "PostgreSQL", "MongoDB"],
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
    seoTitle: "Technical SEO & AI Visibility (GEO/AEO) Agency | TechOrcas",
    seoDescription:
      "Technical SEO and AI visibility agency for GEO/AEO optimization, React SSR metadata, @graph JSON-LD, and AI visibility checker audits for B2B sites.",
    category: "SEO & GEO",
    isCorePillar: true,
    shortDesc:
      "Technical SEO & AI visibility agency engineering Core Web Vitals optimization, @graph JSON-LD schema, llms.txt & MCP readiness (ChatGPT Search, Perplexity, AI Overviews), programmatic SEO architecture, and authority growth.",
    deliverables: [
      "Deep technical SEO & soft-404 remediation audits",
      "Core Web Vitals (LCP, CLS, INP) engineering fixes",
      "JSON-LD @graph Entity, FAQPage & Breadcrumb schema",
      "/llms.txt, /robots.txt & AI citation readiness setup",
      "Programmatic/content SEO & DA/PA recovery 301 maps",
    ],
    tldr:
      "TechOrcas engineers technical SEO and Generative Engine Optimization (GEO/AEO)—SSR HTML injection for React SPAs, @graph JSON-LD entities, /llms.txt, MCP discovery, Core Web Vitals tuning, and 301 equity recovery—to win citations in ChatGPT Search, Perplexity, and Google AI Overviews.",
    comparisonTable: {
      caption: "AI Visibility (GEO/AEO) vs. Traditional Blue-Link SEO",
      headers: ["Signal", "GEO / AEO (TechOrcas)", "Legacy SEO Only"],
      rows: [
        ["Crawler Policy", "Allows OAI-SearchBot/PerplexityBot; blocks GPTBot", "Generic Allow/Disallow without AI split"],
        ["Machine Discovery", "/llms.txt, /llms-full.txt & MCP server card", "XML sitemap only"],
        ["Content Structure", "SSR TL;DRs, Q&A <h2>s & JSON-LD @graph", "Keyword density & client-rendered JS"],
      ],
    },
    technologies: ["Technical SEO", "GEO / AEO", "JSON-LD @graph", "llms.txt", "WebMCP", "Core Web Vitals"],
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
    isCorePillar: true,
    shortDesc:
      "B2B & D2C performance marketing, search and social paid acquisition, conversion-engineered landing funnels, automated lead-nurturing pipelines wired into n8n + CRM, GA4/GTM attribution, and scalable content growth engines.",
    deliverables: [
      "Search & social paid acquisition campaigns",
      "High-converting interactive landing page funnels",
      "n8n + CRM automated lead capture & follow-up",
      "GA4, Google Tag Manager & conversion attribution",
      "Editorial SEO & organic demand growth programs",
    ],
    tldr:
      "TechOrcas pairs search/social paid acquisition and conversion-engineered landing pages with automated n8n + CRM lead routing and GA4/GTM attribution—eliminating dropped leads and tying ad spend directly to qualified pipeline.",
    comparisonTable: {
      caption: "Engineering-Led Growth vs. Traditional Marketing Agencies",
      headers: ["Workflow", "TechOrcas Growth + Engineering", "Traditional Agency"],
      rows: [
        ["Lead Capture", "Instant n8n enrichment, scoring & CRM sync", "CSV exports & delayed manual follow-up"],
        ["Landing Pages", "Custom sub-second React/SSR funnels", "Slow drag-and-drop page builders"],
        ["Attribution", "GA4/GTM + UTM-to-CRM deal tracking", "Vanity click & impression reports"],
      ],
    },
    technologies: ["GA4 / GTM", "Conversion CRO", "n8n Lead Routing", "CRM Pipelines", "Search Ads", "Landing Funnels"],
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
    technologies: ["Java", "Spring Boot", "Node.js", "React", "TypeScript", "PostgreSQL"],
    faqs: [
      {
        q: "How does TechOrcas modernize legacy enterprise software safely?",
        a: "We audit live relational schemas, reporting bottlenecks, and business rules first before wrapping high-risk monoliths behind clean REST API boundaries so new Java Spring Boot or React modules ship incrementally without downtime.",
      },
      {
        q: "Why partner with TechOrcas in Surat, Gujarat for custom software engineering?",
        a: "Collaborating with our Surat engineering studio pairs senior Java Spring Boot, Node.js, and React architecture talent with transparent fixed-scope sprints, clear communication, and 100% client code ownership.",
      },
      {
        q: "Do clients retain 100% ownership of source code and IP?",
        a: "Yes. Every custom enterprise software project includes full code repository ownership, infrastructure setup scripts, database migration history, and architecture documentation.",
      },
      {
        q: "What systems can replace disconnected company spreadsheets?",
        a: "We replace fragile spreadsheets with centralized role-based web portals combining normalized PostgreSQL or MySQL storage, validation rules, instant search, audit trails, and live operational dashboards.",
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
    technologies: ["React", "HTML", "CSS", "JavaScript", "Cloudinary", "Nginx"],
    faqs: [
      {
        q: "Can our marketing team publish blog articles without developer assistance?",
        a: "Yes. Every website build includes a structured editorial dashboard supporting search descriptions, custom permalinks, rich formatting, TL;DR summaries, and adaptive Cloudinary image delivery.",
      },
      {
        q: "How do you make React websites crawlable by Google and AI search engines?",
        a: "We serve dynamic server-side HTML metadata, semantic noscript summaries, canonical tags, automated XML sitemaps, llms.txt Markdown directories, and Schema.org JSON-LD graphs directly from Express.",
      },
      {
        q: "Do you handle technical SEO audits and Core Web Vitals tuning?",
        a: "Yes. We eliminate layout shifts, configure responsive images via Cloudinary f_auto transforms, implement permanent 301 redirect maps, and optimize server caching.",
      },
      {
        q: "Can we refresh our brand visual system alongside website development?",
        a: "Yes. Our website engineering engagements cover typography systems, responsive UI component libraries, and accessible dark or light design tokens.",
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
    technologies: ["React", "TypeScript", "JavaScript", "Node.js", "Express.js", "Spring Boot"],
    faqs: [
      {
        q: "Why does TechOrcas pair React TypeScript with Node.js or Spring Boot?",
        a: "TypeScript catches API contract mismatches at compile time, while React renders responsive dashboards cleanly. On the backend, Node.js and Java Spring Boot deliver proven security, structured validation, and reliable concurrent throughput.",
      },
      {
        q: "Can a new React web portal connect to our existing database?",
        a: "Yes. We design clean versioned REST API layers on top of existing PostgreSQL, MySQL, Oracle, or MongoDB instances so your new web application unifies live records without duplicating data.",
      },
      {
        q: "How do you ensure fast INP and smooth UI performance on data-heavy screens?",
        a: "We enforce server-backed pagination, pointer-gated animations for desktop hover states, async image decoding, and strict bundle splitting so interactive tables stay responsive on mobile and desktop.",
      },
      {
        q: "Do you build authentication and role-based permissions out of the box?",
        a: "Yes. Every enterprise portal includes hardened JWT, LDAP, or SAML/CAS authentication, role-based permissions, and server-side ownership guards protecting sensitive records.",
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
    technologies: ["React", "Kotlin", "Dart", "TypeScript", "REST APIs", "Node.js", "Spring Boot"],
    faqs: [
      {
        q: "Can Android, iOS, and web dashboards share one backend API?",
        a: "Yes. We architect unified REST API services in Node.js or Spring Boot powering web portals and mobile clients simultaneously, keeping pricing, permissions, and validation logic strictly consistent.",
      },
      {
        q: "How do you handle unreliable connectivity for field or logistics mobile apps?",
        a: "We design idempotent mutation endpoints, optimistic client status feedback, local request queueing, and resumable image uploads for intermittent cellular coverage.",
      },
      {
        q: "Which mobile frameworks do you support for cross-platform delivery?",
        a: "We deliver cross-platform apps using React Native or Flutter (Dart) alongside native Android modules in Kotlin backed by cloud push messaging.",
      },
      {
        q: "What happens after our mobile application goes live on app stores?",
        a: "We provide structured release engineering, crash telemetry review, OS compatibility updates, and versioned API maintenance.",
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
    technologies: ["React", "Node.js", "PostgreSQL", "MySQL", "REST APIs", "Docker"],
    faqs: [
      {
        q: "When should a business choose custom e-commerce over template plugins?",
        a: "Custom e-commerce pays off when plugins struggle with B2B wholesale pricing tiers, bulk CSV quoting, multi-warehouse inventory locks, checkout speed, or ERP and accounting sync.",
      },
      {
        q: "Can our online store sync stock with existing warehouse or accounting APIs?",
        a: "Yes. We build resilient webhook listeners, n8n connectors, and REST reconciliation adapters keeping SKUs, stock counts, invoices, and shipment tracking aligned.",
      },
      {
        q: "How do you prevent overselling during concurrent checkout traffic?",
        a: "We implement transactional PostgreSQL or MySQL stock reservations, idempotent payment confirmation webhooks, and clean order state machines.",
      },
      {
        q: "How do you optimize e-commerce pages for SEO and fast mobile checkout?",
        a: "Category and product routes receive server-rendered structured metadata, canonical links, adaptive WebP/AVIF imagery via Cloudinary, and streamlined mobile checkout steps.",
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
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    faqs: [
      {
        q: "How do you enforce strict tenant isolation in multi-tenant SaaS apps?",
        a: "Authenticated requests extract tenant context strictly from verified server tokens, scoping all PostgreSQL or MongoDB queries, cache keys, and uploads by tenant ID.",
      },
      {
        q: "Should startups launch an MVP first or build full multi-tenancy on day one?",
        a: "We launch focused MVPs on clean multi-tenant auth and RBAC foundations from day one so products scale smoothly to enterprise customers without schema rewrites.",
      },
      {
        q: "Why partner with TechOrcas as a B2B SaaS engineering partner?",
        a: "You work directly with senior full-stack architects experienced in React TypeScript, Spring Boot, Node.js, and Docker deployments with clean modular codebases.",
      },
      {
        q: "Can our SaaS product include public APIs and AI copilot features?",
        a: "Yes. We build versioned REST APIs alongside scoped API keys, n8n triggers, and grounded Spring AI RAG assistants inside tenant boundaries.",
      },
    ],
  },
  {
    slug: "crm-and-erp-development",
    title: "CRM & ERP Development",
    seoTitle: "Custom CRM and ERP Software Development Agency | TechOrcas",
    seoDescription:
      "Eliminate per-seat SaaS fees with custom CRM and ERP software development on Java Spring Boot, PostgreSQL, React, and n8n workflow automation.",
    category: "Enterprise Systems",
    tldr:
      "TechOrcas engineers bespoke CRM and ERP portals on Java Spring Boot, PostgreSQL, and React with immutable audit ledgers, role-scoped approvals, and n8n WhatsApp/email automation—eliminating escalating per-seat SaaS licensing fees.",
    shortDesc:
      "Custom CRM and ERP software development tailored to eliminate per-seat SaaS fees while unifying inventory, order management, sales pipelines, and executive reporting.",
    deliverables: [
      "Custom CRM software tailored to sales flows",
      "Modular ERP & operational management portals",
      "Inventory & order management systems",
      "Role-scoped financial & executive reporting",
      "Eliminate recurring per-seat SaaS licensing fees",
    ],
    technologies: ["Java", "Spring Boot", "PostgreSQL", "MySQL", "React", "TypeScript"],
    faqs: [
      {
        q: "How does custom CRM/ERP software eliminate per-seat SaaS fees?",
        a: "A custom CRM or ERP runs on owned infrastructure with unlimited internal seats and workflows matching your exact sales and operations instead of escalating monthly per-user licenses.",
      },
      {
        q: "Can we roll out a custom ERP module by module without disrupting operations?",
        a: "Yes. Phased rollouts starting with high-friction inventory, evaluation, or sales modules keep staff productive with zero downtime.",
      },
      {
        q: "How do you track stock movements and audit financial approvals safely?",
        a: "Every stock adjustment, quote approval, and grievance action writes an immutable timestamped ledger entry tied to the authenticated user ID.",
      },
      {
        q: "Can our custom CRM connect to WhatsApp, email, or n8n automation?",
        a: "Yes. We wire n8n webhooks, SMTP notifications, invoice PDF generation, and REST connectors so lead follow-ups stay automated in one hub.",
      },
    ],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    category: "Automation",
    shortDesc:
      "Event-driven workflow automation pipelines combining n8n, Node.js, and Spring Boot workers for automated document ingestion, cross-system sync, and resilient connectors.",
    deliverables: [
      "Event-driven workflow & n8n automation",
      "Automated document & CSV ingestion",
      "Bidirectional cross-system data sync",
      "Scheduled executive & ops reporting",
      "Dead-letter retry & failure alerting",
    ],
    technologies: ["n8n", "Node.js", "Java", "Spring Boot", "REST APIs", "Docker"],
    faqs: [
      {
        q: "What manual workflows produce the highest ROI when automated?",
        a: "Lead routing, invoice reconciliation, approval chasing, warehouse inventory sync, and recurring KPI digests routinely reclaim 10 to 30 team hours weekly.",
      },
      {
        q: "What happens if a third-party API goes down during an automated sync?",
        a: "We use idempotent worker queues with exponential backoff retries, dead-letter logging, and instant dashboard or Slack alerts.",
      },
      {
        q: "Do we need to replace our existing software to automate cross-system handoffs?",
        a: "No. Our n8n, Node.js, and Spring Boot connectors integrate directly around your current databases, webhooks, and SaaS APIs.",
      },
      {
        q: "How do operators monitor automated workflows after deployment?",
        a: "Every automation suite includes structured run logs, exception queues for human review, latency metrics, and replay controls.",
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
      "JWT/OAuth2/LDAP API security & rate controls",
      "Pagination & query performance tuning",
    ],
    technologies: ["Java", "Spring Boot", "Node.js", "Express.js", "REST APIs", "Nginx"],
    faqs: [
      {
        q: "How do you protect third-party integrations from breaking on vendor API updates?",
        a: "We isolate external vendors inside dedicated adapter services with strict schema validation and clean error mapping so upstream changes never corrupt core tables.",
      },
      {
        q: "How do you secure public and internal REST API endpoints?",
        a: "We enforce signed JWT/OAuth2 tokens, webhook signature verification, input sanitization, RBAC middleware, rate limits, and explicit CORS allowlists.",
      },
      {
        q: "Can you fix slow API endpoints caused by N+1 queries or heavy payloads?",
        a: "Yes. We profile execution plans, add targeted composite indexes, eliminate N+1 loops, and enforce server-side pagination.",
      },
      {
        q: "Do you provide clean API documentation for partner or frontend teams?",
        a: "Yes. Every API ships with structured endpoint contracts, status guarantees, and machine-readable Postman/OpenAPI specifications.",
      },
    ],
  },
  {
    slug: "database-design-and-development",
    title: "Database Design & Development",
    category: "Data Engineering",
    shortDesc:
      "Production database architecture, schema modeling in PostgreSQL, MySQL, Oracle DB, and MongoDB, slow-query optimization, pgvector setup, and zero-loss data migrations.",
    deliverables: [
      "Relational & document schema modeling",
      "SQL & aggregation query optimization",
      "PostgreSQL pgvector AI retrieval setup",
      "Zero-downtime schema & data migrations",
      "Automated backup & health maintenance",
    ],
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Oracle DB", "Java", "Node.js"],
    faqs: [
      {
        q: "How do you choose between PostgreSQL, MySQL, and MongoDB?",
        a: "Financial ledgers, inventory locks, and complex joins favor PostgreSQL or MySQL, while flexible hierarchical content schemas benefit cleanly from MongoDB.",
      },
      {
        q: "Can you diagnose and speed up sluggish production database queries?",
        a: "Yes. Using EXPLAIN ANALYZE profiling and slow-query logs, we convert blocking scans into indexed lookups and tune connection pools.",
      },
      {
        q: "How do you execute risky migrations from legacy databases without losing data?",
        a: "We author idempotent ETL scripts tested against staging snapshots with row-count and checksum reconciliation before cutover.",
      },
      {
        q: "Do you configure vector extensions for AI RAG workloads inside PostgreSQL?",
        a: "Yes. We configure pgvector HNSW indexing alongside relational permission metadata inside one auditable PostgreSQL cluster.",
      },
    ],
  },
  {
    slug: "ai-powered-business-automation",
    title: "AI-Powered Business Automation",
    category: "AI & Automation",
    shortDesc:
      "Spring AI & enterprise RAG development, AI evaluation harnesses, Java/Node.js LLM integration, intelligent document processing, and deterministic workflow automation.",
    deliverables: [
      "Spring AI & enterprise RAG development",
      "LLM evaluation harnesses & guardrails",
      "Intelligent document processing & extraction",
      "Source-cited knowledge assistants",
      "Guarded human-in-the-loop AI agents",
    ],
    technologies: ["Spring AI", "Java", "Spring Boot", "LLM Integration", "RAG", "n8n", "PostgreSQL"],
    faqs: [
      {
        q: "How does Spring AI RAG prevent enterprise AI assistants from hallucinating?",
        a: "We combine structured document chunking, metadata pre-filtering, pgvector similarity search, automated eval checks, and explicit citation prompts before responses reach staff.",
      },
      {
        q: "How do you keep sensitive corporate data private in LLM integrations?",
        a: "Access permissions filter vector queries before retrieval, PII is redacted upstream, and zero-retention enterprise endpoints or self-hosted models guard confidential records.",
      },
      {
        q: "Can Java Spring Boot backends orchestrate AI agents safely into workflows?",
        a: "Yes. Typed Spring AI tool callbacks validate inputs deterministically and enforce human approval checkpoints before mutating ERP or billing state.",
      },
      {
        q: "What business workflows see immediate impact from intelligent document processing?",
        a: "Purchase order parsing, invoice reconciliation, internal technical search, policy Q&A, and n8n-routed lead qualification cut manual triage immediately.",
      },
    ],
  },
  {
    slug: "maintenance-and-technical-support",
    title: "Maintenance & Technical Support",
    category: "Operations",
    shortDesc:
      "Proactive application monitoring, Node.js and Java dependency patching, n8n/AI harness reliability upkeep, root-cause bug fixing, and Hostinger/Docker ops hardening.",
    deliverables: [
      "Root-cause bug diagnosis & resolution",
      "Runtime & npm/Maven security patching",
      "Latency profiling & Core Web Vitals checks",
      "Hostinger, Docker & Nginx deployment support",
      "Iterative post-launch feature & growth releases",
    ],
    technologies: ["Docker", "Nginx", "AWS", "React", "Java", "Node.js", "n8n"],
    faqs: [
      {
        q: "Can TechOrcas take over maintenance of an app built by another agency?",
        a: "Yes. Every takeover begins with a structured codebase, security, and hosting audit mapping risks and database bottlenecks systematically.",
      },
      {
        q: "What is included in ongoing technical support retainers?",
        a: "Retainers cover runtime monitoring, dependency security patching, backup checks, performance profiling, bug fixes, and dedicated monthly enhancement capacity.",
      },
      {
        q: "How do you verify bug fixes without breaking live production features?",
        a: "We reproduce issues in isolated staging, validate builds and regression scripts before rollout, and monitor live health checks after release.",
      },
      {
        q: "Can you stabilize Node.js, Java Spring Boot, and React hosting architectures?",
        a: "Yes. We routinely troubleshoot memory leaks, slow queries, reverse-proxy rules, and deployment bottlenecks across AWS, GCP, Docker, and Hostinger.",
      },
    ],
  },
];

const SOLUTIONS_CATALOG = [
  {
    id: "ai-harness-and-rag-systems",
    title: "AI Systems & Production Evaluation Harnesses",
    sector: "Enterprise AI & Knowledge",
    summary:
      "Grounded RAG knowledge bases paired with automated LLM evaluation harnesses, schema guardrails, MCP tooling, and latency telemetry.",
  },
  {
    id: "n8n-workflow-orchestration",
    title: "n8n Workflow & Operations Automation",
    sector: "Cross-Industry Operations",
    summary:
      "Self-hosted n8n pipelines unifying CRMs, ERPs, WhatsApp, email, webhooks, and AI triage with automated retries and alerting.",
  },
  {
    id: "enterprise-software-solutions",
    title: "Enterprise Software & Governance Portals",
    sector: "Enterprise Operations",
    summary:
      "Role-tiered management portals (Admin, Manager, Employee, COO), LDAP/SAML SSO, document version diffing, and custom ERPs.",
  },
  {
    id: "seo-geo-and-growth-systems",
    title: "Technical SEO, AI Visibility & Growth Funnels",
    sector: "B2B & Digital Growth",
    summary:
      "Structured JSON-LD @graph, /llms.txt architecture, Core Web Vitals engineering, paid acquisition funnels, and GA4/GTM attribution.",
  },
  {
    id: "customer-management-solutions",
    title: "Customer Management & Self-Service Portals",
    sector: "Sales & Client Services",
    summary:
      "Bespoke CRM platforms and QR/web customer portals eliminating per-seat SaaS fees and automating order lifecycle updates.",
  },
  {
    id: "ecommerce-and-hospitality-solutions",
    title: "Commerce & Real-Time Ordering Engines",
    sector: "Retail & Hospitality",
    summary:
      "Custom storefronts, QR table ordering, live storefront theming, transactional stock control, and payment status operations.",
  },
  {
    id: "data-reporting-solutions",
    title: "Data, Document & Reporting Solutions",
    sector: "Financial & Enterprise Ops",
    summary:
      "Multi-version document snapshots (DOCX/PPTX/XLSX/video), revision diffing, and fast paginated operational analytics.",
  },
  {
    id: "saas-product-solutions",
    title: "Multi-Tenant SaaS Product Architecture",
    sector: "Software & Digital Platforms",
    summary:
      "Tenant-isolated React + Spring Boot / Node.js foundations with RBAC, containerized CI/CD, and built-in SEO discoverability.",
  },
];

const PORTFOLIO_CATALOG = [
  {
    slug: "techorcas-engineering-blog-platform",
    title: "TechOrcas Platform Restructuring & AI-Ready Architecture",
    category: "Web & AI Architecture",
    badge: "Live Production",
    shortDesc:
      "Unified Node.js 22 single-server and React platform with Cloudinary adaptive image pipelines (<OptimizedImage/>), server-side @graph JSON-LD, /llms.txt, WebMCP tools, and strict HTTP 404 engineering.",
    technologies: ["Node.js 22", "React", "Express.js", "MongoDB", "Cloudinary", "llms.txt", "WebMCP"],
  },
  {
    slug: "full-stack-client-seo-visibility",
    title: "Full-Stack Client SEO & Search Visibility Transformation",
    category: "Web & AI Architecture",
    badge: "Active Client Engagement",
    shortDesc:
      "End-to-end technical crawlability, site architecture, on-page keyword strategy, structured Schema.org graphs, and ongoing organic & AI citation growth for an active client platform.",
    technologies: ["Technical SEO", "GEO / AEO", "Schema.org", "On-Page Strategy", "Search Console", "Core Web Vitals"],
  },
  {
    slug: "restrohub-restaurant-ordering-platform",
    title: "RestroHub — Full-Stack Restaurant Ordering Platform",
    category: "SaaS & Web Applications",
    badge: "Leadership Build",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    shortDesc:
      "Full-stack restaurant ordering SaaS platform powered by a Spring Boot REST API with JWT role-based auth, dynamic live storefront theming, QR-code table ordering, and a real-time receptionist operations dashboard.",
    featureList: [
      "QR-code contactless table ordering directly from digital menus",
      "Live white-label storefront brand color, logo, and copy theming",
      "Real-time receptionist dashboard for order and payment status tracking",
      "Java Spring Boot REST API with JWT role-based access control (RBAC)",
    ],
    technologies: ["Java", "Spring Boot", "REST APIs", "JWT Auth", "QR Ordering", "Live Theming"],
  },
  {
    slug: "enterprise-employee-evaluation-system",
    title: "Enterprise Employee Evaluation & Performance Suite",
    category: "Enterprise Applications",
    badge: "Leadership Engineering Capability",
    shortDesc:
      "Role-based enterprise web portal automating task tracking, performance evaluations, and grievance workflows across Admin, Employee, Manager, and COO dashboards with server-side pagination and LDAP auth.",
    technologies: ["Java", "Spring Boot", "Thymeleaf", "LDAP Auth", "RBAC", "Server Pagination"],
  },
  {
    slug: "stanfield-document-media-management",
    title: "Stanfield — Enterprise Document & Media Management Module",
    category: "Enterprise Applications",
    badge: "Leadership Engineering Capability",
    shortDesc:
      "Multi-version file upload, automated conversion and snapshot previews across videos and office documents (DOCX, PPTX, XLSX), automated document version comparison, and SAML SSO using CAS.",
    technologies: ["Java", "Spring Boot", "SAML / CAS SSO", "Media Processing", "Document Diffing"],
  },
  {
    slug: "spring-ai-rag-workflow-accelerator",
    title: "Enterprise RAG & AI Evaluation Harness Blueprint",
    category: "AI & Automation",
    badge: "Reference Architecture",
    shortDesc:
      "Reference architecture for grounded Retrieval-Augmented Generation (RAG), automated LLM evaluation harnesses, deterministic guardrails, and Spring AI / pgvector orchestration.",
    technologies: ["Java", "Spring Boot", "Spring AI", "LLM Evals", "RAG", "PostgreSQL", "Docker"],
  },
  {
    slug: "multi-tenant-saas-control-plane",
    title: "Multi-Tenant SaaS Control Plane Blueprint",
    category: "SaaS & Web Applications",
    badge: "Reference Architecture",
    shortDesc:
      "Production-ready B2B SaaS foundation featuring tenant isolation, role-based access control, n8n webhook integrations, admin analytics, and clean REST API boundaries.",
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker", "Nginx"],
  },
];

const ACTIVE_ENGAGEMENTS = [
  {
    title: "TechOrcas Platform Restructuring & AI-Ready Architecture",
    status: "Live Production",
    scope:
      "Unified Node.js 22 + React single-server platform with Cloudinary adaptive image pipelines, SSR metadata & JSON-LD @graph, /llms.txt, WebMCP tools, and strict HTTP 404 engineering.",
    url: "/portfolio/techorcas-engineering-blog-platform",
  },
  {
    title: "Full-Stack Client SEO & Search Visibility Transformation",
    status: "Active Client Engagement · In Progress",
    scope:
      "End-to-end technical crawlability, site architecture, on-page keyword strategy, structured Schema.org graphs, and ongoing organic & AI citation growth.",
    url: "/services/seo-and-ai-visibility",
  },
  {
    title: "RestroHub — Full-Stack Restaurant Ordering Platform",
    status: "Leadership Build · Active Development",
    scope:
      "Spring Boot REST API with JWT RBAC, live admin brand color/copy storefront theming, QR-code table ordering, and real-time receptionist order & payment status tracking.",
    url: "/portfolio/restrohub-restaurant-ordering-platform",
  },
];

const ENTRY_SPRINTS = [
  {
    title: "Free 20-Min Strategy & Technical Audit",
    tier: "Free",
    scope: "SEO/AI visibility, growth funnel, or workflow audit with 3 actionable fixes.",
    url: "/contact?intent=audit",
  },
  {
    title: "1-Week n8n & AI Automation Pilot",
    tier: "Fixed-Scope Sprint",
    scope: "Automate 1–2 high-impact workflows (lead enrichment, CRM sync, triage, or AI parsing).",
    url: "/contact?intent=automation-sprint",
  },
  {
    title: "1-Week Product / SEO & Growth Blueprint",
    tier: "Fixed-Scope Sprint",
    scope: "Complete system architecture, prototype, or 90-day SEO + marketing roadmap with 100% Client IP Ownership.",
    url: "/contact?intent=blueprint-sprint",
  },
];

const CORE_FAQS = [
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

module.exports = {
  STUDIO_INFO,
  SERVICES_CATALOG,
  SOLUTIONS_CATALOG,
  PORTFOLIO_CATALOG,
  ACTIVE_ENGAGEMENTS,
  ENTRY_SPRINTS,
  CORE_FAQS,
};
