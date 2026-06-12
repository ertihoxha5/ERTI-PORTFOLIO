"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import { scaleIn } from "@/lib/animations";
import type { Project } from "@/lib/types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  index?: number;
}

export function ProjectModal({ project, onClose, index = 0 }: ProjectModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-foreground/70 backdrop-blur-xl"
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="modal-editorial relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[2rem] border border-border bg-card shadow-2xl sm:max-w-2xl sm:rounded-[2rem]"
          >
            {/* Accent spine */}
            <div
              className="absolute top-0 bottom-0 left-0 w-1.5"
              style={{ background: project.accent }}
              aria-hidden
            />

            {/* Header band */}
            <div
              className={`relative shrink-0 overflow-hidden px-8 pt-8 pb-6 sm:px-10 bg-gradient-to-br ${project.gradient}`}
            >
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  background: `radial-gradient(ellipse at 70% 30%, ${project.accent}50, transparent 65%)`,
                }}
              />
              <div className="absolute inset-0 dot-grid opacity-20" />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-foreground/60">
                    Case Study — {String(index + 1).padStart(2, "0")}
                  </p>
                  {project.founder && (
                    <span className="mt-2 inline-block rounded-full border border-accent/30 bg-card/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent backdrop-blur-sm">
                      Founder
                    </span>
                  )}
                  <h2
                    id="project-modal-title"
                    className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                  >
                    {project.name}
                  </h2>
                  <p className="mt-2 max-w-md text-sm font-medium text-muted">
                    {project.tagline}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-card/80 text-muted backdrop-blur-sm transition-all hover:rotate-90 hover:text-foreground"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-border/60 bg-card/70 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground backdrop-blur-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-8 py-7 sm:px-10">
              <div className="space-y-8">
                <EditorialBlock num="01" title="Problem" content={project.caseStudy.problem} accent={project.accent} />
                <EditorialBlock num="02" title="Solution" content={project.caseStudy.solution} accent={project.accent} />
                <div>
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[10px] font-bold text-white"
                      style={{ background: project.accent }}
                    >
                      03
                    </span>
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                      Key Highlights
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {project.caseStudy.features.map((feature, i) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 + i * 0.04 }}
                        className="group flex items-start gap-4 rounded-xl border border-border/60 bg-surface/50 p-4 transition-colors hover:border-accent/25 hover:bg-surface"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[9px] font-bold text-accent-foreground"
                          style={{ background: `${project.accent}30`, color: project.accent }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm leading-relaxed text-muted group-hover:text-foreground transition-colors">
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={onClose}
                className="mt-10 w-full rounded-xl border border-border py-3.5 text-sm font-semibold text-muted transition-all hover:border-accent/30 hover:bg-accent-muted/30 hover:text-accent"
              >
                Close case study
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function EditorialBlock({
  num,
  title,
  content,
  accent,
}: {
  num: string;
  title: string;
  content: string;
  accent: string;
}) {
  return (
    <div className="group">
      <div className="mb-3 flex items-center gap-3">
        <span
          className="flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[10px] font-bold text-white"
          style={{ background: accent }}
        >
          {num}
        </span>
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          {title}
        </h3>
        <div
          className="h-px flex-1 opacity-30 transition-opacity group-hover:opacity-60"
          style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
        />
      </div>
      <p className="pl-10 text-sm leading-[1.8] text-muted">{content}</p>
    </div>
  );
}