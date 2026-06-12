"use client";

import { motion, useInView } from "framer-motion";
import { Code, GraduationCap, Layers, MapPin } from "lucide-react";
import { useRef } from "react";
import { fadeInUp } from "@/lib/animations";
import { useCountUp } from "@/lib/hooks";
import type { Stat } from "@/lib/types";

const iconMap = {
  layers: Layers,
  code: Code,
  "map-pin": MapPin,
  "graduation-cap": GraduationCap,
};

interface StatCardProps {
  stat: Stat;
  index?: number;
}

function parseStatValue(value: string): { num: number; suffix: string } {
  const match = value.match(/^(\d+)(.*)$/);
  if (match) return { num: parseInt(match[1], 10), suffix: match[2] };
  return { num: 0, suffix: value };
}

export function StatCard({ stat, index = 0 }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = iconMap[stat.icon as keyof typeof iconMap];
  const { num, suffix } = parseStatValue(stat.value);
  const count = useCountUp(num, isInView && num > 0);

  const displayValue = num > 0 ? `${count}${suffix}` : stat.value;

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-shadow duration-300 hover:border-accent/25 hover:shadow-lg hover:shadow-accent/5"
    >
      <span className="stat-watermark" aria-hidden>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-accent/5 transition-transform duration-500 group-hover:scale-150" />
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, transparent 60%, color-mix(in srgb, var(--color-accent) 6%, transparent) 100%)`,
        }}
        aria-hidden
      />
      <div className="relative">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-muted text-accent transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5 w-5" />
        </div>
        <p className="text-2xl font-bold tracking-tight text-foreground">
          {displayValue}
        </p>
        <p className="mt-1.5 text-sm text-muted">{stat.label}</p>
      </div>
    </motion.div>
  );
}