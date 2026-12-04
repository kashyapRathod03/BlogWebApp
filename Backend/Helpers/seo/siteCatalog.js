const STUDIO_INFO = {
  name: "TechOrcas",
  legalName: "TechOrcas Engineering Studio",
  tagline: "Turning Ideas into Impactful Digital Experiences",
  description:
    "TechOrcas is a custom AI software development company and technical publication in Surat, Gujarat, India delivering React & TypeScript web apps, Java Spring Boot microservices, Spring AI RAG systems, Node.js single-server platforms, and AI visibility engineering.",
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
    "https://github.com/kashyapRathod03/BlogWebApp",
    "https://www.linkedin.com/company/techorcas",
    "https://x.com/techorcas",
  ],
};

const SERVICES_CATALOG = [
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
    technologies: ["React", "HTML", "CSS", "JavaScript", "Cloudinary", "Nginx"],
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
    technologies: ["React", "TypeScript", "JavaScript", "Node.js", "Express.js", "Spring Boot"],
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
    technologies: ["React", "Kotlin", "Dart", "TypeScript", "REST APIs", "Node.js", "Spring Boot"],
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
    technologies: ["React", "Node.js", "PostgreSQL", "MySQL", "REST APIs", "Docker"],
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
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker"],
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
    technologies: ["Java", "Spring Boot", "PostgreSQL", "MySQL", "React", "TypeScript"],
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
    technologies: ["Node.js", "Java", "Spring Boot", "Workflow Automation", "REST APIs", "Docker"],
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
    technologies: ["Java", "Spring Boot", "Node.js", "Express.js", "REST APIs", "Nginx"],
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
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Oracle DB", "Java", "Node.js"],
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
    technologies: ["Spring AI", "Java", "Spring Boot", "LLM Integration", "RAG", "PostgreSQL"],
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
    technologies: ["Docker", "Nginx", "AWS", "Git", "React", "Java", "Node.js"],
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

const SOLUTIONS_CATALOG = [
  {
    id: "business-process-automation",
    title: "Business Process Automation",
    sector: "Cross-Industry Operations",
    summary:
      "Event-driven automation pipelines and intelligent document workflows that validate, route, and sync operational data automatically.",
  },
  {
    id: "enterprise-software-solutions",
    title: "Enterprise Software Solutions",
    sector: "Enterprise Operations",
    summary:
      "Custom internal management systems and unified web portals engineered around exact governance, permissions, and reporting rules.",
  },
  {
    id: "ai-powered-business-solutions",
    title: "AI-Powered Business Solutions",
    sector: "Knowledge & Support",
    summary:
      "Grounded RAG knowledge bases, intelligent document extraction, and guarded AI agents embedded directly in business tools.",
  },
  {
    id: "customer-management-solutions",
    title: "Customer Management Solutions",
    sector: "Sales & Client Services",
    summary:
      "Bespoke CRM platforms and client self-service portals synchronizing communications, contracts, and account health.",
  },
  {
    id: "inventory-operations-management",
    title: "Inventory & Operations Management",
    sector: "Logistics & Manufacturing",
    summary:
      "Real-time inventory ledgers, barcode/API-ready tracking workflows, and automated reorder threshold alerts.",
  },
  {
    id: "ecommerce-solutions",
    title: "E-commerce Solutions",
    sector: "Retail & E-commerce",
    summary:
      "Custom React storefronts backed by transactional order, catalog, payment, and inventory services.",
  },
  {
    id: "data-reporting-solutions",
    title: "Data & Reporting Solutions",
    sector: "Financial & Real Estate Operations",
    summary:
      "Automated data aggregation pipelines and role-scoped analytics dashboards powered by tuned SQL and document queries.",
  },
  {
    id: "saas-product-solutions",
    title: "SaaS Product Solutions",
    sector: "Education & Digital Platforms",
    summary:
      "End-to-end SaaS architecture combining React interfaces, secure REST backends, multi-tenant data models, and Dockerized ops.",
  },
];

const PORTFOLIO_CATALOG = [
  {
    slug: "techorcas-engineering-blog-platform",
    title: "TechOrcas Engineering Blog & Publishing Platform",
    category: "Web Development",
    badge: "Live Platform",
    shortDesc:
      "Unified Node.js 22 single-server and React publishing platform with Cloudinary cloud storage (multer.memoryStorage()), adaptive <OptimizedImage/> delivery, llms.txt, WebMCP tools, and strict 404s.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Cloudinary", "llms.txt", "WebMCP"],
  },
  {
    slug: "spring-ai-rag-workflow-accelerator",
    title: "Enterprise RAG & Workflow Orchestrator Blueprint",
    category: "AI & Automation",
    badge: "Reference Architecture",
    shortDesc:
      "Reference architecture for grounded Retrieval-Augmented Generation (RAG) and deterministic business workflow automation built on Java, Spring Boot, and Spring AI.",
    technologies: ["Java", "Spring Boot", "Spring AI", "RAG", "LLM Integration", "PostgreSQL", "Docker"],
  },
  {
    slug: "multi-tenant-saas-control-plane",
    title: "Multi-Tenant SaaS Control Plane Blueprint",
    category: "SaaS Products",
    badge: "Reference Architecture",
    shortDesc:
      "Production-ready SaaS foundation featuring tenant isolation, role-based access control, admin analytics, and clean REST API boundaries.",
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker", "Nginx"],
  },
  {
    slug: "unified-operations-erp-portal",
    title: "Unified Operations & Inventory Portal Architecture",
    category: "Enterprise Applications",
    badge: "Reference Architecture",
    shortDesc:
      "Custom internal operations portal blueprint connecting order management, inventory ledgers, and cross-system REST API synchronization.",
    technologies: ["React", "JavaScript", "Node.js", "MySQL", "REST APIs", "Workflow Automation"],
  },
  {
    slug: "field-operations-mobile-api-suite",
    title: "API-Connected Field Operations Mobile Suite",
    category: "Mobile Applications",
    badge: "Reference Architecture",
    shortDesc:
      "Cross-platform mobile client architecture backed by resilient REST APIs for field inspections, status updates, and real-time operational sync.",
    technologies: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
];

const CORE_FAQS = [
  {
    q: "What technology stack does TechOrcas specialize in?",
    a: "TechOrcas engineers build with React, TypeScript, Angular, Vue.js, Java, Spring Boot, Spring AI RAG pipelines, Node.js, Express.js, PostgreSQL, MySQL, MongoDB, Docker, Kubernetes, and AWS/GCP infrastructure.",
  },
  {
    q: "What engagement models do you offer for startups and enterprises?",
    a: "We offer fixed-scope milestone projects for validated MVPs and architectural builds, alongside dedicated monthly engineering retainers for continuous product delivery, AI automation rollouts, and technical maintenance.",
  },
  {
    q: "How quickly can TechOrcas launch a production-ready MVP?",
    a: "Focused B2B SaaS, internal operations portals, and Spring AI workflow MVPs typically launch in 4 to 8 weeks, starting with domain modeling and API contracts so early releases scale smoothly without rewrites.",
  },
  {
    q: "Why build a custom CRM or ERP instead of paying per-seat SaaS fees?",
    a: "Custom CRM and ERP platforms eliminate compounding per-user monthly licensing costs while automating your exact quoting, approval, inventory, and reporting workflows inside one owned, extensible system.",
  },
  {
    q: "How does TechOrcas protect private business data in AI and RAG systems?",
    a: "We enforce user-level permission filtering prior to vector retrieval, redact sensitive PII, use zero-retention enterprise LLM endpoints or self-hosted models, and log every prompt and cited source.",
  },
];

module.exports = {
  STUDIO_INFO,
  SERVICES_CATALOG,
  SOLUTIONS_CATALOG,
  PORTFOLIO_CATALOG,
  CORE_FAQS,
};
