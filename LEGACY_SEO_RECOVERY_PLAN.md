# Legacy SEO & DA/PA Recovery Plan (`Techorcas_front` -> `BlogWebApp`)

**Source Legacy Repository Audited:** `https://github.com/kashyapRathod03/Techorcas_front`  
**Target Unified Repository:** `https://github.com/kashyapRathod03/BlogWebApp` (`https://techorcas.com`)

---

## 1. Audited Legacy URLs & 301 Redirect Mapping

Every HTML endpoint and navigation route from `Techorcas_front` is mapped permanently via HTTP `301 Moved Permanently` in `Backend/server.js` (mounted before static serving and SPA fallback) with case-insensitive path matching, trailing-slash normalization, and query-string preservation.

| Legacy URL (`Techorcas_front`) | Also Handles | New Canonical Destination (`BlogWebApp`) | Equity Preserved |
| :--- | :--- | :--- | :--- |
| `/home.html` | `/home`, `/index.html`, `/index` | `/` | Root brand authority & `"Turning Ideas into Impactful Digital Experiences"` hero traffic |
| `/web-services.html` | `/web-services` | `/services/web-application-development` | Web & e-commerce development inquiries |
| `/app-services.html` | `/app-services` | `/services/mobile-application-development` | Android / iOS / cross-platform app traffic |
| `/blog-services.html` | `/blog-services` | `/blog` | SEO blog & editorial authority hub |
| `/seo-services.html` | `/seo-services` | `/services/website-development` | Corporate web & search optimization signals |
| `/graphics-services.html` | `/graphics-services` | `/services/website-development` | Visual branding & web design inquiries |
| `/logo-services.html` | `/logo-services` | `/services/website-development` | Digital brand identity inquiries |
| `/technologies.html` | `/technologies` | `/about` | Full-stack capabilities (React, Angular, Vue, Java Spring, Node, Docker, K8s) |
| `/contact-us.html` | `/contact-us` | `/contact` | Project proposal form & Surat inquiry signals |
| `/navbar.html`, `/footer.html` | — | `/` | Legacy partial cleanup without 404 crawl errors |

*Strict 404 Integrity:* Any genuinely unknown path (`/random-nonexistent`, `/wp-login.php`, unknown `/blog/:slug`) continues returning HTTP `404 Not Found`.

---

## 2. Content, Location & Keyword Diff (`Techorcas_front` -> `BlogWebApp`)

| Dimension | Legacy (`Techorcas_front`) | Previous `BlogWebApp` State | Upgraded Unified Implementation |
| :--- | :--- | :--- | :--- |
| **Canonical Host** | Static `.html` links (`/home.html`, `/contact-us.html`) | Clean SPA routes with `www` redirect | Permanent `301` from `www.techorcas.*` -> `https://techorcas.com` + legacy `.html` 301 map |
| **Location / Local SEO** | Commented Surat (`Surat, Gujarat`) | `SG Highway, Ahmedabad, 380054` mismatch | Standardized everywhere to **`Surat, Gujarat 395010, IN`** (`PostalAddress` + visible UI parity) |
| **Core Hero Copy** | *"Turning Ideas into Impactful Digital Experiences"* | Generic B2B studio intro | Restored proven tagline paired with core stack (`React`, `Java Spring Boot`, `Spring AI RAG`, `Node.js`) |
| **Technology Depth** | 24 stacks (`React`, `Angular`, `Vue.js`, `Spring`, `Django`, `Kotlin`, `Dart`, `MongoDB`, `MySQL`, `Docker`, `K8s`, AWS/GCP/Azure) | Subset of 18 technologies | Merged multi-framework + cloud breadth into `TECH_STACK_CATEGORIES` & `/about` while keeping core delivery stack centered |
| **Service Pages FAQs** | Boilerplate placeholder FAQs copied from a kids-story app! | 1–2 FAQs per service | **Unique 4-question buyer & technical FAQ** (40–60 word answers) on all **12 service pages** + **5-question Homepage FAQ**, rendered visibly and synced to `FAQPage` JSON-LD |
| **Portfolio Accuracy** | Minimal showcase ("Our Work Speaks") | Included stale `"Multer asset handling"` mention | Fixed cleanly to Cloudinary (`multer.memoryStorage()` + `<OptimizedImage/>`), Node.js 22 single-server Hostinger runtime, `llms.txt`, WebMCP, and SVG architecture diagrams |
| **Blog & Link Magnet** | `/blog-services.html` overview only | Live blog without seeded GEO blueprints | Added `/tools/ai-visibility-checker` backlink tool + 3 production 1,200+ word GEO guides in `BLOG_DRAFTS/` |

---

## 3. Technical SEO & GEO Checklist

- [x] Legacy `.html` routes permanently `301` redirected before SPA fallback (`Backend/server.js`)
- [x] `www.techorcas.com` -> `https://techorcas.com` `301` redirect preserving path & query
- [x] `Surat, Gujarat 395010, IN` visible & schema parity across Home, About, Contact, Footer, and WebMCP
- [x] Unique 50–60 char `<title>`, 140–155 char `<meta name="description">`, `BreadcrumbList`, and `FAQPage` JSON-LD injected server-side
- [x] Zero `"You need to enable JavaScript"` boilerplate in built `<noscript>`
- [x] Aligned `robots.txt` (`Allow: /` for search/retrieval bots, `Disallow: /` for training bots) + synced `/llms.txt` & `/llms-full.txt`
- [x] 3 seeded Markdown technical guides in `BLOG_DRAFTS/` + `/tools/ai-visibility-checker`
