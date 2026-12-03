const getApiBaseUrl = () => {
  if (typeof window === "undefined") return "";
  try {
    const viteUrl = import.meta?.env?.VITE_API_URL;
    if (viteUrl) return String(viteUrl).replace(/\/+$/, "");
  } catch (_) {}
  return "";
};

const getSiteOrigin = () => {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "https://techorcas.com";
};

const stripHtmlText = (html = "") =>
  String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const formatStoryItem = (story) => {
  const origin = getSiteOrigin();
  const slugOrId = story.slug || story._id;
  const rawExcerpt = story.searchDescription || story.excerpt || stripHtmlText(story.content || "");
  return {
    title: story.title || "Untitled Article",
    slug: slugOrId,
    url: `${origin}/blog/${encodeURIComponent(String(slugOrId))}`,
    category: story.category || "Engineering Insights",
    excerpt: rawExcerpt.length > 180 ? `${rawExcerpt.slice(0, 177)}...` : rawExcerpt,
    publishedAt: story.publishedAt || story.createdAt || null,
  };
};

const buildBusinessInfo = () => {
  const origin = getSiteOrigin();
  return {
    name: "TechOrcas",
    tagline: "Building Intelligent Digital Solutions for a Smarter Future",
    description:
      "TechOrcas is a software engineering studio and technical publication delivering custom software development, AI-powered business automation, web and mobile engineering, SaaS platforms, API integrations, and AEO/GEO insights.",
    website: origin,
    email: "partners@techorcas.com",
    telephone: "+91-79-4000-0000",
    address: "SG Highway, Ahmedabad, Gujarat 380054, IN",
    contactUrl: `${origin}/contact`,
    termsUrl: `${origin}/terms`,
    privacyUrl: `${origin}/privacy`,
    services: [
      "Custom Software Development",
      "AI-Powered Business Automation (RAG & AI Agents)",
      "Web Application Development",
      "Mobile Application Development",
      "SaaS Product Development",
      "CRM & ERP Development",
      "API Development & Integration",
      "Database Design & Development",
    ],
    discovery: {
      llmsTxt: `${origin}/llms.txt`,
      llmsFullTxt: `${origin}/llms-full.txt`,
      sitemap: `${origin}/sitemap.xml`,
      mcpServerCard: `${origin}/.well-known/mcp/server-card.json`,
    },
  };
};

const WEB_MCP_TOOLS = [
  {
    name: "search_articles",
    description: "Search published engineering articles, AI guides, and tutorials on TechOrcas.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search keywords",
        },
        limit: {
          type: "integer",
          description: "Maximum number of matching articles to return (default 10).",
          minimum: 1,
          maximum: 20,
          default: 10,
        },
      },
      required: ["query"],
    },
    execute: async (input = {}) => {
      const query = typeof input.query === "string" ? input.query.trim() : "";
      const limit = Math.min(Math.max(Number.parseInt(input.limit, 10) || 10, 1), 20);
      const base = getApiBaseUrl();
      const qs = new URLSearchParams({ page: "1", limit: String(limit) });
      if (query) qs.set("search", query);

      const response = await fetch(`${base}/api/stories?${qs.toString()}`, {
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        return { count: 0, articles: [], content: [{ type: "text", text: "[]" }] };
      }
      const payload = await response.json();
      const articles = Array.isArray(payload.data) ? payload.data.map(formatStoryItem) : [];
      return {
        count: articles.length,
        articles,
        content: [{ type: "text", text: JSON.stringify({ count: articles.length, articles }, null, 2) }],
      };
    },
  },
  {
    name: "get_latest_articles",
    description: "Retrieve the latest published articles from TechOrcas.",
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Maximum number of articles to return",
        },
      },
    },
    execute: async (input = {}) => {
      const limit = Math.min(Math.max(Number.parseInt(input.limit, 10) || 5, 1), 20);
      const base = getApiBaseUrl();
      const response = await fetch(`${base}/api/stories?page=1&limit=${limit}`, {
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        return { count: 0, articles: [], content: [{ type: "text", text: "[]" }] };
      }
      const payload = await response.json();
      const articles = Array.isArray(payload.data) ? payload.data.map(formatStoryItem) : [];
      return {
        count: articles.length,
        articles,
        content: [{ type: "text", text: JSON.stringify({ count: articles.length, articles }, null, 2) }],
      };
    },
  },
  {
    name: "get_company_info",
    description: "Get TechOrcas company overview, engineering and AI services, and contact information.",
    inputSchema: {
      type: "object",
      properties: {},
    },
    execute: async () => {
      const info = buildBusinessInfo();
      return {
        ...info,
        content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      };
    },
  },
  {
    name: "get_business_contact",
    description: "Get TechOrcas company services, location, and contact details.",
    inputSchema: {
      type: "object",
      properties: {},
    },
    execute: async () => {
      const info = buildBusinessInfo();
      return {
        ...info,
        content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      };
    },
  },
];

const registeredToolNames = new Set();

export function initWebMcp() {
  if (typeof window === "undefined") return false;
  const mc = window.navigator?.modelContext;
  if (!mc || typeof mc.registerTool !== "function") return false;

  for (const tool of WEB_MCP_TOOLS) {
    if (registeredToolNames.has(tool.name)) continue;
    try {
      mc.registerTool(tool);
      registeredToolNames.add(tool.name);
    } catch (_) {
      registeredToolNames.add(tool.name);
    }
  }

  return true;
}

export const registerWebMcpTools = initWebMcp;

if (typeof window !== "undefined") {
  initWebMcp();
  if (typeof document !== "undefined" && document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWebMcp, { once: true });
  }
  window.addEventListener("load", initWebMcp, { once: true });
}

export default initWebMcp;
