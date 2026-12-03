import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const AnimatedCounter = ({ value = 0, duration = 0.75, suffix = "" }) => {
  const target = Number.isFinite(Number(value)) ? Number(value) : 0;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (shouldReduceMotion || !isInView) {
      setDisplayValue(target);
      return undefined;
    }

    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [target, duration, isInView, shouldReduceMotion]);

  return (
    <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>
      {displayValue}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
