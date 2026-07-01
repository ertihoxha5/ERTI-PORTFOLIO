"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between gap-6 px-5 py-3 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="text-lg font-bold text-foreground transition-colors duration-200 hover:text-accent"
          aria-label={`${siteConfig.name} home`}
          onClick={closeMenu}
        >
          Erti Hoxha
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-end gap-1 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-4 py-2 text-sm font-semibold text-muted transition-colors duration-200 hover:bg-card hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-foreground transition-colors duration-200 hover:border-accent hover:text-accent md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? (
            <X aria-hidden="true" size={21} />
          ) : (
            <Menu aria-hidden="true" size={21} />
          )}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`border-t border-border px-5 py-3 sm:px-8 md:hidden ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto grid w-full max-w-7xl gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-3 text-sm font-semibold text-muted transition-colors duration-200 hover:bg-card hover:text-accent"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
