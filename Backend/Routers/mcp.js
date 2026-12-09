const express = require("express");
const mongoose = require("mongoose");
const Story = require("../Models/story");
const { getBaseUrl, getCleanExcerpt, stripHtml } = require("../Helpers/seo/seoHtmlHelper");
const { STUDIO_INFO, SERVICES_CATALOG, SOLUTIONS_CATALOG, ENTRY_SPRINTS } = require("../Helpers/seo/siteCatalog");

const router = express.Router();

const PROTOCOL_VERSION = "2025-03-26";

const setMcpCorsHeaders = (res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, Mcp-Session-Id");
  res.setHeader("Cache-Control", "no-store");
};

const TOOLS_DEFINITION = [
  {
    name: "search_articles",
    description: "Search published TechOrcas engineering blog articles by keyword or category.",
    inputSchema: {
      type: "object",
      properties: {
        search: { type: "string", description: "Keyword to search in article titles" },
        category: { type: "string", description: "Category name filter" },
        limit: { type: "integer", minimum: 1, maximum: 20, default: 10 },
      },
    },
  },
  {
    name: "get_article",
    description: "Fetch the full plain-text content and metadata of a published TechOrcas article by slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Article URL slug" },
      },
      required: ["slug"],
    },
  },
  {
    name: "list_services",
    description: "List TechOrcas custom software engineering, AI automation, and consulting services.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", description: "Optional service category filter" },
      },
    },
  },
];

const RESOURCES_DEFINITION = [
  {
    uri: "techorcas://llms.txt",
    name: "TechOrcas LLMs Directory",
    description: "Concise Markdown summary of TechOrcas capabilities and latest articles.",
    mimeType: "text/markdown",
  },
  {
    uri: "techorcas://services",
    name: "TechOrcas Engineering Services",
    description: "Structured catalog of TechOrcas services and enterprise solutions.",
    mimeType: "application/json",
  },
];

router.options("/", (req, res) => {
  setMcpCorsHeaders(res);
  return res.status(204).end();
});

router.get("/", (req, res) => {
  setMcpCorsHeaders(res);
  const baseUrl = getBaseUrl();
  return res.status(200).json({
    name: "techorcas-mcp-server",
    title: "TechOrcas Engineering & Publishing MCP Server",
    version: "1.0.0",
    protocolVersion: PROTOCOL_VERSION,
    transport: "streamable-http",
    serverCard: `${baseUrl}/.well-known/mcp/server-card.json`,
    documentationUrl: `${baseUrl}/llms.txt`,
    tools: TOOLS_DEFINITION.map((t) => t.name),
    resources: RESOURCES_DEFINITION.map((r) => r.uri),
  });
});

router.post("/", async (req, res) => {
  setMcpCorsHeaders(res);
  const payload = req.body;

  if (!payload || typeof payload !== "object" || payload.jsonrpc !== "2.0" || !payload.method) {
    return res.status(400).json({
      jsonrpc: "2.0",
      id: payload?.id ?? null,
      error: { code: -32600, message: "Invalid JSON-RPC 2.0 request" },
    });
  }

  const { id, method, params = {} } = payload;

  // Notifications without an id do not expect a JSON-RPC body response
  if (method === "notifications/initialized" && id === undefined) {
    return res.status(202).end();
  }

  const baseUrl = getBaseUrl();

  try {
    if (method === "initialize") {
      return res.status(200).json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
            prompts: { listChanged: false },
          },
          serverInfo: {
            name: "techorcas-mcp-server",
            title: "TechOrcas Engineering & Publishing MCP Server",
            version: "1.0.0",
          },
          instructions:
            "Read-only MCP server for TechOrcas services, solutions, and published engineering insights.",
        },
      });
    }

    if (method === "ping") {
      return res.status(200).json({ jsonrpc: "2.0", id, result: {} });
    }

    if (method === "tools/list") {
      return res.status(200).json({
        jsonrpc: "2.0",
        id,
        result: { tools: TOOLS_DEFINITION },
      });
    }

    if (method === "resources/list") {
      return res.status(200).json({
        jsonrpc: "2.0",
        id,
        result: { resources: RESOURCES_DEFINITION },
      });
    }

    if (method === "prompts/list") {
      return res.status(200).json({
        jsonrpc: "2.0",
        id,
        result: { prompts: [] },
      });
    }

    if (method === "resources/read") {
      const uri = params.uri;
      if (uri === "techorcas://services") {
        return res.status(200).json({
          jsonrpc: "2.0",
          id,
          result: {
            contents: [
              {
                uri,
                mimeType: "application/json",
                text: JSON.stringify(
                  { studio: STUDIO_INFO, services: SERVICES_CATALOG, solutions: SOLUTIONS_CATALOG },
                  null,
                  2
                ),
              },
            ],
          },
        });
      }
      if (uri === "techorcas://llms.txt") {
        const md = [
          `# ${STUDIO_INFO.name}`,
          "",
          `> ${STUDIO_INFO.description}`,
          "",
          "## Core Agency Practices",
          ...SERVICES_CATALOG.filter((s) => s.isCorePillar).map(
            (s) => `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.shortDesc}`
          ),
          "",
          "## Flagship SaaS Product",
          `- [RestroHub](${baseUrl}/portfolio/restrohub-restaurant-ordering-platform): Spring Boot QR-code table ordering, live storefront theming, and real-time receptionist dashboard.`,
          "",
          "## Entry Sprints",
          ...ENTRY_SPRINTS.map((sp) => `- [${sp.title}](${baseUrl}${sp.url}) (${sp.tier}): ${sp.scope}`),
          "",
          `Contact: ${STUDIO_INFO.email}`,
        ].join("\n");
        return res.status(200).json({
          jsonrpc: "2.0",
          id,
          result: {
            contents: [{ uri, mimeType: "text/markdown", text: md }],
          },
        });
      }
      return res.status(200).json({
        jsonrpc: "2.0",
        id,
        error: { code: -32602, message: `Unknown resource URI: ${uri}` },
      });
    }

    if (method === "tools/call") {
      const toolName = params.name;
      const args = params.arguments || {};

      if (toolName === "list_services") {
        const categoryFilter = typeof args.category === "string" ? args.category.trim().toLowerCase() : "";
        const items = categoryFilter
          ? SERVICES_CATALOG.filter((s) => s.category.toLowerCase() === categoryFilter)
          : SERVICES_CATALOG;
        return res.status(200).json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  items.map((s) => ({
                    title: s.title,
                    category: s.category,
                    url: `${baseUrl}/services/${s.slug}`,
                    shortDesc: s.shortDesc,
                    deliverables: s.deliverables,
                    technologies: s.technologies,
                  })),
                  null,
                  2
                ),
              },
            ],
          },
        });
      }

      if (toolName === "search_articles") {
        if (mongoose.connection.readyState !== 1) {
          return res.status(200).json({
            jsonrpc: "2.0",
            id,
            result: {
              content: [{ type: "text", text: "Database temporarily unavailable." }],
              isError: true,
            },
          });
        }
        const query = { status: { $ne: "draft" } };
        if (typeof args.search === "string" && args.search.trim()) {
          const escaped = args.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          query.title = { $regex: new RegExp(escaped, "i") };
        }
        if (typeof args.category === "string" && args.category.trim()) {
          query.category = args.category.trim();
        }
        const limit = Math.min(Math.max(Number.parseInt(args.limit, 10) || 10, 1), 20);
        const stories = await Story.find(query)
          .select("title slug category excerpt searchDescription content createdAt")
          .sort({ createdAt: -1 })
          .limit(limit)
          .maxTimeMS(3000)
          .lean();

        return res.status(200).json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  stories.map((s) => ({
                    title: s.title,
                    url: `${baseUrl}/blog/${encodeURIComponent(String(s.slug || s._id))}`,
                    category: s.category || "Engineering Insights",
                    excerpt: getCleanExcerpt(s, 180),
                    publishedAt: s.createdAt,
                  })),
                  null,
                  2
                ),
              },
            ],
          },
        });
      }

      if (toolName === "get_article") {
        const slug = typeof args.slug === "string" ? args.slug.trim() : "";
        if (!slug) {
          return res.status(200).json({
            jsonrpc: "2.0",
            id,
            error: { code: -32602, message: "Missing required argument: slug" },
          });
        }
        if (mongoose.connection.readyState !== 1) {
          return res.status(200).json({
            jsonrpc: "2.0",
            id,
            result: {
              content: [{ type: "text", text: "Database temporarily unavailable." }],
              isError: true,
            },
          });
        }
        const filter = mongoose.Types.ObjectId.isValid(slug)
          ? { $or: [{ slug }, { _id: slug }], status: { $ne: "draft" } }
          : { slug, status: { $ne: "draft" } };
        const story = await Story.findOne(filter)
          .populate("author", "username")
          .maxTimeMS(3000)
          .lean();
        if (!story) {
          return res.status(200).json({
            jsonrpc: "2.0",
            id,
            result: {
              content: [{ type: "text", text: `Article not found: ${slug}` }],
              isError: true,
            },
          });
        }
        return res.status(200).json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: [
                  `# ${story.title}`,
                  `URL: ${baseUrl}/blog/${encodeURIComponent(String(story.slug || story._id))}`,
                  `Category: ${story.category || "Engineering Insights"}`,
                  `Author: ${story.author?.username || "TechOrcas Editorial"}`,
                  "",
                  stripHtml(story.content || "", { preserveParagraphs: true }),
                ].join("\n"),
              },
            ],
          },
        });
      }

      return res.status(200).json({
        jsonrpc: "2.0",
        id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` },
      });
    }

    return res.status(200).json({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  } catch (err) {
    console.error("MCP request error:", err.message || err);
    return res.status(500).json({
      jsonrpc: "2.0",
      id,
      error: { code: -32603, message: "Internal MCP server error" },
    });
  }
});

module.exports = router;
