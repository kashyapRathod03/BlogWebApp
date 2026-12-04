import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiCalendar, FiClock, FiEye } from "react-icons/fi";
import {
  formatArticleDate,
  getArticleExcerpt,
  getReadingTimeLabel,
  getImageUrl,
} from "../../utils/articleUtils";
import OptimizedImage from "../common/OptimizedImage";
import AnimatedCounter from "../common/AnimatedCounter";
import useCanHover from "../../hooks/useCanHover";
import "./ui.css";

const BlogCard = ({ story, index = 0 }) => {
  const category = story.category || "Engineering Insights";
  const imageSrc = getImageUrl(story.image);
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const canHover = useCanHover();
  const isTiltEnabled = canHover && !shouldReduceMotion;
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(-180);
  const mouseY = useMotionValue(-180);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const glowX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const glowY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  // 3D perspective tilt capped at +-4deg
  const tiltSpringCfg = { stiffness: 240, damping: 22, mass: 0.6 };
  const rotateY = useSpring(useTransform(normX, [-1, 1], [-4, 4]), tiltSpringCfg);
  const rotateX = useSpring(useTransform(normY, [-1, 1], [4, -4]), tiltSpringCfg);

  const handleMouseMove = (e) => {
    if (!isTiltEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    mouseX.set(localX - 140);
    mouseY.set(localY - 140);
    normX.set(Math.max(-1, Math.min(1, (localX / rect.width) * 2 - 1)));
    normY.set(Math.max(-1, Math.min(1, (localY / rect.height) * 2 - 1)));
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    normX.set(0);
    normY.set(0);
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
      style={
        !isTiltEnabled
          ? undefined
          : {
              transformPerspective: 900,
              rotateX,
              rotateY,
            }
      }
      whileHover={isTiltEnabled ? { y: -6, scale: 1.01 } : undefined}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      onMouseEnter={isTiltEnabled ? () => setIsHovered(true) : undefined}
      onMouseLeave={isTiltEnabled ? handleMouseLeave : undefined}
      onMouseMove={isTiltEnabled ? handleMouseMove : undefined}
    >
      {isTiltEnabled && (
        <>
          <motion.div
            className="to-spotlight-glow"
            aria-hidden="true"
            style={{
              x: glowX,
              y: glowY,
              opacity: isHovered ? 1 : 0,
            }}
          />
          <motion.div
            className="to-card-sheen"
            aria-hidden="true"
            initial={{ x: "-130%", opacity: 0 }}
            animate={isHovered ? { x: "180%", opacity: [0, 1, 0] } : { x: "-130%", opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          />
        </>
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
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--accent-primary-hover)" }}>
            <FiEye size={12} aria-hidden="true" />
            <AnimatedCounter value={story.views || 0} />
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
                  background: "rgba(255, 255, 255, 0.05)",
                  color: "var(--text-secondary)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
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
