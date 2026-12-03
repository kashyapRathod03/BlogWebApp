import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiCalendar, FiClock, FiEye } from "react-icons/fi";
import {
  formatArticleDate,
  getArticleExcerpt,
  getReadingTimeLabel,
  getImageUrl,
} from "../../utils/articleUtils";
import OptimizedImage from "../common/OptimizedImage";
import "./ui.css";

const BlogCard = ({ story, index = 0 }) => {
  const category = story.category || "Engineering Insights";
  const imageSrc = getImageUrl(story.image);
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(-180);
  const mouseY = useMotionValue(-180);
  const glowX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const glowY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - 140);
    mouseY.set(e.clientY - rect.top - 140);
  };

  return (
    <motion.article
      ref={cardRef}
      className="to-card to-card--interactive to-card--motion to-blog-card"
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index, 6) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.01 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {!shouldReduceMotion && (
        <motion.div
          className="to-spotlight-glow"
          aria-hidden="true"
          style={{
            x: glowX,
            y: glowY,
            opacity: isHovered ? 1 : 0,
          }}
        />
      )}

      <Link to={`/blog/${story.slug}`} className="to-blog-card__media">
        <OptimizedImage src={imageSrc} alt={story.title} variant="preview" loading="lazy" />
      </Link>

      <div className="to-blog-card__body">
        <div className="to-blog-card__meta" style={{ flexWrap: "wrap", gap: 8 }}>
          <span className="to-badge to-badge--purple">{category}</span>
          {story.createdAt && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <FiCalendar size={12} aria-hidden="true" />
              {formatArticleDate(story.publishedAt || story.createdAt)}
            </span>
          )}
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <FiClock size={12} aria-hidden="true" />
            {getReadingTimeLabel(story)}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--accent-primary)" }}>
            <FiEye size={12} aria-hidden="true" />
            {story.views || 0}
          </span>
        </div>

        <h3 className="to-blog-card__title">
          <Link to={`/blog/${story.slug}`}>{story.title}</Link>
        </h3>

        <p className="to-blog-card__excerpt">{story.searchDescription || getArticleExcerpt(story, 128)}</p>

        {Array.isArray(story.labels) && story.labels.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 12 }}>
            {story.labels.slice(0, 3).map((lbl) => (
              <span
                key={lbl}
                style={{
                  fontSize: "0.72rem",
                  padding: "1px 6px",
                  borderRadius: 4,
                  background: "rgba(0, 201, 200, 0.1)",
                  color: "var(--accent-primary)",
                  border: "1px solid rgba(0, 201, 200, 0.2)",
                }}
              >
                #{lbl}
              </span>
            ))}
          </div>
        )}

        <div className="to-blog-card__footer">
          <span style={{ color: "var(--text-secondary)", fontSize: "0.84rem" }}>
            {story.author?.username ? `By ${story.author.username}` : "TechOrcas Insights"}
          </span>
          <Link to={`/blog/${story.slug}`} className="to-service-card__link">
            <span>Read Article</span>
            <FiArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default BlogCard;
