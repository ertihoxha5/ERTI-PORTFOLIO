"use client";

import { useState } from "react";
import { RackDoodle } from "./DataCenterSketches";

/**
 * A pencil-and-paper toy of the simulator's core idea: rack utilization and
 * cooling pull temperature in opposite directions. The numbers come from a
 * deliberately tiny made-up model (linear, one rack), not from the
 * simulator itself — it only shows the relationship.
 */
export function RackSim() {
  const [load, setLoad] = useState(45);
  const [cooling, setCooling] = useState(60);
  const power = 2 + load * 0.08; // kW, idle → full
  const temp = 18 + load * 0.16 - (cooling - 50) * 0.12; // °C inlet
  const state = temp > 32 ? "critical" : temp > 27 ? "warning" : "normal";
  const lit = Math.round((load / 100) * 6);
  const level = Math.min(Math.max((temp - 14) / 26, 0.05), 1);

  return (
    <div className={`sb-sim is-${state}`}>
      <div className="sb-sim-drawing">
        <svg
          viewBox="0 0 250 200"
          className="sb-ink"
          role="img"
          aria-label={`Rack at ${load}% load, cooling at ${cooling}%: ${temp.toFixed(1)} °C, ${state}`}
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <RackDoodle x={20} y={20} lit={lit} units={6} />
            <path
              d="M92 140 q6 -8 0 -16 q-6 -8 0 -16 q6 -8 0 -16 M106 146 q6 -8 0 -16 q-6 -8 0 -16 q6 -8 0 -16"
              className="sb-stroke-hot sb-sim-heat"
              style={{ opacity: Math.max(0, (temp - 22) / 12) }}
            />
            <rect x="150" y="26" width="18" height="120" rx="9" />
            <rect
              x="153"
              y={29 + 114 * (1 - level)}
              width="12"
              height={114 * level}
              rx="6"
              className="sb-sim-mercury"
            />
            <circle cx="159" cy="160" r="16" className="sb-sim-bulb" />
            <g
              className="sb-sim-fan"
              style={
                {
                  "--spin": `${(2.6 - cooling / 50).toFixed(2)}s`,
                } as React.CSSProperties
              }
            >
              <circle cx="214" cy="60" r="24" />
              {[0, 120, 240].map((a) => (
                <ellipse
                  key={a}
                  cx="214"
                  cy="48"
                  rx="5"
                  ry="11"
                  transform={`rotate(${a} 214 60)`}
                />
              ))}
            </g>
          </g>
          <text
            x="214"
            y="104"
            textAnchor="middle"
            className="sb-note"
            fontSize="15"
          >
            cooling
          </text>
        </svg>
      </div>

      <div className="sb-sim-controls">
        <label>
          <span>
            rack utilization <b>{load}%</b>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={load}
            onChange={(e) => setLoad(Number(e.target.value))}
          />
        </label>
        <label>
          <span>
            cooling <b>{cooling}%</b>
          </span>
          <input
            type="range"
            min={20}
            max={100}
            value={cooling}
            onChange={(e) => setCooling(Number(e.target.value))}
          />
        </label>
        <dl className="sb-sim-readout" aria-live="polite">
          <div>
            <dt>power</dt>
            <dd>{power.toFixed(1)} kW</dd>
          </div>
          <div>
            <dt>inlet</dt>
            <dd>{temp.toFixed(1)} °C</dd>
          </div>
          <div>
            <dt>status</dt>
            <dd className="sb-sim-status">{state}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
