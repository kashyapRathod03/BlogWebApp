/**
 * Shared topic clusters connecting TechOrcas Engineering Insights blog articles,
 * core service pages, portfolio reference blueprints, and interactive tools.
 */

export const TOPIC_CLUSTERS = [
  {
    id: "ai-rag-automation",
    label: "AI, RAG & Enterprise Automation",
    keywords: [
      "ai",
      "rag",
      "spring ai",
      "llm",
      "agent",
      "mcp",
      "webmcp",
      "automation",
      "llms.txt",
      "geo",
      "aeo",
      "visibility",
      "retrieval",
    ],
    services: [
      {
        title: "AI-Powered Business Automation",
        to: "/services/ai-powered-business-automation",
        description: "Deterministic AI workflows, LLM integration, and Spring AI orchestration.",
      },
      {
        title: "Custom Software Development",
        to: "/services/custom-software-development",
        description: "Enterprise Java Spring Boot & full-stack internal systems.",
      },
    ],
    portfolio: {
      title: "Enterprise RAG & Workflow Orchestrator Blueprint",
      to: "/portfolio/spring-ai-rag-workflow-accelerator",
      description: "Source-grounded RAG pipelines on Java, Spring Boot, Spring AI, and PostgreSQL.",
    },
    tool: {
      title: "Free AI Visibility & GEO Checker",
      to: "/tools/ai-visibility-checker",
      description: "Audit llms.txt, robots.txt AI crawl signals, WebMCP, and JSON-LD in seconds.",
    },
  },
  {
    id: "react-nextjs-frontend",
    label: "React, TypeScript & Performance",
    keywords: [
      "react",
      "next.js",
      "nextjs",
      "typescript",
      "frontend",
      "ui",
      "ux",
      "core web vitals",
      "cwv",
      "lcp",
      "inp",
      "framer",
      "css",
      "javascript",
    ],
    services: [
      {
        title: "Web Application Development",
        to: "/services/web-application-development",
        description: "Responsive React & TypeScript portals engineered for Core Web Vitals.",
      },
      {
        title: "Website & Brand Performance Engineering",
        to: "/services/website-development",
        description: "SEO-friendly corporate platforms, landing pages, and brand-aligned UX.",
      },
    ],
    portfolio: {
      title: "TechOrcas Engineering Blog & Publishing Platform",
      to: "/portfolio/techorcas-engineering-blog-platform",
      description: "Unified Node.js + React publishing platform with Cloudinary adaptive delivery.",
    },
    tool: {
      title: "Free AI Visibility & GEO Checker",
      to: "/tools/ai-visibility-checker",
      description: "Verify SSR metadata, canonical URLs, and schema completeness on production apps.",
    },
  },
  {
    id: "node-java-apis-saas",
    label: "Node.js, Spring Boot, APIs & SaaS",
    keywords: [
      "node",
      "nodejs",
      "express",
      "java",
      "spring boot",
      "saas",
      "api",
      "mongodb",
      "postgres",
      "postgresql",
      "microservices",
      "architecture",
      "backend",
      "docker",
      "nginx",
      "hostinger",
    ],
    services: [
      {
        title: "SaaS Product Development",
        to: "/services/saas-product-development",
        description: "Multi-tenant SaaS control planes with clean REST APIs and RBAC.",
      },
      {
        title: "API Development & Integration",
        to: "/services/api-development-and-integration",
        description: "High-reliability REST APIs, webhooks, and third-party system integrations.",
      },
    ],
    portfolio: {
      title: "Multi-Tenant SaaS Control Plane Blueprint",
      to: "/portfolio/multi-tenant-saas-control-plane",
      description: "Tenant isolation, RBAC middleware, Bento dashboards, and Docker/Nginx setup.",
    },
    tool: {
      title: "Free AI Visibility & GEO Checker",
      to: "/tools/ai-visibility-checker",
      description: "Inspect API catalog readiness, strict 404 responses, and single-server SEO headers.",
    },
  },
  {
    id: "mobile-ecommerce-cloud",
    label: "Mobile Apps, E-Commerce & Cloud Modernization",
    keywords: [
      "mobile",
      "flutter",
      "react native",
      "ios",
      "android",
      "ecommerce",
      "e-commerce",
      "cloud",
      "devops",
      "ci/cd",
      "aws",
      "cloudinary",
    ],
    services: [
      {
        title: "Mobile Application Development",
        to: "/services/mobile-application-development",
        description: "Cross-platform Android and iOS mobile apps connected to cloud APIs.",
      },
      {
        title: "Cloud & DevOps Modernization",
        to: "/services/cloud-and-devops-engineering",
        description: "Dockerized delivery, automated CI/CD pipelines, and reverse-proxy hardening.",
      },
    ],
    portfolio: {
      title: "Unified E-Commerce Storefront & Inventory Engine",
      to: "/portfolio/unified-ecommerce-storefront-engine",
      description: "Real-time catalog, transactional checkout, and warehouse synchronization.",
    },
    tool: {
      title: "Free AI Visibility & GEO Checker",
      to: "/tools/ai-visibility-checker",
      description: "Check structured Product/Organization schema and crawlability across routes.",
    },
  },
];

/**
 * Resolve the highest-scoring topic cluster for an article, service, or project.
 */
export function resolveTopicCluster({ title = "", category = "", labels = [], slug = "" } = {}) {
  const haystack = [
    title,
    category,
    slug,
    ...(Array.isArray(labels) ? labels : []),
  ]
    .join(" ")
    .toLowerCase();

  let bestCluster = TOPIC_CLUSTERS[0];
  let bestScore = -1;

  for (const cluster of TOPIC_CLUSTERS) {
    let score = 0;
    for (const kw of cluster.keywords) {
      if (haystack.includes(kw)) {
        score += kw.includes(" ") ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCluster = cluster;
    }
  }

  return bestCluster;
}

export function getClusterForServiceSlug(serviceSlug = "") {
  const exact = TOPIC_CLUSTERS.find((cluster) =>
    cluster.services.some((svc) => svc.to.endsWith(`/${serviceSlug}`))
  );
  if (exact) return exact;
  return resolveTopicCluster({ slug: serviceSlug });
}
