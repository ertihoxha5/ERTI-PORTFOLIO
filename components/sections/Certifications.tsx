"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/animations";
import { certifications } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Certification } from "@/lib/types";

function groupByYear(certs: Certification[]): Record<string, Certification[]> {
  return certs.reduce<Record<string, Certification[]>>((acc, cert) => {
    if (!acc[cert.year]) acc[cert.year] = [];
    acc[cert.year].push(cert);
    return acc;
  }, {});
}

export function Certifications() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const grouped = useMemo(
    () =>
      Object.entries(groupByYear(certifications)).sort(
        ([a], [b]) => Number(b) - Number(a)
      ),
    []
  );

  return (
    <AnimatedSection
      id="certifications"
      className="relative overflow-hidden bg-surface/40"
    >
      <span className="section-watermark top-8 right-4 hidden md:block" aria-hidden>
        04
      </span>

      <SectionHeading
        index="04"
        label="Certifications"
        title="Continuous learning"
        description={`${certifications.length} certifications across data engineering, AI, full-stack development, DevOps, and mobile. Tap any card to highlight.`}
      />

      <div className="space-y-10">
        {grouped.map(([year, certs]) => (
          <div key={year}>
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-5 flex items-center gap-4"
            >
              <span className="font-mono text-2xl font-bold text-accent/80">
                {year}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-accent/30 to-transparent" />
              <span className="font-mono text-xs text-muted-foreground">
                {certs.length} cert{certs.length !== 1 ? "s" : ""}
              </span>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certs.map((cert, index) => {
                const id = `${cert.title}-${cert.year}`;
                const isActive = activeId === id;

                return (
                  <motion.button
                    key={id}
                    type="button"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    variants={fadeInUp}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -3, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveId(isActive ? null : id)}
                    className={cn(
                      "ticket-notch ticket-dash group relative flex w-full gap-4 rounded-2xl border bg-card p-5 pb-6 text-left transition-all duration-300",
                      isActive
                        ? "border-accent/40 shadow-lg shadow-accent/10"
                        : "border-border hover:border-accent/25 hover:shadow-md hover:shadow-accent/5"
                    )}
                  >
                    {isActive && (
                      <span
                        className="absolute -top-px right-6 rounded-b-md bg-accent px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-accent-foreground"
                        aria-hidden
                      >
                        Verified
                      </span>
                    )}

                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
                        isActive
                          ? "bg-accent text-accent-foreground scale-110"
                          : "bg-accent-muted text-accent group-hover:scale-105"
                      )}
                    >
                      <Award className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold leading-snug text-foreground">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
                      <span className="mt-2 inline-block rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {cert.year}
                      </span>
                    </div>

                    <AnimatePresence>
                      {isActive && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.5 }}
                          className="absolute top-3 right-3 text-accent"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}