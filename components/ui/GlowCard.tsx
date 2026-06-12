"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import type { MouseEvent, ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disableLift?: boolean;
}

export function GlowCard({ children, className, onClick, disableLift }: GlowCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, color-mix(in srgb, var(--color-accent) 14%, transparent), transparent 70%)`;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onClick={onClick}
      whileHover={disableLift ? undefined : { y: -3 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "card-shine group relative rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-accent/25 hover:shadow-lg hover:shadow-accent/5",
        onClick && "cursor-pointer",
        className
      )}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      <div className="relative z-[2]">{children}</div>
    </motion.div>
  );
}