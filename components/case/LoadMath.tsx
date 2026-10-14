"use client";

import { useState } from "react";
import { BrainSketch } from "./Sketches";

const CAPACITY = 24;
const TASK = [
  { label: "complexity", value: "medium", points: 4 },
  { label: "priority", value: "medium", points: 2 },
  { label: "deadline", value: "this week", points: 1 },
];
const TASK_HEAT = TASK.reduce((sum, row) => sum + row.points, 0);

/**
 * FluksBoard's worked example written out like sums on paper. The member's
 * current load is a live slider, so the total, the free points and the
 * brain gauge recalculate as you drag (the task itself stays 7/10).
 */
export function LoadMath() {
  const [load, setLoad] = useState(8);
  const total = load + TASK_HEAT;
  const free = CAPACITY - total;
  const over = free < 0;

  return (
    <div className="sb-math">
      <div className="sb-sum">
        {TASK.map((row) => (
          <p key={row.label}>
            <span>{row.label}</span>
            <em>{row.value}</em>
            <b>+{row.points}</b>
          </p>
        ))}
        <p className="sb-sum-total">
          <span>task heat</span>
          <em />
          <b>
            {TASK_HEAT}
            <small>/10</small>
          </b>
        </p>
        <p>
          <span>current load</span>
          <em />
          <b>+{load}</b>
        </p>
        <p
          className={`sb-sum-result${over ? " is-over" : ""}`}
          aria-live="polite"
        >
          <span>=</span>
          <b>
            {total} / {CAPACITY} NL
          </b>
        </p>
        <p className="sb-note sb-sum-free">
          {over
            ? `→ ${-free} points over: overloaded`
            : `→ ${free} point${free === 1 ? "" : "s"} free`}
        </p>
      </div>

      <div className="sb-math-side">
        <BrainSketch
          level={Math.min(total / CAPACITY, 1)}
          hot={over}
          label={over ? "overloaded" : "fits"}
        />
        <label className="sb-slider">
          <span className="sb-note">drag the current load →</span>
          <input
            type="range"
            min={0}
            max={CAPACITY}
            value={load}
            onChange={(event) => setLoad(Number(event.target.value))}
            aria-label="Current member load"
          />
        </label>
      </div>
    </div>
  );
}
