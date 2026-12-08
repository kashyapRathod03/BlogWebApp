import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiCalendar, FiClock, FiUser } from "react-icons/fi";
import {
  formatArticleDate,
  getArticleExcerpt,
  getReadingTimeLabel,
  getImageUrl,
} from "../../utils/articleUtils";
import OptimizedImage from "../common/OptimizedImage";
import MagneticButton from "../common/MagneticButton";
import Button from "./Button";
import "./ui.css";

const FeaturedArticle = ({ story }) => {
  const shouldReduceMotion = useReducedMotion();
  if (!story) return null;
  const category = story.category || "Engineering Insights";
  const imageSrc = getImageUrl(story.image);

  return (
    <motion.article
      className="to-card to-featured-article"
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/blog/${story.slug}`} className="to-featured-article__media">
        <OptimizedImage
          src={imageSrc}
          alt={story.title}
          variant="preview"
          loading="eager"
          fetchpriority="high"
        />
      </Link>

      <motion.div
        className="to-featured-article__body"
        initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.44, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="to-blog-card__meta" style={{ marginBottom: 0 }}>
          <span className="to-badge to-badge--teal">Featured Article</span>
          <span className="to-badge to-badge--purple">{category}</span>
        </div>

        <h2 style={{ fontSize: "clamp(1.45rem, 2.5vw, 2rem)", marginBottom: 0 }}>
          <Link to={`/blog/${story.slug}`}>{story.title}</Link>
        </h2>

        <p style={{ marginBottom: 0, fontSize: "0.98rem" }}>{getArticleExcerpt(story, 190)}</p>

        <div className="to-blog-card__meta" style={{ marginBottom: 4 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <FiUser size={13} aria-hidden="true" />
            TechOrcas Engineering Team
          </span>
          {story.createdAt && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <FiCalendar size={13} aria-hidden="true" />
              {formatArticleDate(story.createdAt)}
            </span>
          )}
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <FiClock size={13} aria-hidden="true" />
            {getReadingTimeLabel(story)}
          </span>
        </div>

        <div>
          <MagneticButton>
            <Button to={`/blog/${story.slug}`} variant="primary">
              <span>Read Article</span>
              <FiArrowRight size={15} aria-hidden="true" />
            </Button>
          </MagneticButton>
        </div>
      </motion.div>
    </motion.article>
  );
};

export default FeaturedArticle;
