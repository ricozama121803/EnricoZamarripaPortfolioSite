"use client";
import { createContext, useContext, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

// A section that tracks its own scroll progress (0 as it enters the viewport, 1 as it leaves);
// <Layer>s inside it drift at their own speed against that progress.
const Progress = createContext(null);

// pinned: progress starts at 0 with the section at the top of the page (for the hero), so layers sit at
// their resting place on load and only move once you scroll.
export function ParallaxSection({ as: Tag = "section", children, pinned = false, ...props }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: pinned ? ["start start", "end start"] : ["start end", "end start"] });
  // a little smoothing so the layers glide instead of stepping with the wheel
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <Progress.Provider value={{ progress, pinned }}>
      <Tag ref={ref} {...props}>{children}</Tag>
    </Progress.Provider>
  );
}

// speed: pixels moved over the section's whole pass (positive = slower than the page, negative = faster).
// rotate / scale / fade are optional extra moves over the same pass.
export function Layer({ speed = 0, x = 0, rotate = 0, scale = 0, fade = false, className, style, children, ...props }) {
  const { progress, pinned } = useContext(Progress);
  const reduce = useReducedMotion();
  const range = (v) => (pinned ? [0, v] : [-v / 2, v / 2]);
  const y = useTransform(progress, [0, 1], range(speed));
  const tx = useTransform(progress, [0, 1], range(x));
  const r = useTransform(progress, [0, 1], range(rotate));
  const s = useTransform(progress, [0, 1], [1, 1 + scale]);
  const o = useTransform(progress, pinned ? [0, 0.15, 0.6] : [0, 0.35, 0.75], [1, 1, 0]);
  const motionStyle = reduce ? style : { ...style, y, x: tx, rotate: r, scale: s, ...(fade && { opacity: o }) };
  return (
    <motion.div className={className} style={motionStyle} {...props}>
      {children}
    </motion.div>
  );
}
