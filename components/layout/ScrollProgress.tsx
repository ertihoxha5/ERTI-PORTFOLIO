"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-border/20" aria-hidden>
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-accent/50 via-accent to-emerald-400/80 shadow-[0_0_12px_var(--color-accent-glow)]"
        style={{ scaleX }}
      />
    </div>
  );
}