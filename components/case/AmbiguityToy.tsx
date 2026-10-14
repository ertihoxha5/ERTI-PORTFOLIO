"use client";

import { useState } from "react";

type Kind = "intent" | "timing" | "ownership";

/** Phrases from the case study (plus close cousins), by what they leave open. */
const PATTERNS: [RegExp, Kind][] = [
  [/\bwe should aim to\b/gi, "intent"],
  [/\bwe should probably\b/gi, "intent"],
  [/\bmaybe\b/gi, "intent"],
  [/\bi guess\b/gi, "intent"],
  [/\bprobably\b/gi, "intent"],
  [/\bat some point(?: next quarter)?\b/gi, "timing"],
  [/\bsoon(?:ish)?\b/gi, "timing"],
  [/\bsometime\b/gi, "timing"],
  [/\bsomeone from \w+\b/gi, "ownership"],
  [/\bsomebody\b/gi, "ownership"],
];

const SAMPLES = [
  "Let's go ahead and launch the v2 pricing with a 20% annual discount. I'll take ownership of the pricing page and we should aim to get this live by the end of Q4.",
  "Maybe we revisit onboarding at some point next quarter — someone from design could take a first pass.",
  "Alex owns the SOC 2 audit and it ships on March 3.",
];

type Part = { text: string; kind?: Kind };

/** Split text into plain and flagged parts (first match wins on overlaps). */
function scan(text: string): Part[] {
  const hits: { start: number; end: number; kind: Kind }[] = [];
  for (const [re, kind] of PATTERNS) {
    for (const m of text.matchAll(re)) {
      const start = m.index ?? 0;
      const end = start + m[0].length;
      if (!hits.some((h) => start < h.end && end > h.start))
        hits.push({ start, end, kind });
    }
  }
  hits.sort((a, b) => a.start - b.start);
  const parts: Part[] = [];
  let at = 0;
  for (const h of hits) {
    if (h.start > at) parts.push({ text: text.slice(at, h.start) });
    parts.push({ text: text.slice(h.start, h.end), kind: h.kind });
    at = h.end;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
}

/**
 * A paper version of the Ambiguity Radar: type or pick a sentence and the
 * hedging phrases get circled by what they leave open. This toy only
 * matches keywords; the real radar also weighs surrounding context.
 */
export function AmbiguityToy() {
  const [text, setText] = useState(SAMPLES[0]);
  const parts = scan(text);
  const flags = parts.filter((p) => p.kind);

  return (
    <div className="sb-radar">
      <div className="sb-radar-samples">
        {SAMPLES.map((s, i) => (
          <button
            key={s}
            type="button"
            className={s === text ? "is-on" : undefined}
            onClick={() => setText(s)}
          >
            sample {i + 1}
          </button>
        ))}
      </div>
      <label className="sb-radar-input">
        <span className="sb-note">write a meeting sentence —</span>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
        />
      </label>
      <p className="sb-radar-out" aria-live="polite">
        {parts.map((p, i) =>
          p.kind ? (
            <mark
              key={i}
              className={`sb-flag sb-flag--${p.kind}`}
              title={`unclear ${p.kind}`}
            >
              {p.text}
            </mark>
          ) : (
            <span key={i}>{p.text}</span>
          ),
        )}
      </p>
      <p className="sb-note sb-radar-verdict">
        {flags.length === 0
          ? "→ nothing hedged: owner and date read as clear."
          : `→ ${flags.length} phrase${flags.length > 1 ? "s" : ""} to confirm: ${[
              ...new Set(flags.map((f) => f.kind)),
            ].join(", ")}.`}
      </p>
    </div>
  );
}
