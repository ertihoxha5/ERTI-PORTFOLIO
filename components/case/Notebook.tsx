"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Eraser, PenLine } from "lucide-react";

export type NotebookPage = { tab: string; content: React.ReactNode };
type Point = [number, number];
type Notes = Record<number, Point[][]>;

/** Smooth a freehand stroke (points in 0–1 page units) into an SVG path. */
function strokePath(points: Point[]) {
  if (points.length < 2) {
    const [x, y] = points[0];
    return `M${x} ${y} L${x + 0.001} ${y}`;
  }
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    d += ` Q${x} ${y} ${(x + nx) / 2} ${(y + ny) / 2}`;
  }
  const [lx, ly] = points[points.length - 1];
  return `${d} L${lx} ${ly}`;
}

/**
 * A spiral notebook whose pages turn in 3D. All leaves share one grid cell,
 * so the book is as tall as its tallest page. Arrow keys, swipes, the
 * buttons and the bookmark tabs turn pages. With the red pen on, visitors
 * draw on the open page (to underline or circle things); their notes are
 * kept per page in this browser.
 */
export function Notebook({
  pages,
  storageKey,
}: {
  pages: NotebookPage[];
  storageKey: string;
}) {
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState(1);
  const [pen, setPen] = useState(false);
  const [notes, setNotes] = useState<Notes>({});
  const drawing = useRef<{ page: number; stroke: Point[] } | null>(null);
  const swipe = useRef<number | null>(null);
  const key = `notebook:${storageKey}`;
  const last = pages.length - 1;

  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) setNotes(JSON.parse(saved) as Notes);
    } catch {}
    setReady(true);
  }, [key]);

  // Persist once a stroke is finished (not on every pointer move).
  useEffect(() => {
    if (!ready || drawing.current) return;
    try {
      localStorage.setItem(key, JSON.stringify(notes));
    } catch {}
  }, [key, notes, ready]);

  const go = useCallback(
    (to: number) => {
      const page = Math.max(0, Math.min(last, to));
      setCurrent(page);
      setSeen((s) => Math.max(s, page + 1));
    },
    [last],
  );

  const onKey = (event: React.KeyboardEvent) => {
    if ((event.target as HTMLElement).closest("input, textarea, button, a"))
      return;
    if (event.key === "ArrowRight") go(current + 1);
    if (event.key === "ArrowLeft") go(current - 1);
  };

  const pointAt = (event: React.PointerEvent<SVGSVGElement>): Point => {
    const r = event.currentTarget.getBoundingClientRect();
    return [
      Number(((event.clientX - r.left) / r.width).toFixed(4)),
      Number(((event.clientY - r.top) / r.height).toFixed(4)),
    ];
  };

  const penDown = (event: React.PointerEvent<SVGSVGElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = { page: current, stroke: [pointAt(event)] };
    setNotes((n) => ({
      ...n,
      [current]: [...(n[current] ?? []), drawing.current!.stroke],
    }));
  };
  const penMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const d = drawing.current;
    if (!d) return;
    d.stroke = [...d.stroke, pointAt(event)];
    setNotes((n) => {
      const strokes = [...(n[d.page] ?? [])];
      strokes[strokes.length - 1] = d.stroke;
      return { ...n, [d.page]: strokes };
    });
  };
  const penUp = () => {
    if (!drawing.current) return;
    drawing.current = null;
    setNotes((n) => ({ ...n }));
  };

  const clearPage = () => {
    const next = { ...notes };
    delete next[current];
    setNotes(next);
  };

  return (
    <div
      className={`notebook${pen ? " is-pen" : ""}`}
      onKeyDown={onKey}
      aria-roledescription="notebook"
      aria-label="Case study notebook"
    >
      <nav className="nb-tabs" aria-label="Notebook sections">
        {pages.map((page, i) =>
          i === 0 ? null : (
            <button
              key={page.tab}
              type="button"
              className={i === current ? "is-active" : undefined}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => go(i)}
              aria-current={i === current ? "page" : undefined}
            >
              {page.tab}
            </button>
          ),
        )}
      </nav>

      <div
        className="nb-book"
        onPointerDown={(e) => {
          const onControl = (e.target as HTMLElement).closest(
            "input, textarea, button, a",
          );
          if (!pen && !onControl && e.pointerType !== "mouse")
            swipe.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipe.current === null) return;
          const dx = e.clientX - swipe.current;
          swipe.current = null;
          if (Math.abs(dx) > 60) go(current + (dx < 0 ? 1 : -1));
        }}
      >
        <span className="nb-spiral" aria-hidden="true" />
        {pages.map((page, i) => {
          const turned = i < current;
          return (
            <div
              key={page.tab}
              className={`nb-leaf${turned ? " is-turned" : ""}${i === current ? " is-current" : ""}${
                i < seen ? " is-in" : ""
              }${i === 0 ? " nb-leaf--cover" : ""}${i > current + 1 ? " is-far" : ""}`}
              style={{ zIndex: turned ? pages.length + i : pages.length - i }}
              inert={i !== current}
              aria-hidden={i !== current}
            >
              {i === 0 ? (
                <div className="nb-cover">
                  {page.content}
                  <button
                    type="button"
                    className="nb-open"
                    onClick={() => go(1)}
                  >
                    Read the case study{" "}
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <>
                  {page.content}
                  <span className="nb-folio" aria-hidden="true">
                    {String(i).padStart(2, "0")} /{" "}
                    {String(last).padStart(2, "0")}
                  </span>
                </>
              )}
              {i > 0 && (
                <svg
                  className="nb-ink-layer"
                  viewBox="0 0 1 1"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  onPointerDown={pen ? penDown : undefined}
                  onPointerMove={pen ? penMove : undefined}
                  onPointerUp={penUp}
                  onPointerCancel={penUp}
                >
                  {(notes[i] ?? []).map((stroke, n) => (
                    <path
                      key={n}
                      d={strokePath(stroke)}
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </svg>
              )}
            </div>
          );
        })}
      </div>

      <div className="nb-controls">
        <button
          type="button"
          className="nb-btn"
          onClick={() => go(current - 1)}
          disabled={current === 0}
          aria-label="Previous page"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <span className="nb-count" aria-live="polite">
          {current === 0 ? "Cover" : `Page ${current} of ${last}`}
        </span>
        <button
          type="button"
          className="nb-btn"
          onClick={() => go(current + 1)}
          disabled={current === last}
          aria-label="Next page"
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
        <span className="nb-sep" aria-hidden="true" />
        <button
          type="button"
          className={`nb-btn nb-btn--pen${pen ? " is-on" : ""}`}
          onClick={() => setPen((p) => !p)}
          aria-pressed={pen}
          disabled={current === 0}
        >
          <PenLine size={17} aria-hidden="true" /> Red pen
        </button>
        {(notes[current]?.length ?? 0) > 0 && (
          <button type="button" className="nb-btn" onClick={clearPage}>
            <Eraser size={17} aria-hidden="true" /> Erase page
          </button>
        )}
      </div>
      <p className="nb-hint sb-note">
        {pen
          ? "Pen is on — draw on the page to underline or circle anything."
          : "Use the arrows, swipe, or the tabs to turn pages. Grab the red pen to mark things up."}
      </p>
    </div>
  );
}
