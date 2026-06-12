"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Clock, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { HeroRoleDial } from "@/components/hero/HeroRoleDial";
import { HeroTerminal } from "@/components/hero/HeroTerminal";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { Button } from "@/components/ui/Button";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { siteConfig, stats } from "@/lib/data";

function PrishtinaClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Belgrade",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
      <Clock className="h-3 w-3 text-accent" />
      {time} Prishtina
    </span>
  );
}

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const bgX = useTransform(springX, [-1, 1], [-20, 20]);
  const bgY = useTransform(springY, [-1, 1], [-15, 15]);

  const handleMouse = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <section
      onMouseMove={handleMouse}
      className="hero-section relative flex min-h-screen items-center overflow-hidden section-padding pt-28 pb-20"
    >
      {/* Parallax watermark */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute top-[12%] -left-[5%] select-none font-bold tracking-tighter text-foreground/[0.03] dark:text-foreground/[0.05]"
        aria-hidden
      >
        <span className="block text-[clamp(6rem,18vw,14rem)] leading-none">BUILD</span>
        <span className="block text-[clamp(4rem,12vw,9rem)] leading-none pl-8">SHIP</span>
      </motion.div>

      {/* Vertical location strip */}
      <div
        className="pointer-events-none absolute top-1/2 right-6 hidden -translate-y-1/2 select-none lg:block"
        aria-hidden
      >
        <p className="hero-vertical-text text-[10px] font-bold uppercase tracking-[0.35em] text-muted-foreground/40">
          Prishtina · Kosovo · 2026
        </p>
      </div>

      {/* Accent line */}
      <div className="pointer-events-none absolute top-32 left-8 hidden h-32 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent lg:block" />

      <div className="container-max relative z-10 w-full">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-16">
          {/* Left column */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="relative"
          >
            <motion.div
              variants={fadeInUp}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-muted/50 px-3 py-1.5 text-xs font-bold text-accent">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                  <span className="relative h-2 w-2 rounded-full bg-accent" />
                </span>
                Available for work
              </span>
              <PrishtinaClock />
            </motion.div>

            {/* Split headline */}
            <motion.div variants={fadeInUp} className="relative">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.3em] text-accent"
              >
                Full-stack · Founder · Student
              </motion.span>
              <h1 className="select-none">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[clamp(3.25rem,9vw,5.5rem)] font-bold leading-[0.92] tracking-tighter text-foreground"
                >
                  Erti
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="hero-name-accent block text-[clamp(3.25rem,9vw,5.5rem)] font-bold leading-[0.92] tracking-tighter"
                >
                  Hoxha
                </motion.span>
              </h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 h-1 w-24 origin-left rounded-full bg-gradient-to-r from-accent to-accent/20"
              />
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
            >
              I turn ideas into shipped software from{" "}
              <span className="font-semibold text-foreground">Prishtina</span> — founder
              of MokaFlux, builder of Fluxboard, and engineer who cares about craft as
              much as code.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground"
            >
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {siteConfig.location}
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-6 max-w-md">
              <HeroTerminal />
            </motion.div>

            <motion.div variants={fadeInUp}>
              <HeroRoleDial />
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a href="#work">
                <Button size="lg" className="group w-full sm:w-auto">
                  View my work
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <a href="#contact">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Get in touch
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Right column — orbital visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-16 hidden border-t border-border/60 pt-8 sm:grid sm:grid-cols-4 sm:gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.08 }}
              className="text-center sm:text-left"
            >
              <p className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-accent md:flex"
          aria-label="Scroll to about section"
        >
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}