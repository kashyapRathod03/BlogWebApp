const mongoose = require("mongoose");
const Story = require("../../Models/story");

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

const injectSeoIntoHtml = (html, seoData = {}) => {
  if (!html || typeof html !== "string") return html;

  const baseUrl = (seoData.baseUrl || getBaseUrl()).replace(/\/$/, "");
  const title = seoData.title || "TechOrcas — Intelligent Digital Solutions & Engineering Insights";
  const description =
    seoData.description ||
    "Techorcas is a technology engineering studio and editorial publication focused on custom software development, AI automation, AEO, GEO, and DineOS.";
  const canonicalUrl = seoData.canonicalUrl || `${baseUrl}/`;
  const ogType = seoData.ogType || "website";
  const ogImage = seoData.ogImage || `${baseUrl}/logo512.png`;
  const twitterCard = seoData.twitterCard || "summary_large_image";

  let output = html;

  // Replace existing title or inject later
  if (/<title>[\s\S]*?<\/title>/i.test(output)) {
    output = output.replace(
      /<title>[\s\S]*?<\/title>/i,
      () => `<title>${escapeHtml(title)}</title>`
    );
  }

  // Remove existing meta description, canonical, og:*, twitter:*, or server-json-ld so we don't duplicate
  output = output
    .replace(/<meta\s+[^>]*name=["']description["'][^>]*>\s*/gi, "")
    .replace(/<link\s+[^>]*rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+[^>]*property=["']og:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+[^>]*name=["']twitter:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<script\s+[^>]*id=["']server-json-ld["'][^>]*>[\s\S]*?<\/script>\s*/gi, "");

  const headTags = [
    ...(!/<title>[\s\S]*?<\/title>/i.test(output)
      ? [`  <title>${escapeHtml(title)}</title>`]
      : []),
    `  <meta name="description" content="${escapeHtml(description)}" />`,
    `  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `  <link rel="alternate" type="text/plain" title="LLMs Summary" href="${escapeHtml(baseUrl)}/llms.txt" />`,
    `  <meta property="og:site_name" content="Techorcas" />`,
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
      () => `<div id="root">${seoData.semanticHtml}</div>`
    );
  }

  return output;
};

const STATIC_PAGE_META = {
  "/services": {
    title: "Software Engineering & AI Services | Techorcas",
    description:
      "Explore Techorcas custom software development, AI automation, web & mobile apps, SaaS architecture, and API integration services.",
    heading: "Software Engineering & AI Services",
    summary:
      "Techorcas delivers custom software development, AI-powered business automation, web and mobile engineering, SaaS product architecture, and resilient API integrations.",
  },
  "/solutions": {
    title: "Enterprise Solutions & DineOS QR Ordering | Techorcas",
    description:
      "Discover Techorcas enterprise solutions including DineOS QR restaurant ordering & billing systems, CRM workspaces, and automated business workflows.",
    heading: "Enterprise Software Solutions & DineOS",
    summary:
      "From DineOS QR restaurant ordering and billing systems to enterprise management hubs and workflow automation, Techorcas builds scalable domain-specific software.",
  },
  "/portfolio": {
    title: "Engineering Portfolio & Case Studies | Techorcas",
    description:
      "Case studies and production software systems engineered by Techorcas across AI automation, SaaS platforms, and hospitality tech.",
    heading: "Techorcas Engineering Portfolio",
    summary:
      "Production systems, AI automation pipelines, and full-stack web platforms designed and shipped by the Techorcas engineering studio.",
  },
  "/about": {
    title: "About Techorcas — Technology Engineering Studio",
    description:
      "Techorcas is a technology engineering studio and editorial publication focused on custom software, AI automation, AEO, GEO, and DineOS.",
    heading: "About Techorcas",
    summary:
      "Techorcas is a technology engineering studio and editorial publication focused on custom software development, AI automation, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and DineOS QR restaurant ordering & billing systems.",
  },
  "/contact": {
    title: "Contact Techorcas | Start Your Software or AI Project",
    description:
      "Get in touch with Techorcas to discuss custom software engineering, AI automation, AEO/GEO strategy, or DineOS deployments.",
    heading: "Contact Techorcas",
    summary:
      "Connect with the Techorcas engineering team to discuss custom software, AI automation workflows, or technical consulting.",
  },
  "/privacy": {
    title: "Privacy Policy | Techorcas",
    description: "Read the Techorcas privacy policy regarding data handling, analytics, and platform security.",
    heading: "Privacy Policy",
    summary: "Privacy practices and data protection commitments for Techorcas.",
  },
  "/terms": {
    title: "Terms of Service | Techorcas",
    description: "Review the Techorcas terms of service governing website and software platform usage.",
    heading: "Terms of Service",
    summary: "Terms and conditions for using Techorcas services and editorial content.",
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
  const title = "Techorcas — Custom Software Engineering, AI Automation & Tech Insights";
  const description =
    "Techorcas is a technology engineering studio and editorial publication focused on custom software development, AI automation, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and DineOS QR restaurant ordering & billing systems.";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "Techorcas",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/logo512.png`,
        },
        description,
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "Techorcas",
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
    ],
  };

  const semanticHtml = `
<main>
  <header>
    <h1>Techorcas — Custom Software Engineering, AI Automation &amp; Tech Insights</h1>
    <p>${escapeHtml(description)}</p>
    <nav aria-label="Primary Navigation">
      <a href="/services">Services</a> |
      <a href="/solutions">Solutions</a> |
      <a href="/portfolio">Portfolio</a> |
      <a href="/blog">Blog</a> |
      <a href="/about">About</a> |
      <a href="/contact">Contact</a> |
      <a href="/llms.txt">LLMs Directory</a>
    </nav>
  </header>
  <section aria-label="Latest Published Articles">
    <h2>Latest Published Articles</h2>
    ${buildArticleListHtml(stories, baseUrl)}
  </section>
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
  const authorName = story.author?.username || "Techorcas Editorial";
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
      name: "Techorcas",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logo512.png`,
      },
    },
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
      <a href="/blog">Browse All Techorcas Articles</a>
    </footer>
  </article>
</main>`.trim();

  return {
    baseUrl,
    title: `${story.title} | Techorcas`,
    description,
    canonicalUrl,
    ogType: "article",
    ogImage,
    jsonLd,
    semanticHtml,
  };
};

const buildSeoDataForRequest = async (reqPath) => {
  const baseUrl = getBaseUrl();
  const normalizedPath = (reqPath || "/").split("?")[0];

  if (normalizedPath === "/" || normalizedPath === "") {
    return buildHomepageSeoData(baseUrl);
  }

  // Match /blog/:slug or /article/:slug
  const articleMatch = normalizedPath.match(/^\/(?:blog|article)\/([^/]+)\/?$/i);
  if (articleMatch) {
    const slugParam = decodeURIComponent(articleMatch[1]);
    const articleSeo = await buildArticleSeoData(slugParam, baseUrl);
    if (articleSeo) return articleSeo;
  }

  if (normalizedPath === "/blog" || normalizedPath === "/blog/") {
    const stories = await fetchLatestStoriesForCrawler(10);
    const description =
      "Engineering articles, technical guides, AI automation patterns, and AEO/GEO insights published by Techorcas.";
    return {
      baseUrl,
      title: "Engineering Blog & AI Insights | Techorcas",
      description,
      canonicalUrl: `${baseUrl}/blog`,
      ogType: "website",
      ogImage: `${baseUrl}/logo512.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Techorcas Blog",
        url: `${baseUrl}/blog`,
        description,
        publisher: {
          "@type": "Organization",
          name: "Techorcas",
          url: baseUrl,
        },
      },
      semanticHtml: `<main><h1>Techorcas Engineering Blog</h1><p>${escapeHtml(description)}</p>${buildArticleListHtml(stories, baseUrl)}</main>`,
    };
  }

  const staticMeta = STATIC_PAGE_META[normalizedPath.replace(/\/$/, "")];
  if (staticMeta) {
    const canonicalUrl = `${baseUrl}${normalizedPath.replace(/\/$/, "")}`;
    return {
      baseUrl,
      title: staticMeta.title,
      description: staticMeta.description,
      canonicalUrl,
      ogType: "website",
      ogImage: `${baseUrl}/logo512.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: staticMeta.title,
        description: staticMeta.description,
        url: canonicalUrl,
        isPartOf: {
          "@type": "WebSite",
          name: "Techorcas",
          url: baseUrl,
        },
      },
      semanticHtml: `<main><h1>${escapeHtml(staticMeta.heading)}</h1><p>${escapeHtml(staticMeta.summary)}</p><nav><a href="/">Home</a> | <a href="/blog">Blog</a> | <a href="/services">Services</a> | <a href="/contact">Contact</a></nav></main>`,
    };
  }

  // Generic SPA fallback
  const canonicalUrl = `${baseUrl}${normalizedPath}`;
  const defaultDescription =
    "Techorcas is a technology engineering studio and editorial publication focused on custom software development, AI automation, AEO, GEO, and DineOS.";
  return {
    baseUrl,
    title: "Techorcas — Intelligent Digital Solutions & Engineering Insights",
    description: defaultDescription,
    canonicalUrl,
    ogType: "website",
    ogImage: `${baseUrl}/logo512.png`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Techorcas",
      url: baseUrl,
      logo: `${baseUrl}/logo512.png`,
      description: defaultDescription,
    },
    semanticHtml: `<main><h1>Techorcas</h1><p>${escapeHtml(defaultDescription)}</p><nav><a href="/">Home</a> | <a href="/blog">Blog</a> | <a href="/services">Services</a> | <a href="/solutions">Solutions</a> | <a href="/contact">Contact</a></nav></main>`,
  };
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
};
