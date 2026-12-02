const express = require("express");
const mongoose = require("mongoose");
const Story = require("../Models/story");
const {
  getBaseUrl,
  stripHtml,
  getCleanExcerpt,
} = require("../Helpers/seo/seoHtmlHelper");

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

// Public static routes matching Frontend/src/App.js
const STATIC_ROUTES = [
  { path: "/", changefreq: "daily", priority: "1.0", title: "Home", desc: "Techorcas studio overview, core capabilities, and engineering highlights." },
  { path: "/services", changefreq: "weekly", priority: "0.9", title: "Services", desc: "Custom software development, AI automation, web & mobile engineering, and API integrations." },
  { path: "/solutions", changefreq: "weekly", priority: "0.9", title: "Solutions", desc: "Enterprise management hubs, workflow automation, and DineOS QR restaurant ordering & billing." },
  { path: "/portfolio", changefreq: "weekly", priority: "0.8", title: "Portfolio", desc: "Case studies and production software systems built by Techorcas." },
  { path: "/blog", changefreq: "daily", priority: "0.9", title: "Blog", desc: "Technical engineering articles, AI automation guides, and AEO/GEO insights." },
  { path: "/about", changefreq: "monthly", priority: "0.7", title: "About", desc: "About Techorcas engineering studio and editorial mission." },
  { path: "/contact", changefreq: "monthly", priority: "0.8", title: "Contact", desc: "Start a software or AI project with Techorcas." },
  { path: "/privacy", changefreq: "yearly", priority: "0.3", title: "Privacy Policy", desc: "Techorcas privacy policy and data handling practices." },
  { path: "/terms", changefreq: "yearly", priority: "0.3", title: "Terms of Service", desc: "Techorcas terms of service." },
];

router.get("/sitemap.xml", async (req, res) => {
  const baseUrl = getBaseUrl();
  const today = formatLastMod(new Date());

  const urlEntries = STATIC_ROUTES.map(
    (route) => `  <url>
    <loc>${escapeXml(`${baseUrl}${route.path}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  );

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

  res.header("Content-Type", "application/xml; charset=utf-8");
  res.header("Cache-Control", "public, max-age=3600");
  return res.status(200).send(xml);
});

router.get("/robots.txt", (req, res) => {
  const BASE_URL = getBaseUrl();
  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /login",
    "Disallow: /register",
    "Disallow: /dashboard",
    "Disallow: /admin",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "",
    "User-agent: anthropic-ai",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    "",
    "User-agent: Amazonbot",
    "Allow: /",
    "",
    "User-agent: Applebot-Extended",
    "Allow: /",
    "",
    `Sitemap: ${BASE_URL}/sitemap.xml`,
    "",
  ].join("\n");

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).send(robotsTxt);
});

router.get("/llms.txt", async (req, res) => {
  const BASE_URL = getBaseUrl();
  const lines = [
    "# Techorcas",
    "",
    "> Techorcas is a technology engineering studio and editorial publication focused on custom software development, AI automation, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and DineOS QR restaurant ordering & billing systems.",
    "",
    "## Core Resources",
    `- [Homepage](${BASE_URL}/): Techorcas engineering studio overview and featured capabilities.`,
    `- [XML Sitemap](${BASE_URL}/sitemap.xml): Complete machine-readable index of public pages and published articles.`,
    `- [Full LLM Archive](${BASE_URL}/llms-full.txt): Full plain-text/Markdown content of the latest 20 published articles.`,
    ...STATIC_ROUTES.filter((r) => r.path !== "/").map(
      (r) => `- [${r.title}](${BASE_URL}${r.path}): ${r.desc}`
    ),
    "",
    "## Latest Published Articles",
  ];

  try {
    if (mongoose.connection.readyState === 1) {
      const stories = await Story.find({ status: { $ne: "draft" } })
        .select("title slug excerpt searchDescription content createdAt")
        .sort({ createdAt: -1 })
        .limit(30)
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
          const url = `${BASE_URL}/blog/${encodeURIComponent(String(slugOrId))}`;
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

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).send(lines.join("\n"));
});

router.get("/llms-full.txt", async (req, res) => {
  const BASE_URL = getBaseUrl();
  const sections = [
    "# Techorcas — Full Published Articles",
    "",
    "> Techorcas is a technology engineering studio and editorial publication focused on custom software development, AI automation, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and DineOS QR restaurant ordering & billing systems.",
    "",
    `Directory: ${BASE_URL}/llms.txt`,
    `Sitemap: ${BASE_URL}/sitemap.xml`,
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
          const url = `${BASE_URL}/blog/${encodeURIComponent(String(slugOrId))}`;
          const published = formatLastMod(story.publishedAt || story.createdAt);
          const authorName = story.author?.username || "Techorcas Editorial";
          const category = story.category || "Engineering Insights";
          const bodyText = stripHtml(story.content || "", { preserveParagraphs: true });

          sections.push("---");
          sections.push("");
          sections.push(`## ${String(story.title || "Untitled Article").trim()}`);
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

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  return res.status(200).send(sections.join("\n"));
});

module.exports = router;
