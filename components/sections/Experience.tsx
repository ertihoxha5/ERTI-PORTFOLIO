"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  GraduationCap,
  Heart,
  Rocket,
} from "lucide-react";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/animations";
import { experience } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { ExperienceItem } from "@/lib/types";
import type { LucideIcon } from "lucide-react";

const typeConfig: Record<
  ExperienceItem["type"],
  {
    icon: LucideIcon;
    badge: string;
    badgeClass: string;
    stripClass: string;
    yearTint: string;
  }
> = {
  founder: {
    icon: Rocket,
    badge: "Founder",
    badgeClass: "bg-accent-muted text-accent",
    stripClass: "exp-type-strip-founder",
    yearTint: "border-accent/30 bg-accent-muted/60 text-accent",
  },
  volunteer: {
    icon: Heart,
    badge: "Volunteer",
    badgeClass: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    stripClass: "exp-type-strip-volunteer",
    yearTint: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
  intern: {
    icon: Briefcase,
    badge: "Internship",
    badgeClass: "bg-surface text-muted",
    stripClass: "exp-type-strip-intern",
    yearTint: "border-border bg-surface text-muted",
  },
  education: {
    icon: GraduationCap,
    badge: "Education",
    badgeClass: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    stripClass: "exp-type-strip-education",
    yearTint:
      "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
};

function extractYear(period: string): string {
  const match = period.match(/\d{4}/);
  return match ? match[0] : period;
}

export function Experience() {
  const [expanded, setExpanded] = useState<string>(
    `${experience[0].role}-${experience[0].company}`
  );

  return (
    <AnimatedSection id="experience" className="relative overflow-hidden bg-surface/40">
      <span className="section-watermark -bottom-6 left-0 opacity-60" aria-hidden>
        02
      </span>

      <SectionHeading
        index="02"
        label="Experience"
        title="Where I've been"
        description="Founder work, internships, volunteering, and education — click any role to explore."
        variant="mono"
      />

      <div className="relative mx-auto max-w-3xl space-y-3">
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 bottom-0 left-[19px] hidden w-px origin-top bg-gradient-to-b from-accent/60 via-border to-transparent md:block"
        />

        {experience.map((item, index) => {
          const key = `${item.role}-${item.company}`;
          const isOpen = expanded === key;
          const config = typeConfig[item.type];
          const Icon = config.icon;
          const year = extractYear(item.period);

          return (
            <motion.div
              key={key}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeInUp}
              transition={{ delay: index * 0.06 }}
              className={cn(index % 2 === 1 && "md:pl-6")}
            >
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? "" : key)}
                className={cn(
                  "group flex w-full gap-6 text-left transition-all duration-300",
                  isOpen && "pb-1"
                )}
              >
                <div
                  className={cn(
                    "relative z-10 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 bg-card shadow-sm transition-all duration-300 md:flex",
                    isOpen
                      ? "border-accent bg-accent-muted scale-110"
                      : "border-accent/30 group-hover:border-accent/50"
                  )}
                >
                  <Icon className="h-4 w-4 text-accent" />
                </div>

                <div
                  className={cn(
                    "relative flex-1 overflow-hidden rounded-2xl border bg-card transition-all duration-300",
                    isOpen
                      ? "border-accent/30 shadow-md shadow-accent/5"
                      : "border-border hover:border-accent/20"
                  )}
                >
                  <div
                    className={cn(
                      "absolute top-3 bottom-3 left-0 w-1 rounded-full opacity-80",
                      config.stripClass
                    )}
                    aria-hidden
                  />

                  <div className="flex items-start justify-between gap-3 p-6 pl-7">
                    <div>
                      <span
                        className={cn(
                          "mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                          config.badgeClass
                        )}
                      >
                        {config.badge}
                      </span>
                      <h3 className="text-lg font-bold tracking-tight text-foreground">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {item.company}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span
                        className={cn(
                          "rounded-lg border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide",
                          config.yearTint
                        )}
                      >
                        {year}
                      </span>
                      <span className="hidden rounded-lg border border-border bg-surface px-3 py-1 font-mono text-xs text-muted sm:inline-block">
                        {item.period}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.div>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border px-6 pb-6 pt-4 pl-7">
                          <span className="mb-4 inline-block font-mono text-xs text-muted sm:hidden">
                            {item.period}
                          </span>
                          <ul className="space-y-2.5">
                            {item.description.map((point, i) => (
                              <motion.li
                                key={point}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                                {point}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}