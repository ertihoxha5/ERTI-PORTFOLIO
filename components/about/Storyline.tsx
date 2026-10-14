"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-linked progress for the story: writes `--progress` (0–1) on the
 * container and marks the chapter nearest the viewport centre as active.
 */
export function Storyline({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const chapters = Array.from(el.querySelectorAll<HTMLElement>(".chapter"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const progress = Math.min(Math.max((mid - rect.top) / rect.height, 0), 1);
      el.style.setProperty("--progress", progress.toFixed(4));
      chapters.forEach((chapter) => {
        const box = chapter.getBoundingClientRect();
        chapter.classList.toggle("is-active", box.top < mid && box.bottom > mid);
        chapter.classList.toggle("is-past", box.bottom <= mid);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <div ref={root} className="storyline">
      <span className="storyline-rail" aria-hidden="true">
        <span />
      </span>
      <ol>{children}</ol>
    </div>
  );
}
