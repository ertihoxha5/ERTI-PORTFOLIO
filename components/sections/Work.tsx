"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { OtherProjects } from "@/components/sections/OtherProjects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/animations";
import { projects } from "@/lib/data";
import type { Project } from "@/lib/types";

const bentoLayout: Record<
  string,
  { className: string; size: "default" | "large" | "wide" }
> = {
  mokaflex: { className: "lg:col-span-7 lg:row-span-2", size: "large" },
  fluxboard: { className: "lg:col-span-5", size: "default" },
  journeysync: { className: "lg:col-span-4", size: "default" },
  "ubt-findpoint": { className: "lg:col-span-4", size: "default" },
  "pet-care": { className: "lg:col-span-4", size: "default" },
  "healthqueue-kosova": { className: "lg:col-span-4", size: "default" },
};

export function Work() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <AnimatedSection id="work" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 mesh-gradient opacity-60"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-20 right-0 h-72 w-72 rounded-full bg-accent/5 blur-3xl"
        aria-hidden
      />

      <div className="relative">
        <motion.div
          variants={fadeInUp}
          className="mb-6 flex items-center justify-between gap-4"
        >
          <SectionHeading
            index="03"
            label="Selected Work"
            title="Projects that matter"
            description="Six products built with intention — from my founder venture to platforms serving real communities in Kosovo."
            className="mb-0 flex-1"
          />
          <div
            className="hidden shrink-0 flex-col items-center rounded-2xl border border-border bg-card/80 px-5 py-4 text-center backdrop-blur-sm lg:flex"
            aria-hidden
          >
            <span className="font-mono text-3xl font-bold text-accent">
              {String(projects.length).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-muted">
              Featured
            </span>
          </div>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {projects.map((project, index) => {
            const layout = bentoLayout[project.id];
            return (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setSelectedProject}
                index={index}
                size={layout?.size ?? "default"}
                className={layout?.className}
              />
            );
          })}
        </div>

        <OtherProjects />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          index={
            selectedProject
              ? projects.findIndex((p) => p.id === selectedProject.id)
              : 0
          }
        />
      </div>
    </AnimatedSection>
  );
}