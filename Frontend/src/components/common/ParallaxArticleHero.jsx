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
    <div
      ref={containerRef}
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
          width={1200}
          height={675}
        />
      </motion.div>
    </div>
  );
};

export default ParallaxArticleHero;
