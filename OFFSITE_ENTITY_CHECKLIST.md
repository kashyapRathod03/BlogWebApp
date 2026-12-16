# TechOrcas Off-Site Entity & Brand Disambiguation Checklist

Use this checklist to establish consistent off-site brand signals for **TechOrcas** across high-authority B2B directories. Consistent Name, Address, Domain, Email, and Category tags disambiguate TechOrcas as a B2B AI, Automation, Software Engineering, and Technical SEO Agency at `https://techorcas.com`.

## Canonical Brand Identity (Copy-Paste Consistency)

- **Brand Name:** `TechOrcas`
- **Legal / Studio Name:** `TechOrcas Engineering Studio`
- **Website URL:** `https://techorcas.com`
- **Contact Email:** `partners@techorcas.com`
- **Location:** `Surat, Gujarat 395010, India`
- **One-Line Tagline (75 chars):** `B2B AI Systems, AI Harness Engineering, n8n Automation & Full-Stack Agency`
- **Short Description (155 chars):** `TechOrcas is a B2B AI, n8n workflow automation, custom SaaS software, and Technical SEO (GEO/AEO) agency in Surat, India serving global engineering teams.`
- **Full Company Description (Copy-Paste):**
  > TechOrcas is a B2B technology, AI engineering, workflow automation, and technical SEO agency headquartered in Surat, Gujarat, India (`https://techorcas.com`). Our engineering team builds production enterprise RAG knowledge bases (Java Spring AI, Node.js, Python, PostgreSQL pgvector), deterministic AI evaluation harnesses and Model Context Protocol (MCP) guardrails, self-hosted Docker n8n workflow automation pipelines, multi-tenant React/Node.js/Spring Boot SaaS platforms, custom CRM and ERP portals, and Generative Engine Optimization (GEO/AEO) architectures.

- **Core Service Tags:**
  - `AI-Based Systems & Enterprise RAG`
  - `AI Harness Engineering & LLM Evals`
  - `n8n Workflow Automation`
  - `Custom Software & Multi-Tenant SaaS`
  - `CRM & ERP Development`
  - `Technical SEO & AI Visibility (GEO/AEO)`

- **Priority Links to Include on Every Profile:**
  - Homepage: `https://techorcas.com/`
  - Services: `https://techorcas.com/services`
  - AI Visibility Checker Tool: `https://techorcas.com/tools/ai-visibility-checker`
  - Portfolio: `https://techorcas.com/portfolio`
  - Contact: `https://techorcas.com/contact`

---

## 1. LinkedIn Company Page
- **Create / Manage URL:** `https://www.linkedin.com/company/setup/new/` (Target slug: `https://www.linkedin.com/company/techorcas`)
- **Industry:** `Software Development` or `IT Services and IT Consulting`
- **Specialties:** `AI Engineering`, `Enterprise RAG`, `AI Harness Engineering`, `n8n Workflow Automation`, `Spring AI`, `React`, `Node.js`, `Java Spring Boot`, `Technical SEO`, `GEO`
- **Action:** Set `https://techorcas.com` as the primary website, upload `logo512.png`, and publish 1 weekly post linking to `/blog/*` or `/tools/ai-visibility-checker`.

## 2. Clutch (`clutch.co`)
- **Submit Profile:** `https://clutch.co/get-listed`
- **Primary Categories:** `Artificial Intelligence`, `Custom Software Development`, `Search Engine Optimization`, `IT Strategy & Consulting`
- **Service Focus Breakdown:**
  - `AI Development & RAG Systems`: 30%
  - `Custom Software & SaaS Development`: 30%
  - `Workflow & Business Process Automation (n8n)`: 20%
  - `Technical SEO & AI Visibility (GEO/AEO)`: 20%
- **Portfolio Links to Add:**
  - `https://techorcas.com/portfolio/restrohub-restaurant-ordering-platform`
  - `https://techorcas.com/portfolio/spring-ai-rag-workflow-accelerator`
  - `https://techorcas.com/portfolio/multi-tenant-saas-control-plane`

## 3. GoodFirms (`goodfirms.co`)
- **Submit Profile:** `https://www.goodfirms.co/get-listed`
- **Categories:** `Artificial Intelligence Companies`, `Custom Software Development Companies`, `SEO Agencies`
- **Action:** Use the exact Full Company Description, `Surat, Gujarat 395010, India` address, and link directly to `https://techorcas.com/services/ai-based-systems` and `https://techorcas.com/services/n8n-workflow-automation`.

## 4. Crunchbase (`crunchbase.com`)
- **Create Organization:** `https://www.crunchbase.com/add-new`
- **Organization Name:** `TechOrcas`
- **Website:** `https://techorcas.com`
- **Categories:** `Artificial Intelligence`, `Software`, `Developer Tools`, `SEO`
- **Headquarters:** `Surat, Gujarat, India`
- **Action:** Link `https://www.linkedin.com/company/techorcas` in the social links section so Google's Knowledge Graph connects Crunchbase, LinkedIn, and `https://techorcas.com/#organization` `sameAs` schema.

## 5. G2 (`g2.com`)
- **Claim / List Vendor & Tool:** `https://sell.g2.com/`
- **Product / Service Listings:**
  1. **TechOrcas Engineering Services** (`https://techorcas.com/services`) under `AI Consulting` and `Custom Software Development`.
  2. **TechOrcas AI Visibility & llms.txt Readiness Checker** (`https://techorcas.com/tools/ai-visibility-checker`) under `SEO Tools` / `Technical SEO`.
- **Action:** Only request verified client reviews from real delivered engagements; never add fabricated reviews.

---

## Verification After Creating Profiles
1. Copy the live profile URLs from LinkedIn, Clutch, GoodFirms, Crunchbase, and G2.
2. Add those verified URLs to `STUDIO_INFO.sameAs` in `Backend/Helpers/seo/siteCatalog.js` and `Frontend/src/pages/HomePage.js`.
3. Rebuild and re-verify `https://techorcas.com/` JSON-LD `@graph` to confirm `sameAs` parity.
