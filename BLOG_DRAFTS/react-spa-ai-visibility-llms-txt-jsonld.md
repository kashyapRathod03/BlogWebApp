# AI Visibility SEO, llms.txt & JSON-LD Guide for React + Express SPAs

> **Last Updated:** December 2026  
> **Target Keyword:** AI visibility SEO and llms.txt for React Express SPA  
> **Author:** TechOrcas Engineering Studio (`https://techorcas.com/about`)  
> **Recommended Internal Links:** [Website & SEO Engineering](/services/website-development) · [Free AI Visibility Checker](/tools/ai-visibility-checker) · [AI-Powered Business Automation](/services/ai-powered-business-automation)

---

## Key Takeaways (TL;DR)

- **Default SPAs are invisible to non-JS AI retrievers** (`ChatGPT-User`, `PerplexityBot`, `Claude-User`) if raw HTML returns only `"You need to enable JavaScript"` and an empty `<div id="root"></div>`.
- **Replace CRA `<noscript>` boilerplate** with concise entity facts and inject route-specific semantic HTML + `<title>` + JSON-LD cleanly in Express before sending `index.html`.
- **Align `robots.txt` policies cleanly** so search/retrieval bots (`OAI-SearchBot`, `PerplexityBot`, `Googlebot`) are explicitly permitted while keeping `Content-Signal: ai-train=no` consistent.
- **Pair `/llms.txt`, `/llms-full.txt`, and `/.well-known/mcp/server-card.json`** with verified Schema.org `@graph` entities (`Organization`, `Service`, `BlogPosting`, `FAQPage`, `BreadcrumbList`) to maximize AI citations.

---

## Why Do Standard React SPAs Fail AI Visibility and Search Audits?

Single-page React applications normally ship a near-empty HTML shell containing only JavaScript bundle links and `<noscript>You need to enable JavaScript to run this application.</noscript>`. While Googlebot executes JavaScript in a delayed rendering queue, lightweight AI search fetchers (`ChatGPT-User`, `PerplexityBot`) frequently parse raw HTML without waiting for client hydration.

When AI retrieval bots hit an empty SPA shell, three failures compound immediately:
1. Search snippets display generic boilerplate instead of your value proposition.
2. AI assistants fail to verify services, studio location, or article takeaways.
3. Every non-existent URL returns `200 OK` instead of `404 Not Found`, wasting crawl budget on soft 404s.

Test how your own site currently appears to AI crawlers using the free [TechOrcas AI Visibility Checker](/tools/ai-visibility-checker).

---

## How Should You Structure `robots.txt` for 2026 AI Search Without Training Leaks?

Modern `robots.txt` engineering separates **search/citation retrieval crawlers** from **bulk model-training scrapers**. Permitting `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `Googlebot`, and `Bingbot` enables live AI citations while explicitly disallowing training-only bots (`GPTBot`, `Google-Extended`, `CCBot`, `ClaudeBot`) maintains `Content-Signal: ai-train=no` consistency.

```text
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /api/
Disallow: /login
Disallow: /register
Disallow: /dashboard
Disallow: /admin

# Search & Live AI Retrieval Crawlers (Permitted)
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

# Model Training-Only Crawlers (Aligned with ai-train=no)
User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

Sitemap: https://techorcas.com/sitemap.xml
```

### AI Crawler Roles Explained

| User-Agent | Role in AI Ecosystem | Recommended Policy (`ai-train=no`) |
| :--- | :--- | :--- |
| **`OAI-SearchBot` / `ChatGPT-User`** | Real-time ChatGPT Search links & live citation fetching | `Allow: /` |
| **`PerplexityBot`** | Perplexity answer index & grounded citations | `Allow: /` |
| **`Claude-SearchBot` / `Claude-User`** | Real-time Claude web search retrieval | `Allow: /` |
| **`GPTBot` / `Google-Extended` / `CCBot`** | Foundation model pre-training corpora | `Disallow: /` |

---

## What Should `/llms.txt`, `/llms-full.txt` and MCP Server Cards Expose?

`/llms.txt` acts as a curated Markdown sitemap written specifically for large language models: short company context up top, verified studio/contact identity, and clean categorized Markdown links to key pages and articles. `/llms-full.txt` expands that corpus inline so an agent can ingest core FAQs and specs in one zero-noise request.

### Minimal Express Route Pattern for `/llms.txt`

```js
router.get("/llms.txt", async (req, res) => {
  const baseUrl = "https://techorcas.com";
  const latestStories = await Story.find({ status: { $ne: "draft" } })
    .select("title slug searchDescription excerpt")
    .sort({ createdAt: -1 })
    .limit(12)
    .lean();

  const markdown = [
    `# TechOrcas`,
    ``,
    `> TechOrcas turns ideas into impactful digital experiences — custom React, Node.js, Java Spring Boot & Spring AI software engineering in Surat, Gujarat 395010, IN.`,
    ``,
    `- Website: ${baseUrl}`,
    `- Contact Email: partners@techorcas.com`,
    `- Free Tool: ${baseUrl}/tools/ai-visibility-checker`,
    ``,
    `## Engineering Services`,
    ...SERVICES_CATALOG.map(
      (s) => `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.shortDesc}`
    ),
    ``,
    `## Latest Engineering Articles`,
    ...latestStories.map(
      (st) => `- [${st.title}](${baseUrl}/blog/${st.slug}): ${st.searchDescription || st.excerpt}`
    ),
  ].join("\n");

  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=1800");
  return res.status(200).send(markdown);
});
```

Link all three machine-readable endpoints inside your HTML `<head>` so agentic crawlers discover them automatically on any landing page:

```html
<link rel="alternate" type="text/markdown" title="LLMs Summary" href="https://techorcas.com/llms.txt" />
<link rel="alternate" type="text/markdown" title="Full LLM Knowledge Archive" href="https://techorcas.com/llms-full.txt" />
<link rel="mcp-server-card" type="application/json" href="https://techorcas.com/.well-known/mcp/server-card.json" />
```

---

## Why Does Schema-to-Page Parity Matter for E-E-A-T and Google Rich Results?

Google and AI knowledge graphs cross-check every `Organization`, `LocalBusiness`, `Person`, and `FAQPage` JSON-LD claim directly against visible HTML text on the page. Invented schema fields—such as unrendered phone numbers, fake street addresses, or hidden FAQ entries omitted from visible UI—risk manual structured-data penalties and lower entity confidence.

### Entity & Schema Parity Checklist Before Production Release

1. **Unify `sameAs` links everywhere:** Ensure the exact GitHub, LinkedIn, and X URLs inside `Organization` JSON-LD are rendered visibly in your `/about`, `/contact`, and `Footer`.
2. **Match `PostalAddress` word-for-word:** If your schema declares `Surat, Gujarat 395010, IN`, render `Surat, Gujarat 395010, IN` visibly on Contact, About, and Footer without conflicting legacy addresses.
3. **Sync `FAQPage` JSON-LD with visible Q&As:** Only emit `FAQPage` structured data when the exact questions and 40–60 word answers appear inside visible HTML headings/paragraphs on that specific URL.
4. **Emit `Person` schema cleanly on blog posts:** Connect each `BlogPosting` to a verifiable `Person` author linked via `worksFor -> Organization` and visible `Last Updated` timestamps (`dateModified`).

---

## Frequently Asked Questions

### How fast does Google recognize `llms.txt`, updated canonicals, and 301 redirects?
Once deployed over HTTPS with clean `301` redirects and an updated `/sitemap.xml` submitted in Google Search Console and Bing Webmaster Tools, Google typically re-indexes core routes and canonical consolidations within 3 to 14 days while live AI retrieval bots read updated `/llms.txt` immediately.

### Can an existing Create React App or Vite SPA adopt these SSR SEO upgrades without migrating to Next.js?
Yes. If your SPA is already paired with an Express/Node.js backend, dynamic `<head>` metadata, `<noscript>` cleanup, `semanticHtml` fallback injection, and `/llms.txt` endpoints deliver full crawler visibility without rewriting routing or framer-motion UI components in a new meta-framework.

### Where can I test my website's live GEO and AI visibility score right now?
Run any public domain—or validate local `robots.txt`, `llms.txt`, and HTML snippets offline—inside our free [AI Visibility, llms.txt & robots.txt Readiness Checker](/tools/ai-visibility-checker), or [contact TechOrcas](/contact) to engineer a turnkey technical SEO upgrade.
