/**
 * Hand-drawn illustrations for the sketchbook case studies. Every stroke has
 * `pathLength="1"` so CSS can "draw" it in when its page scrolls into view,
 * and the shared `#sb-pencil` filter roughens the lines like pencil on paper.
 */

type Props = { className?: string };

/** Shared SVG filter; render once per sketchbook. */
export function PencilFilter() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: "absolute" }}
    >
      <filter id="sb-pencil">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.035"
          numOctaves="2"
          seed="4"
          result="noise"
        />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" />
      </filter>
      {/* Pencil hatching for the brain's heat: grape, then red when overloaded. */}
      <pattern
        id="sb-hatch"
        width="7"
        height="7"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(40)"
      >
        <line x1="0" y1="0" x2="0" y2="7" stroke="#58427C" strokeWidth="2.6" />
      </pattern>
      <pattern
        id="sb-hatch-hot"
        width="6"
        height="6"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(-40)"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="#D64545" strokeWidth="2.8" />
      </pattern>
    </svg>
  );
}

/** A balance scale: three light tasks against three tasks with one heavy one. */
export function ScaleSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 520 330"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="A balance scale: three small tasks on one side, three tasks including one heavy, urgent task on the other, which sinks lower"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path pathLength={1} d="M220 304 Q260 296 300 304" />
        <path pathLength={1} d="M260 300 L260 112" />
        <circle pathLength={1} cx="260" cy="112" r="7" />
        <path pathLength={1} d="M108 90 L412 136" />
        {/* left pan, light */}
        <path pathLength={1} d="M108 90 L74 168 M108 90 L142 168" />
        <path pathLength={1} d="M62 168 L154 168 Q108 198 62 168" />
        <rect pathLength={1} x="82" y="152" width="52" height="14" rx="3" />
        <rect pathLength={1} x="86" y="137" width="46" height="14" rx="3" />
        <rect pathLength={1} x="84" y="122" width="50" height="14" rx="3" />
        {/* right pan, heavy */}
        <path pathLength={1} d="M412 136 L378 214 M412 136 L446 214" />
        <path pathLength={1} d="M366 214 L458 214 Q412 244 366 214" />
        <rect pathLength={1} x="386" y="198" width="52" height="14" rx="3" />
        <rect
          pathLength={1}
          x="378"
          y="148"
          width="68"
          height="48"
          rx="5"
          className="sb-fill-hot"
        />
        <path
          pathLength={1}
          d="M412 158 L412 178 M412 186 L412 188"
          strokeWidth="5"
        />
        {/* motion marks: it sinks */}
        <path pathLength={1} d="M470 170 L470 205 M462 196 L470 207 L478 196" />
        <path pathLength={1} d="M48 150 L48 115 M40 124 L48 113 L56 124" />
      </g>
      <g className="sb-note" fontSize="22">
        <text x="108" y="232" textAnchor="middle">
          3 tasks
        </text>
        <text x="412" y="276" textAnchor="middle">
          3 tasks
        </text>
        <text x="455" y="138">
          complex +
        </text>
        <text x="455" y="160">
          urgent
        </text>
      </g>
    </svg>
  );
}

/** Complexity + priority + deadline pressure = a Neural Load score. */
export function IngredientsSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 560 210"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Three doodles — a mountain for complexity, a flag for priority and a clock for deadline pressure — add up to a Neural Load score"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path pathLength={1} d="M14 120 L50 52 L70 86 L86 64 L120 120 Z" />
        <path pathLength={1} d="M42 68 L50 52 L58 66" />
        <path pathLength={1} d="M138 86 L158 86 M148 76 L148 96" />
        <path pathLength={1} d="M190 124 L190 40" />
        <path
          pathLength={1}
          d="M190 42 Q222 34 250 54 Q222 70 190 66"
          className="sb-fill-main"
        />
        <path pathLength={1} d="M268 86 L288 86 M278 76 L278 96" />
        <circle pathLength={1} cx="350" cy="84" r="38" />
        <path pathLength={1} d="M350 84 L350 60 M350 84 L368 94" />
        <path pathLength={1} d="M322 42 L332 52 M378 42 L368 52" />
        <path pathLength={1} d="M408 80 L434 80 M408 92 L434 92" />
        <circle
          pathLength={1}
          cx="500"
          cy="86"
          r="46"
          className="sb-fill-second"
        />
      </g>
      <text x="500" y="98" textAnchor="middle" className="sb-big">
        NL
      </text>
      <g className="sb-note" fontSize="21">
        <text x="66" y="160" textAnchor="middle">
          complexity
        </text>
        <text x="214" y="160" textAnchor="middle">
          priority
        </text>
        <text x="350" y="160" textAnchor="middle">
          deadline
        </text>
        <text x="350" y="182" textAnchor="middle">
          pressure
        </text>
        <text x="500" y="160" textAnchor="middle">
          task score
        </text>
      </g>
    </svg>
  );
}

/** A tiny Kanban board whose cards carry their load score. */
export function KanbanSketch({ className }: Props) {
  const cols = [
    { x: 14, label: "To do", cards: ["3", "7"] },
    { x: 192, label: "Doing", cards: ["9"] },
    { x: 370, label: "Done", cards: ["4", "2", "5"] },
  ];
  return (
    <svg
      viewBox="0 0 540 250"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="A sketched Kanban board with To do, Doing and Done columns; each card shows its load score"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {cols.map((col) => (
          <g key={col.label}>
            <rect
              pathLength={1}
              x={col.x}
              y="10"
              width="156"
              height="230"
              rx="10"
            />
            <path pathLength={1} d={`M${col.x + 14} 52 L${col.x + 142} 52`} />
            {col.cards.map((score, i) => (
              <g key={i}>
                <rect
                  pathLength={1}
                  x={col.x + 14}
                  y={66 + i * 56}
                  width="128"
                  height="44"
                  rx="6"
                />
                <path
                  pathLength={1}
                  d={`M${col.x + 26} ${82 + i * 56} L${col.x + 92} ${82 + i * 56} M${col.x + 26} ${94 + i * 56} L${col.x + 72} ${94 + i * 56}`}
                />
                <circle
                  pathLength={1}
                  cx={col.x + 122}
                  cy={88 + i * 56}
                  r="13"
                  className={
                    Number(score) >= 7 ? "sb-fill-hot" : "sb-fill-main"
                  }
                />
              </g>
            ))}
          </g>
        ))}
      </g>
      <g className="sb-note" fontSize="20">
        {cols.map((col) => (
          <text key={col.label} x={col.x + 14} y="42">
            {col.label}
          </text>
        ))}
      </g>
      <g className="sb-chip" fontSize="13" textAnchor="middle">
        {cols.flatMap((col) =>
          col.cards.map((score, i) => (
            <text key={`${col.label}${i}`} x={col.x + 122} y={93 + i * 56}>
              {score}
            </text>
          )),
        )}
      </g>
    </svg>
  );
}

/** One half of the brain doodle; mirrored for the other half. */
const LOBE =
  "M-6 -46 C-22 -54 -40 -46 -40 -32 C-54 -30 -58 -14 -50 -4 C-60 6 -56 24 -42 28 C-42 42 -26 50 -14 44 C-10 50 -6 50 -6 46 Z";

/** A brain inside a gauge that fills with hatched "heat". */
export function BrainSketch({
  level,
  label,
  hot = level >= 1,
  className,
}: Props & { level: number; label?: string; hot?: boolean }) {
  const id = `sb-brain-${Math.round(level * 100)}`;
  const top = 64 - level * 128;
  return (
    <svg
      viewBox="-80 -80 160 190"
      className={`sb-ink sb-brain ${className ?? ""}`}
      role="img"
      aria-label={`Brain gauge${label ? `: ${label}` : ""}, ${Math.round(level * 100)}% full`}
    >
      <clipPath id={id}>
        <circle cx="0" cy="0" r="64" />
      </clipPath>
      <rect
        x="-64"
        y={top}
        width="128"
        height={128}
        clipPath={`url(#${id})`}
        className={hot ? "sb-heat sb-heat--hot" : "sb-heat"}
      />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle pathLength={1} cx="0" cy="0" r="64" />
        <path pathLength={1} d={LOBE} />
        <path pathLength={1} d={LOBE} transform="scale(-1 1)" />
        <path
          pathLength={1}
          d="M-22 -26 Q-30 -12 -20 -2 M-36 12 Q-24 18 -26 30 M22 -26 Q30 -12 20 -2 M36 12 Q24 18 26 30"
        />
      </g>
      {label && (
        <text y="98" textAnchor="middle" className="sb-note" fontSize="20">
          {label}
        </text>
      )}
    </svg>
  );
}

/** Front end → API → database, drawn as boxes and arrows. */
export function StackSketch({ className }: Props) {
  const boxes = [
    { x: 10, title: "React", note: "+ Bootstrap UI" },
    { x: 200, title: "Node + Express", note: "scoring · JWT auth" },
    { x: 390, title: "MySQL", note: "members · deadlines" },
  ];
  return (
    <svg
      viewBox="0 0 560 190"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Architecture sketch: React and Bootstrap front end, Node.js and Express backend with the scoring logic and JWT authentication, and a MySQL database"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          pathLength={1}
          x="10"
          y="30"
          width="160"
          height="80"
          rx="12"
          className="sb-fill-main"
        />
        <rect
          pathLength={1}
          x="200"
          y="30"
          width="160"
          height="80"
          rx="12"
          className="sb-fill-second"
        />
        <path
          pathLength={1}
          d="M390 44 Q470 26 550 44 L550 100 Q470 118 390 100 Z"
        />
        <path pathLength={1} d="M390 44 Q470 62 550 44" />
        <path
          pathLength={1}
          d="M172 64 Q186 56 198 66 M188 58 L198 66 L186 72"
        />
        <path
          pathLength={1}
          d="M362 64 Q376 56 388 66 M378 58 L388 66 L376 72"
        />
        <path
          pathLength={1}
          d="M388 86 Q376 96 362 88 M372 80 L362 88 L374 94"
        />
        <path
          pathLength={1}
          d="M198 86 Q186 96 172 88 M182 80 L172 88 L184 94"
        />
      </g>
      {boxes.map((box) => (
        <g key={box.title}>
          <text
            x={box.x + 80}
            y="78"
            textAnchor="middle"
            className="sb-label-text"
          >
            {box.title}
          </text>
          <text
            x={box.x + 80}
            y="148"
            textAnchor="middle"
            className="sb-note"
            fontSize="19"
          >
            {box.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** A curly hand-drawn arrow, for margin notes. */
export function ArrowDoodle({ className }: Props) {
  return (
    <svg
      viewBox="0 0 120 70"
      className={`sb-ink sb-arrow ${className ?? ""}`}
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          pathLength={1}
          d="M6 12 C40 0 70 10 62 32 C56 48 36 40 46 28 C58 14 92 30 108 56"
        />
        <path pathLength={1} d="M94 54 L108 58 L106 42" />
      </g>
    </svg>
  );
}
