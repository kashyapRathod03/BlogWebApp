import { useEffect, useState } from "react";

/**
 * Returns true only when the active primary input supports fine pointer hovering
 * (desktop/mouse/trackpad), gating expensive mousemove/tilt/magnetic listeners
 * on touchscreens and coarse pointers to keep INP low.
 */
export function useCanHover() {
  const [canHover, setCanHover] = useState(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return false;
    }
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mediaQuery.matches);

    const handleChange = (event) => {
      setCanHover(Boolean(event.matches));
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }

    return undefined;
  }, []);

  return canHover;
}

export default useCanHover;
