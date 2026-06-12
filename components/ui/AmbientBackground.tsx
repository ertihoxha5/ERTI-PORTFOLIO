"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useEffect } from "react";

const orbs = [
  { size: 280, x: "85%", y: "15%", delay: 0, duration: 18 },
  { size: 200, x: "10%", y: "70%", delay: 2, duration: 22 },
  { size: 140, x: "60%", y: "85%", delay: 4, duration: 16 },
];

export function AmbientBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  const spotlight = useMotionTemplate`radial-gradient(700px circle at ${mouseX}px ${mouseY}px, var(--color-accent-glow), transparent 65%)`;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute inset-0 opacity-70 dark:opacity-50"
        style={{ background: spotlight }}
      />

      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -15, 10, 0],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay,
          }}
          className="absolute rounded-full bg-accent/6 blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}

      <div className="absolute inset-0 dot-grid opacity-25 dark:opacity-12" />
      <div className="grain-overlay absolute inset-0 opacity-[0.35] dark:opacity-[0.2]" />
    </div>
  );
}