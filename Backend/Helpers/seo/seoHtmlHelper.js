const mongoose = require("mongoose");
const Story = require("../../Models/story");
const {
  STUDIO_INFO,
  SERVICES_CATALOG,
  SOLUTIONS_CATALOG,
  PORTFOLIO_CATALOG,
  CORE_FAQS,
} = require("./siteCatalog");

const DEFAULT_BASE_URL = "https://techorcas.com";

const getBaseUrl = () =>
  (process.env.FRONTEND_URL || DEFAULT_BASE_URL).replace(/\/$/, "");

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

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
      () =>
        `<div id="root"></div>\n    <div id="seo-ssr-content" class="sr-only" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">${seoData.semanticHtml}</div>`
    );
  }

  return output;
};

const STATIC_PAGE_META = {
  "/services": {
    title: "Software Engineering & AI Services | TechOrcas",
    description:
      "Explore TechOrcas custom software development, AI automation, web & mobile apps, SaaS architecture, and API integration services.",
    heading: "Software Engineering & AI Services",
    summary:
      "TechOrcas delivers 12 focused engineering services spanning custom software development, AI-powered business automation, web and mobile engineering, SaaS product architecture, and resilient API integrations.",
  },
  "/solutions": {
    title: "Enterprise Solutions & AI Workflows | TechOrcas",
    description:
      "Discover TechOrcas enterprise solutions including AI-powered automation, custom CRM/ERP workspaces, SaaS platforms, and data reporting hubs.",
    heading: "Enterprise Software & AI Solutions",
    summary:
      "From grounded RAG knowledge systems and workflow automation to enterprise management hubs and multi-tenant SaaS platforms, TechOrcas builds scalable domain-specific software.",
  },
  "/portfolio": {
    title: "Engineering Portfolio & Case Studies | TechOrcas",
    description:
      "Live platforms and engineering reference architectures engineered by TechOrcas across web, AI automation, SaaS platforms, and enterprise operations.",
    heading: "TechOrcas Engineering Portfolio",
    summary:
      "Production systems, AI automation blueprints, and full-stack web platforms designed and shipped by the TechOrcas engineering studio.",
  },
  "/about": {
    title: "About TechOrcas — Technology Engineering Studio",
    description:
      "TechOrcas is a technology engineering studio and editorial publication focused on custom software, AI automation, and scalable digital platforms.",
    heading: "About TechOrcas",
    summary: STUDIO_INFO.description,
  },
  "/contact": {
    title: "Contact TechOrcas | Start Your Software or AI Project",
    description:
      "Get in touch with TechOrcas at partners@techorcas.com to discuss custom software engineering, AI automation, or technical consulting.",
    heading: "Contact TechOrcas",
    summary:
      "Connect with the TechOrcas engineering team at partners@techorcas.com to discuss custom software, AI automation workflows, or technical consulting.",
  },
  "/privacy": {
    title: "Privacy Policy | TechOrcas",
    description: "Read the TechOrcas privacy policy regarding data handling, analytics, and platform security.",
    heading: "Privacy Policy",
    summary: "Privacy practices and data protection commitments for TechOrcas.",
  },
  "/terms": {
    title: "Terms of Service | TechOrcas",
    description: "Review the TechOrcas terms of service governing website and software platform usage.",
    heading: "Terms of Service",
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
    const queryFilter = mongoose.Types.ObjectId.isValid(slugParam)
      ? { $or: [{ slug: slugParam }, { _id: slugParam }], status: { $ne: "draft" } }
      : { slug: slugParam, status: { $ne: "draft" } };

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
  const title = "TechOrcas — Custom Software Engineering, AI Automation & Tech Insights";
  const description = STUDIO_INFO.description;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${baseUrl}/#organization`,
        name: "TechOrcas",
        url: baseUrl,
        email: STUDIO_INFO.email,
        telephone: STUDIO_INFO.telephone,
        address: STUDIO_INFO.address,
        logo: `${baseUrl}/logo192.png`,
        image: `${baseUrl}/logo512.png`,
        sameAs: STUDIO_INFO.sameAs,
        contactPoint: {
          "@type": "ContactPoint",
          email: STUDIO_INFO.email,
          telephone: STUDIO_INFO.telephone,
          contactType: "customer service",
          availableLanguage: ["English"],
        },
        description,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${baseUrl}/#service`,
        name: "TechOrcas Software Engineering & AI Studio",
        url: baseUrl,
        email: STUDIO_INFO.email,
        telephone: STUDIO_INFO.telephone,
        address: STUDIO_INFO.address,
        image: `${baseUrl}/logo512.png`,
        description,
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

  const semanticHtml = `
<main>
  <header>
    <h1>TechOrcas — Building Intelligent Digital Solutions for a Smarter Future</h1>
    <p>${escapeHtml(description)}</p>
    <nav aria-label="Primary Navigation">
      <a href="/services">Services</a> |
      <a href="/solutions">Solutions</a> |
      <a href="/portfolio">Portfolio</a> |
      <a href="/blog">Blog</a> |
      <a href="/about">About</a> |
      <a href="/contact">Contact</a> |
      <a href="/privacy">Privacy Policy</a> |
      <a href="/terms">Terms &amp; Conditions</a> |
      <a href="/llms.txt">LLMs Directory</a>
    </nav>
  </header>
  <section aria-label="Core Engineering Services">
    <h2>Core Engineering Services</h2>
    <ul>
      ${servicesLinks}
    </ul>
  </section>
  <section aria-label="Latest Published Articles">
    <h2>Latest Published Articles</h2>
    ${buildArticleListHtml(stories, baseUrl)}
  </section>
  <footer>
    <a href="/about">About Us</a> |
    <a href="/contact">Contact</a> |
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

const buildServiceDetailSeoData = (slug, baseUrl) => {
  const service = SERVICES_CATALOG.find((s) => s.slug === slug);
  if (!service) return null;
  const canonicalUrl = `${baseUrl}/services/${service.slug}`;
  const graph = [
    {
      "@type": "Service",
      name: service.title,
      serviceType: service.category,
      description: service.shortDesc,
      url: canonicalUrl,
      provider: {
        "@type": "Organization",
        name: "TechOrcas",
        url: baseUrl,
        email: STUDIO_INFO.email,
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
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  return {
    baseUrl,
    title: `${service.title} | TechOrcas`,
    description: service.shortDesc,
    canonicalUrl,
    ogType: "website",
    ogImage: `${baseUrl}/logo512.png`,
    jsonLd: { "@context": "https://schema.org", "@graph": graph },
    semanticHtml: `<main><h1>${escapeHtml(service.title)}</h1><p>${escapeHtml(service.shortDesc)}</p><h2>Deliverables</h2><ul>${service.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul></main>`,
    markdown: [
      `# ${service.title}`,
      "",
      `Category: ${service.category}`,
      "",
      service.shortDesc,
      "",
      "## Deliverables",
      ...service.deliverables.map((d) => `- ${d}`),
      "",
      "## Technologies",
      service.technologies.join(", "),
      "",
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
  return {
    baseUrl,
    title: `${project.title} | TechOrcas`,
    description: project.shortDesc,
    canonicalUrl,
    ogType: "article",
    ogImage: `${baseUrl}/logo512.png`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          name: project.title,
          description: project.shortDesc,
          url: canonicalUrl,
          creator: { "@type": "Organization", name: "TechOrcas", url: baseUrl },
        },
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
    semanticHtml: `<main><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.shortDesc)}</p><p>Technologies: ${escapeHtml(project.technologies.join(", "))}</p></main>`,
    markdown: [
      `# ${project.title}`,
      "",
      `${project.category} · ${project.badge}`,
      "",
      project.shortDesc,
      "",
      `Technologies: ${project.technologies.join(", ")}`,
    ].join("\n"),
  };
};

const buildArticleSeoData = async (slugParam, baseUrl) => {
  const story = await findStoryBySlugOrId(slugParam);
  if (!story) {
    return null;
  }

  const slugOrId = story.slug || story._id;
  const canonicalUrl = `${baseUrl}/blog/${encodeURIComponent(String(slugOrId))}`;
  const description = getCleanExcerpt(story, 155) || story.title;
  const ogImage = resolveStoryImageUrl(story.image, baseUrl);
  const datePublished = formatIsoDate(story.publishedAt || story.createdAt);
  const dateModified = formatIsoDate(story.updatedAt || story.publishedAt || story.createdAt);
  const authorName = story.author?.username || "TechOrcas Editorial";
  const category = story.category || "Engineering Insights";

  const plainBody = stripHtml(story.content || "", { preserveParagraphs: true });
  const bodyParagraphs = plainBody
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("\n      ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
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
          "@type": "Person",
          name: authorName,
        },
        publisher: {
          "@type": "Organization",
          name: "TechOrcas",
          url: baseUrl,
          logo: {
            "@type": "ImageObject",
            url: `${baseUrl}/logo512.png`,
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
    ],
  };

  const semanticHtml = `
<main>
  <article>
    <header>
      <p>${escapeHtml(category)}</p>
      <h1>${escapeHtml(story.title)}</h1>
      <p>By ${escapeHtml(authorName)} · Published <time datetime="${escapeHtml(datePublished)}">${escapeHtml(datePublished.split("T")[0])}</time></p>
    </header>
    <section>
      ${bodyParagraphs || `<p>${escapeHtml(description)}</p>`}
    </section>
    <footer>
      <a href="/blog">Browse All TechOrcas Articles</a>
    </footer>
  </article>
</main>`.trim();

  return {
    baseUrl,
    title: `${story.title} | TechOrcas`,
    description,
    canonicalUrl,
    ogType: "article",
    ogImage,
    jsonLd,
    semanticHtml,
    markdown: [
      `# ${story.title}`,
      "",
      `- Category: ${category}`,
      `- Author: ${authorName}`,
      `- Published: ${datePublished.split("T")[0]}`,
      `- Canonical URL: ${canonicalUrl}`,
      "",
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
    const serviceSeo = buildServiceDetailSeoData(decodeURIComponent(serviceMatch[1]), baseUrl);
    return serviceSeo || buildNotFoundSeoData(cleanKey, baseUrl);
  }

  const portfolioMatch = cleanKey.match(/^\/portfolio\/([^/]+)$/i);
  if (portfolioMatch) {
    const projectSeo = buildPortfolioDetailSeoData(decodeURIComponent(portfolioMatch[1]), baseUrl);
    return projectSeo || buildNotFoundSeoData(cleanKey, baseUrl);
  }

  const articleMatch = cleanKey.match(/^\/(?:blog|article|story)\/([^/]+)$/i);
  if (articleMatch) {
    const slugParam = decodeURIComponent(articleMatch[1]);
    const articleSeo = await buildArticleSeoData(slugParam, baseUrl);
    if (articleSeo) {
      return { ...articleSeo, noindex, statusCode: 200 };
    }
    if (mongoose.connection.readyState === 1) {
      return buildNotFoundSeoData(cleanKey, baseUrl);
    }
  }

  if (lowerKey === "/blog") {
    const stories = await fetchLatestStoriesForCrawler(10);
    const description =
      "Engineering articles, technical guides, AI automation patterns, and full-stack software insights published by TechOrcas.";
    return {
      baseUrl,
      statusCode: 200,
      title: "Engineering Blog & AI Insights | TechOrcas",
      description,
      canonicalUrl: `${baseUrl}/blog`,
      ogType: "website",
      ogImage: `${baseUrl}/logo512.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "TechOrcas Blog",
        url: `${baseUrl}/blog`,
        description,
        publisher: {
          "@type": "Organization",
          name: "TechOrcas",
          url: baseUrl,
        },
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
    return {
      baseUrl,
      statusCode: 200,
      title: staticMeta.title,
      description: staticMeta.description,
      canonicalUrl,
      ogType: "website",
      ogImage: `${baseUrl}/logo512.png`,
      noindex,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: staticMeta.title,
        description: staticMeta.description,
        url: canonicalUrl,
        isPartOf: {
          "@type": "WebSite",
          name: "TechOrcas",
          url: baseUrl,
        },
      },
      semanticHtml: `<main><h1>${escapeHtml(staticMeta.heading)}</h1><p>${escapeHtml(staticMeta.summary)}</p><nav><a href="/">Home</a> | <a href="/services">Services</a> | <a href="/solutions">Solutions</a> | <a href="/portfolio">Portfolio</a> | <a href="/blog">Blog</a> | <a href="/about">About</a> | <a href="/contact">Contact</a> | <a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms &amp; Conditions</a></nav></main>`,
      markdown: [
        `# ${staticMeta.heading}`,
        "",
        staticMeta.summary,
        "",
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
        telephone: STUDIO_INFO.telephone,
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
