import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "framer-motion";

const SPEECH_BADGES = [
  "Ask AI anything",
  "Explore latest engineering stories",
  "Powered by Techorcas",
];

const WAVEFORM_HEIGHTS = [
  [0.35, 0.95, 0.45],
  [0.8, 0.35, 1.0],
  [0.45, 1.0, 0.55],
  [0.95, 0.4, 0.85],
  [0.4, 0.85, 0.35],
];

const TechorcasRobot = ({ heroRef }) => {
  const shouldReduceMotion = useReducedMotion();
  const [clickCount, setClickCount] = useState(0);
  const [badgeIndex, setBadgeIndex] = useState(-1);
  const [showBadge, setShowBadge] = useState(false);

  // Cursor tracking across hero container
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 150, damping: 18, mass: 0.6 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  const headX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const headY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const headRotate = useTransform(smoothX, [-1, 1], [-5, 5]);
  const eyeX = useTransform(smoothX, [-1, 1], [-9, 9]);
  const eyeY = useTransform(smoothY, [-1, 1], [-5, 5]);

  // Scroll-driven curved guidance path
  const { scrollYProgress } = useScroll(
    heroRef ? { target: heroRef, offset: ["start start", "end start"] } : undefined
  );
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const scrollX = useTransform(scrollYProgress, [0, 0.5, 1], [0, -14, 8]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const scrollRotate = useTransform(scrollYProgress, [0, 0.5, 1], [0, -4.5, 3.5]);

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const targetEl = heroRef && heroRef.current ? heroRef.current : window;

    const handlePointerMove = (e) => {
      const rect =
        heroRef && heroRef.current
          ? heroRef.current.getBoundingClientRect()
          : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

      if (!rect.width || !rect.height) return;
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, normX)));
      rawY.set(Math.max(-1, Math.min(1, normY)));
    };

    const handlePointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    targetEl.addEventListener("mousemove", handlePointerMove, { passive: true });
    if (heroRef && heroRef.current) {
      targetEl.addEventListener("mouseleave", handlePointerLeave, { passive: true });
    }

    return () => {
      targetEl.removeEventListener("mousemove", handlePointerMove);
      if (heroRef && heroRef.current) {
        targetEl.removeEventListener("mouseleave", handlePointerLeave);
      }
    };
  }, [heroRef, rawX, rawY, shouldReduceMotion]);

  useEffect(() => {
    if (!showBadge) return undefined;
    const timer = window.setTimeout(() => setShowBadge(false), 3200);
    return () => window.clearTimeout(timer);
  }, [showBadge, clickCount]);

  const handleInteract = () => {
    setClickCount((prev) => prev + 1);
    setBadgeIndex((prev) => (prev + 1) % SPEECH_BADGES.length);
    setShowBadge(true);
  };

  return (
    <motion.div
      className="to-robot-stage"
      initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 90, damping: 16 }}
      style={
        shouldReduceMotion
          ? undefined
          : {
              y: scrollY,
              x: scrollX,
              scale: scrollScale,
              rotate: scrollRotate,
            }
      }
    >
      {/* Ambient orbital halo */}
      <div className="to-robot-halo" aria-hidden="true" />

      {/* Entrance & Click Sonar Pulse Ring */}
      <motion.div
        key={`sonar-${clickCount}`}
        className="to-robot-sonar"
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0.72, opacity: 0.65 }}
        animate={shouldReduceMotion ? { opacity: 0 } : { scale: 1.45, opacity: 0 }}
        transition={{ duration: 1.35, ease: "easeOut" }}
      />

      {/* Interactive Speech Badge */}
      <AnimatePresence>
        {showBadge && (
          <motion.div
            key={`badge-${badgeIndex}-${clickCount}`}
            className="to-robot-speech"
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <span className="to-robot-speech__dot" aria-hidden="true" />
            <span>{SPEECH_BADGES[badgeIndex]}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Robot Trigger */}
      <motion.button
        type="button"
        className="to-robot-trigger"
        onClick={handleInteract}
        aria-label="Interact with Techorcas AI Mascot"
        whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      >
        {/* Zero-gravity continuous idle hover */}
        <motion.div
          className="to-robot-float"
          animate={shouldReduceMotion ? undefined : { y: [-6, 6, -6] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <svg
            viewBox="0 0 320 330"
            className="to-robot-svg"
            role="img"
            aria-label="Techorcas Cyber-Orca AI Robot Mascot"
          >
            <defs>
              <linearGradient id="toChassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E2952" />
                <stop offset="55%" stopColor="#111836" />
                <stop offset="100%" stopColor="#090D22" />
              </linearGradient>
              <linearGradient id="toShellTrim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00C9C8" />
                <stop offset="100%" stopColor="#A874FF" />
              </linearGradient>
              <linearGradient id="toVisorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#060B1E" />
                <stop offset="100%" stopColor="#0E1736" />
              </linearGradient>
              <radialGradient id="toFloorGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(0, 201, 200, 0.36)" />
                <stop offset="65%" stopColor="rgba(168, 116, 255, 0.14)" />
                <stop offset="100%" stopColor="rgba(10, 15, 41, 0)" />
              </radialGradient>
            </defs>

            {/* Hover floor reflection */}
            <ellipse cx="160" cy="302" rx="92" ry="16" fill="url(#toFloorGlow)" />

            {/* Left stabilizing Cyber-Orca fin */}
            <motion.g
              style={{ transformOrigin: "88px 206px" }}
              animate={shouldReduceMotion ? undefined : { rotate: [-2, 3, -2] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M92 194 C66 200 50 220 58 238 C70 236 86 226 96 214 Z"
                fill="url(#toChassisGrad)"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="2"
              />
              <path
                d="M65 224 C74 218 82 211 90 205"
                stroke="#00C9C8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Right Articulated Greeting Arm */}
            <motion.g
              key={`wave-${clickCount}`}
              style={{ transformOrigin: "228px 202px" }}
              initial={{ rotate: 0 }}
              animate={
                shouldReduceMotion
                  ? { rotate: 0 }
                  : { rotate: [0, -32, 16, -26, 10, 0] }
              }
              transition={{
                delay: clickCount === 0 ? 0.35 : 0,
                duration: 1.05,
                ease: "easeInOut",
              }}
            >
              <rect
                x="222"
                y="194"
                width="36"
                height="16"
                rx="8"
                fill="url(#toChassisGrad)"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="2"
              />
              <circle cx="262" cy="202" r="11" fill="#172145" stroke="#00C9C8" strokeWidth="2" />
              <path
                d="M258 193 L258 182 M263 191 L265 180 M268 195 L273 186"
                stroke="#00C9C8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Sleek Body Chassis */}
            <rect
              x="94"
              y="174"
              width="132"
              height="104"
              rx="42"
              fill="url(#toChassisGrad)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2.2"
            />
            {/* Orca belly accent plate */}
            <path
              d="M118 228 C118 205 202 205 202 228 L196 258 C184 268 136 268 124 258 Z"
              fill="rgba(255, 255, 255, 0.05)"
              stroke="rgba(0, 201, 200, 0.25)"
              strokeWidth="1.5"
            />
            {/* Core Reactor / Orca Beacon */}
            <circle cx="160" cy="232" r="16" fill="#080D22" stroke="url(#toShellTrim)" strokeWidth="2.5" />
            <motion.circle
              cx="160"
              cy="232"
              r="7"
              fill="#00C9C8"
              animate={shouldReduceMotion ? undefined : { opacity: [0.6, 1, 0.6], scale: [0.9, 1.15, 0.9] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "160px 232px" }}
            />

            {/* Thruster vents */}
            <rect x="128" y="276" width="22" height="7" rx="3.5" fill="#00C9C8" opacity="0.65" />
            <rect x="170" y="276" width="22" height="7" rx="3.5" fill="#A874FF" opacity="0.65" />

            {/* Cursor-Tracking Head Group */}
            <motion.g
              style={
                shouldReduceMotion
                  ? { transformOrigin: "160px 128px" }
                  : {
                      x: headX,
                      y: headY,
                      rotate: headRotate,
                      transformOrigin: "160px 128px",
                    }
              }
            >
              {/* Dorsal Cyber-Orca Fin / Spinning Antenna */}
              <motion.g
                style={{ transformOrigin: "160px 62px" }}
                animate={{ rotate: clickCount * 360 }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
              >
                <path
                  d="M153 64 C153 40 166 24 176 20 C172 38 172 52 174 64 Z"
                  fill="url(#toShellTrim)"
                />
                <circle cx="176" cy="20" r="5" fill="#00C9C8" />
              </motion.g>

              {/* Neck collar */}
              <rect x="134" y="164" width="52" height="14" rx="7" fill="#0B112B" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />

              {/* Head Shell */}
              <rect
                x="76"
                y="62"
                width="168"
                height="108"
                rx="48"
                fill="url(#toChassisGrad)"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="2.4"
              />
              {/* Side Ear Audio Pods */}
              <rect x="64" y="100" width="14" height="34" rx="7" fill="#172145" stroke="#00C9C8" strokeWidth="2" />
              <rect x="242" y="100" width="14" height="34" rx="7" fill="#172145" stroke="#A874FF" strokeWidth="2" />

              {/* Glossy Obsidian Glass Visor */}
              <rect
                x="92"
                y="80"
                width="136"
                height="72"
                rx="30"
                fill="url(#toVisorGrad)"
                stroke="url(#toShellTrim)"
                strokeWidth="2"
              />
              {/* Subtle visor glass reflection */}
              <path
                d="M108 90 H198 C206 90 212 95 214 102 C180 96 135 96 104 102 C105 95 106 90 108 90 Z"
                fill="rgba(255, 255, 255, 0.08)"
              />

              {/* Cursor-Tracking Visor Eyes */}
              <motion.g style={shouldReduceMotion ? undefined : { x: eyeX, y: eyeY }}>
                <motion.rect
                  x="118"
                  y="102"
                  width="24"
                  height="20"
                  rx="10"
                  fill="#00C9C8"
                  animate={shouldReduceMotion ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.46, 0.49, 0.52, 1] }}
                  style={{ transformOrigin: "130px 112px" }}
                />
                <motion.rect
                  x="178"
                  y="102"
                  width="24"
                  height="20"
                  rx="10"
                  fill="#A874FF"
                  animate={shouldReduceMotion ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.46, 0.49, 0.52, 1] }}
                  style={{ transformOrigin: "190px 112px" }}
                />
                {/* Optical highlights */}
                <circle cx="125" cy="108" r="3" fill="#FFFFFF" opacity="0.85" />
                <circle cx="185" cy="108" r="3" fill="#FFFFFF" opacity="0.85" />
              </motion.g>

              {/* Pulsing AI Equalizer Waveform inside Visor */}
              <g transform="translate(136, 134)">
                {WAVEFORM_HEIGHTS.map((heights, idx) => (
                  <motion.rect
                    key={idx}
                    x={idx * 11}
                    y={0}
                    width="5"
                    height="10"
                    rx="2.5"
                    fill={idx % 2 === 0 ? "#00C9C8" : "#A874FF"}
                    animate={shouldReduceMotion ? undefined : { scaleY: heights }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      repeatType: "reverse",
                      delay: idx * 0.12,
                      ease: "easeInOut",
                    }}
                    style={{ transformOrigin: `${idx * 11 + 2.5}px 5px` }}
                  />
                ))}
              </g>
            </motion.g>
          </svg>
        </motion.div>

        {/* Animated Status Visor Badge */}
        <div className="to-robot-status">
          <span className="to-robot-status__pill">
            <span className="to-robot-status__pulse" aria-hidden="true" />
            <span>AI Ready</span>
          </span>
          <span className="to-robot-status__hint">Tap bot to interact</span>
        </div>
      </motion.button>
    </motion.div>
  );
};

export default TechorcasRobot;
