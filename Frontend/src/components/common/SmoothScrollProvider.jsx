import React, { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const SmoothScrollProvider = ({ children }) => {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      respectReducedMotion: true,
      prevent: (node) =>
        Boolean(
          node &&
            node.closest &&
            node.closest(
              "pre, code, [role='dialog'], .Inclusive-comment-sidebar, .to-mobile-drawer, .to-nav__dropdown, .to-user-dropdown, [data-lenis-prevent]"
            )
        ),
    });

    window.__lenis = lenis;

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScrollProvider;
