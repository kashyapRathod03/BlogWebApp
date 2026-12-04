# How to Deploy React and Express on a Single Hostinger Node.js Server

> **Last Updated:** December 2026  
> **Target Keyword:** deploy React and Express on Hostinger Node.js  
> **Author:** TechOrcas Engineering Studio (`https://techorcas.com/about`)  
> **Recommended Internal Links:** [Web Application Development](/services/web-application-development) · [API Development & Integration](/services/api-development-and-integration) · [TechOrcas Platform Case Study](/portfolio/techorcas-engineering-blog-platform)

---

## Key Takeaways (TL;DR)

- **Single-server unified hosting** on Hostinger Managed Node.js 22 removes cross-origin cookie/CORS failures, cuts hosting costs in half, and lets Express inject dynamic SEO HTML before serving React.
- **Route ordering is everything:** Mount `www -> apex` 301s, legacy `.html` 301s, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and `/api/*` **before** `express.static` and your SPA fallback.
- **Stateless `multer.memoryStorage()` -> Cloudinary** prevents user-uploaded images from disappearing across container restarts on managed Node.js platforms.
- **Strict HTTP 404 boundaries** ensure nonexistent paths return real `404` status codes instead of serving `index.html` with `200 OK` (soft 404).

---

## Why Run React and Express Together on a Single Server?

Deploying a compiled React frontend alongside an Express API on one Node.js process eliminates cross-domain CORS preflight delays, preserves shared root SEO URLs cleanly, and reduces cloud expenses. Most importantly, Express can intercept initial HTML page requests to inject dynamic `<title>`, canonical URLs, and JSON-LD structured data per route.

When startups host React on one subdomain (`app.example.com`) and Express on another (`api.example.com`), teams lose shared-origin ergonomics, pay for dual dyno instances, and struggle to attach server-generated `BlogPosting` or `FAQPage` schemas onto blog URLs. Running one unified `server.js` entrypoint solves all three bottlenecks cleanly.

| Deployment Architecture | Hosting & Maintenance Cost | Initial HTML Crawl & SEO | Media Upload Persistence |
| :--- | :--- | :--- | :--- |
| **Split Static Host + Separate API** | Two platforms, CORS setup, cold-start API lag | Static empty `<div id="root"></div>` unless running extra edge workers | Separate object-storage wiring |
| **Unified Node.js 22 Single Server (Express + Vite Dist)** | One Hostinger Node.js 22 app (`npm run build && npm start`) | Dynamic Express `<head>` + semantic SSR + `llms.txt` on every route | `multer.memoryStorage()` streamed directly to Cloudinary CDN |

---

## What Project Structure Works Best on Hostinger Managed Node.js 22?

Hostinger Managed Node.js expects a root `package.json` with reproducible `build` and `start` scripts alongside a root `server.js` entrypoint. Keeping `Backend/` and `Frontend/` cleanly modularized under one root orchestrator lets `npm run build` compile Vite/CRA into `Frontend/dist` cleanly during deployment.

```json
{
  "name": "unified-mern-app",
  "main": "server.js",
  "scripts": {
    "build": "cd Frontend && npm install --include=dev && npm run build",
    "start": "node server.js",
    "postinstall": "cd Backend && npm install"
  }
}
```

At the root, `server.js` simply boots `./Backend/server.js`, keeping Express routes, controllers, and Mongoose models organized without breaking Hostinger's auto-detected startup script.

### Root Vite & Axios API Rule for Single-Origin Parity

Never hardcode `http://localhost:5000` into production builds:

```js
// Frontend/src/App.js
export const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "" : "http://localhost:5000");

if (API_URL) {
  axios.defaults.baseURL = API_URL;
}
```

When `NODE_ENV=production` builds the frontend, `API_URL` evaluates to `""`, so every Axios request (`axios.get("/story/getAllStories")`) resolves cleanly against the exact same HTTPS origin serving the site.

---

## How Should You Order Express Middleware to Avoid Soft 404s and Cache Bugs?

Middleware order determines whether crawlers receive clean `301` redirects, machine-readable `llms.txt`, static hashed assets, or broken catch-all `200 OK` shells. Express must evaluate security headers, host canonicalization, legacy URL `301` redirects, SEO endpoints, and `/api/*` routes strictly ahead of `express.static` and your fallback HTML responder.

```js
const express = require("express");
const path = require("path");
const app = express();

// 1. Trust reverse proxy headers from Hostinger / Cloudflare
app.set("trust proxy", true);

// 2. Enforce permanent 301 redirect from www -> apex domain (preserving path & query)
app.use((req, res, next) => {
  const host = (req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
  if (host.startsWith("www.")) {
    const apex = host.replace(/^www\./, "");
    return res.redirect(301, `https://${apex}${req.originalUrl || "/"}`);
  }
  next();
});

// 3. Preserve DA/PA via 301 redirect map for renamed legacy HTML URLs
const LEGACY_REDIRECTS = {
  "/home.html": "/",
  "/contact-us.html": "/contact",
  "/web-services.html": "/services/web-application-development"
};

app.use((req, res, next) => {
  const target = LEGACY_REDIRECTS[req.path.replace(/\/+$/, "").toLowerCase()];
  if (target) {
    return res.redirect(301, target);
  }
  next();
});

// 4. Mount /robots.txt, /sitemap.xml, /llms.txt BEFORE express.static
app.use("/", seoRoutes);

// 5. Mount API routes BEFORE catch-all HTML
app.use("/", apiRoutes);

// 6. Serve hashed JS/CSS assets with 1-year immutable cache, index: false!
app.use(
  express.static(distDir, {
    maxAge: "1y",
    immutable: true,
    index: false
  })
);

// 7. Catch-all SSR metadata injector with STRICT 404 detection
app.get("*", async (req, res) => {
  if (/\.(css|js|map|png|jpg|webp|svg|ico)$/i.test(req.path)) {
    return res.status(404).end();
  }
  const seoData = await buildSeoDataForRequest(req);
  if (!seoData || seoData.notFound) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(404).send(render404Html());
  }
  res.setHeader("Cache-Control", "no-cache, must-revalidate");
  return res.status(200).send(injectSeoIntoHtml(indexTemplate, seoData));
});
```

### Critical Gotchas Caught in Production

1. **Always set `index: false` on `express.static(distDir)`:** Otherwise, Express serves the raw un-injected `dist/index.html` on `/` before your SSR HTML injector ever executes!
2. **Never cache `index.html` aggressively:** Set `Cache-Control: no-cache, must-revalidate` on HTML responses so users always load fresh Vite bundle hashes (`index-abc123.js`) immediately after a deploy.
3. **Reject missing assets & unknown slugs with `404`:** Missing `.js` chunks or unknown `/blog/missing-slug` URLs returning `200 index.html` cause `Unexpected token '<'` browser crashes and Google soft-404 penalties.

---

## Why Use `multer.memoryStorage()` and Cloudinary Instead of Local Disk Uploads?

Managed Node.js deployments regularly wipe or replace container directories during redeploys and horizontal restarts. Streaming uploaded multipart buffers directly from `multer.memoryStorage()` into Cloudinary preserves user avatars and cover photos permanently while enabling global WebP/AVIF adaptive transforms (`f_auto,q_auto:eco`) without bloating Node.js server storage.

```js
const multer = require("multer");
const cloudinary = require("cloudinary").v2;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB safe cap
});

async function uploadBufferToCloudinary(fileBuffer, folder = "techorcas/stories") {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    stream.end(fileBuffer);
  });
}
```

Paired with responsive `<OptimizedImage />` components applying `q_auto:eco,f_auto` URL transforms and `decoding="async"`, your Node.js 22 server stays lean while Largest Contentful Paint (LCP) stays fast worldwide.

---

## Frequently Asked Questions

### How does React 17 behave when Express injects SSR HTML inside `#root`?
When using React 17's `ReactDOM.render(<App />, document.getElementById("root"))`, React replaces static fallback content cleanly on mount without throwing React 18+ hydration errors. Crawlers without JavaScript read complete headings, internal links, and article text immediately on initial fetch.

### Do I need Nginx or PM2 manually when deploying on Hostinger Managed Node.js?
No. Hostinger Managed Node.js handles TLS termination, process supervision, and reverse proxying automatically. Enabling `app.set("trust proxy", true)` in Express ensures `req.protocol` and forwarded `Host` headers reflect the live HTTPS hostname accurately.

### Can TechOrcas help migrate or optimize our React and Node.js deployment?
Yes. Our team in Surat, Gujarat regularly unifies split MERN apps into fast single-server deployments with zero-downtime redirects and Cloudinary pipelines. Explore our [Web Application Development](/services/web-application-development) services or [audit your domain with our free AI Visibility Checker](/tools/ai-visibility-checker).
