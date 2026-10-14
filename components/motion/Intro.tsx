"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playHit, playRiser, playSlap } from "./introSound";

/** Timeline (ms from load): letters slap in, the hit, then the stage opens. */
const FIRST_MS = 250; // first letter starts
const STEP_MS = 95; // gap between letters
const IMPACT_MS = 140; // from a letter's start to the moment it lands
const HIT_MS = 1550;
const OUT_MS = 1850;
const DONE_MS = 2750;

type Stage = "run" | "hit" | "out" | "done";
const NAME = "ERTI HOXHA";
/** Landing time (ms) of each letter, skipping the space. */
const LANDINGS = NAME.replace(" ", "")
  .split("")
  .map((_, n) => FIRST_MS + n * STEP_MS + IMPACT_MS);
/** A small, fixed tilt per letter so the slaps feel hand-thrown. */
const TILTS = [-9, 7, -5, 10, -8, 6, -11, 8, -6];

/**
 * Full-screen opening sequence on every load / refresh: each letter of the
 * name slaps onto a dark stage (with a slap sound) over a suspense riser,
 * a flash + "hit" on the reveal, then the stage splits open and the paused
 * page animations play so everything falls into place. Under 3 seconds.
 *
 * The inline script in layout.tsx adds `html.intro-active` before first paint
 * (unless reduced motion is on), which shows this overlay and pauses the
 * page's own animations until the reveal. Click or any key skips.
 * Browsers only allow sound after a user gesture, so when autoplay is
 * blocked a "Sound on" button appears instead of failing silently.
 */
export function Intro() {
  const [stage, setStage] = useState<Stage>("run");
  const [needsTap, setNeedsTap] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const started = useRef(0);
  const timers = useRef<number[]>([]);
  const heard = useRef(false);

  /** Plays whatever is still ahead on the timeline, in sync with the visuals. */
  const scheduleSound = useCallback((ctx: AudioContext) => {
    if (heard.current) return;
    heard.current = true;
    const elapsed = performance.now() - started.current;
    const at = (ms: number) => ctx.currentTime + (ms - elapsed) / 1000;
    LANDINGS.forEach((ms, n) => {
      if (ms > elapsed) playSlap(ctx, at(ms), 0.85 + (n % 3) * 0.12);
    });
    const left = Math.max(HIT_MS - elapsed, 0);
    if (left > 400) playRiser(ctx, ctx.currentTime, at(HIT_MS));
    playHit(ctx, at(Math.max(HIT_MS, elapsed)));
  }, []);

  const reveal = useCallback((at: Stage) => {
    const html = document.documentElement;
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    if (at === "hit") {
      setStage("hit");
      timers.current.push(window.setTimeout(() => reveal("out"), OUT_MS - HIT_MS));
      return;
    }
    setStage("out");
    html.classList.remove("intro-active");
    html.classList.add("intro-reveal");
    timers.current.push(
      window.setTimeout(() => {
        setStage("done");
        html.classList.remove("intro-reveal");
      }, DONE_MS - OUT_MS),
    );
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-active")) {
      setStage("done");
      return;
    }
    started.current = performance.now();

    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtor) {
      const ctx = new AudioCtor();
      audio.current = ctx;
      const schedule = () => scheduleSound(ctx);
      if (ctx.state === "running") schedule();
      else {
        setNeedsTap(true);
        // Some browsers allow it anyway once asked.
        ctx.resume().then(() => {
          if (ctx.state === "running") {
            setNeedsTap(false);
            schedule();
          }
        }).catch(() => {});
      }
    }

    timers.current.push(window.setTimeout(() => reveal("hit"), HIT_MS));
    const skip = (event: KeyboardEvent) => {
      if (["Escape", "Enter", " "].includes(event.key)) reveal("out");
    };
    window.addEventListener("keydown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      timers.current.forEach(window.clearTimeout);
    };
  }, [reveal, scheduleSound]);

  const soundOn = (event: React.MouseEvent) => {
    event.stopPropagation();
    const ctx = audio.current;
    if (!ctx) return;
    ctx.resume().then(() => {
      setNeedsTap(false);
      scheduleSound(ctx);
    });
  };

  if (stage === "done") return null;

  return (
    <div className={`intro is-${stage}`} onClick={() => reveal("out")} role="presentation">
      <div className="intro-panel intro-panel--top" />
      <div className="intro-panel intro-panel--bottom" />
      <div className="intro-stage" aria-hidden="true">
        <p className="intro-kicker">Developer / Designer / Creator</p>
        <p className="intro-name">
          {NAME.split("").map((ch, i) => {
            if (ch === " ") return <span key={i} className="intro-gap" />;
            const n = i > NAME.indexOf(" ") ? i - 1 : i;
            return (
              <span
                key={i}
                style={
                  {
                    "--d": `${FIRST_MS + n * STEP_MS}ms`,
                    "--tilt": `${TILTS[n]}deg`,
                  } as React.CSSProperties
                }
              >
                {ch}
              </span>
            );
          })}
        </p>
      </div>
      <div className="intro-flash" aria-hidden="true" />
      {needsTap && stage === "run" && (
        <button type="button" className="intro-sound" onClick={soundOn}>
          ♪ Sound on
        </button>
      )}
      <span className="intro-skip">Click or press any key to skip</span>
    </div>
  );
}
