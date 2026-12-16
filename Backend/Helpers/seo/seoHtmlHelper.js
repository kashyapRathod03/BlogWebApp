const mongoose = require("mongoose");
const Story = require("../../Models/story");
const {
  STUDIO_INFO,
  SERVICES_CATALOG,
  SOLUTIONS_CATALOG,
  PORTFOLIO_CATALOG,
  ACTIVE_ENGAGEMENTS,
  ENTRY_SPRINTS,
  CORE_FAQS,
} = require("./siteCatalog");

const DEFAULT_BASE_URL = "https://techorcas.com";

const getBaseUrl = () => {
  const raw = (process.env.FRONTEND_URL || process.env.SITE_URL || DEFAULT_BASE_URL).trim().replace(/\/+$/, "");
  return raw.replace(/^https?:\/\/www\./i, "https://");
};

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const safeDecodeURIComponent = (value = "") => {
  try {
    return decodeURIComponent(String(value));
  } catch {
    return String(value);
  }
};

const safeJsonLd = (obj) =>
  JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

const decodeEntities = (text = "") =>
  String(text)
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&mdash;/gi, "—")
    .replace(/&ndash;/gi, "–")
    .replace(/&rsquo;|&lsquo;/gi, "'")
    .replace(/&rdquo;|&ldquo;/gi, '"')
    .replace(/&hellip;/gi, "...")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    );

const stripHtml = (html = "", { preserveParagraphs = false } = {}) => {
  if (!html) return "";
  let text = String(html)
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ");

  if (preserveParagraphs) {
    text = text
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|h[1-6]|li|blockquote|pre|tr|section|article)>/gi, "\n\n")
      .replace(/<li[^>]*>/gi, "- ");
  }

  text = text.replace(/<[^>]+>/g, " ");
  text = decodeEntities(text);

  if (preserveParagraphs) {
    return text
      .replace(/[ \t]+/g, " ")
      .replace(/ *\n */g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  return text.replace(/\s+/g, " ").trim();
};

const getCleanExcerpt = (story, maxLength = 160) => {
  if (!story) return "";
  const candidate =
    (story.searchDescription && story.searchDescription.trim()) ||
    (story.excerpt && story.excerpt.trim()) ||
    stripHtml(story.content || "");

  const normalized = stripHtml(candidate);
  if (normalized.length <= maxLength) return normalized;
  const truncated = normalized.slice(0, Math.max(0, maxLength - 3)).trim();
  return `${truncated}...`;
};

const resolveStoryImageUrl = (image, baseUrl) => {
  const cleanBase = (baseUrl || getBaseUrl()).replace(/\/$/, "");
  if (!image || typeof image !== "string") {
    return `${cleanBase}/logo512.png`;
  }
  const trimmed = image.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  if (trimmed.startsWith("/uploads/") || trimmed.startsWith("/storyImages/")) {
    return `${cleanBase}${trimmed}`;
  }
  if (trimmed.startsWith("uploads/") || trimmed.startsWith("storyImages/")) {
    return `${cleanBase}/${trimmed}`;
  }
  if (trimmed.startsWith("image_") || trimmed === "default.jpg") {
    return `${cleanBase}/storyImages/${trimmed}`;
  }
  return `${cleanBase}/uploads/${trimmed}`;
};

const buildTitle = (raw = "", suffix = " | TechOrcas", max = 60) => {
  const clean = String(raw || "").replace(/\s+/g, " ").trim();
  if (!clean) return "TechOrcas";
  if (suffix && `${clean}${suffix}`.length <= max) {
    return `${clean}${suffix}`;
  }
  if (clean.length <= max) {
    return clean;
  }
  const budget = Math.max(10, max - 3);
  const sliced = clean.slice(0, budget);
  const lastSpace = sliced.lastIndexOf(" ");
  const boundary = lastSpace > Math.floor(budget * 0.5) ? sliced.slice(0, lastSpace) : sliced;
  return `${boundary.trim()}...`;
};

const buildSeoServiceTitle = (serviceTitle = "") => {
  const clean = String(serviceTitle || "").replace(/\s+/g, " ").trim();
  const baseSuffix = " | TechOrcas";
  const richSuffix = " Services | TechOrcas";
  if (`${clean}${richSuffix}`.length >= 50 && `${clean}${richSuffix}`.length <= 60) {
    return `${clean}${richSuffix}`;
  }
  const agencySuffix = " | TechOrcas Agency";
  if (`${clean}${agencySuffix}`.length >= 48 && `${clean}${agencySuffix}`.length <= 60) {
    return `${clean}${agencySuffix}`;
  }
  if (`${clean}${baseSuffix}`.length <= 60) {
    return `${clean}${baseSuffix}`;
  }
  return buildTitle(clean, "", 60);
};

const buildMetaDescription = (raw = "", maxLen = 155) => {
  const clean = String(raw || "").replace(/\s+/g, " ").trim();
  if (!clean) return STUDIO_INFO.description.slice(0, maxLen);
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const boundary = lastSpace > Math.floor(maxLen * 0.65) ? sliced.slice(0, lastSpace) : sliced;
  return `${boundary.replace(/[,:;.\s-]+$/, "").trim()}.`;
};

const CLOUDINARY_FULL_TRANSFORM = "w_1400,c_limit,q_auto:best,f_auto";

const getCloudinaryFullHeroUrl = (url = "") => {
  if (!url || typeof url !== "string") return url || "";
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url;
  }
  const uploadIndex = url.indexOf("/upload/");
  if (uploadIndex === -1) return url;
  const prefix = url.substring(0, uploadIndex + 8);
  let remainder = url.substring(uploadIndex + 8);
  if (/^[a-z]_[^/]+\//.test(remainder)) {
    remainder = remainder.replace(/^[a-z]_[^/]+\//, "");
  }
  return `${prefix}${CLOUDINARY_FULL_TRANSFORM}/${remainder}`;
};

const formatIsoDate = (dateValue) => {
  const date = dateValue ? new Date(dateValue) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString();
  }
  return date.toISOString();
};

const NOINDEX_PREFIXES = [
  "/login",
  "/register",
  "/forgotpassword",
  "/resetpassword",
  "/profile",
  "/edit_profile",
  "/change_password",
  "/addstory",
  "/my-stories",
  "/my-blogs",
  "/readlist",
  "/dashboard",
  "/admin",
];

const isNoIndexPath = (normalizedPath = "/") => {
  const lower = normalizedPath.toLowerCase();
  if (NOINDEX_PREFIXES.some((prefix) => lower === prefix || lower.startsWith(`${prefix}/`))) {
    return true;
  }
  return /^\/story\/[^/]+\/(edit|delete|like|addcomment)\/?$/i.test(lower);
};

const injectSeoIntoHtml = (html, seoData = {}) => {
  if (!html || typeof html !== "string") return html;

  const baseUrl = (seoData.baseUrl || getBaseUrl()).replace(/\/$/, "");
  const title = seoData.title || "TechOrcas — Intelligent Digital Solutions & Engineering Insights";
  const description = seoData.description || STUDIO_INFO.description;
  const canonicalUrl = seoData.canonicalUrl || `${baseUrl}/`;
  const ogType = seoData.ogType || "website";
  const ogImage = seoData.ogImage || `${baseUrl}/logo512.png`;
  const twitterCard = seoData.twitterCard || "summary_large_image";
  const robotsDirective = seoData.noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  let output = html;

  if (/<title>[\s\S]*?<\/title>/i.test(output)) {
    output = output.replace(
      /<title>[\s\S]*?<\/title>/i,
      () => `<title>${escapeHtml(title)}</title>`
    );
  }

  output = output
    .replace(/<meta\s+[^>]*name=["']description["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+[^>]*name=["']robots["'][^>]*>\s*/gi, "")
    .replace(/<link\s+[^>]*rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(/<link\s+[^>]*rel=["']alternate["'][^>]*type=["']text\/(?:plain|markdown)["'][^>]*>\s*/gi, "")
    .replace(/<link\s+[^>]*rel=["']sitemap["'][^>]*>\s*/gi, "")
    .replace(/<link\s+[^>]*rel=["']mcp-server-card["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+[^>]*property=["']og:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+[^>]*name=["']twitter:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<script\s+[^>]*id=["']server-json-ld["'][^>]*>[\s\S]*?<\/script>\s*/gi, "");

  const headTags = [
    ...(!/<title>[\s\S]*?<\/title>/i.test(output)
      ? [`  <title>${escapeHtml(title)}</title>`]
      : []),
    `  <meta name="description" content="${escapeHtml(description)}" />`,
    `  <meta name="robots" content="${escapeHtml(robotsDirective)}" />`,
    `  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `  <link rel="alternate" type="text/markdown" title="LLMs Summary" href="${escapeHtml(baseUrl)}/llms.txt" />`,
    `  <link rel="alternate" type="text/markdown" title="Full LLM Knowledge Archive" href="${escapeHtml(baseUrl)}/llms-full.txt" />`,
    `  <link rel="sitemap" type="application/xml" title="Sitemap" href="${escapeHtml(baseUrl)}/sitemap.xml" />`,
    `  <link rel="mcp-server-card" type="application/json" href="${escapeHtml(baseUrl)}/.well-known/mcp/server-card.json" />`,
    `  <meta property="og:site_name" content="TechOrcas" />`,
    `  <meta property="og:locale" content="en_US" />`,
    `  <meta property="og:title" content="${escapeHtml(title)}" />`,
    `  <meta property="og:description" content="${escapeHtml(description)}" />`,
    `  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `  <meta property="og:type" content="${escapeHtml(ogType)}" />`,
    `  <meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `  <meta name="twitter:card" content="${escapeHtml(twitterCard)}" />`,
    `  <meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `  <meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `  <meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  ];

  if (seoData.preloadHeroImage) {
    headTags.push(
      `  <link rel="preload" as="image" href="${escapeHtml(seoData.preloadHeroImage)}" fetchpriority="high" />`
    );
  }

  if (seoData.jsonLd) {
    headTags.push(
      `  <script id="server-json-ld" type="application/ld+json">${safeJsonLd(seoData.jsonLd)}</script>`
    );
  }

  const headInjection = `${headTags.join("\n")}\n`;
  if (/<\/head>/i.test(output)) {
    output = output.replace(/<\/head>/i, () => `${headInjection}</head>`);
  } else {
    output = `${headInjection}${output}`;
  }

  if (seoData.semanticHtml) {
    output = output.replace(
      /<div\s+id=["']root["']\s*>\s*<\/div>/i,
      () => `<div id="root">${seoData.semanticHtml}</div>`
    );
  }

  return output;
};

const STATIC_PAGE_META = {
  "/services": {
    title: "Custom Software, AI Harness, n8n & SEO/GEO Services",
    description:
      "Explore 6 core agency practices & 18 engineering services covering AI systems, LLM eval harnesses, n8n automation, React/Node.js, Spring Boot, and GEO/SEO.",
    heading: "Custom Software, AI Engineering, n8n & Growth Services",
    summary:
      "TechOrcas delivers 6 core agency practices and 18 specialized engineering services spanning AI-based RAG systems, AI harness engineering, n8n workflow automation, full-stack React/Node.js/Spring Boot development, and Technical SEO (GEO/AEO).",
    extraHtml: `<section aria-label="All TechOrcas Services"><h2>Core Practices &amp; Specialized Engineering Services</h2><ul>${SERVICES_CATALOG.map((s) => `<li><a href="/services/${escapeHtml(s.slug)}">${escapeHtml(s.title)}</a> (${escapeHtml(s.category)}) — ${escapeHtml(s.shortDesc)}</li>`).join("")}</ul></section>`,
    faqs: [
      {
        q: "How does TechOrcas scope custom software and Spring AI projects?",
        a: "We start with domain modeling, API contract definition, and data schema design before writing code, shipping verifiable production milestones across Java, Spring Boot, Spring AI, Node.js, and React.",
      },
      {
        q: "Can TechOrcas integrate AI workflows into existing enterprise backends?",
        a: "Yes. We build grounded RAG pipelines and guarded AI automation services in Spring AI or Node.js that connect safely to PostgreSQL, MySQL, MongoDB, and internal REST APIs.",
      },
    ],
  },
  "/solutions": {
    title: "Enterprise AI Solutions, SaaS & Workflow Automation",
    description:
      "Purpose-built enterprise management hubs, Spring AI RAG assistants, CRM portals, and automated business workflows engineered for operational growth.",
    heading: "Enterprise AI Solutions, SaaS & Workflow Automation",
    summary:
      "From grounded RAG knowledge systems and workflow automation to enterprise management hubs and multi-tenant SaaS platforms, TechOrcas builds scalable domain-specific software.",
    extraHtml: `<section aria-label="Enterprise Solutions Catalog"><h2>Production Solutions by Industry &amp; Architecture</h2><ul>${SOLUTIONS_CATALOG.map((sol) => `<li><strong>${escapeHtml(sol.title)}</strong> (${escapeHtml(sol.sector)}) — ${escapeHtml(sol.summary)}</li>`).join("")}</ul></section>`,
  },
  "/portfolio": {
    title: "Software Engineering Portfolio & Reference Blueprints",
    description:
      "Explore live TechOrcas platforms and reference architectures covering Spring AI RAG orchestrators, multi-tenant SaaS, React, Node.js, and MongoDB.",
    heading: "Software Engineering Portfolio & Reference Blueprints",
    summary:
      "Production systems, Spring AI RAG blueprints, and unified Node.js and React platforms designed and shipped by the TechOrcas engineering studio.",
    extraHtml: `<section aria-label="Portfolio Case Studies"><h2>Featured Platforms &amp; Reference Architectures</h2><ul>${PORTFOLIO_CATALOG.map((p) => `<li><a href="/portfolio/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> (${escapeHtml(p.category)}) — ${escapeHtml(p.shortDesc)}</li>`).join("")}</ul></section>`,
  },
  "/tools": {
    title: "Free Developer & AI Visibility Engineering Tools Suite",
    description:
      "Use free developer utilities by TechOrcas to audit llms.txt, robots.txt, JSON-LD schema, WebMCP readiness, and technical SEO signals across domains.",
    heading: "Free Developer & AI Visibility Engineering Tools",
    summary:
      "Interactive technical SEO, GEO, AEO, and agentic-web diagnostic utilities engineered by TechOrcas for modern web teams.",
    schemaType: "CollectionPage",
    faqs: [
      {
        q: "What developer tools does TechOrcas provide?",
        a: "TechOrcas offers the free AI Visibility & llms.txt Readiness Checker to test robots.txt AI crawler policies, llms.txt directories, MCP server cards, canonical tags, and JSON-LD schema.",
      },
    ],
  },
  "/tools/ai-visibility-checker": {
    title: "llms.txt Checker & AI Visibility Audit Tool | TechOrcas",
    description:
      "Free llms.txt checker and AI visibility readiness tool for React & web apps. Audit robots.txt AI crawlers, JSON-LD schema, canonicals, and WebMCP signals.",
    heading: "llms.txt Checker & AI Visibility Readiness Tool",
    summary:
      "Run a live or client-side audit of any website for llms.txt, llms-full.txt, robots.txt AI crawler rules, /.well-known/mcp/server-card.json, canonical URLs, and structured JSON-LD schema.",
    isTool: true,
    extraHtml: `<section aria-label="100-Point AI Visibility Scoring Rubric"><h2>How Is the 100-Point AI Visibility Score Calculated?</h2><p>The checker evaluates live HTTP responses and rejects SPA HTML soft-404s across four weighted categories totaling 100 points.</p><table><thead><tr><th>Category</th><th>Max Points</th><th>Verified Signals</th></tr></thead><tbody><tr><td>Crawlability</td><td>30</td><td>Non-HTML robots.txt (10), OAI-SearchBot/PerplexityBot permitted (10), XML sitemap or Sitemap directive (10)</td></tr><tr><td>On-Page SEO</td><td>30</td><td>Title 15–70 chars (8), meta description 70–170 chars (7), canonical URL (5), H1+H2 hierarchy (5), SSR HTML (5)</td></tr><tr><td>Structured Data</td><td>20</td><td>Schema.org JSON-LD @graph entities (12), Open Graph &amp; favicon brand signals (8)</td></tr><tr><td>AI &amp; Agent Readiness</td><td>20</td><td>Markdown /llms.txt (10), expanded /llms-full.txt (5), /.well-known/mcp/server-card.json or Link headers (5)</td></tr></tbody></table></section>`,
    extraMarkdown: [
      "## 100-Point AI Visibility Scoring Rubric",
      "| Category | Max Points | Verified Signals |",
      "| :--- | :--- | :--- |",
      "| Crawlability | 30 | Non-HTML robots.txt (10), OAI-SearchBot/PerplexityBot permitted (10), XML sitemap (10) |",
      "| On-Page SEO | 30 | Title 15-70 chars (8), meta description 70-170 chars (7), canonical (5), H1+H2 (5), SSR HTML (5) |",
      "| Structured Data | 20 | Schema.org JSON-LD @graph (12), Open Graph & favicon signals (8) |",
      "| AI & Agent Readiness | 20 | /llms.txt (10), /llms-full.txt (5), /.well-known/mcp/server-card.json or Link headers (5) |",
    ].join("\n"),
    faqs: [
      {
        q: "How does the AI Visibility Readiness Checker work?",
        a: "Enter any public domain to fetch and inspect its robots.txt, llms.txt, sitemap.xml, MCP server card, HTML metadata, and JSON-LD structured data, or paste snippets offline for instant scoring.",
      },
      {
        q: "Why do llms.txt and robots.txt AI crawler rules matter for GEO?",
        a: "Search and retrieval bots like OAI-SearchBot and PerplexityBot use robots.txt permissions, llms.txt Markdown indexes, and Schema.org JSON-LD to cite pages accurately in AI answers.",
      },
    ],
  },
  "/about": {
    title: "About TechOrcas | B2B SaaS & AI Studio in Surat, India",
    description:
      "Meet TechOrcas in Surat, Gujarat 395010, IN: a full-stack B2B software engineering studio specializing in Java Spring Boot, Spring AI, React, and Node.js.",
    heading: "About TechOrcas Engineering Studio",
    summary:
      "TechOrcas turns ideas into impactful digital experiences from Surat, Gujarat 395010, IN—engineering React/TypeScript, Java/Spring Boot, Spring AI RAG, and Node.js systems.",
    schemaType: "AboutPage",
  },
  "/contact": {
    title: "Contact TechOrcas | Request a Software or AI Proposal",
    description:
      "Contact TechOrcas at partners@techorcas.com or Surat, Gujarat 395010, IN to scope custom Spring AI, React TypeScript, or Node.js SaaS development.",
    heading: "Contact TechOrcas",
    summary:
      "Connect with the TechOrcas engineering team at partners@techorcas.com or Surat, Gujarat 395010, IN to request a proposal for custom software, Spring AI RAG, or web engineering.",
    schemaType: "ContactPage",
  },
  "/privacy": {
    title: "TechOrcas Privacy Policy | Data & Platform Governance",
    description:
      "Read how TechOrcas collects, secures, and governs account data, project inquiries, and newsletter subscriptions across our engineering blog platform.",
    heading: "Privacy Policy",
    summary: "Privacy practices and data protection commitments for TechOrcas.",
  },
  "/terms": {
    title: "TechOrcas Terms & Conditions | Platform Usage Policy",
    description:
      "Review TechOrcas Terms and Conditions governing website access, editorial contributions, intellectual property, and custom software consultations.",
    heading: "Terms & Conditions",
    summary: "Terms and conditions for using TechOrcas services and editorial content.",
  },
};

const fetchLatestStoriesForCrawler = async (limit = 10) => {
  if (mongoose.connection.readyState !== 1) return [];
  try {
    return await Story.find({ status: { $ne: "draft" } })
      .select("title slug excerpt searchDescription content createdAt publishedAt updatedAt category")
      .populate("author", "username")
      .sort({ createdAt: -1 })
      .limit(limit)
      .maxTimeMS(2500)
      .lean();
  } catch (err) {
    console.error("SEO story list query failed:", err.message);
    return [];
  }
};

const findStoryBySlugOrId = async (slugParam) => {
  if (!slugParam || mongoose.connection.readyState !== 1) return null;
  try {
    const slugCandidates = Array.from(
      new Set([String(slugParam), safeDecodeURIComponent(slugParam), encodeURIComponent(String(slugParam))])
    );
    const queryFilter = mongoose.Types.ObjectId.isValid(slugParam)
      ? { $or: [{ slug: { $in: slugCandidates } }, { _id: slugParam }], status: { $ne: "draft" } }
      : { slug: { $in: slugCandidates }, status: { $ne: "draft" } };

    return await Story.findOne(queryFilter)
      .populate("author", "username")
      .maxTimeMS(2500)
      .lean();
  } catch (err) {
    console.error("SEO story lookup failed:", err.message);
    return null;
  }
};

const buildArticleListHtml = (stories = [], baseUrl) => {
  if (!stories.length) {
    return `<p>Explore the latest engineering insights at <a href="${escapeHtml(baseUrl)}/blog">${escapeHtml(baseUrl)}/blog</a>.</p>`;
  }

  const items = stories
    .map((story) => {
      const slugOrId = story.slug || story._id;
      const href = `/blog/${encodeURIComponent(String(slugOrId))}`;
      const excerpt = getCleanExcerpt(story, 160);
      const publishedDate = formatIsoDate(story.publishedAt || story.createdAt).split("T")[0];
      return `<li><article><h3><a href="${escapeHtml(href)}">${escapeHtml(story.title)}</a></h3><p>${escapeHtml(excerpt)}</p><time datetime="${escapeHtml(publishedDate)}">${escapeHtml(publishedDate)}</time></article></li>`;
    })
    .join("\n      ");

  return `<ul>\n      ${items}\n    </ul>`;
};

const buildHomepageSeoData = async (baseUrl) => {
  const stories = await fetchLatestStoriesForCrawler(10);
  const title = buildTitle("TechOrcas | AI Engineering, n8n Automation & Growth", "", 60);
  const description =
    "Full-service AI Systems, AI Evaluation Harnesses, n8n Automation, Full-Stack Software, and SEO/GEO Growth agency in Surat, India serving global B2B teams.";

  const offerCatalog = {
    "@type": "OfferCatalog",
    name: "TechOrcas Agency Services & Focused Sprints",
    itemListElement: [
      ...SERVICES_CATALOG.filter((s) => s.isCorePillar).map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          url: `${baseUrl}/services/${s.slug}`,
          description: s.shortDesc,
        },
      })),
      ...ENTRY_SPRINTS.map((sp) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: sp.title,
          url: `${baseUrl}${sp.url}`,
          description: sp.scope,
        },
      })),
    ],
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${baseUrl}/#organization`,
        name: "TechOrcas",
        url: baseUrl,
        email: STUDIO_INFO.email,
        address: STUDIO_INFO.address,
        logo: `${baseUrl}/logo192.png`,
        image: `${baseUrl}/logo512.png`,
        sameAs: STUDIO_INFO.sameAs,
        knowsAbout: STUDIO_INFO.knowsAbout,
        contactPoint: {
          "@type": "ContactPoint",
          email: STUDIO_INFO.email,
          contactType: "customer service",
          availableLanguage: ["English"],
        },
        hasOfferCatalog: offerCatalog,
        description,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${baseUrl}/#service`,
        name: "TechOrcas Full-Service Technology, AI & Growth Agency",
        url: baseUrl,
        email: STUDIO_INFO.email,
        address: STUDIO_INFO.address,
        image: `${baseUrl}/logo512.png`,
        description,
        hasOfferCatalog: offerCatalog,
        provider: {
          "@id": `${baseUrl}/#organization`,
        },
        areaServed: "Worldwide",
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "TechOrcas",
        description,
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: `${baseUrl}/blog?search={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/#faq`,
        mainEntity: CORE_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  const servicesLinks = SERVICES_CATALOG.slice(0, 6)
    .map((s) => `<li><a href="/services/${escapeHtml(s.slug)}">${escapeHtml(s.title)}</a> — ${escapeHtml(s.shortDesc)}</li>`)
    .join("\n      ");

  const engagementsHtml = ACTIVE_ENGAGEMENTS.map(
    (eng) => `<li><a href="${escapeHtml(eng.url)}">${escapeHtml(eng.title)}</a> (${escapeHtml(eng.status)}) — ${escapeHtml(eng.scope)}</li>`
  ).join("\n      ");

  const sprintsHtml = ENTRY_SPRINTS.map(
    (sp) => `<li><a href="${escapeHtml(sp.url)}">${escapeHtml(sp.title)}</a> (${escapeHtml(sp.tier)}) — ${escapeHtml(sp.scope)}</li>`
  ).join("\n      ");

  const faqHtml = CORE_FAQS.map(
    (faq) => `<article><h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p></article>`
  ).join("\n      ");

  const semanticHtml = `
<main>
  <header>
    <h1>TechOrcas — Technology, AI Engineering, n8n Automation &amp; Growth Agency</h1>
    <p>${escapeHtml(description)}</p>
    <p>Studio Location: ${escapeHtml(STUDIO_INFO.addressLabel)} · Email: ${escapeHtml(STUDIO_INFO.email)}</p>
    <nav aria-label="Primary Navigation">
      <a href="/services">Services</a> |
      <a href="/solutions">Solutions</a> |
      <a href="/portfolio">Portfolio</a> |
      <a href="/tools/ai-visibility-checker">AI Visibility Checker</a> |
      <a href="/blog">Blog</a> |
      <a href="/about">About</a> |
      <a href="/contact">Contact</a> |
      <a href="/privacy">Privacy Policy</a> |
      <a href="/terms">Terms &amp; Conditions</a> |
      <a href="/llms.txt">LLMs Directory</a>
    </nav>
  </header>
  <section aria-label="6 Core Agency Practices">
    <h2>What Software, AI Harness, n8n &amp; Growth Services Does TechOrcas Provide?</h2>
    <ul>
      ${servicesLinks}
    </ul>
  </section>
  <section aria-label="Active Engagements and Live Builds">
    <h2>Active Engagements &amp; Live Builds</h2>
    <ul>
      ${engagementsHtml}
    </ul>
  </section>
  <section aria-label="Focused Entry Sprints">
    <h2>Start With a Focused Audit or 1-Week Sprint</h2>
    <ul>
      ${sprintsHtml}
    </ul>
  </section>
  <section aria-label="Latest Published Articles">
    <h2>Latest Engineering Insights</h2>
    ${buildArticleListHtml(stories, baseUrl)}
  </section>
  <section aria-label="Frequently Asked Questions">
    <h2>Frequently Asked Questions</h2>
    ${faqHtml}
  </section>
  <footer>
    <a href="/about">About Us</a> |
    <a href="/contact">Contact</a> |
    <a href="/tools">Developer Tools</a> |
    <a href="/privacy">Privacy Policy</a> |
    <a href="/terms">Terms &amp; Conditions</a>
  </footer>
</main>`.trim();

  return {
    baseUrl,
    title,
    description,
    canonicalUrl: `${baseUrl}/`,
    ogType: "website",
    ogImage: `${baseUrl}/logo512.png`,
    jsonLd,
    semanticHtml,
    markdown: [
      `# ${STUDIO_INFO.name}`,
      "",
      `> ${STUDIO_INFO.description}`,
      "",
      "## Core Engineering Services",
      ...SERVICES_CATALOG.map((s) => `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.shortDesc}`),
      "",
      "## Enterprise Solutions",
      ...SOLUTIONS_CATALOG.map((sol) => `- **${sol.title}** (${sol.sector}): ${sol.summary}`),
      "",
      "## Latest Published Articles",
      ...(stories.length
        ? stories.map((st) => `- [${st.title}](${baseUrl}/blog/${encodeURIComponent(String(st.slug || st._id))}): ${getCleanExcerpt(st, 150)}`)
        : [`- [Browse TechOrcas Engineering Blog](${baseUrl}/blog)`]),
      "",
      `Contact: ${STUDIO_INFO.email} | Website: ${baseUrl}/contact`,
      "",
    ].join("\n"),
  };
};

const renderComparisonTableHtml = (table) => {
  if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return "";
  const ths = table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
  const trs = table.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
    .join("");
  const caption = table.caption ? `<caption>${escapeHtml(table.caption)}</caption>` : "";
  return `<section aria-label="Comparison"><h2>${escapeHtml(table.caption || "Architecture Comparison")}</h2><table>${caption}<thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></section>`;
};

const renderComparisonTableMd = (table) => {
  if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return [];
  return [
    `## ${table.caption || "Architecture Comparison"}`,
    `| ${table.headers.join(" | ")} |`,
    `| ${table.headers.map(() => ":---").join(" | ")} |`,
    ...table.rows.map((row) => `| ${row.join(" | ")} |`),
    "",
  ];
};

const renderFaqsHtml = (faqs = []) => {
  if (!Array.isArray(faqs) || !faqs.length) return "";
  const items = faqs
    .map((faq) => `<article><h2>${escapeHtml(faq.q)}</h2><p>${escapeHtml(faq.a)}</p></article>`)
    .join("\n      ");
  return `<section aria-label="Frequently Asked Questions">\n      ${items}\n    </section>`;
};

const buildServiceDetailSeoData = (slug, baseUrl) => {
  const service = SERVICES_CATALOG.find((s) => s.slug === slug);
  if (!service) return null;
  const canonicalUrl = `${baseUrl}/services/${service.slug}`;
  const tldrText = service.tldr || service.shortDesc;
  const graph = [
    {
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      name: service.title,
      serviceType: service.category,
      description: service.shortDesc,
      url: canonicalUrl,
      areaServed: "Worldwide",
      provider: {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "TechOrcas",
        url: baseUrl,
        email: STUDIO_INFO.email,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.title} Deliverables`,
        itemListElement: service.deliverables.map((d) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: d },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${baseUrl}/services` },
        { "@type": "ListItem", position: 3, name: service.title, item: canonicalUrl },
      ],
    },
  ];
  if (Array.isArray(service.faqs) && service.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  const tldrBlockHtml = Array.isArray(service.tldrBullets) && service.tldrBullets.length
    ? `<aside aria-label="TL;DR"><h2>TL;DR</h2><ul>${service.tldrBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul></aside>`
    : `<aside aria-label="TL;DR"><h2>TL;DR</h2><p>${escapeHtml(tldrText)}</p></aside>`;

  const tldrBlockMd = Array.isArray(service.tldrBullets) && service.tldrBullets.length
    ? ["## TL;DR", ...service.tldrBullets.map((b) => `- ${b}`), ""]
    : [`> **TL;DR:** ${tldrText}`, ""];

  const semanticHtml = [
    `<main>`,
    `  <header>`,
    `    <p>${escapeHtml(service.category)}</p>`,
    `    <h1>${escapeHtml(service.title)}</h1>`,
    `    <p>${escapeHtml(service.shortDesc)}</p>`,
    `  </header>`,
    `  ${tldrBlockHtml}`,
    `  <section aria-label="Engineering Approach"><h2>How Does TechOrcas Deliver ${escapeHtml(service.title)}?</h2><p>${escapeHtml(tldrText)}</p><h3>Core Deliverables</h3><ul>${service.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul><p><strong>Technologies:</strong> ${escapeHtml(service.technologies.join(", "))}</p></section>`,
    renderComparisonTableHtml(service.comparisonTable),
    renderFaqsHtml(service.faqs),
    `  <footer><a href="/tools/ai-visibility-checker">AI Visibility &amp; llms.txt Readiness Checker</a> | <a href="/contact?intent=audit">Book Free 20-Min Technical Audit</a> | <a href="/services">All Services</a></footer>`,
    `</main>`,
  ]
    .filter(Boolean)
    .join("\n");

  return {
    baseUrl,
    title: service.seoTitle || buildSeoServiceTitle(service.title),
    description: service.seoDescription || buildMetaDescription(service.shortDesc, 155),
    canonicalUrl,
    ogType: "website",
    ogImage: `${baseUrl}/logo512.png`,
    jsonLd: { "@context": "https://schema.org", "@graph": graph },
    semanticHtml,
    markdown: [
      `# ${service.title}`,
      "",
      `Category: ${service.category}`,
      "",
      ...tldrBlockMd,
      service.shortDesc,
      "",
      "## Deliverables",
      ...service.deliverables.map((d) => `- ${d}`),
      "",
      "## Technologies",
      service.technologies.join(", "),
      "",
      ...renderComparisonTableMd(service.comparisonTable),
      ...(service.faqs?.length
        ? ["## Frequently Asked Questions", ...service.faqs.flatMap((f) => [`### ${f.q}`, f.a, ""])]
        : []),
    ].join("\n"),
  };
};

const buildPortfolioDetailSeoData = (slug, baseUrl) => {
  const project = PORTFOLIO_CATALOG.find((p) => p.slug === slug);
  if (!project) return null;
  const canonicalUrl = `${baseUrl}/portfolio/${project.slug}`;
  const isSoftware = project.schemaType === "SoftwareApplication";
  const primaryEntity = isSoftware
    ? {
        "@type": "SoftwareApplication",
        "@id": `${canonicalUrl}#software`,
        name: project.title,
        description: project.shortDesc,
        url: canonicalUrl,
        applicationCategory: project.applicationCategory || "BusinessApplication",
        operatingSystem: project.operatingSystem || "Web",
        ...(Array.isArray(project.featureList) ? { featureList: project.featureList } : {}),
        author: { "@type": "Organization", "@id": `${baseUrl}/#organization`, name: "TechOrcas", url: baseUrl },
      }
    : {
        "@type": "CreativeWork",
        "@id": `${canonicalUrl}#work`,
        name: project.title,
        description: project.shortDesc,
        url: canonicalUrl,
        creator: { "@type": "Organization", "@id": `${baseUrl}/#organization`, name: "TechOrcas", url: baseUrl },
      };

  const featuresHtml = Array.isArray(project.featureList)
    ? `<section><h2>Key Capabilities</h2><ul>${project.featureList.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul></section>`
    : "";

  const portfolioTitle = buildTitle(project.title, " | TechOrcas", 60);

  return {
    baseUrl,
    title: portfolioTitle,
    description: buildMetaDescription(project.shortDesc, 155),
    canonicalUrl,
    ogType: "article",
    ogImage: `${baseUrl}/logo512.png`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        primaryEntity,
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
            { "@type": "ListItem", position: 2, name: "Portfolio", item: `${baseUrl}/portfolio` },
            { "@type": "ListItem", position: 3, name: project.title, item: canonicalUrl },
          ],
        },
      ],
    },
    semanticHtml: `<main><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.shortDesc)}</p>${featuresHtml}<p><strong>Technologies:</strong> ${escapeHtml(project.technologies.join(", "))}</p><nav><a href="/contact?intent=blueprint-sprint">Request Similar Architecture</a> | <a href="/portfolio">All Portfolio Builds</a></nav></main>`,
    markdown: [
      `# ${project.title}`,
      "",
      `${project.category} · ${project.badge}`,
      "",
      project.shortDesc,
      "",
      ...(Array.isArray(project.featureList)
        ? ["## Key Capabilities", ...project.featureList.map((f) => `- ${f}`), ""]
        : []),
      `Technologies: ${project.technologies.join(", ")}`,
    ].join("\n"),
  };
};

const extractQuestionFaqsFromHtml = (html = "") => {
  const faqs = [];
  const pattern = /<h[23][^>]*>([\s\S]*?)<\/h[23]>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = pattern.exec(String(html))) !== null && faqs.length < 5) {
    const q = stripHtml(match[1]);
    const a = stripHtml(match[2]);
    if (q.endsWith("?") && q.length >= 10 && a.length >= 20) {
      faqs.push({ q, a });
    }
  }
  return faqs;
};

const extractTldrPoints = (story, plainBody) => {
  if (Array.isArray(story.tldr) && story.tldr.length > 0) {
    return story.tldr.map((item) => stripHtml(item)).filter(Boolean).slice(0, 4);
  }
  const headingMatches = [];
  const hRegex = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
  let m;
  while ((m = hRegex.exec(String(story.content || ""))) !== null && headingMatches.length < 3) {
    const clean = stripHtml(m[1]);
    if (clean) headingMatches.push(clean);
  }
  if (headingMatches.length >= 2) return headingMatches;

  const sentences = plainBody
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 25);
  return sentences.slice(0, 3);
};

const buildArticleSeoData = async (slugParam, baseUrl) => {
  const story = await findStoryBySlugOrId(slugParam);
  if (!story) {
    return null;
  }

  const slugOrId = story.slug || story._id;
  const canonicalUrl = `${baseUrl}/blog/${encodeURIComponent(String(slugOrId))}`;
  const description = getCleanExcerpt(story, 155) || story.title;
  const rawImage = resolveStoryImageUrl(story.image, baseUrl);
  const heroImageUrl = getCloudinaryFullHeroUrl(rawImage);
  const ogImage = heroImageUrl;
  const datePublished = formatIsoDate(story.publishedAt || story.createdAt);
  const dateModified = formatIsoDate(story.updatedAt || story.publishedAt || story.createdAt);
  const authorName = "TechOrcas Engineering Team";
  const category = story.category || "Engineering Insights";

  let relatedStories = [];
  if (mongoose.connection.readyState === 1) {
    try {
      relatedStories = await Story.find({
        status: { $ne: "draft" },
        _id: { $ne: story._id },
      })
        .select("title slug category createdAt")
        .sort({ createdAt: -1 })
        .limit(6)
        .maxTimeMS(2000)
        .lean();
      relatedStories.sort((a, b) => (a.category === category ? -1 : 0) - (b.category === category ? -1 : 0));
      relatedStories = relatedStories.slice(0, 3);
    } catch (err) {
      relatedStories = [];
    }
  }

  const plainBody = stripHtml(story.content || "", { preserveParagraphs: true });
  const bodyParagraphs = plainBody
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("\n      ");

  const tldrPoints = extractTldrPoints(story, plainBody);
  const extractedFaqs = extractQuestionFaqsFromHtml(story.content || "");
  const articleFaqs =
    extractedFaqs.length > 0
      ? extractedFaqs
      : [
          {
            q: `What does this guide on ${story.title} cover?`,
            a: description,
          },
        ];

  const graph = [
    {
      "@type": "BlogPosting",
      headline: story.title,
      description,
      image: ogImage,
      url: canonicalUrl,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      datePublished,
      dateModified,
      articleSection: category,
      author: {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: authorName,
        url: `${baseUrl}/about`,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "TechOrcas",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/logo192.png`,
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/blog` },
        { "@type": "ListItem", position: 3, name: story.title, item: canonicalUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: articleFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ];

  const tldrHtml = tldrPoints.length
    ? `<aside aria-label="Key Takeaways"><h2>Key Takeaways</h2><ul>${tldrPoints
        .map((pt) => `<li>${escapeHtml(pt)}</li>`)
        .join("")}</ul></aside>`
    : "";

  const relatedLinksHtml = relatedStories.length
    ? `<nav aria-label="Related Articles"><h2>Related Engineering Articles</h2><ul>${relatedStories
        .map((rel) => {
          const relSlug = rel.slug || rel._id;
          return `<li><a href="/blog/${escapeHtml(encodeURIComponent(String(relSlug)))}">${escapeHtml(rel.title)}</a></li>`;
        })
        .join("")}</ul></nav>`
    : "";

  const semanticHtml = `
<main>
  <article>
    <header>
      <p>${escapeHtml(category)}</p>
      <h1>${escapeHtml(story.title)}</h1>
      <p>By ${escapeHtml(authorName)} · Published <time datetime="${escapeHtml(datePublished)}">${escapeHtml(datePublished.split("T")[0])}</time> · Last Updated <time datetime="${escapeHtml(dateModified)}">${escapeHtml(dateModified.split("T")[0])}</time></p>
      <img src="${escapeHtml(heroImageUrl)}" alt="${escapeHtml(story.title)}" width="1200" height="675" />
    </header>
    ${tldrHtml}
    <section>
      ${bodyParagraphs || `<p>${escapeHtml(description)}</p>`}
    </section>
    <footer>
      ${relatedLinksHtml}
      <a href="/blog">Browse All TechOrcas Articles</a> | <a href="/services">Explore Engineering Services</a> | <a href="/contact">Contact TechOrcas</a>
    </footer>
  </article>
</main>`.trim();

  return {
    baseUrl,
    title: buildTitle(story.title, " | TechOrcas", 60),
    description,
    canonicalUrl,
    ogType: "article",
    ogImage,
    preloadHeroImage: heroImageUrl,
    jsonLd: { "@context": "https://schema.org", "@graph": graph },
    semanticHtml,
    markdown: [
      `# ${story.title}`,
      "",
      `- Category: ${category}`,
      `- Author: ${authorName}`,
      `- Published: ${datePublished.split("T")[0]}`,
      `- Last Updated: ${dateModified.split("T")[0]}`,
      `- Canonical URL: ${canonicalUrl}`,
      "",
      ...(tldrPoints.length ? ["## Key Takeaways", ...tldrPoints.map((p) => `- ${p}`), ""] : []),
      plainBody || description,
      "",
    ].join("\n"),
  };
};

const VALID_SPA_EXACT_ROUTES = new Set([
  "/",
  "/services",
  "/solutions",
  "/portfolio",
  "/tools",
  "/tools/ai-visibility-checker",
  "/blog",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/my-stories",
  "/my-blogs",
  "/addstory",
  "/profile",
  "/edit_profile",
  "/change_password",
  "/readlist",
  "/login",
  "/register",
  "/forgotpassword",
  "/resetpassword",
]);

const buildNotFoundSeoData = (reqPath, baseUrl) => {
  const description = "The requested page or article could not be found on TechOrcas.";
  return {
    baseUrl,
    statusCode: 404,
    noindex: true,
    title: "404 - Page Not Found | TechOrcas",
    description,
    canonicalUrl: `${baseUrl}${reqPath}`,
    ogType: "website",
    ogImage: `${baseUrl}/logo512.png`,
    jsonLd: null,
    semanticHtml: `<main><h1>404 - Page Not Found</h1><p>${escapeHtml(description)}</p><nav><a href="/">Back to Home</a> | <a href="/blog">Explore Blog</a> | <a href="/services">Services</a></nav></main>`,
    markdown: null,
  };
};

const buildServiceUnavailableSeoData = (reqPath, baseUrl) => {
  const description = "TechOrcas content database is temporarily reconnecting. Please retry in a moment.";
  return {
    baseUrl,
    statusCode: 503,
    retryAfter: 30,
    noindex: true,
    title: "Service Temporarily Unavailable | TechOrcas",
    description,
    canonicalUrl: `${baseUrl}${reqPath}`,
    ogType: "website",
    ogImage: `${baseUrl}/logo512.png`,
    jsonLd: null,
    semanticHtml: `<main><h1>Service Temporarily Unavailable</h1><p>${escapeHtml(description)}</p><nav><a href="/">Back to Home</a> | <a href="/blog">Explore Blog</a></nav></main>`,
    markdown: null,
  };
};

const buildSeoDataForRequest = async (reqPath) => {
  const baseUrl = getBaseUrl();
  const normalizedPath = (reqPath || "/").split("?")[0];
  const cleanKey = normalizedPath.length > 1 ? normalizedPath.replace(/\/+$/, "") : "/";
  const lowerKey = cleanKey.toLowerCase();
  const noindex = isNoIndexPath(cleanKey);

  if (cleanKey === "/") {
    return buildHomepageSeoData(baseUrl);
  }

  const serviceMatch = cleanKey.match(/^\/services\/([^/]+)$/i);
  if (serviceMatch) {
    const serviceSeo = buildServiceDetailSeoData(safeDecodeURIComponent(serviceMatch[1]), baseUrl);
    return serviceSeo || buildNotFoundSeoData(cleanKey, baseUrl);
  }

  const portfolioMatch = cleanKey.match(/^\/portfolio\/([^/]+)$/i);
  if (portfolioMatch) {
    const projectSeo = buildPortfolioDetailSeoData(safeDecodeURIComponent(portfolioMatch[1]), baseUrl);
    return projectSeo || buildNotFoundSeoData(cleanKey, baseUrl);
  }

  const articleMatch = cleanKey.match(/^\/(?:blog|article|story)\/([^/]+)$/i);
  if (articleMatch) {
    if (mongoose.connection.readyState !== 1) {
      return buildServiceUnavailableSeoData(cleanKey, baseUrl);
    }
    const slugParam = safeDecodeURIComponent(articleMatch[1]);
    const articleSeo = await buildArticleSeoData(slugParam, baseUrl);
    if (articleSeo) {
      return { ...articleSeo, noindex, statusCode: 200 };
    }
    return buildNotFoundSeoData(cleanKey, baseUrl);
  }

  if (lowerKey === "/blog") {
    const stories = await fetchLatestStoriesForCrawler(10);
    const title = buildTitle("TechOrcas Blog | Spring AI, React & Node.js Guides", "", 60);
    const description = buildMetaDescription(
      "Engineering guides on Spring AI RAG architecture, React TypeScript web apps, Node.js deployment, and AI search visibility SEO by TechOrcas.",
      155
    );
    return {
      baseUrl,
      statusCode: 200,
      title,
      description,
      canonicalUrl: `${baseUrl}/blog`,
      ogType: "website",
      ogImage: `${baseUrl}/logo512.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Blog",
            name: "TechOrcas Engineering Blog",
            url: `${baseUrl}/blog`,
            description,
            publisher: {
              "@type": "Organization",
              "@id": `${baseUrl}/#organization`,
              name: "TechOrcas",
              url: baseUrl,
            },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/blog` },
            ],
          },
        ],
      },
      semanticHtml: `<main><h1>TechOrcas Engineering Blog</h1><p>${escapeHtml(description)}</p>${buildArticleListHtml(stories, baseUrl)}</main>`,
      markdown: [
        "# TechOrcas Engineering Blog",
        "",
        description,
        "",
        ...stories.map((s) => `- [${s.title}](${baseUrl}/blog/${encodeURIComponent(String(s.slug || s._id))}): ${getCleanExcerpt(s, 150)}`),
      ].join("\n"),
    };
  }

  const staticMeta = STATIC_PAGE_META[lowerKey];
  if (staticMeta) {
    const canonicalUrl = `${baseUrl}${lowerKey}`;
    const staticGraph = [
      {
        "@type": staticMeta.isTool ? "WebApplication" : staticMeta.schemaType || "WebPage",
        ...(staticMeta.isTool ? { "@id": `${canonicalUrl}#webapp` } : {}),
        name: staticMeta.title,
        description: staticMeta.description,
        url: canonicalUrl,
        ...(staticMeta.isTool
          ? {
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires JavaScript",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              publisher: { "@type": "Organization", "@id": `${baseUrl}/#organization`, name: "TechOrcas", url: baseUrl },
            }
          : {
              isPartOf: { "@type": "WebSite", "@id": `${baseUrl}/#website`, name: "TechOrcas", url: baseUrl },
            }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
          { "@type": "ListItem", position: 2, name: staticMeta.heading, item: canonicalUrl },
        ],
      },
    ];

    if (lowerKey === "/about" || lowerKey === "/contact") {
      staticGraph.push({
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${baseUrl}/#organization`,
        name: "TechOrcas",
        url: baseUrl,
        email: STUDIO_INFO.email,
        address: STUDIO_INFO.address,
        logo: `${baseUrl}/logo192.png`,
        sameAs: STUDIO_INFO.sameAs,
      });
    }

    if (Array.isArray(staticMeta.faqs) && staticMeta.faqs.length > 0) {
      staticGraph.push({
        "@type": "FAQPage",
        mainEntity: staticMeta.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      });
    }

    return {
      baseUrl,
      statusCode: 200,
      title: staticMeta.title,
      description: staticMeta.description,
      canonicalUrl,
      ogType: "website",
      ogImage: `${baseUrl}/logo512.png`,
      noindex,
      jsonLd: { "@context": "https://schema.org", "@graph": staticGraph },
      semanticHtml: `<main><h1>${escapeHtml(staticMeta.heading)}</h1><p>${escapeHtml(staticMeta.summary)}</p>${staticMeta.extraHtml || ""}${renderFaqsHtml(staticMeta.faqs)}<nav><a href="/">Home</a> | <a href="/services">Services</a> | <a href="/solutions">Solutions</a> | <a href="/portfolio">Portfolio</a> | <a href="/tools/ai-visibility-checker">AI Visibility Checker</a> | <a href="/blog">Blog</a> | <a href="/about">About</a> | <a href="/contact">Contact</a> | <a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms &amp; Conditions</a></nav></main>`,
      markdown: [
        `# ${staticMeta.heading}`,
        "",
        staticMeta.summary,
        "",
        ...(staticMeta.extraMarkdown ? [staticMeta.extraMarkdown, ""] : []),
        ...(Array.isArray(staticMeta.faqs) && staticMeta.faqs.length
          ? ["## Frequently Asked Questions", ...staticMeta.faqs.flatMap((f) => [`### ${f.q}`, f.a, ""])]
          : []),
        `URL: ${canonicalUrl}`,
      ].join("\n"),
    };
  }

  // Known auth/private SPA routes or protected story sub-routes still render the SPA shell with 200 + noindex
  const isStoryActionRoute = /^\/story\/[^/]+\/(?:like|edit|delete|addcomment)$/i.test(cleanKey);
  if (VALID_SPA_EXACT_ROUTES.has(lowerKey) || isStoryActionRoute) {
    const canonicalUrl = `${baseUrl}${cleanKey}`;
    return {
      baseUrl,
      statusCode: 200,
      title: "TechOrcas — Intelligent Digital Solutions & Engineering Insights",
      description: STUDIO_INFO.description,
      canonicalUrl,
      ogType: "website",
      ogImage: `${baseUrl}/logo512.png`,
      noindex,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": ["Organization", "LocalBusiness"],
        name: "TechOrcas",
        url: baseUrl,
        email: STUDIO_INFO.email,
        address: STUDIO_INFO.address,
        logo: `${baseUrl}/logo192.png`,
        description: STUDIO_INFO.description,
      },
      semanticHtml: `<main><h1>TechOrcas</h1><p>${escapeHtml(STUDIO_INFO.description)}</p><nav><a href="/">Home</a> | <a href="/services">Services</a> | <a href="/solutions">Solutions</a> | <a href="/blog">Blog</a> | <a href="/about">About</a> | <a href="/contact">Contact</a> | <a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms &amp; Conditions</a></nav></main>`,
      markdown: null,
    };
  }

  return buildNotFoundSeoData(cleanKey, baseUrl);
};

module.exports = {
  getBaseUrl,
  escapeHtml,
  safeJsonLd,
  stripHtml,
  getCleanExcerpt,
  resolveStoryImageUrl,
  injectSeoIntoHtml,
  buildSeoDataForRequest,
  isNoIndexPath,
};
