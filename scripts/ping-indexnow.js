const fs = require("fs");
const path = require("path");

const envPath = path.resolve(__dirname, "../.env");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx <= 0) continue;
    const k = trimmed.slice(0, eqIdx).trim();
    const v = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!(k in process.env)) {
      process.env[k] = v;
    }
  }
}

const { SITE_URL, getIndexNowKey } = require("../Backend/Helpers/seo/indexNowConfig");
const { SERVICES_CATALOG, PORTFOLIO_CATALOG } = require("../Backend/Helpers/seo/siteCatalog");

const STATIC_PATHS = [
  "/",
  "/services",
  "/solutions",
  "/portfolio",
  "/tools",
  "/tools/ai-visibility-checker",
  "/blog",
  "/about",
  "/contact",
];

async function collectSitemapUrls(baseUrl) {
  const fallback = [
    ...STATIC_PATHS.map((p) => `${baseUrl}${p}`),
    ...SERVICES_CATALOG.map((s) => `${baseUrl}/services/${s.slug}`),
    ...PORTFOLIO_CATALOG.map((p) => `${baseUrl}/portfolio/${p.slug}`),
  ];

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(`${baseUrl}/sitemap.xml`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return fallback;

    const xml = await res.text();
    const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/gi)]
      .map((m) => m[1].trim())
      .filter((u) => u.startsWith(baseUrl) && !u.endsWith("/privacy") && !u.endsWith("/terms"));

    return matches.length > 0 ? Array.from(new Set(matches)) : fallback;
  } catch (_) {
    return fallback;
  }
}

async function pingIndexNow() {
  const key = getIndexNowKey();
  const keyLocation = `${SITE_URL}/${key}.txt`;
  const host = new URL(SITE_URL).hostname;
  const urlList = await collectSitemapUrls(SITE_URL);

  const payload = {
    host,
    key,
    keyLocation,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to IndexNow for ${host}...`);
  console.log(`Key location: ${keyLocation}`);

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const bodyText = await response.text().catch(() => "");
  console.log(`IndexNow response: HTTP ${response.status} ${response.statusText}`);
  if (bodyText) {
    console.log(bodyText);
  }

  if (!response.ok) {
    process.exitCode = 1;
  }
}

pingIndexNow().catch((err) => {
  console.error("IndexNow submission failed:", err.message);
  process.exit(1);
});
