"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  index?: string;
  variant?: "default" | "editorial" | "stamp" | "mono";
}

export function SectionHeading({
  label,
  title,
  description,
  className,
  align = "left",
  index,
  variant = "default",
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className={cn(
        "relative mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        {variant === "stamp" && index && (
          <span className="heading-stamp shrink-0">{index}</span>
        )}
        {variant !== "stamp" && index && (
          <span
            className={cn(
              "font-mono text-xs",
              variant === "mono"
                ? "rounded-md border border-border bg-surface px-2 py-1 text-foreground"
                : "text-muted-foreground"
            )}
          >
            {index}
          </span>
        )}
        <span
          className={cn(
            "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent",
            variant === "editorial" && "tracking-[0.28em]"
          )}
        >
          <span
            className={cn(
              "bg-accent/40",
              variant === "editorial" ? "h-0.5 w-10" : "h-px w-6"
            )}
          />
          {label}
          {variant === "editorial" && (
            <span className="h-0.5 w-10 bg-accent/40" />
          )}
        </span>
      </div>

      <h2
        className={cn(
          "text-balance text-3xl font-bold tracking-tight text-foreground md:text-[2.75rem] md:leading-tight",
          variant === "editorial" && "max-w-3xl",
          variant === "mono" && "font-mono text-2xl md:text-4xl"
        )}
      >
        {variant === "editorial" ? (
          <>
            {title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="gradient-text">
              {title.split(" ").slice(-1)[0]}
            </span>
          </>
        ) : (
          title
        )}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg",
            align === "center" && "mx-auto",
            variant === "mono" && "font-mono text-sm md:text-base"
          )}
        >
          {description}
        </p>
      )}

      <div
        className={cn(
          "mt-8 max-w-xs",
          variant === "stamp"
            ? "mx-auto flex items-center justify-center gap-2"
            : "section-line",
          align === "center" && variant !== "stamp" && "mx-auto"
        )}
      >
        {variant === "stamp" && (
          <>
            <span className="h-px w-12 bg-border" />
            <span className="h-2 w-2 rotate-45 border border-accent/50 bg-accent/10" />
            <span className="h-px w-12 bg-border" />
          </>
        )}
      </div>
    </motion.div>
  );
}