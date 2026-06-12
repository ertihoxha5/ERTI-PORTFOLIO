"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CvModal } from "@/components/ui/CvModal";
import { NavLink } from "@/components/ui/NavLink";
import { ThemeToggle } from "./ThemeToggle";
import { navLinks, siteConfig } from "@/lib/data";
import { useActiveSection } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border/80 glass shadow-sm shadow-foreground/5"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav
          className="section-padding mx-auto flex h-16 max-w-6xl items-center justify-between md:h-[4.5rem]"
          aria-label="Main navigation"
        >
          <Link
            href="#"
            className="group flex items-center gap-2.5"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <motion.span
              whileHover={{ rotate: -4, scale: 1.05 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-xs font-bold tracking-tight text-background shadow-sm"
            >
              EH
            </motion.span>
            <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:block">
              {siteConfig.name}
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                isActive={activeSection === link.href.replace("#", "")}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => setCvOpen(true)}
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </Button>
            <button
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:border-accent/30 md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-foreground/25 backdrop-blur-md md:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[4.5rem] left-4 right-4 z-50 overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-2xl md:hidden"
            >
              <div className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className={cn(
                      "rounded-xl px-4 py-3.5 text-base font-medium transition-colors",
                      activeSection === link.href.replace("#", "")
                        ? "bg-accent-muted text-accent"
                        : "text-foreground hover:bg-surface"
                    )}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="p-2 pt-3">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full"
                    onClick={() => {
                      setMobileOpen(false);
                      setCvOpen(true);
                    }}
                  >
                    <Download className="h-4 w-4" />
                    Download CV
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}