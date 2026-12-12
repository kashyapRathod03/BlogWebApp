const express = require("express");
const mongoose = require("mongoose");
const Story = require("../Models/story");
const {
  getBaseUrl,
  stripHtml,
  getCleanExcerpt,
} = require("../Helpers/seo/seoHtmlHelper");
const {
  STUDIO_INFO,
  SERVICES_CATALOG,
  SOLUTIONS_CATALOG,
  PORTFOLIO_CATALOG,
  ACTIVE_ENGAGEMENTS,
  ENTRY_SPRINTS,
} = require("../Helpers/seo/siteCatalog");
const { getIndexNowKey } = require("../Helpers/seo/indexNowConfig");

const router = express.Router();

const escapeXml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const formatLastMod = (dateValue) => {
  const date = dateValue ? new Date(dateValue) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().split("T")[0];
  }
  return date.toISOString().split("T")[0];
};

const sanitizeMarkdownLinkText = (str = "") =>
  String(str)
    .replace(/[\r\n]+/g, " ")
    .replace(/\[/g, "\\[")
    .replace(/\]/g, "\\]")
    .trim();

const STATIC_ROUTES = [
  { path: "/", changefreq: "daily", priority: "1.0", title: "Home", desc: "TechOrcas engineering studio overview, core capabilities, and latest insights." },
  { path: "/services", changefreq: "weekly", priority: "0.9", title: "Services", desc: "6 core practices and 18 engineering services covering AI systems, eval harnesses, n8n, React/Node.js, Spring Boot, and GEO/SEO." },
  { path: "/solutions", changefreq: "weekly", priority: "0.9", title: "Solutions", desc: "Enterprise management systems, AI RAG assistants, workflow automation, and SaaS platforms." },
  { path: "/portfolio", changefreq: "weekly", priority: "0.8", title: "Portfolio", desc: "Production platforms and reference architectures engineered by TechOrcas." },
  { path: "/tools", changefreq: "weekly", priority: "0.8", title: "Developer Tools", desc: "Free engineering calculators and AI search visibility readiness tools built by TechOrcas." },
  { path: "/tools/ai-visibility-checker", changefreq: "weekly", priority: "0.9", title: "AI Visibility & llms.txt Readiness Checker", desc: "Free interactive tool to audit robots.txt, llms.txt, JSON-LD, and MCP discovery signals." },
  { path: "/blog", changefreq: "daily", priority: "0.9", title: "Blog", desc: "Technical engineering articles, Spring AI guides, Node.js deployment, and AEO/GEO notes." },
  { path: "/about", changefreq: "monthly", priority: "0.7", title: "About", desc: "About TechOrcas engineering mission, values, E-E-A-T credentials, and tech stack." },
  { path: "/contact", changefreq: "monthly", priority: "0.8", title: "Contact", desc: "Start a custom software or AI automation project (partners@techorcas.com)." },
  { path: "/privacy", changefreq: "yearly", priority: "0.3", title: "Privacy Policy", desc: "TechOrcas privacy policy and data handling practices." },
  { path: "/terms", changefreq: "yearly", priority: "0.3", title: "Terms & Conditions", desc: "TechOrcas terms of service." },
];

router.get("/robots.txt", (req, res) => {
  const baseUrl = getBaseUrl();
  const robotsTxt = [
    "# TechOrcas Search & AI Retrieval Policy",
    "# Search indexing and real-time AI citation/retrieval are permitted.",
    "# Bulk AI model training crawlers are disallowed in alignment with Content-Signal: ai-train=no.",
    "User-agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /login",
    "Disallow: /register",
    "Disallow: /forgotpassword",
    "Disallow: /resetpassword",
    "Disallow: /profile",
    "Disallow: /edit_profile",
    "Disallow: /change_password",
    "Disallow: /readlist",
    "Disallow: /addstory",
    "Disallow: /my-stories",
    "Disallow: /my-blogs",
    "Disallow: /story/",
    "Disallow: /dashboard",
    "Disallow: /admin",
    "",
    "# Search Engines & Real-Time AI Search/Retrieval Bots (Allowed)",
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: Claude-SearchBot",
    "Allow: /",
    "",
    "User-agent: Claude-User",
    "Allow: /",
    "",
    "# Bulk Model Training Crawlers (Disallowed per Content-Signal: ai-train=no)",
    "User-agent: GPTBot",
    "Disallow: /",
    "",
    "User-agent: Google-Extended",
    "Disallow: /",
    "",
    "User-agent: CCBot",
    "Disallow: /",
    "",
    "User-agent: ClaudeBot",
    "Disallow: /",
    "",
    "User-agent: Applebot-Extended",
    "Disallow: /",
    "",
    "User-agent: Bytespider",
    "Disallow: /",
    "",
    `Sitemap: ${baseUrl}/sitemap.xml`,
    "",
  ].join("\n");

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).send(robotsTxt);
});

const STATIC_LASTMOD = process.env.BUILD_DATE || "2026-12-01";

router.get("/sitemap.xml", async (req, res) => {
  const baseUrl = getBaseUrl();

  const urlEntries = STATIC_ROUTES.map(
    (route) => `  <url>
    <loc>${escapeXml(`${baseUrl}${route.path}`)}</loc>
    <lastmod>${STATIC_LASTMOD}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  );

  for (const service of SERVICES_CATALOG) {
    urlEntries.push(`  <url>
    <loc>${escapeXml(`${baseUrl}/services/${service.slug}`)}</loc>
    <lastmod>${STATIC_LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  for (const project of PORTFOLIO_CATALOG) {
    urlEntries.push(`  <url>
    <loc>${escapeXml(`${baseUrl}/portfolio/${project.slug}`)}</loc>
    <lastmod>${STATIC_LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);
  }

  try {
    if (mongoose.connection.readyState === 1) {
      const stories = await Story.find({ status: { $ne: "draft" } })
        .select("slug _id updatedAt createdAt")
        .sort({ updatedAt: -1, createdAt: -1 })
        .maxTimeMS(3000)
        .lean();

      for (const story of stories) {
        const slugOrId = story.slug || story._id;
        if (!slugOrId) continue;

        const lastmod = formatLastMod(story.updatedAt || story.createdAt);
        const postUrl = `${baseUrl}/blog/${encodeURIComponent(String(slugOrId))}`;

        urlEntries.push(`  <url>
    <loc>${escapeXml(postUrl)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
      }
    }
  } catch (err) {
    console.error("Sitemap MongoDB query failed:", err.message);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join("\n")}
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).send(xml);
});

router.get("/llms.txt", async (req, res) => {
  const baseUrl = getBaseUrl();
  const lines = [
    `# ${STUDIO_INFO.name}`,
    "",
    `> ${STUDIO_INFO.description}`,
    "",
    "## Core Pages & Discovery",
    `- [Homepage](${baseUrl}/): ${STUDIO_INFO.tagline}.`,
    `- [Full LLM Knowledge Archive](${baseUrl}/llms-full.txt): Complete Markdown knowledge base of TechOrcas services, solutions, and latest published articles.`,
    `- [XML Sitemap](${baseUrl}/sitemap.xml): Machine-readable index of all public pages, services, portfolio builds, and articles.`,
    `- [MCP Server Card](${baseUrl}/.well-known/mcp/server-card.json): Model Context Protocol capability metadata and public read-only tools.`,
    ...STATIC_ROUTES.filter((r) => r.path !== "/" && r.path !== "/privacy" && r.path !== "/terms").map(
      (r) => `- [${r.title}](${baseUrl}${r.path}): ${r.desc}`
    ),
    "",
    "## Core Agency Practices",
    ...SERVICES_CATALOG.filter((s) => s.isCorePillar).map(
      (s) => `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.shortDesc}`
    ),
    "",
    "## Flagship SaaS Product: RestroHub",
    `- [RestroHub — Full-Stack Restaurant Ordering Platform](${baseUrl}/portfolio/restrohub-restaurant-ordering-platform): Spring Boot REST API SaaS with JWT RBAC, QR-code table ordering directly from digital menus, live white-label storefront theming, and real-time receptionist order and payment status tracking.`,
    "",
    "## Active Engagements & Live Builds",
    ...ACTIVE_ENGAGEMENTS.map(
      (eng) => `- [${eng.title}](${baseUrl}${eng.url}) (${eng.status}): ${eng.scope}`
    ),
    "",
    "## Entry Sprints",
    ...ENTRY_SPRINTS.map(
      (sp) => `- [${sp.title}](${baseUrl}${sp.url}) (${sp.tier}): ${sp.scope}`
    ),
    "",
    "## Specialized Engineering Services",
    ...SERVICES_CATALOG.filter((s) => !s.isCorePillar).map(
      (s) => `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.shortDesc}`
    ),
    "",
    "## Leadership Systems & Portfolio Architectures",
    ...PORTFOLIO_CATALOG.map(
      (p) => `- [${p.title}](${baseUrl}/portfolio/${p.slug}): ${p.shortDesc}`
    ),
    "",
    "## Latest Published Articles",
  ];

  try {
    if (mongoose.connection.readyState === 1) {
      const stories = await Story.find({ status: { $ne: "draft" } })
        .select("title slug excerpt searchDescription content createdAt")
        .sort({ createdAt: -1 })
        .limit(12)
        .maxTimeMS(3000)
        .lean();

      if (stories.length === 0) {
        lines.push("- No published articles found yet.");
      } else {
        for (const story of stories) {
          const slugOrId = story.slug || story._id;
          if (!slugOrId) continue;
          const title = sanitizeMarkdownLinkText(story.title || "Untitled Article");
          const excerpt = getCleanExcerpt(story, 160);
          const url = `${baseUrl}/blog/${encodeURIComponent(String(slugOrId))}`;
          lines.push(`- [${title}](${url}): ${excerpt}`);
        }
      }
    } else {
      lines.push("- Article index temporarily unavailable while database reconnects.");
    }
  } catch (err) {
    console.error("llms.txt MongoDB query failed:", err.message);
    lines.push("- Article index temporarily unavailable.");
  }

  lines.push("");
  lines.push("## Contact");
  lines.push(`- Email: ${STUDIO_INFO.email}`);
  lines.push(`- Contact Form: ${baseUrl}/contact`);
  lines.push("");

  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  res.setHeader("Content-Signal", "search=yes, ai-input=yes, ai-train=no");
  res.setHeader("X-Robots-Tag", "all");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).send(lines.join("\n"));
});

router.get("/llms-full.txt", async (req, res) => {
  const baseUrl = getBaseUrl();
  const sections = [
    `# ${STUDIO_INFO.name} — Full Knowledge & Engineering Archive`,
    "",
    `> ${STUDIO_INFO.description}`,
    "",
    `- Summary Directory: ${baseUrl}/llms.txt`,
    `- XML Sitemap: ${baseUrl}/sitemap.xml`,
    `- MCP Server Card: ${baseUrl}/.well-known/mcp/server-card.json`,
    `- Contact Email: ${STUDIO_INFO.email}`,
    "",
    "## Active Engagements & Entry Sprints",
    "",
    ...ACTIVE_ENGAGEMENTS.map(
      (eng) => `- ${eng.title} (${eng.status}) [${baseUrl}${eng.url}]: ${eng.scope}`
    ),
    "",
    ...ENTRY_SPRINTS.map(
      (sp) => `- ${sp.title} (${sp.tier}) [${baseUrl}${sp.url}]: ${sp.scope}`
    ),
    "",
    "## Flagship SaaS Product: RestroHub",
    "",
    `- [RestroHub — Full-Stack Restaurant Ordering Platform](${baseUrl}/portfolio/restrohub-restaurant-ordering-platform): Java Spring Boot REST API, JWT role-based authentication, QR-code table ordering, live storefront brand color/copy theming, and real-time receptionist order/payment tracking.`,
    "",
    "## Engineering Services",
    "",
    ...SERVICES_CATALOG.flatMap((s) => [
      `### ${s.title}`,
      `- URL: ${baseUrl}/services/${s.slug}`,
      `- Category: ${s.category}`,
      `- Summary: ${s.shortDesc}`,
      `- Deliverables: ${s.deliverables.join(", ")}`,
      `- Technologies: ${s.technologies.join(", ")}`,
      ...(s.faqs || []).map((f) => `- FAQ — ${f.q} ${f.a}`),
      "",
    ]),
    "## Enterprise Solutions",
    "",
    ...SOLUTIONS_CATALOG.flatMap((sol) => [
      `### ${sol.title}`,
      `- Sector: ${sol.sector}`,
      `- Summary: ${sol.summary}`,
      "",
    ]),
    "## Portfolio & Reference Architectures",
    "",
    ...PORTFOLIO_CATALOG.flatMap((proj) => [
      `### ${proj.title}`,
      `- URL: ${baseUrl}/portfolio/${proj.slug}`,
      `- Type: ${proj.category} (${proj.badge})`,
      `- Summary: ${proj.shortDesc}`,
      `- Technologies: ${proj.technologies.join(", ")}`,
      "",
    ]),
    "## Published Engineering Articles",
    "",
  ];

  try {
    if (mongoose.connection.readyState === 1) {
      const stories = await Story.find({ status: { $ne: "draft" } })
        .select("title slug content category createdAt publishedAt updatedAt author")
        .populate("author", "username")
        .sort({ createdAt: -1 })
        .limit(20)
        .maxTimeMS(4000)
        .lean();

      if (stories.length === 0) {
        sections.push("No published articles available.");
      } else {
        for (const story of stories) {
          const slugOrId = story.slug || story._id;
          if (!slugOrId) continue;
          const url = `${baseUrl}/blog/${encodeURIComponent(String(slugOrId))}`;
          const published = formatLastMod(story.publishedAt || story.createdAt);
          const authorName = story.author?.username || "TechOrcas Engineering Team";
          const category = story.category || "Engineering Insights";
          const rawBody = stripHtml(story.content || "", { preserveParagraphs: true });
          const bodyText =
            rawBody.length > 3000
              ? `${rawBody.slice(0, 3000).trim()}...\n\n[Read full article](${url})`
              : rawBody;

          sections.push("---");
          sections.push("");
          sections.push(`### ${String(story.title || "Untitled Article").trim()}`);
          sections.push(`- URL: ${url}`);
          sections.push(`- Published: ${published}`);
          sections.push(`- Author: ${authorName}`);
          sections.push(`- Category: ${category}`);
          sections.push("");
          sections.push(bodyText);
          sections.push("");
        }
      }
    } else {
      sections.push("Full article archive temporarily unavailable while database reconnects.");
    }
  } catch (err) {
    console.error("llms-full.txt MongoDB query failed:", err.message);
    sections.push("Full article archive temporarily unavailable.");
  }

  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  res.setHeader("Content-Signal", "search=yes, ai-input=yes, ai-train=no");
  res.setHeader("X-Robots-Tag", "all");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).send(sections.join("\n"));
});

router.get("/.well-known/mcp/server-card.json", (req, res) => {
  const baseUrl = getBaseUrl();
  const serverCard = {
    serverInfo: {
      name: "techorcas-mcp-server",
      title: "TechOrcas Engineering & Publishing MCP Server",
      version: "1.0.0",
      description: STUDIO_INFO.description,
    },
    protocolVersion: "2025-03-26",
    authentication: {
      required: false,
      schemes: ["none"],
    },
    capabilities: {
      tools: { listChanged: false },
      resources: { subscribe: false, listChanged: false },
      prompts: { listChanged: false },
    },
    transport: {
      type: "streamable-http",
      endpoint: `${baseUrl}/api/mcp`,
    },
    resources: [
      {
        uri: "techorcas://llms.txt",
        url: `${baseUrl}/llms.txt`,
        name: "TechOrcas LLMs Summary",
        description: "Concise Markdown summary of TechOrcas services, solutions, and engineering articles.",
        mimeType: "text/markdown",
      },
      {
        uri: "techorcas://services",
        name: "TechOrcas Engineering Services",
        description: "Structured JSON catalog of TechOrcas software and AI services (read via MCP resources/read).",
        mimeType: "application/json",
      },
    ],
    tools: [
      {
        name: "search_articles",
        description: "Search published TechOrcas engineering articles by keyword or category.",
        inputSchema: {
          type: "object",
          properties: {
            search: { type: "string", description: "Keyword query" },
            category: { type: "string", description: "Category filter" },
            limit: { type: "integer", minimum: 1, maximum: 20, default: 10 },
          },
        },
      },
      {
        name: "get_article",
        description: "Retrieve a single published engineering article by slug.",
        inputSchema: {
          type: "object",
          properties: {
            slug: { type: "string", description: "Article URL slug" },
          },
          required: ["slug"],
        },
      },
      {
        name: "list_services",
        description: "List TechOrcas custom software engineering and AI automation services.",
        inputSchema: {
          type: "object",
          properties: {
            category: { type: "string", description: "Optional service category" },
          },
        },
      },
    ],
    prompts: [],
    documentationUrl: `${baseUrl}/llms.txt`,
  };

  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).json(serverCard);
});

router.get("/.well-known/api-catalog", (req, res) => {
  const baseUrl = getBaseUrl();
  const catalog = {
    linkset: [
      {
        anchor: `${baseUrl}/`,
        "service-desc": [
          { href: `${baseUrl}/.well-known/mcp/server-card.json`, type: "application/json" },
        ],
        "service-doc": [
          { href: `${baseUrl}/llms.txt`, type: "text/markdown" },
          { href: `${baseUrl}/llms-full.txt`, type: "text/markdown" },
        ],
        status: [
          { href: `${baseUrl}/api/health`, type: "application/json" },
        ],
        item: [
          { href: `${baseUrl}/api/articles`, type: "application/json" },
          { href: `${baseUrl}/api/mcp`, type: "application/json" },
          { href: `${baseUrl}/sitemap.xml`, type: "application/xml" },
        ],
      },
    ],
  };

  res.setHeader("Content-Type", "application/linkset+json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).json(catalog);
});

router.get("/.well-known/agent-skills/index.json", (req, res) => {
  const baseUrl = getBaseUrl();
  const payload = {
    $schema: "https://schemas.agentskills.io/index/v1",
    provider: {
      name: STUDIO_INFO.name,
      url: baseUrl,
      contact: STUDIO_INFO.email,
    },
    skills: [
      {
        name: "techorcas-knowledge-search",
        description: "Search and read TechOrcas engineering articles, software services, and solutions via MCP or Markdown endpoints.",
        type: "mcp",
        endpoint: `${baseUrl}/api/mcp`,
        documentation: `${baseUrl}/llms.txt`,
      },
    ],
  };

  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).json(payload);
});

const INDEXNOW_KEY = getIndexNowKey();

router.get(`/${INDEXNOW_KEY}.txt`, (req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).send(INDEXNOW_KEY);
});

module.exports = router;
