"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const lines = [
  { prompt: "$", cmd: "whoami", output: "erti-hoxha" },
  { prompt: "$", cmd: "cat role.txt", output: "founder @ mokaflux" },
  { prompt: "$", cmd: "ls ~/projects", output: "fluxboard  journeysync  mokaflux" },
  { prompt: "$", cmd: "git status", output: "on branch: shipping" },
  { prompt: ">", cmd: "location", output: "prishtina, kosovo 🇽🇰" },
];

export function HeroTerminal() {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<"typing" | "output" | "pause">("typing");

  const current = lines[index];

  useEffect(() => {
    if (phase === "typing") {
      const full = `${current.cmd}`;
      if (typed.length < full.length) {
        const t = setTimeout(() => setTyped(full.slice(0, typed.length + 1)), 45);
        return () => clearTimeout(t);
      }
      setPhase("output");
      return;
    }

    if (phase === "output") {
      const t = setTimeout(() => setPhase("pause"), 1800);
      return () => clearTimeout(t);
    }

    if (phase === "pause") {
      const t = setTimeout(() => {
        setIndex((i) => (i + 1) % lines.length);
        setTyped("");
        setPhase("typing");
      }, 600);
      return () => clearTimeout(t);
    }
  }, [typed, phase, current.cmd]);

  return (
    <div className="hero-terminal overflow-hidden rounded-2xl border border-border/80 bg-card/70 font-mono text-xs shadow-lg backdrop-blur-md sm:text-sm">
      <div className="flex items-center gap-2 border-b border-border/60 bg-surface/80 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="ml-1 text-[10px] text-muted-foreground">erti@prishtina ~</span>
      </div>

      <div className="space-y-2 p-4 min-h-[88px]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-accent">{current.prompt}</span>
          <span className="text-foreground">{typed}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block h-4 w-[2px] bg-accent"
          />
        </div>

        <AnimatePresence mode="wait">
          {(phase === "output" || phase === "pause") && (
            <motion.p
              key={current.output}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="pl-4 text-muted"
            >
              → {current.output}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}