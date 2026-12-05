# TechOrcas Full-Service Technology, AI & Growth Agency Upgrade Plan

**Domain:** `https://techorcas.com`  
**Brand Positioning:** Full-Service Technology, AI Engineering, Automation & Growth Agency (`SEO & AI Visibility`, `Digital & Growth Marketing`, `Full-Stack Software & Web Development`, `AI-Based Systems`, `AI Harness Engineering`, `n8n Workflow Automation`)  
**Privacy & Brand Integrity Mandates:**
1. Zero personal details (no founder names, personal usernames, personal photos, university/education, or `"academic"` / `"internship"` / `"personal project"` labels).
2. Zero `github.com`, `FiGithub`, GitHub usernames, or repository names anywhere in public code, HTML, schemas, `/llms.txt`, or `/llms-full.txt`.
3. Zero fabricated testimonials, fake client logos, `Review`, or `AggregateRating` schemas.
4. Preserve all 4 dark-mode CSS variable themes, Hostinger Node.js 22 single-server build/start flow, Cloudinary `<OptimizedImage/>`, Lenis/Framer Motion animations, TechOrcas Robot mascot, strict HTTP `404`s, and `Surat, Gujarat 395010, IN` entity consistency.

---

## 1. GitHub, Personal Detail & Social Proof Purge Inventory

| Target File | Audited Findings to Remove / Replace |
| :--- | :--- |
| `Backend/Helpers/seo/siteCatalog.js` | Strip `https://github.com/kashyapRathod03/BlogWebApp` and `x.com` from `sameAs`; keep only `https://www.linkedin.com/company/techorcas`; expand catalog with all 6 Agency Pillars, 3 Active Engagements, 3 Leadership Systems, Entry Sprints & `hasOfferCatalog`. |
| `Backend/Helpers/seo/seoHtmlHelper.js` | Replace `"@type": "Person"` author schema on blog posts with `"@type": "Organization", name: "TechOrcas Engineering Team"`; strip `STUDIO_INFO.sameAs` personal hints; emit `Organization`/`ProfessionalService` `hasOfferCatalog`; register all 6 new pillar service routes and 3 new leadership portfolio routes (`restrohub-restaurant-ordering-platform`, `enterprise-employee-evaluation-system`, `stanfield-document-media-management`). |
| `Backend/Routers/seo.js` | Replace `story.author?.username` with `"TechOrcas Engineering Team"` in `/llms-full.txt`; update `/llms.txt` & `/llms-full.txt` with all 6 agency pillars, active engagements, enterprise leadership systems, and 3 entry sprints with zero GitHub links or personal names. |
| `Backend/server.js` | Strip `Techorcas_front` mention from code comment cleanly. |
| `Frontend/src/components/GeneralScreens/Footer.js` | Remove `FiGithub`, GitHub URL, and unverified social handles; keep official LinkedIn & `partners@techorcas.com`. |
| `Frontend/src/pages/HomePage.js` | Strip GitHub & X from `sameAs`; remove unauthenticated/personal leaks; render all 6 core agency pillars + **Active Engagements & Live Builds** (3 authentic cards) + **LiveEngineeringProof**, **AgencyDeliveryFramework**, **AgencyEntrySprints**, **AgencyCommitments**. |
| `Frontend/src/pages/AboutPage.js` | Strip `FiGithub` + GitHub URL + X link; add **Enterprise Systems Engineered by TechOrcas Leadership** + 4 trust sections. |
| `Frontend/src/pages/ContactPage.js` | Strip `FiGithub`, GitHub URL, `kashyapRathod03/BlogWebApp`; add `?intent=` & `?service=` query auto-selection and multi-select checkboxes for all 6 pillars. |
| `Frontend/src/pages/ProjectDetailPage.js` | Strip `FiGithub` & GitHub Repository button; point CTAs strictly to `/contact?intent=blueprint-sprint` or live routes. |
| `Frontend/src/data/siteData.js` | Strip `repoUrl: "https://github.com/..."`; update service/portfolio entries cleanly. |
| `Frontend/src/components/StoryScreens/DetailStory.js` & `GeoArticleBlocks.js` | Replace `"@type": "Person"` & GitHub links with `"TechOrcas Engineering Team"` `Organization` schema and company LinkedIn link; omit personal author avatars/usernames on public UI. |

---

## 2. Architecture & Component Deliverables

1. **Central Agency Config (`Frontend/src/data/agencyConfig.js`) & `Backend/Helpers/seo/agencyCatalog.js` (or shared data in `siteCatalog.js`):**
   - 6 Core Agency Pillars (`seo-and-ai-visibility`, `digital-and-growth-marketing`, `software-and-web-development`, `ai-based-systems`, `ai-harness-engineering`, `n8n-workflow-automation`).
   - 3 Active Engagements & Live Builds (`TechOrcas Platform Restructuring`, `Full-Stack Client SEO Transformation`, `RestroHub`).
   - 3 Leadership Engineering Builds (`/portfolio/restrohub-restaurant-ordering-platform`, `/portfolio/enterprise-employee-evaluation-system`, `/portfolio/stanfield-document-media-management`).
   - Delivery Trust Components data (`LIVE_ENGINEERING_PROOFS`, `DELIVERY_TIMELINE`, `ENTRY_SPRINTS`, `AGENCY_COMMITMENTS`).
2. **4 Reusable Agency Trust Components (`Frontend/src/components/UI/AgencyTrustSections.js`):**
   - `ActiveEngagementsSection`
   - `LiveEngineeringProof` (links to `/llms.txt`, `/robots.txt`, `/sitemap.xml`, `/.well-known/mcp/server-card.json`, and Google PageSpeed Insights)
   - `AgencyDeliveryFramework`
   - `AgencyEntrySprints` (routing cleanly to `/contact?intent=audit`, `/contact?intent=automation-sprint`, `/contact?intent=blueprint-sprint`)
   - `AgencyCommitments`
3. **`/contact` Intent & Multi-Select Service Checkboxes (`ContactForm.js` + `ContactPage.js` + `Backend/Models/contact.js` / `Backend/Controllers/contact.js`):**
   - Reads `?intent=` (`audit`, `automation-sprint`, `blueprint-sprint`) & `?service=<slug>` cleanly.
   - Multi-select checkboxes covering all 6 agency pillars persisted seamlessly in inquiries.

---

## 3. Acceptance Criteria Checklist

- [ ] `NODE_ENV=production` Vite build completes with 0 errors.
- [ ] Zero public occurrences of `github.com`, `kashyap`, `BlogWebApp`, `academic`, `internship`, `personal project`, `Person`, `AggregateRating`, `Review`, `You need to enable JavaScript`, or `Multer asset handling`.
- [ ] All 6 service routes + 3 new portfolio routes return `200 OK` with unique `<title>`, canonicals, `BreadcrumbList`, and `FAQPage` JSON-LD, and appear in `/sitemap.xml` & `/llms.txt`.
- [ ] Homepage renders the 3 Active Engagements, 6 Core Agency Pillars, Live Proof, Delivery Timeline, Entry Sprints, Commitments, and 5-question FAQ across dark-mode theme variables with pointer/motion guardrails.
- [ ] `/contact?intent=automation-sprint` and `/contact?intent=audit` auto-populate inquiry subject and selected pillars cleanly.
