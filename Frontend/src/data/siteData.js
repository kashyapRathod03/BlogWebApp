export const TRUST_LABELS = [
  "Custom Software Engineering",
  "AI-Powered Solutions",
  "Web & Mobile Development",
  "Business Automation",
  "API & System Integration",
];

export const HOME_SERVICES_BENTO = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    description:
      "Tailored enterprise applications, internal operations platforms, and legacy system modernization engineered around your exact business rules.",
    size: "wide",
    accent: "teal",
    icon: "cpu",
  },
  {
    slug: "ai-powered-business-automation",
    title: "AI-Powered Business Automation",
    description:
      "Production-grade AI agents, RAG pipelines, LLM integrations, and intelligent document workflows that remove manual operational bottlenecks.",
    size: "wide",
    accent: "purple",
    icon: "sparkles",
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    description:
      "Fast, resilient React web applications, customer portals, and real-time operational dashboards built for clarity and scale.",
    size: "standard",
    accent: "teal",
    icon: "globe",
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    description:
      "Android, iOS, and cross-platform mobile apps tightly connected to secure backend APIs and enterprise data.",
    size: "standard",
    accent: "teal",
    icon: "smartphone",
  },
  {
    slug: "saas-product-development",
    title: "SaaS Product Development",
    description:
      "Multi-tenant SaaS architectures with role-based access control, billing foundations, and automated cloud deployment.",
    size: "standard",
    accent: "purple",
    icon: "layers",
  },
  {
    slug: "api-development-and-integration",
    title: "API Development & Integration",
    description:
      "Clean, versioned REST APIs and reliable system-to-system integrations connecting your core platforms without brittle glue code.",
    size: "standard",
    accent: "teal",
    icon: "link",
  },
];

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
    title: "TechOrcas Engineering Blog & Publishing Platform",
    category: "Web Development",
    badge: "Live Platform",
    shortDesc:
      "Unified Node.js 22 single-server and React publishing platform powered by Cloudinary cloud storage (multer.memoryStorage()), <OptimizedImage/> adaptive delivery, llms.txt, WebMCP tools, and strict HTTP 404s.",
    overview:
      "Built on React, Express.js, Node.js 22, MongoDB Atlas, and Cloudinary CDN for Hostinger single-server deployment, this platform enables engineering teams to publish GEO-structured technical articles with blur-up adaptive imagery, dynamic JSON-LD, and strict route integrity.",
    challenge:
      "Technical publications must balance distraction-free dark-navy reading ergonomics and rich media speed with full HTML SSR crawls, AI citation discovery, and strict HTTP status accuracy.",
    solution:
      "Engineered a single-server Express.js architecture serving pre-rendered SEO metadata, Cloudinary cloud storage via multer.memoryStorage() with progressive <OptimizedImage/> delivery, JWT editorial security, llms.txt/MCP discovery, and an accessible React reading interface.",
    functionalities: [
      "Node.js 22 single-server Hostinger architecture with strict 301 canonicals and 404s",
      "Cloudinary cloud storage (multer.memoryStorage()) + <OptimizedImage/> adaptive delivery",
      "AI-ready SEO with llms.txt, llms-full.txt, JSON-LD @graph, and WebMCP tooling",
      "JWT-authenticated authoring, editing, TL;DR takeaways, and profile management",
      "Auto-generated Table of Contents, reading list bookmarks, and code snippets",
    ],
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Cloudinary", "WebMCP", "REST APIs"],
    liveUrl: "/blog",
    repoUrl: "https://github.com/kashyapRathod03/BlogWebApp",
  },
  {
    slug: "spring-ai-rag-workflow-accelerator",
    title: "Enterprise RAG & Workflow Orchestrator Blueprint",
    category: "AI & Automation",
    badge: "Reference Architecture",
    shortDesc:
      "Reference architecture for grounded Retrieval-Augmented Generation (RAG) and deterministic business workflow automation built on Java, Spring Boot, and Spring AI.",
    overview:
      "A modular engineering blueprint demonstrating how enterprise teams can connect internal documentation and relational data to LLMs with strict citations and approval guardrails.",
    challenge:
      "Organizations adopting LLMs often struggle with unverified outputs, missing audit trails, and disconnected manual triggers across legacy systems.",
    solution:
      "Structured a Spring AI orchestration service paired with PostgreSQL storage, document chunk indexing, and REST endpoints that keep human reviewers in control of critical workflow actions.",
    functionalities: [
      "Source-grounded document ingestion and retrieval pipelines",
      "Structured JSON extraction for downstream enterprise workflows",
      "Audit logging of prompts, retrieved context, and tool executions",
      "Containerized deployment blueprint using Docker and Nginx",
    ],
    technologies: ["Java", "Spring Boot", "Spring AI", "RAG", "LLM Integration", "PostgreSQL", "Docker"],
  },
  {
    slug: "multi-tenant-saas-control-plane",
    title: "Multi-Tenant SaaS Control Plane Blueprint",
    category: "SaaS Products",
    badge: "Reference Architecture",
    shortDesc:
      "Production-ready SaaS foundation featuring tenant isolation, role-based access control, admin analytics, and clean REST API boundaries.",
    overview:
      "Designed to accelerate B2B SaaS launches by establishing clean separation between tenant data, authentication middleware, and modular React dashboards.",
    challenge:
      "SaaS teams frequently lose months rebuilding authentication, role permissions, pagination, and tenant-scoped queries from scratch.",
    solution:
      "Combined a TypeScript-ready React dashboard shell with a layered backend API supporting strict tenant context enforcement and containerized local/cloud parity.",
    functionalities: [
      "Tenant-scoped authorization middleware and role management",
      "Modular dashboard layout with Bento metric and operational cards",
      "Centralized error handling and consistent API response contracts",
      "Docker Compose and Nginx reverse-proxy configuration",
    ],
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker", "Nginx"],
  },
  {
    slug: "unified-operations-erp-portal",
    title: "Unified Operations & Inventory Portal Architecture",
    category: "Enterprise Applications",
    badge: "Reference Architecture",
    shortDesc:
      "Custom internal operations portal blueprint connecting order management, inventory ledgers, and cross-system REST API synchronization.",
    overview:
      "An internal web application architecture crafted for operations teams managing multi-stage approvals, stock movements, and automated status reporting.",
    challenge:
      "Manual reconciliation between inventory spreadsheets, customer portals, and accounting exports creates delays and stock discrepancies.",
    solution:
      "Built around normalized relational data modeling, atomic inventory mutations, and background sync adapters for third-party APIs.",
    functionalities: [
      "Atomic stock and order state transitions with audit history",
      "Searchable operations table with role-based permissions",
      "Automated exception reporting and scheduled synchronization",
      "Responsive interface usable on desktop and warehouse tablets",
    ],
    technologies: ["React", "JavaScript", "Node.js", "MySQL", "REST APIs", "Workflow Automation"],
  },
  {
    slug: "field-operations-mobile-api-suite",
    title: "API-Connected Field Operations Mobile Suite",
    category: "Mobile Applications",
    badge: "Reference Architecture",
    shortDesc:
      "Cross-platform mobile client architecture backed by resilient REST APIs for field inspections, status updates, and real-time operational sync.",
    overview:
      "Demonstrates how mobile field applications share unified validation, authentication, and reporting pipelines with web-based management consoles.",
    challenge:
      "Field teams often rely on paper forms or disconnected messaging apps, leaving headquarters without timely operational data.",
    solution:
      "Paired a mobile-first client workflow with token-secured REST endpoints, image upload pipelines, and real-time admin status views.",
    functionalities: [
      "Unified JWT authentication across mobile and web portals",
      "Structured field checklists and media attachment uploads",
      "Consistent REST API contract with optimistic UI feedback",
      "Centralized admin review and export workflow",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
];

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Web Development",
  "Enterprise Applications",
  "AI & Automation",
  "SaaS Products",
  "Mobile Applications",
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
