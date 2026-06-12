"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import Image from "next/image";
import { useTilt } from "@/lib/hooks";
import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

interface PhotoFrameProps {
  className?: string;
  size?: "hero" | "about";
}

export function PhotoFrame({ className, size = "hero" }: PhotoFrameProps) {
  const { rotateX, rotateY, handleMove, handleLeave } = useTilt(size === "hero" ? 10 : 8);

  const isHero = size === "hero";
  const dimensions = isHero
    ? "w-full max-w-[340px] aspect-[4/5]"
    : "w-full max-w-[280px] aspect-[4/5]";

  return (
    <div className={cn("relative mx-auto", isHero ? "lg:mx-0" : "", className)}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className={cn(
          "pointer-events-none absolute inset-[-14px] rounded-[2rem] border border-dashed border-accent/20",
          !isHero && "inset-[-8px] rounded-[1.5rem]"
        )}
        aria-hidden
      />

      {isHero && (
        <>
          <motion.span
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-3 -right-2 z-20 rounded-full border border-border bg-card px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent shadow-sm"
          >
            MokaFlux
          </motion.span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-2 -left-3 z-20 rounded-full border border-border bg-card px-3 py-1 text-[10px] font-semibold text-muted shadow-sm"
          >
            UBT &apos;26
          </motion.span>
        </>
      )}

      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          perspective: 1000,
        }}
        className={cn("photo-frame-outer relative", dimensions)}
      >
        <div className="photo-frame-border absolute inset-0 rounded-[1.75rem]" aria-hidden />

        <div className="photo-frame-inner absolute inset-[3px] flex flex-col overflow-hidden rounded-[1.5rem] bg-card shadow-2xl shadow-foreground/10">
          <span className="photo-corner photo-corner-tl" aria-hidden />
          <span className="photo-corner photo-corner-tr" aria-hidden />
          <span className="photo-corner photo-corner-bl" aria-hidden />
          <span className="photo-corner photo-corner-br" aria-hidden />

          <div className="relative flex-1 overflow-hidden bg-surface">
            <Image
              src={siteConfig.photoPath}
              alt={`Portrait of ${siteConfig.name}`}
              fill
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              sizes={isHero ? "(max-width: 768px) 80vw, 340px" : "280px"}
              priority={isHero}
            />
            <div className="photo-shine pointer-events-none absolute inset-0" aria-hidden />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent opacity-60" />
          </div>

          <div className="border-t border-border bg-card px-5 py-4">
            <p className="text-sm font-bold tracking-tight text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
              <MapPin className="h-3 w-3 text-accent" />
              {siteConfig.location}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}