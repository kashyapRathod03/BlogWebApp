import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import OptimizedImage from "./OptimizedImage";

const ParallaxArticleHero = ({ src, alt }) => {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <motion.div
      ref={containerRef}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{
        overflow: "hidden",
        borderRadius: "var(--radius-lg)",
        margin: "28px 0 36px",
        border: "1px solid var(--border-subtle)",
      }}
    >
      <motion.div style={shouldReduceMotion ? undefined : { scale, willChange: "transform" }}>
        <OptimizedImage
          className="to-article-hero-img"
          style={{ margin: 0, border: "none", borderRadius: 0 }}
          src={src}
          alt={alt}
          variant="full"
          fetchpriority="high"
          loading="eager"
        />
      </motion.div>
    </motion.div>
  );
};

export default ParallaxArticleHero;
