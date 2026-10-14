"use client";

import { useEffect, useRef } from "react";

/**
 * Renders the final value on the server (so it's correct without JS), then
 * rolls up from `from` the first time it scrolls into view.
 */
export function CountUp({
  to,
  from = 0,
  pad = 0,
  suffix = "",
}: {
  to: number;
  from?: number;
  pad?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) => String(Math.round(n)).padStart(pad, "0") + suffix;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1400, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = format(from + (to - from) * eased);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
    // `format` only depends on props already listed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, from, pad, suffix]);

  return <span ref={ref}>{format(to)}</span>;
}
