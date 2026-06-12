"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  className?: string;
  index?: number;
  size?: "default" | "large" | "wide";
}

export function ProjectCard({
  project,
  onOpen,
  className,
  index = 0,
  size = "default",
}: ProjectCardProps) {
  const visualHeight =
    size === "large" ? "h-56 sm:h-72" : size === "wide" ? "h-44 sm:h-52" : "h-44 sm:h-52";

  return (
    <motion.article variants={fadeInUp} className={cn("h-full", className)}>
      <GlowCard onClick={() => onOpen(project)} className="flex h-full flex-col overflow-hidden">
        <div
          className="absolute left-0 top-0 bottom-0 w-0.5 scale-y-0 bg-accent transition-transform duration-500 group-hover:scale-y-100 origin-top z-10"
          style={{ background: project.accent }}
          aria-hidden
        />
        <div
          className={cn(
            "relative overflow-hidden bg-gradient-to-br",
            visualHeight,
            !project.image && project.gradient
          )}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <>
              <motion.div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{
                  background: `radial-gradient(ellipse at 25% 45%, ${project.accent}35, transparent 68%)`,
                }}
              />
              <div className="absolute inset-0 dot-grid opacity-30" />
              <span
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl font-black tracking-tighter opacity-[0.06]"
                style={{ color: project.accent }}
              >
                {project.name.charAt(0)}
              </span>
            </>
          )}

          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-card/90 font-mono text-xs font-bold text-foreground backdrop-blur-sm">
              {String(index + 1).padStart(2, "0")}
            </span>
            {project.founder && (
              <span className="rounded-full border border-accent/30 bg-accent-muted/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent backdrop-blur-sm">
                Founder
              </span>
            )}
            {project.featured && !project.founder && (
              <span className="rounded-full border border-border bg-card/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent backdrop-blur-sm">
                Featured
              </span>
            )}
          </div>

          <div className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/90 text-muted opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:text-accent">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-muted">{project.tagline}</p>
          {(size === "large" || size === "wide") && (
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {t}
              </span>
            ))}
          </div>

          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
            View case study
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </GlowCard>
    </motion.article>
  );
}