"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { TerminalScript } from "@/lib/terminal";

type Run = TerminalScript & { href: string };
type Phase = "idle" | "typing" | "routing" | "closing";
type Step = { line: number; chars: number; delay: number };

const CHAR_MS = 15;
const AFTER_CMD_MS = 110;
const OUTPUT_MS = 70;

const TerminalContext = createContext<(run: Run) => void>(() => {});
export const useTerminal = () => useContext(TerminalContext);

/** Flatten a script into typing steps so a single timer can drive it. */
function buildSteps(run: Run): Step[] {
  const steps: Step[] = [];
  run.lines.forEach((line, index) => {
    if (line.kind === "cmd") {
      for (let c = 1; c <= line.text.length; c++)
        steps.push({ line: index, chars: c, delay: CHAR_MS });
      steps[steps.length - 1].delay = AFTER_CMD_MS;
    } else {
      steps.push({ line: index, chars: line.text.length, delay: OUTPUT_MS });
    }
  });
  return steps;
}

export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [run, setRun] = useState<Run | null>(null);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const dialog = useRef<HTMLDivElement>(null);
  const steps = useMemo(() => (run ? buildSteps(run) : []), [run]);

  const start = useCallback(
    (next: Run) => {
      router.prefetch(next.href);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(next.href);
        return;
      }
      setRun(next);
      setStep(0);
      setPhase("typing");
    },
    [router],
  );

  const finish = useCallback(() => {
    if (!run || phase !== "typing") return;
    setStep(steps.length);
    setPhase("routing");
    if (run.href === pathname) setPhase("closing");
    else router.push(run.href);
  }, [run, phase, steps.length, pathname, router]);

  // Drive the typing animation.
  useEffect(() => {
    if (phase !== "typing") return;
    if (step >= steps.length) {
      const id = window.setTimeout(finish, 140);
      return () => window.clearTimeout(id);
    }
    // Each step's delay is the pause *after* it appears; step 0 waits for the window to open.
    const wait = step === 0 ? 180 : steps[step - 1].delay;
    const id = window.setTimeout(() => setStep((s) => s + 1), wait);
    return () => window.clearTimeout(id);
  }, [phase, step, steps, finish]);

  // The new route has rendered: fade the terminal away.
  useEffect(() => {
    if (phase === "routing" && run && pathname === run.href) setPhase("closing");
  }, [pathname, phase, run]);

  useEffect(() => {
    if (phase !== "closing") return;
    const id = window.setTimeout(() => {
      setRun(null);
      setPhase("idle");
    }, 320);
    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== "typing") return;
    dialog.current?.focus();
    const key = (event: KeyboardEvent) => {
      if (["Escape", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [phase, finish]);

  const complete = step >= steps.length;
  const shown = step === 0 ? { line: 0, chars: 0 } : steps[Math.min(step, steps.length) - 1];
  const progress = steps.length ? Math.min(step / steps.length, 1) : 0;

  return (
    <TerminalContext.Provider value={start}>
      {children}
      {run && (
        <div
          className={`terminal-overlay is-${phase}`}
          onClick={finish}
          role="presentation"
        >
          <div
            ref={dialog}
            className="terminal-window"
            role="dialog"
            aria-modal="true"
            aria-label={`Opening ${run.title}`}
            tabIndex={-1}
          >
            <div className="terminal-bar">
              <span className="terminal-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>erti@portfolio — {run.title}</span>
              <span className="terminal-skip">click to skip</span>
            </div>
            <div className="terminal-body" aria-live="polite">
              {run.lines.map((line, index) => {
                if (!complete && index > shown.line) return null;
                const partial = !complete && index === shown.line;
                const active = partial && line.kind === "cmd";
                const text = partial ? line.text.slice(0, shown.chars) : line.text;
                return line.kind === "cmd" ? (
                  <p key={index}>
                    <span className="t-user">erti@portfolio</span>{" "}
                    <span className="t-cwd">{line.cwd}</span>{" "}
                    <span className="t-sign">$</span> {text}
                    {active && <span className="t-caret" aria-hidden="true" />}
                  </p>
                ) : (
                  <p key={index} className={`t-out t-${line.tone ?? "dim"}`}>
                    {text}
                  </p>
                );
              })}
              {phase !== "typing" && (
                <p>
                  <span className="t-user">erti@portfolio</span>{" "}
                  <span className="t-cwd">{run.title}</span>{" "}
                  <span className="t-sign">$</span>
                  <span className="t-caret" aria-hidden="true" />
                </p>
              )}
            </div>
            <div className="terminal-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>
          </div>
        </div>
      )}
    </TerminalContext.Provider>
  );
}
