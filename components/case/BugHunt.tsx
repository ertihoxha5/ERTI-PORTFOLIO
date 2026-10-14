"use client";

import { useEffect, useState } from "react";

type Round = { title: string; lines: string[]; bug: number; why: string };

const ROUNDS: Round[] = [
  {
    title: "arraySum",
    lines: [
      "function arraySum(arr) {",
      "  let sum = 0;",
      "  for (let i = 0; i <= arr.length; i++) {",
      "    sum += arr[i];",
      "  }",
      "  return sum;",
      "}",
    ],
    bug: 2,
    why: "i <= arr.length reads one past the end — arr[arr.length] is undefined, so the sum becomes NaN. Use <.",
  },
  {
    title: "findMax",
    lines: [
      "function findMax(nums) {",
      "  let max = 0;",
      "  for (const n of nums) {",
      "    if (n > max) max = n;",
      "  }",
      "  return max;",
      "}",
    ],
    bug: 1,
    why: "Starting at 0 breaks all-negative arrays: findMax([-3, -1]) returns 0. Start from nums[0].",
  },
  {
    title: "isEven",
    lines: ["function isEven(n) {", "  return n % 2 === 1;", "}"],
    bug: 1,
    why: "That checks for odd numbers. Even means n % 2 === 0.",
  },
];
const SECONDS = 20;

/**
 * A tiny, client-only round of the "find the faulty line" mode: three
 * snippets, a clock, XP for speed. Written for this page — the real game
 * grades answers on the server.
 */
export function BugHunt() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [left, setLeft] = useState(SECONDS);
  const [xp, setXp] = useState(0);
  const [running, setRunning] = useState(false);
  const done = round >= ROUNDS.length;
  const r = ROUNDS[Math.min(round, ROUNDS.length - 1)];
  const timedOut = running && left === 0 && picked === null;

  useEffect(() => {
    if (!running || picked !== null || done || left === 0) return;
    const id = window.setTimeout(() => setLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [running, picked, done, left]);

  const pick = (i: number) => {
    if (picked !== null || timedOut || !running) return;
    setPicked(i);
    if (i === r.bug) setXp((x) => x + 50 + left * 5);
  };
  const next = () => {
    setRound((n) => n + 1);
    setPicked(null);
    setLeft(SECONDS);
  };
  const restart = () => {
    setRound(0);
    setPicked(null);
    setLeft(SECONDS);
    setXp(0);
    setRunning(true);
  };

  if (!running) {
    return (
      <div className="sb-hunt sb-hunt--start">
        <p className="sb-hunt-title">Find the faulty line</p>
        <p className="sb-note">
          3 snippets · {SECONDS} seconds each · faster = more XP
        </p>
        <button type="button" className="sb-hunt-btn" onClick={restart}>
          ⚔ Enter the arena
        </button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="sb-hunt sb-hunt--start">
        <p className="sb-hunt-title">Arena cleared</p>
        <p className="sb-hunt-xp" aria-live="polite">
          {xp} XP
        </p>
        <button type="button" className="sb-hunt-btn" onClick={restart}>
          ↻ Play again
        </button>
      </div>
    );
  }

  const answered = picked !== null || timedOut;
  return (
    <div className="sb-hunt">
      <div className="sb-hunt-bar">
        <span>
          round {round + 1}/{ROUNDS.length} · <b>{r.title}</b>
        </span>
        <span
          className={left <= 5 ? "is-low" : undefined}
          aria-label={`${left} seconds left`}
        >
          ⏱ {String(left).padStart(2, "0")}s
        </span>
        <span>{xp} XP</span>
      </div>
      <ol className="sb-hunt-code" aria-label="Click the line with the bug">
        {r.lines.map((line, i) => {
          const state = !answered
            ? ""
            : i === r.bug
              ? " is-bug"
              : i === picked
                ? " is-wrong"
                : "";
          return (
            <li key={i}>
              <button
                type="button"
                className={`sb-hunt-line${state}`}
                onClick={() => pick(i)}
                disabled={answered}
              >
                <span aria-hidden="true">{i + 1}</span>
                <code>{line}</code>
              </button>
            </li>
          );
        })}
      </ol>
      {answered && (
        <div className="sb-hunt-result" aria-live="polite">
          <p>
            <b>
              {timedOut
                ? "Time’s up."
                : picked === r.bug
                  ? "Bug found!"
                  : "Not that one."}
            </b>{" "}
            {r.why}
          </p>
          <button type="button" className="sb-hunt-btn" onClick={next}>
            {round + 1 < ROUNDS.length ? "Next snippet →" : "See score →"}
          </button>
        </div>
      )}
    </div>
  );
}
