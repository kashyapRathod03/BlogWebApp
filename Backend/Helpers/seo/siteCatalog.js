const STUDIO_INFO = {
  name: "TechOrcas",
  legalName: "TechOrcas Engineering Studio",
  tagline: "Building Intelligent Digital Solutions for a Smarter Future",
  description:
    "TechOrcas is a custom software engineering studio and technical publication delivering React and TypeScript web apps, Java Spring Boot microservices, Spring AI RAG systems, Node.js single-server platforms, and AI search optimization.",
  email: "partners@techorcas.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "SG Highway",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380054",
    addressCountry: "IN",
  },
  addressLabel: "SG Highway, Ahmedabad, Gujarat 380054, IN",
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
      "Enterprise applications, internal tools, custom workflows, and legacy application modernization built for reliability.",
    deliverables: [
      "Enterprise applications",
      "Business management systems",
      "Custom workflows",
      "Internal business tools",
      "Legacy application modernization",
    ],
    technologies: ["Java", "Spring Boot", "Node.js", "React", "TypeScript", "PostgreSQL"],
    faqs: [
      {
        q: "How do you approach modernizing an existing legacy application?",
        a: "We audit data schemas and critical workflows first, introduce clean API boundaries around core capabilities, and migrate modules incrementally to reduce operational risk.",
      },
      {
        q: "Do we retain full ownership of the source code and architecture?",
        a: "Yes. Every custom engagement delivers full repository access, clean documentation, and zero vendor lock-in.",
      },
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    category: "Digital Presence",
    shortDesc:
      "High-performance corporate websites, landing pages, and CMS-powered platforms designed for technical credibility.",
    deliverables: [
      "Corporate websites",
      "Business websites",
      "Landing pages",
      "CMS-powered websites",
      "Performance optimization",
    ],
    technologies: ["React", "HTML", "CSS", "JavaScript", "Nginx"],
    faqs: [
      {
        q: "Can our team publish blog posts and product updates without developer help?",
        a: "Yes. We build intuitive editorial dashboards and structured CMS workflows tailored to your content format.",
      },
    ],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    category: "Product Engineering",
    shortDesc:
      "Custom web applications, SaaS platforms, enterprise dashboards, customer portals, and admin panels.",
    deliverables: [
      "Custom web applications",
      "SaaS platforms",
      "Enterprise dashboards",
      "Customer portals",
      "Admin panels",
    ],
    technologies: ["React", "TypeScript", "JavaScript", "Node.js", "Express.js", "Spring Boot"],
    faqs: [
      {
        q: "Can you integrate a new web portal with our existing backend database?",
        a: "Yes. We build clean REST API layers over PostgreSQL, MySQL, MongoDB, or existing enterprise services.",
      },
    ],
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    category: "Mobile Engineering",
    shortDesc:
      "Android, iOS, and cross-platform business applications seamlessly connected to your backend APIs.",
    deliverables: [
      "Android applications",
      "iOS applications",
      "Cross-platform development",
      "Business applications",
      "API-connected mobile solutions",
    ],
    technologies: ["React", "JavaScript", "TypeScript", "REST APIs", "Node.js", "Spring Boot"],
    faqs: [
      {
        q: "Do mobile apps share the same backend as our web platform?",
        a: "Yes. We design unified REST APIs that serve web, Android, and iOS clients cleanly.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    category: "Commerce",
    shortDesc:
      "Custom online stores with product management, payment integrations, inventory systems, and order workflows.",
    deliverables: [
      "Custom online stores",
      "Product management",
      "Payment integrations",
      "Inventory systems",
      "Order management",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "MySQL", "REST APIs", "Docker"],
    faqs: [
      {
        q: "Can our storefront integrate with existing accounting or warehouse tools?",
        a: "Yes. We build webhook and REST API connectors to keep orders, invoices, and stock synchronized.",
      },
    ],
  },
  {
    slug: "saas-product-development",
    title: "SaaS Product Development",
    category: "Product Engineering",
    shortDesc:
      "Multi-tenant SaaS architectures with subscription workflows, authentication, authorization, and cloud deployment.",
    deliverables: [
      "SaaS architecture",
      "Multi-tenant applications",
      "Subscription management",
      "Authentication and authorization",
      "Cloud deployment",
    ],
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    faqs: [
      {
        q: "Should we start with an MVP or full multi-tenant architecture?",
        a: "We design lean MVPs on clean multi-tenant foundations so you can ship quickly without rewriting core auth and data models later.",
      },
    ],
  },
  {
    slug: "crm-and-erp-development",
    title: "CRM & ERP Development",
    category: "Enterprise Systems",
    shortDesc:
      "Custom CRM and ERP platforms unifying inventory, sales pipelines, operations, and business reporting.",
    deliverables: [
      "Custom CRM",
      "ERP solutions",
      "Inventory management",
      "Sales management",
      "Business reporting",
    ],
    technologies: ["Java", "Spring Boot", "PostgreSQL", "MySQL", "React", "TypeScript"],
    faqs: [
      {
        q: "Can we roll out a custom ERP module by module?",
        a: "Yes. Phased rollouts—starting with your highest-friction module like inventory or sales—keep operations running smoothly.",
      },
    ],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    category: "Automation",
    shortDesc:
      "Automated workflows, document processing, cross-system data sync, reporting pipelines, and third-party connectors.",
    deliverables: [
      "Workflow automation",
      "Document processing",
      "Data synchronization",
      "Reporting automation",
      "Third-party integrations",
    ],
    technologies: ["Node.js", "Java", "Spring Boot", "Workflow Automation", "REST APIs", "Docker"],
    faqs: [
      {
        q: "What happens when an external API fails during an automated sync?",
        a: "We build idempotent retries, dead-letter queues, and clear status alerts so no records are silently dropped.",
      },
    ],
  },
  {
    slug: "api-development-and-integration",
    title: "API Development & Integration",
    category: "Core Engineering",
    shortDesc:
      "Secure, high-throughput REST APIs and third-party system integrations with clean contracts and observability.",
    deliverables: [
      "REST API development",
      "Third-party integrations",
      "System-to-system communication",
      "API security",
      "API performance optimization",
    ],
    technologies: ["Java", "Spring Boot", "Node.js", "Express.js", "REST APIs", "Nginx"],
    faqs: [
      {
        q: "Can you integrate our platform with external payment, CRM, or logistics APIs?",
        a: "Yes. We build clean integration adapters with webhook verification and resilient error handling.",
      },
    ],
  },
  {
    slug: "database-design-and-development",
    title: "Database Design & Development",
    category: "Data Engineering",
    shortDesc:
      "Database architecture, relational and document modeling, query optimization, migrations, and maintenance.",
    deliverables: [
      "Database architecture",
      "Data modeling",
      "Query optimization",
      "Data migration",
      "Database maintenance",
    ],
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Java", "Node.js"],
    faqs: [
      {
        q: "How do you decide between PostgreSQL, MySQL, and MongoDB?",
        a: "We match the engine to your data shape—relational integrity and complex joins favor PostgreSQL/MySQL, while flexible hierarchical documents fit MongoDB.",
      },
    ],
  },
  {
    slug: "ai-powered-business-automation",
    title: "AI-Powered Business Automation",
    category: "AI & Automation",
    shortDesc:
      "AI agents, LLM integrations, RAG knowledge systems, intelligent document processing, and workflow automation.",
    deliverables: [
      "AI agents",
      "LLM integrations",
      "RAG-based applications",
      "Intelligent document processing",
      "AI-powered customer support",
      "Business workflow automation",
    ],
    technologies: ["Spring AI", "LLM Integration", "RAG", "AI Agents", "Workflow Automation", "Java"],
    faqs: [
      {
        q: "How do you prevent AI assistants from fabricating answers?",
        a: "We pair RAG retrieval with strict source grounding, citation requirements, and deterministic validation before actions execute.",
      },
    ],
  },
  {
    slug: "maintenance-and-technical-support",
    title: "Maintenance & Technical Support",
    category: "Operations",
    shortDesc:
      "Ongoing bug resolution, application monitoring, performance tuning, security updates, and iterative enhancements.",
    deliverables: [
      "Bug fixing",
      "Application monitoring",
      "Performance optimization",
      "Security updates",
      "Continuous improvements",
    ],
    technologies: ["Docker", "Nginx", "Git", "React", "Java", "Node.js"],
    faqs: [
      {
        q: "Can TechOrcas maintain software originally built by another team?",
        a: "Yes. We begin with a structured codebase and infrastructure audit to map risks before taking over maintenance.",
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
      "Unified single-server Node.js and React publishing platform with Cloudinary adaptive image delivery, AI-ready SEO, llms.txt, WebMCP tools, and strict HTTP 404 handling.",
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
    q: "What services does TechOrcas provide?",
    a: "TechOrcas provides custom software development, AI-powered business automation (RAG systems and AI agents), web and mobile application engineering, SaaS product architecture, CRM/ERP systems, and API integrations.",
  },
  {
    q: "What technology stack does TechOrcas specialize in?",
    a: "TechOrcas engineers build with React, TypeScript, JavaScript, Java, Spring Boot, Spring AI, Node.js, Express.js, PostgreSQL, MySQL, MongoDB, Docker, and Nginx.",
  },
  {
    q: "How can we contact TechOrcas to discuss a project?",
    a: "You can reach the engineering team directly at partners@techorcas.com or submit project details via https://techorcas.com/contact.",
  },
];

module.exports = {
  STUDIO_INFO,
  SERVICES_CATALOG,
  SOLUTIONS_CATALOG,
  PORTFOLIO_CATALOG,
  CORE_FAQS,
};
