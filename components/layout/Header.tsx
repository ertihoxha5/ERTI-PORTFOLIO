"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/navigation";
import { Logo } from "@/components/ui/Logo";
import { RollText } from "@/components/ui/RollText";
import { HireButton } from "@/components/ui/HireButton";
import { SocialLinks } from "./SocialLinks";

export function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        setScrolled(y > 24);
        if (Math.abs(y - last) > 6) setHidden(y > last && y > 240);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const here = navigation.find((item) => isActive(item.href));

  return (
    <header
      className={`site-header${hidden && !open ? " is-hidden" : ""}${
        scrolled || open ? " is-scrolled" : ""
      }`}
    >
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Erti Hoxha — home">
          <Logo />
          <span className="brand-text">
            Erti Hoxha
            <small>~/{here ? here.label.toLowerCase() : "404"}</small>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              <sup>0{index + 1}</sup>
              <RollText>{item.label}</RollText>
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <HireButton className="header-hire" />
          <button
            ref={toggle}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-panel"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle-lines" aria-hidden="true">
              <i />
              <i />
            </span>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div
        id="menu-panel"
        className={`menu-panel${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Menu">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ "--i": index } as React.CSSProperties}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <sup>0{index + 1}</sup>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="menu-panel-foot">
          <SocialLinks />
          <HireButton />
        </div>
      </div>
    </header>
  );
}
