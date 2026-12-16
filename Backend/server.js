const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const IndexRoute = require("./Routers/index");
const connectDatabase = require("./Helpers/database/connectDatabase");
const customErrorHandler = require("./Middlewares/Errors/customErrorHandler");
const { cacheNoStore } = require("./Middlewares/cache/cacheControl");

// Load environment configuration (.env takes priority, with legacy Config/config.env fallback)
const envPaths = [
  path.resolve(__dirname, "../.env"),
  path.resolve(__dirname, ".env"),
  path.resolve(__dirname, "Config/config.env"),
  path.resolve(__dirname, "../Config/config.env"),
];

for (const envPath of envPaths) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

const { UPLOAD_DIR } = require("./Config/upload");
const seoRoute = require("./Routers/seo");
const {
  injectSeoIntoHtml,
  buildSeoDataForRequest,
  getBaseUrl,
} = require("./Helpers/seo/seoHtmlHelper");
const { SITE_URL, getIndexNowKey } = require("./Helpers/seo/indexNowConfig");

connectDatabase();

const app = express();
app.set("trust proxy", true);

// Security, Canonical Host Redirect (www -> https://techorcas.com 301) & Trailing Slash Normalization
app.disable("x-powered-by");
app.use((req, res, next) => {
  const rawHost = (req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim();
  const hostName = rawHost.split(":")[0].toLowerCase();
  const isGetOrHead = req.method === "GET" || req.method === "HEAD";
  const queryIndex = (req.originalUrl || "").indexOf("?");
  const qs = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : "";
  const cleanPath =
    req.path && req.path.length > 1 && req.path.endsWith("/")
      ? req.path.replace(/\/+$/, "") || "/"
      : req.path || "/";

  if (
    hostName &&
    hostName !== "localhost" &&
    hostName !== "127.0.0.1" &&
    hostName.startsWith("www.")
  ) {
    const apexDomain = hostName.replace(/^www\./, "");
    const targetBase = apexDomain.includes("techorcas") ? SITE_URL : `https://${apexDomain}`;
    return res.redirect(301, `${targetBase}${cleanPath}${qs}`);
  }

  if (
    isGetOrHead &&
    req.path &&
    req.path.length > 1 &&
    req.path.endsWith("/") &&
    !req.path.startsWith("/api/") &&
    !req.path.startsWith("/assets/") &&
    !req.path.startsWith("/uploads/")
  ) {
    return res.redirect(301, `${cleanPath}${qs}`);
  }

  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  next();
});

// Recover DA/PA & backlink equity from legacy HTML routes via 301 redirects
const LEGACY_REDIRECT_MAP = {
  "/home": "/",
  "/home.html": "/",
  "/index": "/",
  "/index.html": "/",
  "/web-services": "/services/web-application-development",
  "/web-services.html": "/services/web-application-development",
  "/app-services": "/services/mobile-application-development",
  "/app-services.html": "/services/mobile-application-development",
  "/blog-services": "/blog",
  "/blog-services.html": "/blog",
  "/seo-services": "/services/seo-and-ai-visibility",
  "/seo-services.html": "/services/seo-and-ai-visibility",
  "/graphics-services": "/services/website-development",
  "/graphics-services.html": "/services/website-development",
  "/logo-services": "/services/website-development",
  "/logo-services.html": "/services/website-development",
  "/technologies": "/about",
  "/technologies.html": "/about",
  "/contact-us": "/contact",
  "/contact-us.html": "/contact",
  "/navbar.html": "/",
  "/footer.html": "/",
};

app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return next();
  }
  const normalizedPath =
    req.path.length > 1 ? req.path.replace(/\/+$/, "").toLowerCase() : req.path.toLowerCase();
  const redirectTarget = LEGACY_REDIRECT_MAP[normalizedPath];
  if (redirectTarget) {
    const queryIndex = (req.originalUrl || "").indexOf("?");
    const qs = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : "";
    return res.redirect(301, `${redirectTarget}${qs}`);
  }
  return next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Production CORS Configuration
const allowedOrigins = [
  "https://techorcas.com",
  "https://www.techorcas.com",
  "https://techorcas.blog",
  "https://www.techorcas.blog",
  "https://techorcas.co",
  "https://www.techorcas.co",
  "http://localhost:5173",
  "http://localhost:3000",
];

if (process.env.FRONTEND_URL) {
  const customFrontend = process.env.FRONTEND_URL.replace(/\/$/, "");
  if (!allowedOrigins.includes(customFrontend)) {
    allowedOrigins.push(customFrontend);
  }
  if (customFrontend.startsWith("https://") && !customFrontend.includes("www.")) {
    const wwwFrontend = customFrontend.replace("https://", "https://www.");
    if (!allowedOrigins.includes(wwwFrontend)) {
      allowedOrigins.push(wwwFrontend);
    }
  }
}

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, or same-origin on Hostinger)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      // Permissive fallback for staging/preview domains
      return callback(null, true);
    },
    credentials: true,
  })
);

// Lightweight Health Check Route (No DB query, Cache-Control: no-store)
app.get(["/api/health", "/health"], cacheNoStore, (req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

// Dynamic SEO Routes (MUST be mounted before express.static and SPA catch-all)
app.use("/", seoRoute);

// Redirect browser HTML requests on legacy /story/:slug to canonical /blog/:slug (301)
app.get("/story/:slug", (req, res, next) => {
  const accept = (req.headers.accept || "").toLowerCase();
  if (accept.includes("text/html") && !req.xhr) {
    const queryIndex = (req.originalUrl || "").indexOf("?");
    const qs = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : "";
    return res.redirect(301, `/blog/${encodeURIComponent(req.params.slug)}${qs}`);
  }
  return next();
});

// Mount API & Feature Routes
app.use("/", IndexRoute);

// Graceful fallback for legacy uploaded assets if directory exists
if (UPLOAD_DIR && fs.existsSync(UPLOAD_DIR)) {
  app.use("/uploads", express.static(UPLOAD_DIR, { maxAge: "7d" }));
}
app.use(express.static(path.join(__dirname, "public")));

// Express Static Serving & SPA Fallback for Hostinger Managed Node.js
const candidateDistPaths = [
  path.resolve(__dirname, "../Frontend/dist"),
  path.resolve(__dirname, "dist"),
  path.resolve(__dirname, "../dist"),
  path.resolve(__dirname, "../Frontend/build"),
];

const distDir = candidateDistPaths.find((p) => fs.existsSync(p));

if (distDir) {
  console.log(`Serving unified production frontend from: ${distDir}`);

  // Serve hashed assets (/assets/*, .js, .css, .woff2) with 1-year immutable cache
  app.use(
    express.static(distDir, {
      maxAge: "1y",
      immutable: true,
      index: false,
      setHeaders: (res, filePath) => {
        const baseName = path.basename(filePath);
        if (filePath.endsWith("index.html")) {
          // Serve index.html with no-cache so deployments reflect immediately
          res.setHeader("Cache-Control", "no-cache, must-revalidate");
        } else if (
          /^(favicon\.ico|favicon-48x48\.png|favicon-96x96\.png|apple-touch-icon\.png|logo192\.png|logo512\.png|manifest\.json|company-logo\.png)$/.test(
            baseName
          )
        ) {
          res.setHeader("Cache-Control", "public, max-age=86400");
        } else if (
          filePath.includes("/assets/") ||
          filePath.includes("\\assets\\") ||
          /\.(js|css|woff2|webp|png|jpg|jpeg|svg)$/.test(filePath)
        ) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    })
  );

  // Catch-all SPA fallback route for React Router URLs (/blog/*, /article/*, /dashboard, etc.)
  const indexHtmlPath = path.join(distDir, "index.html");

  app.get("*", async (req, res, next) => {
    const indexNowTxtPath = `/${getIndexNowKey()}.txt`;
    if (
      req.path === "/sitemap.xml" ||
      req.path === "/robots.txt" ||
      req.path === "/llms.txt" ||
      req.path === "/llms-full.txt" ||
      req.path === indexNowTxtPath ||
      req.path.startsWith("/.well-known") ||
      req.path.startsWith("/api") ||
      req.path.startsWith("/auth") ||
      req.path.startsWith("/story") ||
      req.path.startsWith("/user") ||
      req.path.startsWith("/comment") ||
      req.path.startsWith("/storyImages") ||
      req.path.startsWith("/userPhotos") ||
      req.path.startsWith("/uploads")
    ) {
      return next();
    }

    try {
      const baseUrl = getBaseUrl();
      const seoData = await buildSeoDataForRequest(req.path);
      const statusCode = seoData.statusCode || 200;

      if (statusCode === 503) {
        res.setHeader("Retry-After", String(seoData.retryAfter || 30));
      }

      res.setHeader("Vary", "Accept");
      res.setHeader("Content-Signal", "search=yes, ai-input=yes, ai-train=no");
      res.setHeader(
        "X-Robots-Tag",
        seoData.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1"
      );
      res.setHeader(
        "Link",
        [
          `<${baseUrl}/llms.txt>; rel="alternate"; type="text/markdown"; title="LLM Context"`,
          `<${baseUrl}/llms-full.txt>; rel="alternate"; type="text/markdown"; title="Full LLM Knowledge Archive"`,
          `<${baseUrl}/sitemap.xml>; rel="sitemap"; type="application/xml"`,
          `<${baseUrl}/.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"`,
          `<${baseUrl}/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`,
        ].join(", ")
      );

      const acceptHeader = (req.headers.accept || "").toLowerCase();
      if (
        statusCode === 200 &&
        !seoData.noindex &&
        acceptHeader.includes("text/markdown") &&
        req.accepts(["html", "markdown"]) === "markdown" &&
        seoData.markdown
      ) {
        const approxTokens = Math.max(1, Math.ceil(seoData.markdown.length / 4));
        res.setHeader("Content-Type", "text/markdown; charset=utf-8");
        res.setHeader("x-markdown-tokens", String(approxTokens));
        res.setHeader("Cache-Control", "public, max-age=300");
        return res.status(200).send(seoData.markdown);
      }

      const baseHtml = await fs.promises.readFile(indexHtmlPath, "utf8");
      const enrichedHtml = injectSeoIntoHtml(baseHtml, seoData);

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, must-revalidate");
      return res.status(statusCode).send(enrichedHtml);
    } catch (err) {
      console.error("SEO HTML injection fallback:", err.message);
      res.setHeader("Cache-Control", "no-cache, must-revalidate");
      return res.sendFile(indexHtmlPath);
    }
  });
}

// Error Handler
app.use(customErrorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} : ${process.env.NODE_ENV || "development"}`);
});

process.on("unhandledRejection", (err) => {
  console.error(`Logged Error : ${err}`);
});

process.on("uncaughtException", (err) => {
  console.error(`Uncaught Exception: ${err}`);
});
