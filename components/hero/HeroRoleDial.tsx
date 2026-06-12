"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { focusRoles } from "@/lib/data";
import { cn } from "@/lib/utils";

export function HeroRoleDial() {
  const [active, setActive] = useState<string>(focusRoles[0].id);
  const current = focusRoles.find((r) => r.id === active) ?? focusRoles[0];
  const activeIndex = focusRoles.findIndex((r) => r.id === active);

  return (
    <div className="mt-8">
      <div className="relative flex rounded-2xl border border-border bg-surface/60 p-1 backdrop-blur-sm">
        {focusRoles.map((role) => (
          <button
            key={role.id}
            onClick={() => setActive(role.id)}
            className={cn(
              "relative z-10 flex-1 rounded-xl px-3 py-2.5 text-center text-xs font-bold transition-colors sm:text-sm",
              active === role.id ? "text-accent-foreground" : "text-muted hover:text-foreground"
            )}
          >
            <span className="mr-1">{role.emoji}</span>
            {role.label}
          </button>
        ))}
        <motion.div
          layoutId="hero-role-dial"
          className="absolute inset-y-1 z-0 rounded-xl bg-accent shadow-md shadow-accent/25"
          style={{
            width: `calc(${100 / focusRoles.length}% - 4px)`,
            left: `calc(${(100 / focusRoles.length) * activeIndex}% + 2px)`,
          }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -6, height: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p className="mt-4 border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted sm:text-base">
            {current.blurb}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}