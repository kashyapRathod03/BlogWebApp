const express = require("express");
const Story = require("../Models/story");

const router = express.Router();

const getBaseUrl = () =>
  (process.env.FRONTEND_URL || "https://techorcas.com").replace(/\/$/, "");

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

// Public static routes matching Frontend/src/App.js
const STATIC_ROUTES = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/services", changefreq: "weekly", priority: "0.9" },
  { path: "/solutions", changefreq: "weekly", priority: "0.9" },
  { path: "/portfolio", changefreq: "weekly", priority: "0.8" },
  { path: "/blog", changefreq: "daily", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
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
    const stories = await Story.find({ status: { $ne: "draft" } })
      .select("slug _id updatedAt createdAt")
      .sort({ updatedAt: -1, createdAt: -1 })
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
  const baseUrl = getBaseUrl();
  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /login",
    "Disallow: /register",
    "Disallow: /dashboard",
    "Disallow: /admin",
    "",
    `Sitemap: ${baseUrl}/sitemap.xml`,
    "",
  ].join("\n");

  res.type("text/plain");
  res.header("Cache-Control", "public, max-age=3600");
  return res.status(200).send(robotsTxt);
});

module.exports = router;
