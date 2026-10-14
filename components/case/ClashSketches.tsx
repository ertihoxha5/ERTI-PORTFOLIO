/**
 * Pencil drawings for the Clash of Errors notebook. Same conventions as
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

/** A coder's braces-shield and sword squaring up to a bug. */
export function DuelSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 480 300"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="A shield shaped like curly braces and a sword face a large cartoon bug, with VS between them"
    >
      <g {...stroke}>
        <path
          pathLength={1}
          d="M60 70 L160 70 L160 150 Q160 220 110 250 Q60 220 60 150 Z"
          className="sb-fill-gold"
        />
        <path
          pathLength={1}
          d="M98 110 Q86 110 86 122 L86 136 Q86 146 76 148 Q86 150 86 160 L86 174 Q86 186 98 186 M122 110 Q134 110 134 122 L134 136 Q134 146 144 148 Q134 150 134 160 L134 174 Q134 186 122 186"
        />
        <path
          pathLength={1}
          d="M180 230 L250 60 M236 66 L262 76 M206 170 L232 180"
        />
        <ellipse
          pathLength={1}
          cx="370"
          cy="170"
          rx="58"
          ry="70"
          className="sb-fill-hot"
        />
        <path pathLength={1} d="M370 100 L370 240" />
        <circle pathLength={1} cx="370" cy="92" r="26" />
        <path
          pathLength={1}
          d="M356 70 Q340 40 322 44 M384 70 Q400 40 418 44"
        />
        <path
          pathLength={1}
          d="M314 140 L284 124 M312 176 L280 176 M316 210 L288 230 M426 140 L456 124 M428 176 L460 176 M424 210 L452 230"
        />
        <circle pathLength={1} cx="360" cy="88" r="4" className="sb-fill-ink" />
        <circle pathLength={1} cx="380" cy="88" r="4" className="sb-fill-ink" />
      </g>
      <text x="262" y="160" className="sb-vs">
        vs
      </text>
      <g className="sb-note" fontSize="17" textAnchor="middle">
        <text x="110" y="284">
          your code
        </text>
        <text x="370" y="284">
          the bug
        </text>
      </g>
    </svg>
  );
}

/** Browser runs the tests in a worker with a timeout; the server grades answers. */
export function SandboxSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 600 260"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="In the browser, a Web Worker runs the player's code with a stopwatch timeout that cuts off an endless loop; on the server, bug and audit answers are graded and rewards are written once to a ledger"
    >
      <g {...stroke}>
        <rect pathLength={1} x="10" y="20" width="270" height="220" rx="12" />
        <path pathLength={1} d="M10 52 L280 52" />
        <rect
          pathLength={1}
          x="34"
          y="76"
          width="150"
          height="120"
          rx="10"
          className="sb-fill-gold-soft"
        />
        <path
          pathLength={1}
          d="M110 110 A26 26 0 1 1 84 136 M84 136 L74 126 M84 136 L94 126"
        />
        <circle pathLength={1} cx="230" cy="130" r="30" />
        <path
          pathLength={1}
          d="M230 130 L230 110 M230 130 L246 140 M222 94 L238 94 M230 94 L230 100"
        />
        <path
          pathLength={1}
          d="M186 104 L206 124 M206 104 L186 124"
          className="sb-stroke-hot"
          strokeWidth="4"
        />
        <rect pathLength={1} x="320" y="20" width="270" height="220" rx="12" />
        <path pathLength={1} d="M320 52 L590 52" />
        <rect pathLength={1} x="344" y="76" width="100" height="70" rx="8" />
        <path pathLength={1} d="M370 112 L388 128 L418 96" strokeWidth="4" />
        <rect
          pathLength={1}
          x="464"
          y="72"
          width="104"
          height="146"
          rx="4"
          className="sb-fill-paper"
        />
        <path
          pathLength={1}
          d="M476 98 L556 98 M476 122 L556 122 M476 146 L540 146"
          strokeWidth="2"
        />
        <path
          pathLength={1}
          d="M476 170 L540 170 M470 162 L548 178"
          className="sb-stroke-hot"
          strokeWidth="2"
        />
        <path
          pathLength={1}
          d="M284 130 Q300 118 316 130 M306 122 L316 130 L306 138"
        />
      </g>
      <g className="sb-label-text" fontSize="16">
        <text x="26" y="42">
          browser
        </text>
        <text x="336" y="42">
          server
        </text>
      </g>
      <g className="sb-note" fontSize="15" textAnchor="middle">
        <text x="109" y="220">
          Web Worker
        </text>
        <text x="230" y="186">
          timeout
        </text>
        <text x="394" y="170">
          graded here
        </text>
        <text x="516" y="236">
          reward ledger
        </text>
      </g>
    </svg>
  );
}

/** Third-person preview: a figure, its follow camera, a jump arc and a dodge. */
export function ThirdPersonSketch({ className }: Props) {
  return (
    <svg
      viewBox="0 0 560 260"
      className={`sb-ink ${className ?? ""}`}
      role="img"
      aria-label="A 3D third-person preview: a camera behind a character, a jump arc, dodge arrows and a wall the character collides with"
    >
      <g {...stroke}>
        <path pathLength={1} d="M20 230 L540 230" strokeWidth="2" />
        <path
          pathLength={1}
          d="M40 230 L130 180 M120 230 L190 190 M200 230 L250 196"
          strokeWidth="1.6"
        />
        <rect pathLength={1} x="40" y="70" width="60" height="40" rx="6" />
        <path pathLength={1} d="M100 82 L126 70 L126 110 L100 98" />
        <path
          pathLength={1}
          d="M130 100 Q180 120 228 150"
          strokeDasharray="6 8"
          strokeWidth="2"
        />
        <circle pathLength={1} cx="250" cy="150" r="14" />
        <path
          pathLength={1}
          d="M250 164 L250 200 M250 176 L232 192 M250 176 L268 192 M250 200 L236 228 M250 200 L264 228"
        />
        <path
          pathLength={1}
          d="M280 210 Q330 90 380 210"
          strokeDasharray="8 8"
        />
        <path pathLength={1} d="M370 200 L380 212 L388 198" />
        <path
          pathLength={1}
          d="M250 238 L210 248 M218 240 L208 248 L218 254 M250 238 L290 248 M282 240 L292 248 L282 254"
          strokeWidth="2"
        />
        <path
          pathLength={1}
          d="M460 230 L460 120 L520 100 L520 230"
          className="sb-fill-gold-soft"
        />
        <path
          pathLength={1}
          d="M436 150 L452 160 M432 170 L452 172 M436 192 L452 184"
          className="sb-stroke-hot"
          strokeWidth="2"
        />
      </g>
      <g className="sb-note" fontSize="16" textAnchor="middle">
        <text x="72" y="56">
          camera
        </text>
        <text x="330" y="80">
          jump
        </text>
        <text x="160" y="252">
          dodge
        </text>
        <text x="490" y="90">
          collision
        </text>
      </g>
    </svg>
  );
}
