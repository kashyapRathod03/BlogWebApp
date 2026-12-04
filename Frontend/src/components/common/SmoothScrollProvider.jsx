import React, { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const SmoothScrollProvider = ({ children }) => {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    let lenis = null;
    let rafId = null;

    const destroyLenis = () => {
      try {
        if (rafId !== null && typeof window.cancelAnimationFrame === "function") {
          window.cancelAnimationFrame(rafId);
        }
        rafId = null;
        if (lenis && window.__lenis === lenis) {
          delete window.__lenis;
        }
        if (lenis && typeof lenis.destroy === "function") {
          lenis.destroy();
        }
      } catch (_) {}
      lenis = null;
    };

    const initLenis = () => {
      if (lenis || (motionQuery && motionQuery.matches)) {
        return;
      }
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
    };

    initLenis();

    const handleMotionChange = (event) => {
      if (event.matches) {
        destroyLenis();
      } else {
        initLenis();
      }
    };

    if (motionQuery) {
      if (typeof motionQuery.addEventListener === "function") {
        motionQuery.addEventListener("change", handleMotionChange);
      } else if (typeof motionQuery.addListener === "function") {
        motionQuery.addListener(handleMotionChange);
      }
    }

    return () => {
      if (motionQuery) {
        if (typeof motionQuery.removeEventListener === "function") {
          motionQuery.removeEventListener("change", handleMotionChange);
        } else if (typeof motionQuery.removeListener === "function") {
          motionQuery.removeListener(handleMotionChange);
        }
      }
      destroyLenis();
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScrollProvider;
