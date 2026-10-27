import React from "react";
import type { WorkshopSlug } from "../data/workshops";

/**
 * One illustration per workshop, drawn in the same line style.
 * Each one shows something from the workshop's actual Day 1 material:
 *  - Python: the grade-calculator starter data [87, 93, 76, 84, 91]
 *  - Algorithms: the two-pointer example from the slides (target 26)
 *  - Finance: about 20 trading days of closing prices with the average marked
 *  - Music: C4 → E4 → G4 → C5, the first tune from the Day 1 deck
 *  - Control: a PID step response settling on its target, next to a small round robot
 */

type Variant = "dark" | "light";

interface ArtProps {
  slug: WorkshopSlug;
  variant?: Variant;
  className?: string;
}

const palette = {
  dark: { fg: "#f5efe1", soft: "rgba(245,239,225,0.28)", accent: "#fcc001", ink: "#0b0b0c" },
  light: { fg: "#0b0b0c", soft: "rgba(11,11,12,0.22)", accent: "#fcc001", ink: "#0b0b0c" },
};

type Colors = typeof palette.dark;

export default function WorkshopArt({ slug, variant = "dark", className }: ArtProps) {
  const c = palette[variant];
  const Art = arts[slug];
  return (
    <svg
      viewBox="0 0 200 130"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Art c={c} />
    </svg>
  );
}

const mono = "'JetBrains Mono', ui-monospace, monospace";

function PythonArt({ c }: { c: Colors }) {
  const rows = [26, 50, 74];
  const lengths = [62, 46];
  const grades = [87, 93, 76, 84, 91];
  return (
    <g>
      {rows.map((y, i) => (
        <g key={y}>
          {[0, 7, 14].map((dx) => (
            <polyline key={dx} points={`${14 + dx},${y - 5} ${19 + dx},${y} ${14 + dx},${y + 5}`} stroke={c.accent} strokeWidth={2.4} />
          ))}
          {i < 2 ? (
            <rect x={42} y={y - 4.5} width={lengths[i]} height={9} rx={4.5} fill={c.fg} />
          ) : (
            <text x={42} y={y + 5} fontFamily={mono} fontSize={14} fontWeight={700} fill={c.accent}>
              86.2
            </text>
          )}
        </g>
      ))}
      <line x1={14} y1={98} x2={104} y2={98} stroke={c.soft} strokeWidth={2} strokeDasharray="2 6" />
      <line x1={120} y1={112} x2={190} y2={112} stroke={c.fg} strokeWidth={2.4} />
      {grades.map((g, i) => {
        const h = (g - 60) * 2.1;
        return (
          <rect
            key={i}
            x={124 + i * 13}
            y={112 - h}
            width={9}
            height={h}
            rx={2}
            fill={g === 93 ? c.accent : c.fg}
          />
        );
      })}
    </g>
  );
}

function AlgorithmsArt({ c }: { c: Colors }) {
  const values = [2, 7, 11, 15, 21];
  const x0 = 12;
  const w = 31;
  const gap = 5;
  const y = 44;
  return (
    <g>
      <path d={`M${x0 + 2 * (w + gap) + w / 2} ${y - 6} C ${x0 + 2 * (w + gap) + w / 2} ${y - 30}, ${x0 + 3 * (w + gap) + w / 2} ${y - 30}, ${x0 + 3 * (w + gap) + w / 2} ${y - 6}`} stroke={c.accent} strokeWidth={2.4} />
      <text x={x0 + 2.5 * (w + gap) + w / 2} y={y - 26} textAnchor="middle" fontFamily={mono} fontSize={12} fontWeight={700} fill={c.accent}>
        26
      </text>
      {values.map((v, i) => {
        const x = x0 + i * (w + gap);
        const hit = i === 2 || i === 3;
        return (
          <g key={v}>
            <rect x={x} y={y} width={w} height={w} rx={5} fill={hit ? c.accent : "none"} stroke={hit ? c.accent : c.fg} strokeWidth={2.4} />
            <text x={x + w / 2} y={y + w / 2 + 5} textAnchor="middle" fontFamily={mono} fontSize={14} fontWeight={700} fill={hit ? c.ink : c.fg}>
              {v}
            </text>
          </g>
        );
      })}
      {/* earlier pointer positions */}
      {[0, 1, 4].map((i) => (
        <circle key={i} cx={x0 + i * (w + gap) + w / 2} cy={y + w + 12} r={3} fill={c.soft} />
      ))}
      {[
        { i: 2, label: "L" },
        { i: 3, label: "R" },
      ].map(({ i, label }) => {
        const cx = x0 + i * (w + gap) + w / 2;
        return (
          <g key={label}>
            <path d={`M${cx} ${y + w + 6} l-6 9 h12 z`} fill={c.fg} />
            <text x={cx} y={y + w + 32} textAnchor="middle" fontFamily={mono} fontSize={13} fontWeight={700} fill={c.fg}>
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function FinanceArt({ c }: { c: Colors }) {
  const closes = [52, 55, 53, 58, 61, 59, 64, 62, 66, 70, 68, 65, 69, 73, 71, 76, 74, 78, 75, 80];
  const toY = (v: number) => 112 - (v - 45) * 2;
  const step = (186 - 28) / (closes.length - 1);
  const points = closes.map((v, i) => `${28 + i * step},${toY(v)}`).join(" ");
  const avg = closes.reduce((a, b) => a + b, 0) / closes.length;
  const lastX = 28 + (closes.length - 1) * step;
  return (
    <g>
      <polyline points="18,14 18,116 192,116" stroke={c.fg} strokeWidth={2.4} />
      <line x1={22} y1={toY(avg)} x2={190} y2={toY(avg)} stroke={c.accent} strokeWidth={2} strokeDasharray="5 5" />
      <polyline points={points} stroke={c.fg} strokeWidth={2.6} />
      <circle cx={28} cy={toY(52)} r={4.5} fill="none" stroke={c.fg} strokeWidth={2.2} />
      <circle cx={lastX} cy={toY(80)} r={5.5} fill={c.accent} />
      <text x={190} y={toY(avg) - 6} textAnchor="end" fontFamily={mono} fontSize={10} fontWeight={700} fill={c.accent}>
        avg
      </text>
    </g>
  );
}

function MusicArt({ c }: { c: Colors }) {
  const rows = 8;
  const rowH = 12.5;
  const top = 15;
  const notes = [
    { row: 0, x: 50 },
    { row: 2, x: 86 },
    { row: 4, x: 122 },
    { row: 7, x: 158 },
  ];
  const yFor = (row: number) => top + (rows - 1 - row) * rowH;
  return (
    <g>
      {Array.from({ length: rows }, (_, i) => (
        <rect key={i} x={12} y={top + i * rowH} width={28} height={rowH} fill="none" stroke={c.fg} strokeWidth={1.6} />
      ))}
      {[1, 2, 4, 5, 6].map((r) => (
        <rect key={r} x={12} y={yFor(r) + rowH * 0.62} width={17} height={rowH * 0.75} fill={c.fg} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={i} x1={44} y1={top + i * rowH} x2={190} y2={top + i * rowH} stroke={c.soft} strokeWidth={1.2} />
      ))}
      {[80, 116, 152].map((x) => (
        <line key={x} x1={x} y1={top} x2={x} y2={top + rows * rowH} stroke={c.soft} strokeWidth={1.2} strokeDasharray="2 4" />
      ))}
      {notes.map((n) => (
        <rect key={n.row} x={n.x} y={yFor(n.row) + 1.5} width={28} height={rowH - 3} rx={2.5} fill={c.accent} />
      ))}
      <polyline
        points={notes.map((n) => `${n.x + 14},${yFor(n.row) + rowH / 2}`).join(" ")}
        stroke={c.fg}
        strokeWidth={1.6}
        strokeDasharray="1 5"
      />
    </g>
  );
}

function ControlArt({ c }: { c: Colors }) {
  const target = 40;
  return (
    <g>
      <polyline points="14,12 14,116 132,116" stroke={c.fg} strokeWidth={2.4} />
      <line x1={18} y1={target} x2={190} y2={target} stroke={c.soft} strokeWidth={2} strokeDasharray="5 5" />
      <path
        d={`M16 114 C 34 112, 40 22, 62 24 S 84 52, 98 46 S 118 37, 134 40 S 170 ${target}, 190 ${target}`}
        stroke={c.accent}
        strokeWidth={3}
      />
      {/* Pololu-style round robot */}
      <g transform="translate(166 92)">
        <rect x={-21} y={-8} width={5} height={16} rx={1.5} fill={c.fg} />
        <rect x={16} y={-8} width={5} height={16} rx={1.5} fill={c.fg} />
        <circle r={16} stroke={c.fg} strokeWidth={2.4} />
        <path d="M-11 -11.5 A 16 16 0 0 1 11 -11.5" stroke={c.accent} strokeWidth={3} />
        {[-8, -4, 0, 4, 8].map((x) => (
          <circle key={x} cx={x} cy={-6} r={1.4} fill={c.fg} />
        ))}
      </g>
    </g>
  );
}

const arts: Record<WorkshopSlug, (p: { c: Colors }) => JSX.Element> = {
  "intro-to-python": PythonArt,
  "competitive-programming-algorithms": AlgorithmsArt,
  "finance-quantitative-computing": FinanceArt,
  "making-music-with-python": MusicArt,
  "intro-to-control-systems": ControlArt,
};
