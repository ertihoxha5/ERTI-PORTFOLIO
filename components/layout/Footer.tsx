"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Github } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 dot-grid opacity-20"
        aria-hidden
      />

      <div className="section-padding relative py-16">
        <div className="container-max">
          <div className="mb-10 flex items-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
            <span className="flex items-center gap-2 rounded-full border border-accent/20 bg-accent-muted/30 px-4 py-1.5 text-xs font-medium text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to collaborations
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>

          <div className="flex flex-col items-center gap-10 md:flex-row md:items-end md:justify-between">
            <div className="text-center md:text-left">
              <p className="text-4xl font-bold tracking-tighter text-foreground/10 select-none md:text-5xl">
                EH
              </p>
              <p className="-mt-2 text-base font-medium text-foreground">
                Crafted with care in Prishtina, Kosovo
              </p>
              <p className="mt-1.5 font-mono text-sm text-muted">
                © {year} {siteConfig.name}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <motion.a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
              >
                <Github className="h-4 w-4 text-accent" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </motion.a>

              <motion.button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card text-muted transition-colors hover:border-accent/40 hover:text-accent"
                aria-label="Back to top"
              >
                <ArrowUp className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}