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

    let lenis = null;
    let rafId = null;

    try {
      lenis = new Lenis({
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

      const raf = (time) => {
        if (!lenis) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      if (typeof window.requestAnimationFrame === "function") {
        rafId = window.requestAnimationFrame(raf);
      }
    } catch (_) {
      lenis = null;
    }

    return () => {
      try {
        if (rafId !== null && typeof window.cancelAnimationFrame === "function") {
          window.cancelAnimationFrame(rafId);
        }
        if (lenis && window.__lenis === lenis) {
          delete window.__lenis;
        }
        if (lenis && typeof lenis.destroy === "function") {
          lenis.destroy();
        }
      } catch (_) {}
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScrollProvider;
