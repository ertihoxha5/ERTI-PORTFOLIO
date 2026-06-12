"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { focusRoles } from "@/lib/data";
import { cn } from "@/lib/utils";

export function RoleSwitcher() {
  const [active, setActive] = useState<string>(focusRoles[0].id);
  const current = focusRoles.find((r) => r.id === active) ?? focusRoles[0];

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2">
        {focusRoles.map((role) => (
          <button
            key={role.id}
            onClick={() => setActive(role.id)}
            className={cn(
              "relative rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300",
              active === role.id
                ? "border-accent bg-accent text-accent-foreground shadow-md shadow-accent/20"
                : "border-border bg-card/80 text-muted hover:border-accent/30 hover:text-foreground"
            )}
          >
            <span className="mr-1.5">{role.emoji}</span>
            {role.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-md rounded-xl border border-border/80 bg-card/60 px-4 py-3 text-sm leading-relaxed text-muted backdrop-blur-sm"
        >
          {current.blurb}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}