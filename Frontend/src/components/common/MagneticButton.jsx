import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import useCanHover from "../../hooks/useCanHover";

const MagneticButton = ({ children, strength = 6, className = "", style }) => {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const canHover = useCanHover();
  const isMagneticActive = canHover && !shouldReduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.5 });

  const handleMouseMove = (e) => {
    if (!isMagneticActive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(normX * strength);
    rawY.set(normY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        display: "inline-flex",
        x: isMagneticActive ? x : 0,
        y: isMagneticActive ? y : 0,
        willChange: isMagneticActive ? "transform" : undefined,
        ...style,
      }}
      onMouseMove={isMagneticActive ? handleMouseMove : undefined}
      onMouseLeave={isMagneticActive ? handleMouseLeave : undefined}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.div>
  );
};

export default MagneticButton;
