import React from "react";
import { FiCheckCircle, FiGithub, FiLinkedin, FiUserCheck } from "react-icons/fi";
import { stripHtml, getArticleExcerpt } from "../../utils/articleUtils";

/**
 * Derive concise TL;DR takeaways when an article does not specify explicit bullets.
 */
export function buildArticleTakeaways(story) {
  if (!story) return [];
  if (Array.isArray(story.tldr) && story.tldr.length > 0) {
    return story.tldr.slice(0, 5);
  }

  const points = [];
  if (story.searchDescription && story.searchDescription.trim()) {
    points.push(story.searchDescription.trim());
  }

  if (typeof story.content === "string" && story.content.trim()) {
    const h2Matches = [...story.content.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)]
      .map((match) => stripHtml(match[1]).replace(/^[#\s]+/, "").trim())
      .filter((text) => text.length > 6);

    for (const heading of h2Matches) {
      if (points.length >= 4) break;
      if (!points.some((existing) => existing.toLowerCase() === heading.toLowerCase())) {
        points.push(heading);
      }
    }

    if (points.length < 2) {
      const fallbackSummary = getArticleExcerpt(story, 170);
      if (fallbackSummary && !points.includes(fallbackSummary)) {
        points.push(fallbackSummary);
      }
    }
  }

  return points.slice(0, 4);
}

/**
 * Extract FAQ items from question-form <h2>/<h3> headings in HTML article content.
 */
export function extractFaqPairsFromHtml(html = "") {
  if (!html || typeof html !== "string") return [];
  const faqs = [];
  const pattern = /<h[23][^>]*>([\s\S]*?\?)<\/h[23]>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = pattern.exec(html)) !== null && faqs.length < 5) {
    const question = stripHtml(match[1]);
    const answer = stripHtml(match[2]);
    if (question && answer && answer.length >= 25) {
      faqs.push({ q: question, a: answer });
    }
  }
  return faqs;
}

export const KeyTakeawaysBox = ({ takeaways = [] }) => {
  if (!takeaways || takeaways.length === 0) return null;

  return (
    <aside
      className="to-tldr-box"
      aria-label="Key Takeaways"
      style={{
        margin: "20px 0 28px",
        padding: "20px 22px",
        borderRadius: 14,
        background: "rgba(37, 99, 235, 0.08)",
        border: "1px solid rgba(56, 189, 248, 0.28)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 10,
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "var(--accent-primary)",
          fontWeight: 600,
        }}
      >
        <FiCheckCircle size={15} />
        <span>Key Takeaways (TL;DR)</span>
      </div>
      <ul
        style={{
          margin: 0,
          paddingLeft: 18,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          color: "var(--text-primary)",
          fontSize: "0.96rem",
          lineHeight: 1.55,
        }}
      >
        {takeaways.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    </aside>
  );
};

export const AuthorBioBox = ({ author }) => {
  const authorName = author?.username || "TechOrcas Engineering Team";

  return (
    <aside
      className="to-author-bio-box"
      aria-label="About the Author"
      style={{
        marginTop: 32,
        padding: "20px 22px",
        borderRadius: 14,
        background: "rgba(15, 23, 42, 0.72)",
        border: "1px solid rgba(148, 163, 184, 0.2)",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            className="to-icon-box"
            style={{ marginBottom: 0, width: 38, height: 38 }}
          >
            <FiUserCheck size={16} />
          </span>
          <div>
            <strong style={{ display: "block", fontSize: "1rem", color: "var(--text-primary)" }}>
              {authorName}
            </strong>
            <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
              Principal Full-Stack &amp; AI Systems Engineering · TechOrcas Studio
            </span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <a
            href="https://www.linkedin.com/company/techorcas"
            target="_blank"
            rel="noreferrer"
            className="to-btn to-btn--ghost"
            style={{ padding: "6px 10px", fontSize: "0.8rem" }}
          >
            <FiLinkedin size={14} /> LinkedIn
          </a>
          <a
            href="https://github.com/kashyapRathod03/BlogWebApp"
            target="_blank"
            rel="noreferrer"
            className="to-btn to-btn--ghost"
            style={{ padding: "6px 10px", fontSize: "0.8rem" }}
          >
            <FiGithub size={14} /> GitHub
          </a>
        </div>
      </div>
      <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
        Every technical blueprint published on TechOrcas Insights is reviewed against live production
        workloads spanning Java Spring Boot, Spring AI RAG pipelines, React/TypeScript, and Node.js architectures.
      </p>
    </aside>
  );
};
