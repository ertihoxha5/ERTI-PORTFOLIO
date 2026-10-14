"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Flips `.is-in` on `[data-reveal]` elements once they scroll into view,
 * and paints `.scroll-wash` with the colour of the section in view,
 * blending into the next one (`data-wash`) as it arrives.
 * CSS does all of the animating.
 */
/** "#RRGGBB" → [r, g, b]. */
function hex(value: string) {
  const n = parseInt(value.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function SiteMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(
      "[data-reveal]:not(.is-in)",
    );
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          reveal.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((item) => reveal.observe(item));

    // The background colour follows the section at the middle of the
    // screen, easing into the next section's colour over the last stretch.
    const wash = document.querySelector<HTMLElement>(".scroll-wash");
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-wash]"),
    );
    const colors = sections.map((s) => hex(s.dataset.wash ?? "#0F0E12"));
    let frame = 0;
    let last = "";
    const paint = () => {
      frame = 0;
      if (!wash) return;
      if (!sections.length) {
        wash.style.opacity = "0";
        return;
      }
      const vh = window.innerHeight;
      const mid = vh * 0.55;
      const blend = vh * 0.45;
      let i = 0;
      for (let n = 0; n < sections.length; n++) {
        if (sections[n].getBoundingClientRect().top <= mid) i = n;
      }
      const next = sections[i + 1];
      const t = next
        ? Math.min(
            Math.max(
              (mid + blend - next.getBoundingClientRect().top) / blend,
              0,
            ),
            1,
          )
        : 0;
      const [a, b] = [colors[i], colors[Math.min(i + 1, colors.length - 1)]];
      const c = a.map((v, k) => Math.round(v + (b[k] - v) * t));
      const color = `rgb(${c.join(",")})`;
      if (color === last) return;
      last = color;
      wash.style.backgroundColor = color;
      wash.style.opacity = "1";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      reveal.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
  return null;
}
