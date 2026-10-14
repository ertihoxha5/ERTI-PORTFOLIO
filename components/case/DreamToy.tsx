"use client";

import { useEffect, useRef, useState } from "react";

/** Keyword → world parts, in the spirit of the project's offline preview engine. */
const PLACES: [RegExp, string, string][] = [
  [/city|town|street|building/i, "a city of drifting towers", "Towers"],
  [/underwater|ocean|sea|water/i, "a drowned cathedral", "Deep"],
  [/forest|tree|wood/i, "a forest that glows at dusk", "Forest"],
  [/book|library|page/i, "a library with no ceiling", "Library"],
  [/planet|space|star|moon/i, "a quiet moon harbour", "Harbour"],
  [/castle|palace|tower/i, "a castle above the clouds", "Castle"],
  [/mountain|cliff/i, "a staircase cut into the cliffs", "Stair"],
  [/desert|sand/i, "a desert of glass dunes", "Dunes"],
  [/house|home|room/i, "a house with too many doors", "House"],
];
const SYMBOLS: [RegExp, string][] = [
  [/music|song|sing/i, "music"],
  [/glow|light|lamp|shin/i, "light"],
  [/water|sea|rain|ocean/i, "water"],
  [/door|gate/i, "doors"],
  [/book|page|letter/i, "words"],
  [/sky|cloud|float|fly/i, "flight"],
  [/silent|quiet|whisper/i, "silence"],
  [/colou?r/i, "colour"],
];
const MOODS: [RegExp, string, string[]][] = [
  [/silent|quiet|calm|still/i, "hushed", ["#1d2a44", "#7d8fb8", "#e9e2f5"]],
  [/glow|light|bright|colou?r/i, "luminous", ["#2b2440", "#BFAFD4", "#f6d38a"]],
  [/dark|lost|storm|fall/i, "restless", ["#141218", "#58427C", "#D64545"]],
  [/music|dance|float|fly/i, "weightless", ["#24202C", "#BDCE9C", "#BFAFD4"]],
];
const STAGES = [
  "understanding the world",
  "creating locations",
  "finding characters",
  "connecting symbols",
];
const EXAMPLES = [
  "A city where buildings float and people communicate with music",
  "An underwater civilization with glowing forests",
  "A world made entirely of books",
  "A silent planet with colorful skies",
];

type World = {
  name: string;
  places: string[];
  symbols: string[];
  mood: string;
  palette: string[];
};

function build(text: string): World {
  const found = PLACES.filter(([re]) => re.test(text));
  const places = found.map(([, p]) => p).slice(0, 3);
  const symbols = SYMBOLS.filter(([re]) => re.test(text))
    .map(([, s]) => s)
    .slice(0, 4);
  const mood = MOODS.find(([re]) => re.test(text)) ?? [
    /./,
    "dreamlike",
    ["#24202C", "#58427C", "#BFAFD4"],
  ];
  const noun = found[0]?.[2] ?? "Shore";
  return {
    name: `The ${mood[1][0].toUpperCase()}${mood[1].slice(1)} ${noun}`,
    places: places.length ? places : ["a shore you almost remember"],
    symbols: symbols.length ? symbols : ["memory"],
    mood: mood[1],
    palette: mood[2],
  };
}

/**
 * A paper version of the create flow: type a dream, watch the four stages
 * tick by, and get a tiny world card. Pure keyword matching, written for this
 * page — like the project's offline preview, not its AI generation.
 */
export function DreamToy() {
  const [text, setText] = useState(EXAMPLES[0]);
  const [stage, setStage] = useState(-1);
  const [world, setWorld] = useState<World | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const create = () => {
    timers.current.forEach(clearTimeout);
    setWorld(null);
    setStage(0);
    STAGES.forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => setStage(i + 1), 420 * (i + 1)),
      );
    });
    timers.current.push(
      window.setTimeout(
        () => {
          setWorld(build(text));
          setStage(-1);
        },
        420 * (STAGES.length + 1),
      ),
    );
  };

  return (
    <div className="sb-dream">
      <div className="sb-dream-form">
        <label className="sb-radar-input">
          <span className="sb-note">describe a dream you had —</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
          />
        </label>
        <div className="sb-radar-samples">
          {EXAMPLES.map((ex, i) => (
            <button
              key={ex}
              type="button"
              className={ex === text ? "is-on" : undefined}
              onClick={() => setText(ex)}
            >
              example {i + 1}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="sb-dream-go"
          onClick={create}
          disabled={stage >= 0 || !text.trim()}
        >
          Create my world →
        </button>
      </div>

      <div className="sb-dream-out" aria-live="polite">
        {stage >= 0 && (
          <ol className="sb-dream-stages">
            {STAGES.map((s, i) => (
              <li
                key={s}
                className={
                  i < stage ? "is-done" : i === stage ? "is-now" : undefined
                }
              >
                {s}
              </li>
            ))}
          </ol>
        )}
        {world && (
          <article className="sb-world">
            <p className="sb-note">a world called</p>
            <h3>{world.name}</h3>
            <dl>
              <div>
                <dt>places</dt>
                <dd>{world.places.join(" · ")}</dd>
              </div>
              <div>
                <dt>symbols</dt>
                <dd>{world.symbols.join(" · ")}</dd>
              </div>
              <div>
                <dt>mood</dt>
                <dd>
                  {world.mood}
                  <span className="sb-world-palette" aria-hidden="true">
                    {world.palette.map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                  </span>
                </dd>
              </div>
            </dl>
          </article>
        )}
        {stage < 0 && !world && (
          <p className="sb-note sb-dream-empty">your world will appear here</p>
        )}
      </div>
    </div>
  );
}

/** Plays a soft synthesized ambient chord, like the project's optional soundscape. */
export function ChordButton() {
  const [playing, setPlaying] = useState(false);
  const play = () => {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor || playing) return;
    const ctx = new Ctor();
    const t = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(0.18, t + 1.2);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 5);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1400;
    filter.connect(out).connect(ctx.destination);
    for (const [f, detune] of [
      [130.81, -6],
      [196, 4],
      [246.94, -3],
      [293.66, 5],
      [329.63, 0],
    ]) {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = f;
      osc.detune.value = detune;
      osc.connect(filter);
      osc.start(t);
      osc.stop(t + 5.1);
    }
    setPlaying(true);
    window.setTimeout(() => {
      setPlaying(false);
      void ctx.close();
    }, 5200);
  };
  return (
    <button
      type="button"
      className="sb-chord"
      onClick={play}
      aria-pressed={playing}
    >
      {playing ? "♪ playing…" : "♪ play the ambient chord"}
    </button>
  );
}
