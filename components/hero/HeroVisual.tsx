"use client";

import { motion } from "framer-motion";
import { Layers, Rocket, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { projects } from "@/lib/data";

const orbitItems = [
  { label: "15+ Projects", icon: Layers, angle: -30 },
  { label: "MokaFlux", icon: Rocket, angle: 90 },
  { label: "UBT '26", icon: Sparkles, angle: 210 },
];

export function HeroVisual() {
  const [activeProject, setActiveProject] = useState(0);
  const featured = projects.filter((p) => p.featured);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProject((p) => (p + 1) % featured.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [featured.length]);

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      {/* Glow halo */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />

      {/* Orbiting chips */}
      {orbitItems.map((item, i) => {
        const Icon = item.icon;
        const radius = 155;
        const rad = (item.angle * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;

        return (
          <motion.div
            key={item.label}
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 3.5 + i * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
          >
            <div className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-card/95 px-3 py-1.5 text-[10px] font-bold text-foreground shadow-md backdrop-blur-sm">
              <Icon className="h-3 w-3 text-accent" />
              {item.label}
            </div>
          </motion.div>
        );
      })}

      {/* Photo — center stage */}
      <div className="relative z-10 flex justify-center pt-6 pb-20">
        <div className="w-full max-w-[300px] sm:max-w-[320px]">
          <PhotoFrame size="hero" />
        </div>
      </div>

      {/* Docked project preview */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
        className="absolute right-0 bottom-0 left-0 z-30 mx-auto w-[92%] max-w-[340px]"
      >
        <div className="overflow-hidden rounded-2xl border border-accent/20 bg-card/95 shadow-2xl shadow-accent/5 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-2">
            <div className="flex items-center gap-2">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                Shipping
              </span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">
              {String(activeProject + 1).padStart(2, "0")}/
              {String(featured.length).padStart(2, "0")}
            </span>
          </div>

          <div className="p-4">
            <motion.div
              key={featured[activeProject].id}
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.4 }}
            >
              <p className="font-mono text-[10px] text-muted-foreground">
                {`// ${featured[activeProject].founder ? "founder_project" : "featured_build"}`}
              </p>
              <h3 className="mt-1 text-lg font-bold tracking-tight text-foreground">
                {featured[activeProject].name}
              </h3>
              <p className="mt-1 line-clamp-1 text-xs text-muted">
                {featured[activeProject].tagline}
              </p>
            </motion.div>

            <div className="mt-3 flex gap-1">
              {featured.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setActiveProject(i)}
                  className="group flex-1"
                  aria-label={`Preview ${p.name}`}
                >
                  <div
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === activeProject
                        ? "bg-accent shadow-sm shadow-accent/40"
                        : "bg-border group-hover:bg-muted-foreground/40"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}