"use client";

import { motion } from "framer-motion";
import { FolderOpen } from "lucide-react";
import { AnimatedGrid } from "@/components/ui/AnimatedSection";
import { fadeInUp } from "@/lib/animations";
import { otherProjects } from "@/lib/data";

export function OtherProjects() {
  return (
    <div className="relative mt-20">
      <div
        className="pointer-events-none absolute -left-4 top-0 h-full w-px bg-gradient-to-b from-accent/40 via-border to-transparent"
        aria-hidden
      />

      <motion.div variants={fadeInUp} className="mb-8 flex items-start gap-4">
        <div className="archive-tab flex h-10 items-center gap-2 rounded-tl-lg rounded-tr-sm border border-b-0 border-border bg-surface px-4">
          <FolderOpen className="h-4 w-4 text-accent" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
            Archive
          </span>
        </div>
        <div className="min-w-0 flex-1 pt-1">
          <h3 className="text-lg font-bold tracking-tight text-foreground">
            Other Projects
          </h3>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Additional builds across web, mobile, and systems — each sharpening a
            different part of my engineering toolkit.
          </p>
        </div>
        <span className="hidden font-mono text-sm text-muted-foreground sm:block">
          {String(otherProjects.length).padStart(2, "0")} entries
        </span>
      </motion.div>

      <AnimatedGrid className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {otherProjects.map((project, index) => (
          <motion.div
            key={project.name}
            variants={fadeInUp}
            whileHover={{ y: -3, x: 2 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card/60 p-4 pl-5 transition-all duration-300 hover:border-accent/25 hover:bg-card hover:shadow-md hover:shadow-accent/5"
          >
            <div
              className="absolute top-0 bottom-0 left-0 w-0.5 origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100"
              aria-hidden
            />
            <span className="absolute top-3 right-3 font-mono text-[10px] text-muted-foreground/50 transition-colors group-hover:text-accent/60">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h4 className="pr-8 text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
              {project.name}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {project.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors group-hover:bg-accent-muted/40 group-hover:text-accent"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </AnimatedGrid>
    </div>
  );
}