"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { MapPin } from "lucide-react";
import { AnimatedGrid, AnimatedSection } from "@/components/ui/AnimatedSection";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { fadeInUp } from "@/lib/animations";
import { siteConfig, stats } from "@/lib/data";

function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="font-semibold text-foreground underline decoration-accent/40 decoration-2 underline-offset-4">
      {children}
    </span>
  );
}

export function About() {
  return (
    <AnimatedSection id="about" className="relative overflow-hidden">
      <span className="section-watermark -top-4 right-0 hidden lg:block" aria-hidden>
        01
      </span>
      <div
        className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-accent/5 blur-3xl"
        aria-hidden
      />

      <SectionHeading
        index="01"
        label="About"
        title="Building products that matter"
        description="A founder and engineer who turns ideas into software people actually use."
        variant="editorial"
      />

      <div className="relative grid items-start gap-12 lg:grid-cols-[auto_1fr_0.85fr] lg:gap-10 xl:gap-14">
        <motion.div variants={fadeInUp} className="hidden lg:block">
          <div className="relative">
            <span
              className="absolute -left-8 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground/50 hero-vertical-text"
              aria-hidden
            >
              Prishtina · Kosovo
            </span>
            <PhotoFrame size="about" />
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="space-y-6 lg:col-span-1">
          <blockquote className="editorial-pullquote py-1">
            <p className="text-lg font-medium leading-snug text-foreground md:text-xl">
              Clean architecture, thoughtful design, and features that earn their
              place in the product.
            </p>
          </blockquote>

          <div className="space-y-5 text-base leading-[1.8] text-muted md:text-lg">
            <p>
              I&apos;m <Highlight>Erti Hoxha</Highlight> — a full-stack developer,
              founder of <Highlight>MokaFlux</Highlight>, and Computer Science &amp;
              Engineering student at{" "}
              <Highlight>UBT — University for Business and Technology</Highlight> in
              Prishtina, Kosovo. I build products that solve real problems, not just
              demos that look good in a portfolio.
            </p>
            <p>
              My work spans intelligent platforms, mobile applications, e-commerce
              systems, and community tools — always with the same standard.
            </p>
            <p>
              From founding MokaFlux to interning at Tectigon Academy and volunteering
              with STEM initiatives, I bring a rare mix of{" "}
              <Highlight>product ownership</Highlight>,{" "}
              <Highlight>full-stack engineering</Highlight>, and{" "}
              <Highlight>design sensibility</Highlight> to every project I touch.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {["Founder", "Full-Stack", "Mobile", "Product-Minded"].map((trait, i) => (
              <motion.span
                key={trait}
                whileHover={{ scale: 1.05, y: -2 }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="cursor-default rounded-full border border-accent/20 bg-accent-muted/50 px-4 py-1.5 text-xs font-semibold text-accent transition-shadow hover:shadow-sm hover:shadow-accent/10"
              >
                {trait}
              </motion.span>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2 text-xs text-muted">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            {siteConfig.location}
          </div>
        </motion.div>

        <div className="bracket-frame p-4 lg:p-5">
          <AnimatedGrid className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </AnimatedGrid>
        </div>
      </div>

      <motion.div
        variants={fadeInUp}
        className="mt-12 flex justify-center lg:hidden"
      >
        <PhotoFrame size="about" />
      </motion.div>
    </AnimatedSection>
  );
}