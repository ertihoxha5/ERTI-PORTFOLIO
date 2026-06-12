"use client";

import { motion } from "framer-motion";

const technologies = [
  "Next.js",
  "TypeScript",
  "React Native",
  "Node.js",
  "PostgreSQL",
  "Framer Motion",
  "Tailwind CSS",
  "Prisma",
  "Docker",
  "Figma",
];

function MarqueeRow({
  items,
  direction = "left",
  speed = 30,
}: {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
}) {
  const doubled = [...items, ...items];

  return (
    <motion.div
      animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
      transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      className="flex w-max gap-8"
    >
      {doubled.map((tech, i) => (
        <span
          key={`${tech}-${i}`}
          className="flex items-center gap-8 whitespace-nowrap text-sm font-medium tracking-wide text-muted-foreground"
        >
          <span className="font-mono text-[10px] text-accent/40">
            {String((i % items.length) + 1).padStart(2, "0")}
          </span>
          <span className="text-accent/60">◆</span>
          {tech}
        </span>
      ))}
    </motion.div>
  );
}

export function TechMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/60 py-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />
      <div className="space-y-3 py-1 opacity-90">
        <MarqueeRow items={technologies} direction="left" speed={35} />
        <MarqueeRow
          items={[...technologies].reverse()}
          direction="right"
          speed={40}
        />
      </div>
    </div>
  );
}