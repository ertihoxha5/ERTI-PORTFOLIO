/**
 * Pencil drawings for the Data Center Simulator notebook. Same conventions
 * as Sketches.tsx: `pathLength={1}` strokes draw themselves in, `sb-ink`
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

/** A rack outline with server units; `lit` of them glow sage. */
export function RackDoodle({
  x,
  y,
  lit = 3,
  units = 5,
}: {
  x: number;
  y: number;
  lit?: number;
  units?: number;
}) {
  return (
    <g>
      <rect
        pathLength={1}
        x={x}
        y={y}
        width="56"
        height={units * 16 + 12}
        rx="4"
      />
      {Array.from({ length: units }, (_, i) => (
        <g key={i}>
          <rect
            pathLength={1}
            x={x + 6}
            y={y + 6 + i * 16}
            width="44"
            height="11"
            rx="2"
          />
          <circle
            cx={x + 42}
            cy={y + 11.5 + i * 16}
            r="2.6"
            className={i >= units - lit ? "sb-led is-on" : "sb-led"}
          />
        </g>
      ))}
    </g>
  );
}

/** Load → power → heat → cooling: everything affects everything. */
export function LoopSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 470 380"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="A loop: server load drives power, power becomes heat, heat needs cooling, and cooling decides how much load the room can take"
    >
      <g {...stroke}>
        <RackDoodle x={207} y={18} lit={4} units={4} />
        <path
          pathLength={1}
          className="sb-fill-main"
          d="M412 140 L388 188 L406 188 L394 228 L426 172 L406 172 Z"
        />
        <rect pathLength={1} x="226" y="262" width="14" height="48" rx="7" />
        <circle
          pathLength={1}
          cx="233"
          cy="318"
          r="14"
          className="sb-fill-hot"
        />
        <path
          pathLength={1}
          d="M254 270 q6 -8 0 -16 q-6 -8 0 -16 M268 276 q6 -8 0 -16 q-6 -8 0 -16"
        />
        <circle pathLength={1} cx="62" cy="186" r="32" />
        {[0, 120, 240].map((a) => (
          <ellipse
            key={a}
            pathLength={1}
            cx="62"
            cy="170"
            rx="7"
            ry="14"
            transform={`rotate(${a} 62 186)`}
          />
        ))}
        <path
          pathLength={1}
          d="M280 50 Q360 66 392 126 M378 120 L392 128 L394 112"
        />
        <path
          pathLength={1}
          d="M398 244 Q372 306 292 318 M304 308 L290 318 L304 326"
        />
        <path
          pathLength={1}
          d="M176 318 Q96 306 74 232 M68 246 L74 230 L86 242"
        />
        <path
          pathLength={1}
          d="M72 142 Q98 66 190 46 M178 38 L192 46 L180 56"
        />
      </g>
      <g className="sb-note" fontSize="20">
        <text x="235" y="118" textAnchor="middle">
          server load
        </text>
        <text x="410" y="258" textAnchor="middle">
          power
        </text>
        <text x="233" y="360" textAnchor="middle">
          heat
        </text>
        <text x="62" y="246" textAnchor="middle">
          cooling
        </text>
        <text x="235" y="200" textAnchor="middle" fontSize="24">
          change one…
        </text>
        <text x="235" y="226" textAnchor="middle" fontSize="24">
          …move them all
        </text>
      </g>
    </svg>
  );
}

/** One isometric rack box. */
function IsoRack({
  x,
  y,
  hot = false,
}: {
  x: number;
  y: number;
  hot?: boolean;
}) {
  return (
    <g>
      <path
        pathLength={1}
        d={`M${x} ${y} L${x + 30} ${y - 17} L${x + 60} ${y} L${x + 30} ${y + 17} Z`}
        className={hot ? "sb-fill-hot" : undefined}
      />
      <path
        pathLength={1}
        d={`M${x} ${y} L${x} ${y + 70} L${x + 30} ${y + 87} L${x + 30} ${y + 17}`}
      />
      <path
        pathLength={1}
        d={`M${x + 30} ${y + 87} L${x + 60} ${y + 70} L${x + 60} ${y}`}
      />
      <path
        pathLength={1}
        strokeWidth="2"
        d={[0, 1, 2, 3]
          .map(
            (k) => `M${x + 5} ${y + 16 + k * 13} L${x + 25} ${y + 28 + k * 13}`,
          )
          .join(" ")}
      />
    </g>
  );
}

/** A small isometric hall of racks being orbited and inspected. */
export function FacilitySketch({ className }: Props) {
  const back = [0, 1, 2, 3].map((i) => ({ x: 150 + i * 36, y: 70 + i * 21 }));
  const front = [0, 1, 2, 3].map((i) => ({ x: 60 + i * 36, y: 122 + i * 21 }));
  return (
    <svg
      viewBox="0 0 470 340"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="An isometric sketch of a small data hall with two rows of racks, an orbit path around it and a magnifying glass inspecting one rack"
    >
      <g {...stroke}>
        <ellipse
          pathLength={1}
          cx="235"
          cy="190"
          rx="215"
          ry="120"
          strokeWidth="2"
        />
        <path pathLength={1} d="M436 150 L446 168 L428 172" />
        {back.map((r, i) => (
          <IsoRack key={`b${i}`} {...r} hot={i === 2} />
        ))}
        {front.map((r, i) => (
          <IsoRack key={`f${i}`} {...r} />
        ))}
        <circle pathLength={1} cx="368" cy="96" r="34" />
        <path pathLength={1} d="M392 120 L424 152" strokeWidth="7" />
        <path
          pathLength={1}
          d="M352 86 L384 86 M352 98 L378 98 M352 110 L370 110"
          strokeWidth="2"
        />
      </g>
      <g className="sb-note" fontSize="20">
        <text x="20" y="320">
          orbit · walk · search
        </text>
        <text x="330" y="40">
          inspect a rack
        </text>
      </g>
    </svg>
  );
}

/** Tiny icons for the feature index cards. */
export function FeatureIcon({
  name,
}: {
  name: "explore" | "live" | "incident" | "learn" | "tutor" | "studio";
}) {
  const paths: Record<typeof name, React.ReactNode> = {
    explore: (
      <>
        <path pathLength={1} d="M30 8 L52 20 L52 44 L30 56 L8 44 L8 20 Z" />
        <path pathLength={1} d="M8 20 L30 32 L52 20 M30 32 L30 56" />
      </>
    ),
    live: (
      <>
        <path pathLength={1} d="M8 16 L52 16 M8 32 L52 32 M8 48 L52 48" />
        <circle pathLength={1} cx="38" cy="16" r="5" className="sb-fill-main" />
        <circle pathLength={1} cx="18" cy="32" r="5" className="sb-fill-main" />
        <circle pathLength={1} cx="44" cy="48" r="5" className="sb-fill-main" />
      </>
    ),
    incident: (
      <>
        <path pathLength={1} d="M30 6 L56 52 L4 52 Z" className="sb-fill-hot" />
        <path pathLength={1} d="M30 22 L30 38 M30 45 L30 46" strokeWidth="4" />
      </>
    ),
    learn: (
      <>
        <path
          pathLength={1}
          d="M4 24 L30 12 L56 24 L30 36 Z"
          className="sb-fill-second"
        />
        <path
          pathLength={1}
          d="M14 30 L14 44 Q30 54 46 44 L46 30 M56 24 L56 40"
        />
      </>
    ),
    tutor: (
      <>
        <path
          pathLength={1}
          d="M8 10 L52 10 Q56 10 56 14 L56 38 Q56 42 52 42 L26 42 L14 52 L16 42 L8 42 Q4 42 4 38 L4 14 Q4 10 8 10 Z"
        />
        <path
          pathLength={1}
          d="M28 18 Q36 18 34 25 Q30 28 30 32 M30 36 L30 37"
        />
      </>
    ),
    studio: (
      <>
        <path
          pathLength={1}
          d="M6 10 L54 10 L54 50 L6 50 Z M6 30 L54 30 M22 10 L22 50 M38 10 L38 50"
          strokeWidth="2"
        />
        <path
          pathLength={1}
          d="M30 44 L48 20 L54 24 L36 48 L28 50 Z"
          className="sb-fill-main"
        />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 60 60" className="sb-ink sb-icon" aria-hidden="true">
      <g {...stroke}>{paths[name]}</g>
    </svg>
  );
}

/** Formulas, content, store and rendering — kept apart, joined by the store. */
export function LayersSketch({ className }: Props) {
  const boxes = [
    { x: 14, y: 14, title: "simulation", sub: "formulas" },
    { x: 334, y: 14, title: "learning", sub: "content" },
    { x: 14, y: 196, title: "3D scene", sub: "R3F · Three.js" },
    { x: 334, y: 196, title: "interface", sub: "React · TS" },
  ];
  return (
    <svg
      viewBox="0 0 500 290"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="Architecture sketch: simulation formulas, learning content, the 3D scene and the interface are separate boxes, each connected to a central Zustand store"
    >
      <g {...stroke}>
        {boxes.map((b) => (
          <rect
            key={b.title}
            pathLength={1}
            x={b.x}
            y={b.y}
            width="152"
            height="80"
            rx="10"
          />
        ))}
        <circle
          pathLength={1}
          cx="250"
          cy="145"
          r="58"
          className="sb-fill-second"
        />
        <path
          pathLength={1}
          d="M166 70 L204 104 M334 70 L296 104 M166 220 L204 186 M334 220 L296 186"
        />
        <path
          pathLength={1}
          d="M192 104 L204 104 L202 92 M308 104 L296 104 L298 92 M192 186 L204 186 L202 198 M308 186 L296 186 L298 198"
        />
      </g>
      <text
        x="250"
        y="141"
        textAnchor="middle"
        className="sb-big"
        fontSize="22"
      >
        Zustand
      </text>
      <text x="250" y="164" textAnchor="middle" className="sb-big sb-big--sm">
        store
      </text>
      {boxes.map((b) => (
        <g key={b.title}>
          <text
            x={b.x + 76}
            y={b.y + 36}
            textAnchor="middle"
            className="sb-label-text"
          >
            {b.title}
          </text>
          <text
            x={b.x + 76}
            y={b.y + 60}
            textAnchor="middle"
            className="sb-note"
            fontSize="17"
          >
            {b.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Three storyboard panels: an action and its visible consequences. */
export function StoryPanel({ step }: { step: 1 | 2 | 3 }) {
  return (
    <svg viewBox="0 0 200 150" className="sb-ink sb-panel" aria-hidden="true">
      <g {...stroke}>
        <rect pathLength={1} x="4" y="4" width="192" height="142" rx="6" />
        {step === 1 && (
          <>
            <path pathLength={1} d="M30 80 L170 80" />
            <path
              pathLength={1}
              d="M30 80 L130 80"
              strokeWidth="7"
              className="sb-stroke-main"
            />
            <circle
              pathLength={1}
              cx="130"
              cy="80"
              r="11"
              className="sb-fill-main"
            />
            <path pathLength={1} d="M70 46 L120 46 M108 36 L122 46 L108 56" />
            <path
              pathLength={1}
              d="M40 112 L40 104 M100 112 L100 104 M160 112 L160 104"
              strokeWidth="2"
            />
          </>
        )}
        {step === 2 && (
          <>
            <path pathLength={1} d="M40 112 A60 60 0 0 1 160 112" />
            <path
              pathLength={1}
              d="M100 112 L146 70"
              strokeWidth="4"
              className="sb-stroke-hot"
            />
            <circle
              pathLength={1}
              cx="100"
              cy="112"
              r="6"
              className="sb-fill-hot"
            />
            <path
              pathLength={1}
              className="sb-fill-main"
              d="M38 22 L26 46 L36 46 L30 66 L48 38 L38 38 Z"
            />
          </>
        )}
        {step === 3 && (
          <>
            <RackDoodle x={30} y={28} lit={5} units={5} />
            <path
              pathLength={1}
              d="M98 98 q6 -8 0 -16 q-6 -8 0 -16 q6 -8 0 -16 M112 104 q6 -8 0 -16 q-6 -8 0 -16 q6 -8 0 -16"
              className="sb-stroke-hot"
            />
            <path
              pathLength={1}
              d="M150 40 L176 86 L124 86 Z"
              className="sb-fill-hot"
            />
            <path
              pathLength={1}
              d="M150 56 L150 70 M150 77 L150 78"
              strokeWidth="4"
            />
          </>
        )}
      </g>
    </svg>
  );
}
