/**
 * Pencil drawings for the "to my petal" notebook. Same conventions as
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

const LEAF = "M0 80 C-46 56 -50 -10 0 -70 C50 -10 46 56 0 80 Z";
const VEINS =
  "M0 78 L0 -56 M0 40 L-26 18 M0 40 L26 18 M0 10 L-26 -14 M0 10 L26 -14 M0 -20 L-16 -38 M0 -20 L16 -38";

/** One leaf, with `spots` as [x, y, r] marks. */
export function Leaf({
  x,
  y,
  spots = [],
  scale = 1,
  tone = "main",
}: {
  x: number;
  y: number;
  spots?: [number, number, number][];
  scale?: number;
  tone?: "main" | "pale";
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        pathLength={1}
        d={LEAF}
        className={tone === "main" ? "sb-fill-leaf" : "sb-fill-leaf-pale"}
      />
      <path pathLength={1} d={VEINS} strokeWidth="2" />
      {spots.map(([sx, sy, r], i) => (
        <circle key={i} cx={sx} cy={sy} r={r} className="sb-spot" />
      ))}
    </g>
  );
}

/** A potted plant, a letter and a magnifier: the whole idea. */
export function PlantLetterSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 480 320"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="A potted plant with a magnifying glass over one leaf, beside an envelope holding a letter to the plant"
    >
      <g {...stroke}>
        <path
          pathLength={1}
          d="M90 300 L74 230 L190 230 L174 300 Z"
          className="sb-fill-petal"
        />
        <path pathLength={1} d="M66 230 L198 230" />
        <path
          pathLength={1}
          d="M132 230 Q130 170 120 120 M131 200 Q160 160 196 150 M130 180 Q96 150 70 146"
        />
        <Leaf x={112} y={86} scale={0.55} />
        <Leaf
          x={206}
          y={128}
          scale={0.45}
          spots={[
            [-10, 10, 5],
            [8, -6, 4],
          ]}
        />
        <Leaf x={60} y={128} scale={0.45} />
        <circle pathLength={1} cx="226" cy="122" r="34" />
        <path pathLength={1} d="M250 146 L280 176" strokeWidth="7" />
        <rect
          pathLength={1}
          x="300"
          y="150"
          width="160"
          height="110"
          rx="6"
          className="sb-fill-petal"
        />
        <path pathLength={1} d="M300 150 L380 210 L460 150" />
        <rect
          pathLength={1}
          x="318"
          y="96"
          width="124"
          height="90"
          rx="3"
          className="sb-fill-paper"
        />
        <path
          pathLength={1}
          d="M332 116 L420 116 M332 132 L428 132 M332 148 L400 148"
          strokeWidth="2"
        />
      </g>
      <g className="sb-note" fontSize="19">
        <text x="318" y="290">
          dear Rosa…
        </text>
        <text x="196" y="72">
          a second look
        </text>
      </g>
    </svg>
  );
}

/** Similar-looking spots, and a lab photo versus a real garden photo. */
export function LookalikeSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 500 330"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Three leaves with similar spots and question marks; below, a clean lab photo of a leaf next to a messy real garden photo"
    >
      <g {...stroke}>
        <Leaf
          x={80}
          y={84}
          scale={0.7}
          spots={[
            [-12, 0, 5],
            [10, 16, 4],
            [6, -20, 4],
          ]}
        />
        <Leaf
          x={250}
          y={84}
          scale={0.7}
          spots={[
            [-8, 10, 6],
            [14, -6, 5],
            [-4, -26, 3],
          ]}
        />
        <Leaf
          x={420}
          y={84}
          scale={0.7}
          spots={[
            [0, 4, 6],
            [-14, -16, 4],
            [12, 24, 4],
          ]}
        />
        <rect
          pathLength={1}
          x="30"
          y="190"
          width="190"
          height="120"
          rx="6"
          className="sb-fill-paper"
        />
        <Leaf x={125} y={250} scale={0.55} spots={[[-6, 4, 5]]} />
        <rect pathLength={1} x="280" y="190" width="190" height="120" rx="6" />
        <path
          pathLength={1}
          d="M290 300 Q320 260 350 290 Q380 240 420 286 Q440 260 462 280"
          strokeWidth="2"
        />
        <Leaf x={360} y={244} scale={0.45} spots={[[4, 0, 5]]} />
        <Leaf x={420} y={232} scale={0.35} tone="pale" />
        <path
          pathLength={1}
          d="M300 210 L330 236 M440 200 L456 226 M300 250 L316 244"
          strokeWidth="2"
        />
      </g>
      <g className="sb-note" fontSize="22" textAnchor="middle">
        <text x="80" y="24">
          ?
        </text>
        <text x="250" y="24">
          ?
        </text>
        <text x="420" y="24">
          ?
        </text>
      </g>
      <g className="sb-note" fontSize="17" textAnchor="middle">
        <text x="125" y="186">
          lab photo
        </text>
        <text x="375" y="186">
          real garden
        </text>
      </g>
    </svg>
  );
}

/** Three separate streams meet at a calibration gate; weak evidence → inconclusive. */
export function GateSketch({ className }: Props) {
  const streams = ["model prediction", "your observations", "curated guidance"];
  return (
    <svg
      viewBox="0 0 600 270"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Model predictions, user observations and curated guidance are kept separate, then pass a confidence gate: confident results become findings, weak evidence returns inconclusive"
    >
      <g {...stroke}>
        {streams.map((_, i) => (
          <g key={i}>
            <rect
              pathLength={1}
              x="10"
              y={20 + i * 80}
              width="170"
              height="56"
              rx="10"
              className={
                ["sb-fill-leaf-pale", "sb-fill-petal", "sb-fill-paper"][i]
              }
            />
            <path
              pathLength={1}
              d={`M184 ${48 + i * 80} Q220 ${48 + i * 80} 250 136`}
              strokeWidth="2.4"
            />
          </g>
        ))}
        <path
          pathLength={1}
          d="M256 80 L256 196 M300 80 L300 196"
          strokeWidth="4"
        />
        <path
          pathLength={1}
          d="M256 120 L300 120 M256 150 L300 150"
          strokeWidth="2"
          strokeDasharray="4 6"
        />
        <path
          pathLength={1}
          d="M306 120 Q360 80 420 66 M406 58 L420 66 L408 76"
        />
        <path
          pathLength={1}
          d="M306 156 Q360 200 420 208 M406 198 L420 208 L408 216"
        />
        <rect
          pathLength={1}
          x="426"
          y="38"
          width="160"
          height="56"
          rx="10"
          className="sb-fill-leaf"
        />
        <rect pathLength={1} x="426" y="180" width="160" height="56" rx="10" />
      </g>
      <g className="sb-label-text" fontSize="16">
        {streams.map((s, i) => (
          <text key={s} x="24" y={54 + i * 80}>
            {s}
          </text>
        ))}
        <text x="446" y="72">
          a finding
        </text>
        <text x="446" y="214">
          inconclusive
        </text>
      </g>
      <g className="sb-note" fontSize="16" textAnchor="middle">
        <text x="278" y="226">
          calibrated
        </text>
        <text x="278" y="246">
          confidence +
        </text>
        <text x="278" y="266">
          input checks
        </text>
      </g>
    </svg>
  );
}
