"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

const MotionButton = motion.create("button");

interface ButtonProps extends ComponentPropsWithoutRef<typeof MotionButton> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const variants = {
  primary:
    "bg-accent text-accent-foreground hover:bg-accent/90 shadow-md shadow-accent/20",
  secondary:
    "bg-surface-elevated text-foreground border border-border hover:border-accent/40 hover:bg-surface hover:shadow-sm",
  ghost: "text-muted hover:text-foreground hover:bg-surface",
  outline:
    "border border-border text-foreground hover:border-accent/50 hover:text-accent hover:bg-accent-muted/20",
};

const sizes = {
  sm: "h-9 px-4 text-sm rounded-xl",
  md: "h-11 px-6 text-sm rounded-xl",
  lg: "h-12 px-8 text-base rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <MotionButton
      whileHover={{ scale: disabled ? 1 : 1.02, y: disabled ? 0 : -1 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden font-semibold transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </MotionButton>
  );
}