/**
 * Pencil drawings for the DeciSaid notebook. Same conventions as
 * Sketches.tsx: `pathLength={1}` strokes draw themselves in and `sb-ink`
 * applies the shared pencil filter.
 */

type Props = { className?: string };
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** A speech bubble with a tail, at x/y, w×h. */
function bubble(
  x: number,
  y: number,
  w: number,
  h: number,
  tail: "left" | "right" = "left",
) {
  const tx = tail === "left" ? x + 22 : x + w - 22;
  const dir = tail === "left" ? -10 : 10;
  return `M${x + 10} ${y} L${x + w - 10} ${y} Q${x + w} ${y} ${x + w} ${y + 10} L${x + w} ${y + h - 10} Q${x + w} ${y + h} ${x + w - 10} ${y + h} L${tx + 10} ${y + h} L${tx + dir} ${y + h + 16} L${tx} ${y + h} L${x + 10} ${y + h} Q${x} ${y + h} ${x} ${y + h - 10} L${x} ${y + 10} Q${x} ${y} ${x + 10} ${y} Z`;
}

/** Talk on the left turns into one structured decision card on the right. */
export function ConversationSketch({ className }: Props) {
  const rows = ["owner", "deadline", "evidence", "depends on", "actions"];
  return (
    <svg
      viewBox="0 0 520 320"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Speech bubbles from a meeting become one decision card listing owner, deadline, evidence, dependencies and actions"
    >
      <g {...stroke}>
        <path pathLength={1} d={bubble(10, 20, 150, 50)} />
        <path pathLength={1} d={bubble(50, 112, 160, 50, "right")} />
        <path pathLength={1} d={bubble(10, 204, 140, 50)} />
        <path
          pathLength={1}
          d="M28 40 L130 40 M28 54 L100 54 M70 132 L190 132 M70 146 L150 146 M28 224 L120 224 M28 238 L90 238"
          strokeWidth="2"
        />
        <path
          pathLength={1}
          d="M228 150 Q262 140 290 150 M278 140 L292 150 L280 160"
        />
        <rect pathLength={1} x="304" y="30" width="200" height="260" rx="12" />
        <path pathLength={1} d="M304 74 L504 74" />
        <rect
          pathLength={1}
          x="318"
          y="44"
          width="16"
          height="16"
          rx="3"
          className="sb-fill-main"
        />
        {rows.map((_, i) => (
          <path
            key={i}
            pathLength={1}
            d={`M410 ${106 + i * 38} L490 ${106 + i * 38}`}
            strokeWidth="2"
          />
        ))}
      </g>
      <text x="344" y="58" className="sb-label-text" fontSize="17">
        Decision
      </text>
      <g className="sb-note" fontSize="17">
        {rows.map((r, i) => (
          <text key={r} x="318" y={104 + i * 38}>
            {r}
          </text>
        ))}
      </g>
    </svg>
  );
}

/** One sentence, three different understandings. */
export function InterpretSketch({ className }: Props) {
  const people = [
    { x: 90, thought: "next Monday?" },
    { x: 260, thought: "someday?" },
    { x: 430, thought: "who owns it?" },
  ];
  return (
    <svg
      viewBox="0 0 520 330"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Someone says 'we should aim to launch next week'; three listeners think: next Monday?, someday?, and who owns it?"
    >
      <g {...stroke}>
        <path pathLength={1} d={bubble(110, 10, 300, 56)} />
        {people.map((p) => (
          <g key={p.x}>
            <circle pathLength={1} cx={p.x} cy="250" r="22" />
            <path
              pathLength={1}
              d={`M${p.x - 34} 320 Q${p.x} 268 ${p.x + 34} 320`}
            />
            <circle pathLength={1} cx={p.x + 18} cy="214" r="4" />
            <circle pathLength={1} cx={p.x + 26} cy="200" r="6" />
            <ellipse
              pathLength={1}
              cx={p.x}
              cy="160"
              rx="72"
              ry="30"
              className={p.x === 430 ? "sb-fill-second-soft" : undefined}
            />
          </g>
        ))}
      </g>
      <text
        x="260"
        y="45"
        textAnchor="middle"
        className="sb-label-text"
        fontSize="18"
      >
        “We should aim to launch next week.”
      </text>
      <g className="sb-note" fontSize="19" textAnchor="middle">
        {people.map((p) => (
          <text key={p.x} x={p.x} y="166">
            {p.thought}
          </text>
        ))}
      </g>
    </svg>
  );
}

/** The connected sequence the whole product is built around. */
export function ChainSketch({ className }: Props) {
  const steps = [
    "conversation",
    "decision",
    "evidence",
    "owner",
    "action",
    "dependency",
    "outcome",
  ];
  const pt = (i: number) => ({ x: 50 + i * 110, y: 90 + (i % 2 ? 26 : -26) });
  const line = steps
    .map((_, i) => pt(i))
    .map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`)
    .join(" ");
  return (
    <svg
      viewBox="0 0 760 190"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label={`The workflow as a chain: ${steps.join(", ")}`}
    >
      <g {...stroke}>
        <path pathLength={1} d={line} strokeWidth="2.4" />
        {steps.map((s, i) => {
          const p = pt(i);
          return (
            <circle
              key={s}
              pathLength={1}
              cx={p.x}
              cy={p.y}
              r="16"
              className={
                i === 1
                  ? "sb-fill-second"
                  : i === steps.length - 1
                    ? "sb-fill-main"
                    : "sb-fill-paper"
              }
            />
          );
        })}
      </g>
      <g className="sb-note" fontSize="18" textAnchor="middle">
        {steps.map((s, i) => {
          const p = pt(i);
          return (
            <text key={s} x={p.x} y={i % 2 ? p.y + 44 : p.y - 28}>
              {s}
            </text>
          );
        })}
      </g>
    </svg>
  );
}

/** The sample scenario: a launch plan that conflicts with a SOC 2 prerequisite. */
export function GraphSketch({ className }: Props) {
  const nodes = [
    {
      id: "D-107",
      x: 14,
      y: 150,
      lines: ["Obtain SOC 2", "Type II certification"],
      cls: "",
    },
    {
      id: "D-105",
      x: 228,
      y: 20,
      lines: ["Enterprise plan only", "after SOC 2"],
      cls: "",
    },
    {
      id: "D-126",
      x: 442,
      y: 150,
      lines: ["Launch enterprise", "subscriptions next Monday"],
      cls: "sb-node-hot",
    },
  ];
  return (
    <svg
      viewBox="0 0 660 270"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Dependency sketch: D-105 'enterprise plan only after SOC 2' depends on D-107 'obtain SOC 2 Type II'; the new decision D-126 'launch enterprise subscriptions next Monday' conflicts with D-105"
    >
      <g {...stroke}>
        {nodes.map((n) => (
          <rect
            key={n.id}
            pathLength={1}
            x={n.x}
            y={n.y}
            width="204"
            height="92"
            rx="10"
            className={n.cls || undefined}
          />
        ))}
        <path
          pathLength={1}
          d="M120 148 Q140 70 226 66 M212 58 L228 66 L214 76"
        />
        <path pathLength={1} d="M432 66 Q520 70 540 148" />
        <path
          pathLength={1}
          d="M486 96 L470 112 L486 112 L468 132"
          className="sb-stroke-hot"
          strokeWidth="4"
        />
      </g>
      {nodes.map((n) => (
        <g key={n.id}>
          <text x={n.x + 16} y={n.y + 26} className="sb-chip" fontSize="13">
            {n.id}
          </text>
          {n.lines.map((l, i) => (
            <text
              key={l}
              x={n.x + 16}
              y={n.y + 52 + i * 22}
              className="sb-label-text"
              fontSize="15"
            >
              {l}
            </text>
          ))}
        </g>
      ))}
      <g className="sb-note" fontSize="19">
        <text x="60" y="80">
          prerequisite
        </text>
        <text x="500" y="92">
          conflict!
        </text>
      </g>
    </svg>
  );
}

/** A 0–100 gauge for the reversal-risk score. */
export function GaugeSketch({ className }: Props) {
  const ticks = Array.from({ length: 11 }, (_, i) => {
    const a = Math.PI * (1 - i / 10);
    return `M${150 + Math.cos(a) * 112} ${150 - Math.sin(a) * 112} L${150 + Math.cos(a) * 124} ${150 - Math.sin(a) * 124}`;
  }).join(" ");
  return (
    <svg
      viewBox="0 0 300 190"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="A gauge from 0 to 100 for the reversal-risk score"
    >
      <g {...stroke}>
        <path pathLength={1} d="M30 150 A120 120 0 0 1 270 150" />
        <path
          pathLength={1}
          d="M206 64 A100 100 0 0 1 250 150"
          strokeWidth="10"
          className="sb-stroke-hot"
        />
        <path pathLength={1} d={ticks} strokeWidth="2" />
        <path pathLength={1} d="M150 150 L214 92" strokeWidth="4" />
        <circle
          pathLength={1}
          cx="150"
          cy="150"
          r="9"
          className="sb-fill-second"
        />
      </g>
      <g className="sb-note" fontSize="18" textAnchor="middle">
        <text x="30" y="178">
          0
        </text>
        <text x="270" y="178">
          100
        </text>
        <text x="150" y="182">
          reversal risk
        </text>
      </g>
    </svg>
  );
}

/** Prerequisite done → dependent unblocked → owner notified. */
export function UnblockSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 560 170"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Blocker resolution: a prerequisite is completed, its dependent decision is unblocked, and the owner is notified"
    >
      <g {...stroke}>
        <rect
          pathLength={1}
          x="14"
          y="30"
          width="120"
          height="80"
          rx="10"
          className="sb-fill-main"
        />
        <path pathLength={1} d="M48 70 L66 88 L102 50" strokeWidth="5" />
        <path
          pathLength={1}
          d="M146 70 Q176 60 202 70 M190 60 L204 70 L192 80"
        />
        <rect pathLength={1} x="216" y="30" width="120" height="80" rx="10" />
        <rect pathLength={1} x="258" y="64" width="36" height="30" rx="4" />
        <path
          pathLength={1}
          d="M266 64 L266 54 Q266 40 280 40 Q292 40 294 50"
        />
        <path
          pathLength={1}
          d="M348 70 Q378 60 404 70 M392 60 L406 70 L394 80"
        />
        <path
          pathLength={1}
          d="M450 96 L450 64 Q450 36 476 36 Q502 36 502 64 L502 96 L512 106 L440 106 Z"
          className="sb-fill-second-soft"
        />
        <path pathLength={1} d="M468 114 Q476 124 484 114" />
        <path
          pathLength={1}
          d="M522 40 L534 30 M526 58 L542 56"
          strokeWidth="2"
        />
      </g>
      <g className="sb-note" fontSize="18" textAnchor="middle">
        <text x="74" y="142">
          prerequisite done
        </text>
        <text x="276" y="142">
          dependent unblocked
        </text>
        <text x="476" y="142">
          owner notified
        </text>
      </g>
    </svg>
  );
}
