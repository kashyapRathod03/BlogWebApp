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
import useCanHover from "../../hooks/useCanHover";

const SPEECH_BADGES = [
  "Explore latest engineering notes",
  "Built by Techorcas",
  "Click any story to dive in",
];

const TELEMETRY_BARS = [
  [0.35, 0.9, 0.45],
  [0.75, 0.35, 0.95],
  [0.5, 1.0, 0.4],
  [0.85, 0.45, 0.8],
];

const TechorcasRobot = ({ heroRef }) => {
  const shouldReduceMotion = useReducedMotion();
  const canHover = useCanHover();
  const isPointerTrackingEnabled = canHover && !shouldReduceMotion;
  const [clickCount, setClickCount] = useState(0);
  const [badgeIndex, setBadgeIndex] = useState(-1);
  const [showBadge, setShowBadge] = useState(false);

  // Real-time cursor tracking across hero container
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springCfg = { stiffness: 135, damping: 19, mass: 0.7 };
  const smoothX = useSpring(rawX, springCfg);
  const smoothY = useSpring(rawY, springCfg);

  // Multi-depth cursor parallax: torso (light) -> head (medium) -> visor eyes (direct)
  const torsoX = useTransform(smoothX, [-1, 1], [-4, 4]);
  const torsoY = useTransform(smoothY, [-1, 1], [-3, 3]);
  const torsoRotate = useTransform(smoothX, [-1, 1], [-2, 2]);

  const headX = useTransform(smoothX, [-1, 1], [-9, 9]);
  const headY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const headRotate = useTransform(smoothX, [-1, 1], [-5.5, 5.5]);

  const eyeX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const eyeY = useTransform(smoothY, [-1, 1], [-5, 5]);

  // Scroll-driven guidance choreography (scale 1 -> 0.8, subtle curved arc)
  const { scrollYProgress } = useScroll(
    heroRef ? { target: heroRef, offset: ["start start", "end start"] } : undefined
  );
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 62]);
  const scrollX = useTransform(scrollYProgress, [0, 0.5, 1], [0, -16, 10]);
  const scrollRotate = useTransform(scrollYProgress, [0, 0.5, 1], [0, -5, 4]);

  useEffect(() => {
    if (!isPointerTrackingEnabled) {
      rawX.set(0);
      rawY.set(0);
      return undefined;
    }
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
  }, [heroRef, rawX, rawY, isPointerTrackingEnabled]);

  useEffect(() => {
    if (!showBadge) return undefined;
    const timer = window.setTimeout(() => setShowBadge(false), 3400);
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
      initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 85, damping: 17 }}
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
      {/* Minimal Editorial Speech Pill */}
      <AnimatePresence exitBeforeEnter>
        {showBadge && (
          <motion.div
            key="speech-pill"
            className="to-robot-speech"
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95, transition: { duration: 0.14 } }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
          >
            <span className="to-robot-speech__dot" aria-hidden="true" />
            <motion.span
              key={`speech-text-${badgeIndex}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
            >
              {SPEECH_BADGES[Math.max(0, badgeIndex)]}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Hardware Trigger */}
      <motion.button
        type="button"
        className="to-robot-trigger"
        onClick={handleInteract}
        aria-label="Interact with Techorcas AI Mascot"
        whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      >
        <div className="to-robot-float">
          <svg
            viewBox="0 0 380 430"
            className="to-robot-svg"
            role="img"
            aria-label="Techorcas Brushed Silver Metallic Robot Mascot"
          >
            <defs>
              {/* Primary Brushed Silver Aluminum Body Gradient */}
              <linearGradient id="silverShell" x1="12%" y1="0%" x2="88%" y2="100%">
                <stop offset="0%" stopColor="#F4F6F8" />
                <stop offset="28%" stopColor="#D2D6DC" />
                <stop offset="68%" stopColor="#8E95A0" />
                <stop offset="100%" stopColor="#5A606A" />
              </linearGradient>

              {/* Horizontal Machined Aluminum Sheen */}
              <linearGradient id="silverHoriz" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C838E" />
                <stop offset="22%" stopColor="#D8DCE2" />
                <stop offset="48%" stopColor="#F4F6F8" />
                <stop offset="76%" stopColor="#B8BFC9" />
                <stop offset="100%" stopColor="#6B727D" />
              </linearGradient>

              {/* Chamfered Bezel Specular Rim */}
              <linearGradient id="silverBevel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                <stop offset="50%" stopColor="#C4C9D1" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#454A54" stopOpacity="0.7" />
              </linearGradient>

              {/* Recessed Titanium Joint Gradient */}
              <radialGradient id="jointRecess" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#8E95A0" />
                <stop offset="55%" stopColor="#4B5059" />
                <stop offset="100%" stopColor="#26292E" />
              </radialGradient>

              {/* Smoked Glass Visor */}
              <linearGradient id="smokedVisor" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1D2026" />
                <stop offset="45%" stopColor="#141619" />
                <stop offset="100%" stopColor="#0C0D0F" />
              </linearGradient>

              {/* Soft Ambient Floor Shadow */}
              <radialGradient id="ambientShadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(0, 0, 0, 0.72)" />
                <stop offset="65%" stopColor="rgba(0, 0, 0, 0.28)" />
                <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
              </radialGradient>
            </defs>

            {/* Ambient Floor Shadow (scales inversely with zero-gravity hover) */}
            <motion.ellipse
              cx="190"
              cy="402"
              rx="108"
              ry="17"
              fill="url(#ambientShadow)"
              style={{ transformOrigin: "190px 402px" }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scale: [0.95, 1.05, 0.95], opacity: [0.55, 0.8, 0.55] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
              }
            />

            {/* Main Zero-Gravity Hover Assembly */}
            <motion.g
              animate={shouldReduceMotion ? undefined : { y: [-6, 6, -6] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
              }
            >
              {/* Torso & Articulated Limbs (lighter cursor parallax) */}
              <motion.g
                style={
                  shouldReduceMotion
                    ? { transformOrigin: "190px 280px" }
                    : {
                        x: torsoX,
                        y: torsoY,
                        rotate: torsoRotate,
                        transformOrigin: "190px 280px",
                      }
                }
              >
                {/* Secondary Subtle Breathing on Torso */}
                <motion.g
                  animate={shouldReduceMotion ? undefined : { y: [-1.5, 1.5, -1.5] }}
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  {/* Left Articulated Arm (Shoulder -> Upper Arm -> Elbow -> Forearm -> Wrist) */}
                  <g>
                    <circle cx="96" cy="238" r="17" fill="url(#jointRecess)" stroke="#D2D6DC" strokeWidth="1.5" />
                    <circle cx="96" cy="238" r="7" fill="#2A2D33" />
                    <motion.g
                      style={{ transformOrigin: "96px 238px" }}
                      animate={shouldReduceMotion ? undefined : { rotate: [2, -3, 2] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <rect
                        x="66"
                        y="236"
                        width="32"
                        height="52"
                        rx="16"
                        transform="rotate(14 82 262)"
                        fill="url(#silverShell)"
                        stroke="url(#silverBevel)"
                        strokeWidth="1.4"
                      />
                      {/* Elbow Bearing */}
                      <circle cx="74" cy="288" r="12" fill="url(#jointRecess)" stroke="#B8BFC9" strokeWidth="1.2" />
                      {/* Forearm */}
                      <rect
                        x="61"
                        y="290"
                        width="26"
                        height="44"
                        rx="13"
                        fill="url(#silverHoriz)"
                        stroke="url(#silverBevel)"
                        strokeWidth="1.3"
                      />
                      {/* Articulated Hand */}
                      <circle cx="74" cy="340" r="11" fill="url(#jointRecess)" stroke="#D2D6DC" strokeWidth="1.2" />
                      <rect x="64" y="338" width="20" height="15" rx="7.5" fill="url(#silverShell)" />
                    </motion.g>
                  </g>

                  {/* Right Articulated Greeting Arm (Shoulder -> Upper Arm -> Elbow -> Waving Forearm) */}
                  <g>
                    <circle cx="284" cy="238" r="17" fill="url(#jointRecess)" stroke="#D2D6DC" strokeWidth="1.5" />
                    <circle cx="284" cy="238" r="7" fill="#2A2D33" />

                    {/* Upper arm angled outward */}
                    <g style={{ transformOrigin: "284px 238px" }}>
                      <rect
                        x="282"
                        y="228"
                        width="32"
                        height="48"
                        rx="16"
                        transform="rotate(-24 298 252)"
                        fill="url(#silverShell)"
                        stroke="url(#silverBevel)"
                        strokeWidth="1.4"
                      />
                      {/* Elbow Joint */}
                      <circle cx="308" cy="268" r="12" fill="url(#jointRecess)" stroke="#D2D6DC" strokeWidth="1.3" />
                      <circle cx="308" cy="268" r="5" fill="#222429" />

                      {/* Articulated Forearm + Wrist Wave */}
                      <motion.g
                        key={`forearm-wave-${clickCount}`}
                        style={{ transformOrigin: "308px 268px" }}
                        initial={{ rotate: 0 }}
                        animate={
                          shouldReduceMotion
                            ? { rotate: 0 }
                            : clickCount === 0
                            ? { rotate: [0, -20, 14, -14, 0] }
                            : { rotate: [0, -24, 15, -20, 14, 0] }
                        }
                        transition={{
                          delay: clickCount === 0 ? 0.42 : 0,
                          duration: clickCount === 0 ? 1.15 : 1.05,
                          ease: "easeInOut",
                        }}
                      >
                        <rect
                          x="297"
                          y="206"
                          width="25"
                          height="58"
                          rx="12.5"
                          transform="rotate(14 309 235)"
                          fill="url(#silverHoriz)"
                          stroke="url(#silverBevel)"
                          strokeWidth="1.4"
                        />
                        {/* Wrist seam & joint */}
                        <circle cx="318" cy="204" r="9.5" fill="url(#jointRecess)" stroke="#D2D6DC" strokeWidth="1.2" />
                        {/* Machined Silver Hand */}
                        <rect
                          x="306"
                          y="176"
                          width="26"
                          height="28"
                          rx="10"
                          transform="rotate(8 319 190)"
                          fill="url(#silverShell)"
                          stroke="url(#silverBevel)"
                          strokeWidth="1.3"
                        />
                        {/* Finger articulation lines */}
                        <line x1="314" y1="180" x2="313" y2="192" stroke="rgba(24,26,30,0.45)" strokeWidth="1.3" strokeLinecap="round" />
                        <line x1="320" y1="179" x2="319" y2="192" stroke="rgba(24,26,30,0.45)" strokeWidth="1.3" strokeLinecap="round" />
                        <line x1="326" y1="181" x2="325" y2="192" stroke="rgba(24,26,30,0.45)" strokeWidth="1.3" strokeLinecap="round" />
                      </motion.g>
                    </g>
                  </g>

                  {/* Lower Propulsion / Stabilizer Base */}
                  <rect x="132" y="346" width="116" height="22" rx="11" fill="url(#jointRecess)" stroke="#8E95A0" strokeWidth="1.4" />
                  <rect x="148" y="366" width="32" height="8" rx="4" fill="#5A606A" />
                  <rect x="200" y="366" width="32" height="8" rx="4" fill="#5A606A" />
                  <rect x="166" y="354" width="48" height="4" rx="2" fill="#38BDF8" opacity="0.75" />

                  {/* Brushed Aluminum Torso Chassis */}
                  <rect
                    x="104"
                    y="214"
                    width="172"
                    height="138"
                    rx="48"
                    fill="url(#silverShell)"
                    stroke="url(#silverBevel)"
                    strokeWidth="2"
                  />

                  {/* Machined Torso Panel Seams */}
                  <path
                    d="M114 274 C150 282 230 282 266 274"
                    fill="none"
                    stroke="rgba(20, 22, 25, 0.5)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M114 275.5 C150 283.5 230 283.5 266 275.5"
                    fill="none"
                    stroke="rgba(244, 246, 248, 0.5)"
                    strokeWidth="1"
                  />

                  {/* Recessed Chest Plate */}
                  <rect
                    x="130"
                    y="234"
                    width="120"
                    height="82"
                    rx="26"
                    fill="url(#silverHoriz)"
                    stroke="rgba(24, 26, 30, 0.45)"
                    strokeWidth="1.4"
                  />
                  {/* Fastener Pins */}
                  <circle cx="142" cy="246" r="2.2" fill="#5A606A" />
                  <circle cx="238" cy="246" r="2.2" fill="#5A606A" />
                  <circle cx="142" cy="304" r="2.2" fill="#5A606A" />
                  <circle cx="238" cy="304" r="2.2" fill="#5A606A" />

                  {/* Smoked Glass Telemetry Core + Signal Amber Hardware LED */}
                  <rect
                    x="152"
                    y="252"
                    width="76"
                    height="44"
                    rx="14"
                    fill="url(#smokedVisor)"
                    stroke="#5A606A"
                    strokeWidth="1.6"
                  />
                  {/* Hardware Status LED (Warm Signal Amber) */}
                  <motion.circle
                    cx="170"
                    cy="274"
                    r="5"
                    fill="#38BDF8"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: [0.65, 1, 0.65], scale: [0.92, 1.08, 0.92] }
                    }
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: "170px 274px" }}
                  />
                  {/* Precision Metallic Telemetry Bars */}
                  <g transform="translate(184, 266)">
                    {TELEMETRY_BARS.map((heights, idx) => (
                      <motion.rect
                        key={idx}
                        x={idx * 9}
                        y={0}
                        width="4.5"
                        height="16"
                        rx="2.25"
                        fill="#D2D6DC"
                        animate={shouldReduceMotion ? undefined : { scaleY: heights }}
                        transition={{
                          duration: 1.05,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: idx * 0.14,
                          ease: "easeInOut",
                        }}
                        style={{ transformOrigin: `${idx * 9 + 2.25}px 8px` }}
                      />
                    ))}
                  </g>
                </motion.g>
              </motion.g>

              {/* Articulated Titanium Neck Assembly */}
              <rect x="160" y="192" width="60" height="26" rx="10" fill="url(#jointRecess)" stroke="#5A606A" strokeWidth="1.5" />
              <line x1="166" y1="201" x2="214" y2="201" stroke="rgba(244,246,248,0.28)" strokeWidth="1.2" />
              <line x1="166" y1="209" x2="214" y2="209" stroke="rgba(20,22,25,0.6)" strokeWidth="1.2" />

              {/* Head Group: Cursor Parallax + Entrance Curious Tilt + Click Nod */}
              <motion.g
                style={
                  shouldReduceMotion
                    ? { transformOrigin: "190px 136px" }
                    : {
                        x: headX,
                        y: headY,
                        rotate: headRotate,
                        transformOrigin: "190px 136px",
                      }
                }
              >
                <motion.g
                  key={`head-gesture-${clickCount}`}
                  style={{ transformOrigin: "190px 156px" }}
                  initial={{ rotate: 0, y: 0 }}
                  animate={
                    shouldReduceMotion
                      ? { rotate: 0, y: 0 }
                      : clickCount === 0
                      ? { rotate: [0, -7, 4, 0] }
                      : { y: [0, 8, -2, 5, 0], rotate: [0, 4, -2, 0] }
                  }
                  transition={{
                    delay: clickCount === 0 ? 0.3 : 0,
                    duration: clickCount === 0 ? 0.95 : 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {/* Precision Aluminum Sensor Mast / Antenna */}
                  <rect x="184" y="34" width="12" height="32" rx="6" fill="url(#silverHoriz)" stroke="url(#silverBevel)" strokeWidth="1.2" />
                  <circle cx="190" cy="30" r="8" fill="url(#silverShell)" stroke="url(#silverBevel)" strokeWidth="1.2" />
                  <circle cx="190" cy="30" r="3" fill="#38BDF8" />

                  {/* Ear Acoustic Transducer Pods */}
                  <rect x="66" y="106" width="22" height="54" rx="11" fill="url(#jointRecess)" stroke="#8E95A0" strokeWidth="1.5" />
                  <rect x="71" y="118" width="6" height="30" rx="3" fill="#D2D6DC" opacity="0.65" />
                  <rect x="292" y="106" width="22" height="54" rx="11" fill="url(#jointRecess)" stroke="#8E95A0" strokeWidth="1.5" />
                  <rect x="303" y="118" width="6" height="30" rx="3" fill="#D2D6DC" opacity="0.65" />

                  {/* Machined Silver Metallic Head Shell */}
                  <rect
                    x="84"
                    y="62"
                    width="212"
                    height="136"
                    rx="54"
                    fill="url(#silverShell)"
                    stroke="url(#silverBevel)"
                    strokeWidth="2.2"
                  />

                  {/* Top Crown Panel Seam */}
                  <path
                    d="M118 76 C155 68 225 68 262 76"
                    fill="none"
                    stroke="rgba(24, 26, 30, 0.42)"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M118 77.5 C155 69.5 225 69.5 262 77.5"
                    fill="none"
                    stroke="rgba(244, 246, 248, 0.62)"
                    strokeWidth="1"
                  />

                  {/* Chamfered Bezel Around Visor */}
                  <rect
                    x="100"
                    y="82"
                    width="180"
                    height="94"
                    rx="38"
                    fill="#343840"
                    stroke="url(#silverBevel)"
                    strokeWidth="1.6"
                  />

                  {/* Smoked-Glass Visor (#141619) */}
                  <rect
                    x="106"
                    y="88"
                    width="168"
                    height="82"
                    rx="32"
                    fill="url(#smokedVisor)"
                    stroke="rgba(255, 255, 255, 0.12)"
                    strokeWidth="1.2"
                  />

                  {/* Subtle Specular Glass Reflection */}
                  <path
                    d="M122 96 H244 C252 96 258 100 260 107 C218 101 160 101 118 107 C119 100 120 96 122 96 Z"
                    fill="rgba(244, 246, 248, 0.08)"
                  />

                  {/* Hardware Indicator LED on Visor Rim */}
                  <circle cx="190" cy="97" r="2.6" fill="#38BDF8" />

                  {/* Cursor-Tracking Visor Optical Eyes */}
                  <motion.g style={shouldReduceMotion ? undefined : { x: eyeX, y: eyeY }}>
                    {/* Left Optical Lens */}
                    <motion.rect
                      x="134"
                      y="114"
                      width="32"
                      height="24"
                      rx="12"
                      fill="#F4F6F8"
                      animate={shouldReduceMotion ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
                      transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.47, 0.5, 0.53, 1] }}
                      style={{ transformOrigin: "150px 126px" }}
                    />
                    <circle cx="144" cy="122" r="3.5" fill="#141619" opacity="0.22" />

                    {/* Right Optical Lens */}
                    <motion.rect
                      x="214"
                      y="114"
                      width="32"
                      height="24"
                      rx="12"
                      fill="#F4F6F8"
                      animate={shouldReduceMotion ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
                      transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.47, 0.5, 0.53, 1] }}
                      style={{ transformOrigin: "230px 126px" }}
                    />
                    <circle cx="224" cy="122" r="3.5" fill="#141619" opacity="0.22" />

                    {/* Subtle Amber Mouth / Telemetry Smile Arc */}
                    <path
                      d="M178 151 Q190 156 202 151"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </motion.g>
                </motion.g>
              </motion.g>
            </motion.g>
          </svg>
        </div>

        {/* Minimal Hardware Status Pill */}
        <div className="to-robot-status">
          <span className="to-robot-status__pill">
            <span className="to-robot-status__pulse" aria-hidden="true" />
            <span>UNIT 01 · READY</span>
          </span>
          <span className="to-robot-status__hint">Tap to interact</span>
        </div>
      </motion.button>
    </motion.div>
  );
};

export default TechorcasRobot;
