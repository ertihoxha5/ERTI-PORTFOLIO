/**
 * Pencil drawings for the Dream2World notebook. Same conventions as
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

/** A sleeper whose dream cloud holds a door into a floating city. */
export function SleeperSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 480 340"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Someone asleep in bed; their dream cloud holds a floating city with an open door into it"
    >
      <g {...stroke}>
        {/* bed + sleeper */}
        <path
          pathLength={1}
          d="M20 300 L20 250 L300 250 L300 300 M20 270 L300 270"
        />
        <path
          pathLength={1}
          d="M40 250 Q40 226 70 226 L100 226 Q112 226 112 238 L112 250"
        />
        <circle pathLength={1} cx="88" cy="214" r="20" />
        <path
          pathLength={1}
          d="M112 246 Q170 216 290 236 L290 250"
          className="sb-fill-second-soft"
        />
        <path
          pathLength={1}
          d="M116 196 Q124 188 132 196 M142 176 Q152 166 162 176"
          strokeWidth="2"
        />
        {/* dream cloud */}
        <path
          pathLength={1}
          className="sb-fill-paper"
          d="M190 168 Q160 168 162 140 Q140 120 166 100 Q160 64 204 66 Q222 26 274 40 Q314 14 348 44 Q398 36 402 82 Q440 96 420 132 Q432 168 392 170 Z"
        />
        <circle pathLength={1} cx="176" cy="186" r="7" />
        <circle pathLength={1} cx="160" cy="204" r="4" />
        {/* floating city inside */}
        <path
          pathLength={1}
          d="M224 126 L384 126 L356 150 L252 150 Z"
          className="sb-fill-main"
        />
        <path
          pathLength={1}
          d="M246 126 L246 96 L262 96 L262 126 M270 126 L270 78 L278 64 L286 78 L286 126 M300 126 L300 90 L322 90 L322 126 M336 126 L336 100 L352 100 L352 126"
        />
        <path
          pathLength={1}
          d="M304 126 L304 106 Q311 98 318 106 L318 126"
          className="sb-fill-second"
        />
        <path
          pathLength={1}
          d="M290 152 L290 164 M312 152 L312 160"
          strokeWidth="2"
        />
        <path
          pathLength={1}
          d="M372 64 L376 72 L384 74 L376 78 L372 86 L368 78 L360 74 L368 72 Z"
          strokeWidth="2"
        />
      </g>
      <g className="sb-note" fontSize="19">
        <text x="330" y="226">
          a door into
        </text>
        <text x="330" y="248">
          a memory
        </text>
      </g>
    </svg>
  );
}

/** Dream fragments sorted into the parts of a small world. */
export function FragmentsSketch({ className }: Props) {
  const parts = ["locations", "characters", "symbols", "story", "atmosphere"];
  return (
    <svg
      viewBox="0 0 540 300"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Loose dream fragments — a strange city, an unfamiliar person, an impossible landscape — are sorted into locations, characters, symbols, story and atmosphere"
    >
      <g {...stroke}>
        <rect
          pathLength={1}
          x="20"
          y="30"
          width="120"
          height="70"
          rx="6"
          transform="rotate(-6 80 65)"
        />
        <rect
          pathLength={1}
          x="40"
          y="120"
          width="110"
          height="70"
          rx="6"
          transform="rotate(5 95 155)"
        />
        <rect
          pathLength={1}
          x="16"
          y="206"
          width="124"
          height="70"
          rx="6"
          transform="rotate(-3 78 241)"
        />
        <path
          pathLength={1}
          d="M44 80 L44 56 L56 56 L56 80 M64 80 L64 48 L76 48 L76 80 M86 80 L86 60 L100 60 L100 80"
          strokeWidth="2"
        />
        <circle pathLength={1} cx="96" cy="146" r="10" strokeWidth="2" />
        <path pathLength={1} d="M80 176 Q96 158 112 176" strokeWidth="2" />
        <path
          pathLength={1}
          d="M34 256 Q60 226 82 248 Q100 230 124 254"
          strokeWidth="2"
        />
        <path
          pathLength={1}
          d="M168 150 Q210 140 248 150 M236 140 L250 150 L238 160"
        />
        {parts.map((_, i) => (
          <rect
            key={i}
            pathLength={1}
            x="268"
            y={24 + i * 52}
            width="250"
            height="40"
            rx="8"
            className={i % 2 ? "sb-fill-second-soft" : "sb-fill-main-soft"}
          />
        ))}
      </g>
      <g className="sb-note" fontSize="15">
        <text x="80" y="22" textAnchor="middle">
          a strange city
        </text>
        <text x="96" y="204" textAnchor="middle">
          a stranger
        </text>
        <text x="78" y="294" textAnchor="middle">
          an impossible place
        </text>
      </g>
      <g className="sb-label-text" fontSize="17">
        {parts.map((part, i) => (
          <text key={part} x="286" y={50 + i * 52}>
            {part}
          </text>
        ))}
      </g>
    </svg>
  );
}

/** Background art, a soft veil, then readable content: three layers. */
export function LayerStackSketch({ className }: Props) {
  const layers = [
    { y: 196, label: "cinematic artwork", cls: "sb-fill-second-soft" },
    { y: 130, label: "soft dark veil", cls: "sb-fill-ink-soft" },
    { y: 64, label: "clear content + actions", cls: "sb-fill-paper" },
  ];
  return (
    <svg
      viewBox="0 0 470 300"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Three stacked layers: cinematic artwork at the bottom, a soft dark veil in the middle, clear content and actions on top"
    >
      <g {...stroke}>
        {layers.map((l) => (
          <path
            key={l.label}
            pathLength={1}
            className={l.cls}
            d={`M40 ${l.y} L190 ${l.y - 50} L330 ${l.y} L180 ${l.y + 50} Z`}
          />
        ))}
        <path
          pathLength={1}
          d="M120 196 L150 176 L170 190 L200 168 L240 196"
          strokeWidth="2"
        />
        <path
          pathLength={1}
          d="M140 64 L210 40 M150 76 L236 46 M190 84 L230 70"
          strokeWidth="2"
        />
      </g>
      <g className="sb-note" fontSize="18">
        {layers.map((l) => (
          <text key={l.label} x="344" y={l.y + 6}>
            {l.label}
          </text>
        ))}
      </g>
    </svg>
  );
}

/** Particles, a parallax arrow and the ambient chord on a stave. */
export function MotionSketch({ className }: Props) {
  const dots = [
    [30, 40],
    [70, 90],
    [110, 30],
    [150, 70],
    [40, 140],
    [190, 120],
    [120, 160],
    [210, 40],
  ];
  return (
    <svg
      viewBox="0 0 500 220"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Floating particles with a pointer arrow showing parallax, and a five-note chord written on a music stave"
    >
      <g {...stroke}>
        {dots.map(([x, y], i) => (
          <circle
            key={i}
            pathLength={1}
            cx={x}
            cy={y}
            r={i % 3 ? 3 : 5}
            className="sb-fill-second-soft"
          />
        ))}
        <path
          pathLength={1}
          d="M150 190 L176 166 M176 166 L164 166 M176 166 L176 178"
          strokeWidth="2"
        />
        <path pathLength={1} d="M120 196 L150 190 L144 206" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            pathLength={1}
            d={`M270 ${60 + i * 18} L490 ${60 + i * 18}`}
            strokeWidth="1.6"
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={`n${i}`}
            pathLength={1}
            cx={360 + (i % 2) * 18}
            cy={150 - i * 18}
            rx="11"
            ry="8"
            transform={`rotate(-20 ${360 + (i % 2) * 18} ${150 - i * 18})`}
            className="sb-fill-ink"
          />
        ))}
        <path pathLength={1} d="M388 148 L388 50" strokeWidth="2.4" />
      </g>
      <g className="sb-note" fontSize="18">
        <text x="20" y="210">
          particles + parallax
        </text>
        <text x="300" y="200">
          one ambient chord
        </text>
      </g>
    </svg>
  );
}

/** Saved dreams as stars, joined where they share a symbol. */
export function ConstellationSketch({ className }: Props) {
  const stars = [
    { x: 70, y: 70, label: "the music city" },
    { x: 230, y: 40, label: "glowing forest" },
    { x: 380, y: 100, label: "book world" },
    { x: 150, y: 190, label: "silent planet" },
    { x: 330, y: 220, label: "deep sea" },
  ];
  const links: [number, number, string][] = [
    [0, 1, "light"],
    [1, 4, "water"],
    [0, 3, "silence"],
    [2, 4, "doors"],
  ];
  const star = (x: number, y: number) =>
    `M${x} ${y - 14} L${x + 4} ${y - 4} L${x + 14} ${y} L${x + 4} ${y + 4} L${x} ${y + 14} L${x - 4} ${y + 4} L${x - 14} ${y} L${x - 4} ${y - 4} Z`;
  return (
    <svg
      viewBox="0 0 470 270"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="The Dream Universe: saved dreams drawn as stars, connected by lines where they share a symbol"
    >
      <g {...stroke}>
        {links.map(([a, b]) => (
          <path
            key={`${a}${b}`}
            pathLength={1}
            d={`M${stars[a].x} ${stars[a].y} L${stars[b].x} ${stars[b].y}`}
            strokeWidth="1.8"
            strokeDasharray="6 6"
          />
        ))}
        {stars.map((s) => (
          <path
            key={s.label}
            pathLength={1}
            d={star(s.x, s.y)}
            className="sb-fill-main"
          />
        ))}
      </g>
      <g className="sb-note" fontSize="16">
        {stars.map((s) => (
          <text key={s.label} x={s.x + 18} y={s.y + 24}>
            {s.label}
          </text>
        ))}
      </g>
      <g className="sb-chip" fontSize="12" textAnchor="middle">
        {links.map(([a, b, sym]) => (
          <text
            key={sym}
            x={(stars[a].x + stars[b].x) / 2}
            y={(stars[a].y + stars[b].y) / 2 - 6}
          >
            {sym}
          </text>
        ))}
      </g>
    </svg>
  );
}
