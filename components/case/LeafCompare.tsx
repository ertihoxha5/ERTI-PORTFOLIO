"use client";

import { useState } from "react";
import { Leaf } from "./PetalSketches";

const BEFORE: [number, number, number][] = [
  [-14, 6, 7],
  [12, 20, 6],
  [8, -22, 5],
  [-20, 34, 4],
  [18, -2, 4],
  [-6, -40, 4],
];
const AFTER: [number, number, number][] = [
  [-14, 6, 4],
  [12, 20, 3],
];

function Drawing({
  spots,
  label,
  note,
}: {
  spots: [number, number, number][];
  label: string;
  note: string;
}) {
  return (
    <svg viewBox="0 0 400 260" className="sb-ink" aria-hidden="true">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Leaf x={200} y={130} scale={1.25} spots={spots} />
      </g>
      <text x="20" y="34" className="sb-label-text" fontSize="18">
        {label}
      </text>
      <text x="20" y="246" className="sb-note" fontSize="17">
        {note}
      </text>
    </svg>
  );
}

/**
 * A drawn version of the app's dated photo comparison: drag (or use the
 * arrow keys on) the divider to wipe between two journal entries.
 */
export function LeafCompare() {
  const [split, setSplit] = useState(50);
  return (
    <div className="sb-compare">
      <div className="sb-compare-frame">
        <Drawing
          spots={BEFORE}
          label="May 2"
          note="spots on the lower leaves"
        />
        <div
          className="sb-compare-top"
          style={{ clipPath: `inset(0 0 0 ${split}%)` }}
        >
          <Drawing
            spots={AFTER}
            label="May 16"
            note="watering at the soil now"
          />
        </div>
        <span
          className="sb-compare-line"
          style={{ left: `${split}%` }}
          aria-hidden="true"
        />
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare May 2 with May 16"
          aria-valuetext={`${split}% May 2 shown`}
        />
      </div>
      <p className="sb-note">
        drag the line — or focus it and use the arrow keys
      </p>
    </div>
  );
}
