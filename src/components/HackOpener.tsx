import React, { useEffect, useRef, useState } from "react";
import { DaysUntil } from "./Meetings";
import { JoinButton } from "./Site";
import { formatMeetingDate } from "../lib/meetings";

/*
  The top of the hackathon page: one night in a longhouse, filmed by a camera that moves as you scroll.
  The stage pins and the camera never stops: a wide shot of the crew coding under the big screen, a push in
  to the screen (last year's tracks), a pan to the schedule board where a candle clock burns down through the
  day, a dolly to the prize chest and the food, then a pull back out of the door into the snow under the
  northern lights (HackSB 2027). The room is four flat layers at different depths (far wall, room, near
  props, foreground beams), so every move has real parallax; the outside is its own world with the room
  seen through the door.

  Sources: HackSB 2026 opening slides (rules, tracks, schedule, events, prizes), the day-before announcement
  (food, what to bring, no entry fee), the 2026–27 first-day slides ($1,000 in prizes) and the HackSB 2027
  planning doc (date; plans are labelled as plans).
*/

type Line = { t: string; c?: "k" | "s" | "m" | "g" | "big" };

interface Chapter {
  id: string;
  title: string;
  body: React.ReactNode;
  screen: Line[];
}

const DATE_2027 = "2027-04-03";

const CHAPTERS: Chapter[] = [
  {
    id: "what",
    title: "What’s a hackathon?",
    body: (
      <p>
        A one-day competition where you build something new with a team of up to four. Everything is made at the
        event, and at the end you show your project to the judges. All skill levels are welcome.
      </p>
    ),
    screen: [
      { t: "$ hacksb --about", c: "m" },
      { t: "build   one project, in one day" },
      { t: "team    up to 4 people" },
      { t: "rules   everything made at the event" },
      { t: "        no projects from before" },
      { t: "demo    show the judges what you built" },
      { t: "level   all skill levels welcome", c: "g" },
    ],
  },
  {
    id: "tracks",
    title: "Last year’s four tracks",
    body: (
      <>
        <p>Each team picked one. Two tracks asked teams to use AI in a meaningful way, and two were built without it.</p>
        <ul className="hk__tracks">
          <li>
            <b>Best Productivity App</b> <span>AI</span>
          </li>
          <li>
            <b>Best Sustainability App</b> <span>AI</span>
          </li>
          <li>
            <b>Most Engaging Game</b> <span>No AI</span>
          </li>
          <li>
            <b>Most Creative Data Analysis</b> <span>No AI</span>
          </li>
        </ul>
      </>
    ),
    screen: [
      { t: "String[] themes = {", c: "k" },
      { t: "  AI:  [\"Best Productivity App\",", c: "s" },
      { t: "        \"Best Sustainability App\"],", c: "s" },
      { t: "  !AI: [\"Most Engaging Game\",", c: "s" },
      { t: "        \"Most Creative Data Analysis\"]", c: "s" },
      { t: "};", c: "k" },
      { t: "// HackSB 2026, from the opening slides", c: "m" },
    ],
  },
  {
    id: "day",
    title: "A day at HackSB",
    body: (
      <p>
        HackSB 2026 ran on Saturday, March 21 in the cafeterias, the alcove and the library. Coding went from 9:15
        to 4:30, with workshops on SQL, AI agents and Python automation, a Girls Who Code escape room, chess, and
        spikeball, typing and gaming tournaments.
      </p>
    ),
    screen: [
      { t: "$ hacksb --schedule 2026-03-21", c: "m" },
      { t: "coding   9:15 to 4:30", c: "g" },
      { t: "rooms    Blue Cafe, Red Cafe, Alcove, Library" },
      { t: "talks    SQL, AI agents, Python automation" },
      { t: "games    escape room, chess, spikeball" },
      { t: "         typing and gaming tournaments" },
      { t: "food     breakfast, lunch, dinner", c: "g" },
    ],
  },
  {
    id: "prizes",
    title: "Prizes and food",
    body: (
      <p>
        About $1,000 in prizes last year. The winners of each track picked from gaming keyboards, headsets, power
        banks and backpacks. Breakfast, lunch and dinner were provided, and there was no entry fee.
      </p>
    ),
    screen: [
      { t: "$ hacksb --prizes", c: "m" },
      { t: "$1,000", c: "big" },
      { t: "in prizes last year", c: "m" },
      { t: "gaming keyboards   headsets" },
      { t: "power banks        backpacks" },
      { t: "breakfast, lunch, dinner provided", c: "g" },
    ],
  },
  {
    id: "next",
    title: "HackSB 2027",
    body: (
      <>
        <p>
          Saturday, April 3, 2027, at SBHS. We’re planning more workshops (including beginner-friendly ones),
          judges and guest speakers. The time and tracks will be posted here and in Google Classroom.
        </p>
        <p className="hk__count">
          <DaysUntil date={DATE_2027} />
        </p>
        <div className="hk__cta">
          <JoinButton />
          <a className="link" href="https://hacksb2026.devpost.com/" target="_blank" rel="noopener noreferrer">
            Last year’s projects on Devpost
          </a>
        </div>
      </>
    ),
    screen: [
      { t: "$ hacksb --next", c: "m" },
      { t: "HackSB 2027", c: "big" },
      { t: formatMeetingDate(DATE_2027), c: "g" },
      { t: "@ South Brunswick High School" },
      { t: "bring: laptop, charger, student ID", c: "m" },
    ],
  },
];

/** HackSB 2026's day, chalked on the board (opening slides). Each line is ticked off as the candle burns. */
const BOARD: [string, string][] = [
  ["8:30", "Check-in"],
  ["9:15", "Coding starts"],
  ["9:45", "SQL basics"],
  ["11:00", "Spikeball"],
  ["12:00", "Lunch, bake sale"],
  ["1:30", "Escape room, chess"],
  ["3:15", "Python automation"],
  ["4:30", "Coding ends, judging"],
  ["6:00", "Prizes"],
];

/* ------------------------------------------------------------------ the camera */

/** The room's layers, far to near, by distance from the camera (the crew's layer is 1). */
const DEPTHS = [1.5, 1, 0.78, 0.55];
const MID = { x: 800, y: 450 }; // the middle of every world (1600 x 900 units)
const DOOR = { x: 800, y: 610 }; // the middle of the longhouse door, outside

/** What each chapter looks at: a box in one layer's drawing, framed in the free part of the stage. */
const SHOTS: ({ layer: number; x: number; y: number; w: number; h: number } | null)[] = [
  null, // the whole hall
  { layer: 0, x: 800, y: 311, w: 610, h: 350 }, // the big screen
  { layer: 1, x: 318, y: 430, w: 440, h: 480 }, // the board and its candle
  { layer: 2, x: 1290, y: 700, w: 600, h: 390 }, // the chest and the food
  null, // outside (see the last move in the script)
];

type Cam = { x: number; y: number; dz: number; ax: number; ay: number };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
/** Eases between shots but never quite stops, so the camera is always moving while you scroll. */
const glide = (u: number) => u - (0.85 * Math.sin(2 * Math.PI * u)) / (2 * Math.PI);
const mixCam = (a: Cam, b: Cam, t: number): Cam => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  dz: mix(a.dz, b.dz, t),
  ax: mix(a.ax, b.ax, t),
  ay: mix(a.ay, b.ay, t),
});

/* ------------------------------------------------------------------ the drawings */

/** The far wall: planks, the big screen on its chains, two shields. */
function FarWall() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="hk-fw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120a09" />
          <stop offset="1" stopColor="#22130e" />
        </linearGradient>
        <radialGradient id="hk-fw-cool" cx="800" cy="320" r="560" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5aa9ff" stopOpacity="0.34" />
          <stop offset="0.45" stopColor="#3f7fd6" stopOpacity="0.1" />
          <stop offset="1" stopColor="#3f7fd6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-fw-warm" cx="420" cy="640" r="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff8a2a" stopOpacity="0.26" />
          <stop offset="1" stopColor="#ff8a2a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hk-fw-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb6ff" stopOpacity="0" />
          <stop offset="1" stopColor="#8fb6ff" stopOpacity="0.09" />
        </linearGradient>
        <radialGradient id="hk-shield-a" cx="0" cy="0" r="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7b2a20" />
          <stop offset="1" stopColor="#3e140f" />
        </radialGradient>
        <radialGradient id="hk-shield-b" cx="0" cy="0" r="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#24375f" />
          <stop offset="1" stopColor="#111a31" />
        </radialGradient>
      </defs>
      <rect x="100" y="-300" width="1400" height="960" fill="url(#hk-fw)" />
      {Array.from({ length: 32 }, (_, i) => (
        <g key={i}>
          <line x1={112 + i * 43} y1="-300" x2={112 + i * 43} y2="640" stroke="#000" strokeOpacity="0.4" strokeWidth="3" />
          <line x1={115 + i * 43} y1="-300" x2={115 + i * 43} y2="640" stroke="#ffcf9a" strokeOpacity="0.035" strokeWidth="2" />
        </g>
      ))}
      <rect x="100" y="-300" width="1400" height="960" fill="url(#hk-fw-cool)" />
      <rect x="100" y="-300" width="1400" height="960" fill="url(#hk-fw-warm)" />
      {/* the beam and chains the screen hangs from */}
      <rect x="420" y="112" width="760" height="22" fill="#0c0605" />
      <rect x="420" y="112" width="760" height="3" fill="#6b4a3a" opacity="0.5" />
      {[620, 980].map((x) => (
        <line key={x} x1={x} y1="134" x2={x} y2="156" stroke="#7c8aa3" strokeWidth="3" strokeDasharray="4 3" opacity="0.7" />
      ))}
      {/* the screen: its bloom on the wall, then the frame (the picture itself is HTML on top) */}
      <rect x="500" y="125" width="600" height="372" rx="40" fill="#6fc3ff" opacity="0.05" />
      <rect x="514" y="139" width="572" height="344" rx="24" fill="#6fc3ff" opacity="0.07" />
      <rect x="528" y="153" width="544" height="316" rx="9" fill="#04060c" />
      <rect x="540" y="165" width="520" height="292" rx="3" fill="#0a1230" />
      {/* shields, lit from the screen side */}
      {[
        { x: 372, fill: "url(#hk-shield-a)", dir: 1 },
        { x: 1228, fill: "url(#hk-shield-b)", dir: -1 },
      ].map((s) => (
        <g key={s.x} transform={`translate(${s.x} 330)`}>
          <circle r="56" fill={s.fill} />
          {s.dir > 0 ? (
            <path d="M0 -56 A56 56 0 0 1 56 0 H0 Z M0 56 A56 56 0 0 1 -56 0 H0 Z" fill="#c8913f" opacity="0.55" />
          ) : (
            <path d="M-6 -56 H6 V56 H-6 Z M-56 -6 H56 V6 H-56 Z" fill="#d9c9a8" opacity="0.4" />
          )}
          <circle r="56" fill="none" stroke="#2a1a12" strokeWidth="7" />
          <circle r="12" fill="#55606f" />
          <path d={s.dir > 0 ? "M20 -50 A54 54 0 0 1 52 18" : "M-20 -50 A54 54 0 0 0 -52 18"} stroke="#9fd8ff" strokeOpacity="0.45" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <rect x="100" y="420" width="1400" height="240" fill="url(#hk-fw-haze)" />
    </svg>
  );
}

/** One of the crew, seen from behind: a dark shape lit around its edges by the screen and the fire. */
function Figure({ id, x, y, children }: { id: string; x: number; y: number; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`hk-fig hk-fig--${id}`}>
        <defs>
          <g id={`hk-f-${id}`}>{children}</g>
        </defs>
        <use href={`#hk-f-${id}`} transform="translate(0 -3)" fill="#a9dcff" opacity="0.85" />
        <use href={`#hk-f-${id}`} transform="translate(-3 0)" fill="#ff9a4a" opacity="0.75" />
        <use href={`#hk-f-${id}`} fill="#0a0607" />
      </g>
    </g>
  );
}

/** The room: walls and roof in one-point perspective, the hearth, the schedule board, the table and crew. */
function Room() {
  // posts along the side walls, at depth t (0 = at the far wall)
  const post = (t: number, side: number) => {
    const x = 800 + side * (330 + 330 * t);
    const top = 140 - 220 * t;
    const bottom = 600 + 240 * t;
    const w = 15 * (1 + t);
    return { x, top, bottom, w };
  };
  const seams = [0.06, 0.14, 0.24, 0.36, 0.5, 0.66, 0.85, 1.08, 1.36, 1.7, 2.1, 2.6];
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="hk-wall-l" x1="470" y1="0" x2="-400" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2a1810" />
          <stop offset="1" stopColor="#0b0605" />
        </linearGradient>
        <linearGradient id="hk-wall-r" x1="1130" y1="0" x2="2000" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#24150f" />
          <stop offset="1" stopColor="#080404" />
        </linearGradient>
        <linearGradient id="hk-floor" x1="0" y1="600" x2="0" y2="1233" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1d120d" />
          <stop offset="1" stopColor="#070404" />
        </linearGradient>
        <linearGradient id="hk-roof" x1="0" y1="140" x2="0" y2="-500" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#170d0a" />
          <stop offset="1" stopColor="#050303" />
        </linearGradient>
        <radialGradient id="hk-firelight" cx="520" cy="700" r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff8a2a" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="#ff7a1f" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ff7a1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-pool" cx="820" cy="640" r="430" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 512) scale(1 0.2)">
          <stop offset="0" stopColor="#6fc3ff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#6fc3ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7cc8ff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#7cc8ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hk-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffe6a8" />
          <stop offset="0.35" stopColor="#ffb347" />
          <stop offset="0.75" stopColor="#ff6a1a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#c8321a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="hk-core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffcf7a" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#ff8a2a" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ff8a2a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hk-frame" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a2216" />
          <stop offset="1" stopColor="#8a5330" />
        </linearGradient>
        <clipPath id="hk-clip-l">
          <polygon points="470,140 -400,-440 -400,1233 470,600" />
        </clipPath>
      </defs>

      {/* roof */}
      <polygon points="470,140 800,40 800,-500 -400,-500 -400,-440" fill="url(#hk-roof)" />
      <polygon points="1130,140 800,40 800,-500 2000,-500 2000,-440" fill="url(#hk-roof)" />
      {[0.12, 0.3, 0.52, 0.8, 1.15].map((t) => (
        <g key={t} stroke="#2a1912" strokeWidth={8 * (1 + t)} strokeLinecap="round">
          <line x1="800" y1={40 - 320 * t} x2={470 - 330 * t} y2={140 - 220 * t} />
          <line x1="800" y1={40 - 320 * t} x2={1130 + 330 * t} y2={140 - 220 * t} />
        </g>
      ))}
      <line x1="800" y1="40" x2="800" y2="-500" stroke="#1d110c" strokeWidth="18" />

      {/* side walls, their plank seams and posts */}
      <polygon points="470,140 -400,-440 -400,1233 470,600" fill="url(#hk-wall-l)" />
      <polygon points="1130,140 2000,-440 2000,1233 1130,600" fill="url(#hk-wall-r)" />
      {seams.map((t) => (
        <g key={t} stroke="#000" strokeOpacity="0.45" strokeWidth={2 + t}>
          <line x1={470 - 330 * t} y1={140 - 220 * t} x2={470 - 330 * t} y2={600 + 240 * t} />
          <line x1={1130 + 330 * t} y1={140 - 220 * t} x2={1130 + 330 * t} y2={600 + 240 * t} />
        </g>
      ))}
      <rect x="-400" y="-500" width="900" height="1800" fill="url(#hk-firelight)" clipPath="url(#hk-clip-l)" />
      {/* shields along the walls, seen edge-on */}
      {[0.55, 1.25].map((t) => {
        const cy = (140 - 220 * t + 600 + 240 * t) / 2 - 30;
        return (
          <g key={t}>
            <ellipse cx={470 - 330 * t} cy={cy} rx={13 * (1 + t)} ry={34 * (1 + t)} fill="#4a1d16" stroke="#1a0f0a" strokeWidth={3 * (1 + t)} />
            <ellipse cx={470 - 330 * t + 2} cy={cy} rx={4 * (1 + t)} ry={6 * (1 + t)} fill="#8a6a4a" opacity="0.8" />
            <ellipse cx={1130 + 330 * t} cy={cy} rx={13 * (1 + t)} ry={34 * (1 + t)} fill="#1c2742" stroke="#120a08" strokeWidth={3 * (1 + t)} />
          </g>
        );
      })}
      {[0.35, 0.95, 1.8].flatMap((t) =>
        [-1, 1].map((side) => {
          const p = post(t, side);
          return (
            <g key={`${t}${side}`}>
              <rect x={p.x - p.w / 2} y={p.top} width={p.w} height={p.bottom - p.top} fill="#0d0706" />
              <rect x={side < 0 ? p.x + p.w / 2 - 3 : p.x - p.w / 2} y={p.top} width="3" height={p.bottom - p.top} fill={side < 0 ? "#ff9a4a" : "#9fd8ff"} opacity={side < 0 ? 0.5 : 0.22} />
            </g>
          );
        }),
      )}
      {/* a tie beam across the hall */}
      <rect x="300" y="-2" width="1000" height="22" fill="#100907" />
      <rect x="300" y="18" width="1000" height="2" fill="#ff9a4a" opacity="0.25" />

      {/* floor, with the screen's cold light and the fire's warm light on it */}
      <polygon points="470,600 1130,600 2000,1233 -400,1233" fill="url(#hk-floor)" />
      <rect x="300" y="560" width="1100" height="200" fill="url(#hk-pool)" />
      <rect x="-400" y="560" width="1400" height="700" fill="url(#hk-firelight)" opacity="0.9" />

      {/* the table beyond the crew, its top lit by their laptops */}
      <polygon points="560,520 1112,520 1120,541 552,541" fill="#2b1a12" />
      <polygon points="560,520 1112,520 1113,523 559,523" fill="#9fd8ff" opacity="0.25" />
      <rect x="552" y="541" width="568" height="16" fill="#140c09" />
      {[600, 1075].map((x) => (
        <rect key={x} x={x - 6} y="556" width="12" height="150" fill="#0e0807" />
      ))}
      {/* laptop lids (backs to us) and things on the table */}
      {[
        { x: 602, w: 64 },
        { x: 778, w: 70 },
        { x: 944, w: 64 },
      ].map((l) => (
        <g key={l.x}>
          <ellipse cx={l.x} cy="500" rx={l.w * 1.3} ry="44" fill="url(#hk-halo)" />
          <polygon points={`${l.x - l.w / 2},492 ${l.x + l.w / 2},492 ${l.x + l.w / 2 + 3},530 ${l.x - l.w / 2 - 3},530`} fill="#1b1d24" />
          <polygon points={`${l.x - l.w / 2},492 ${l.x + l.w / 2},492 ${l.x + l.w / 2},494 ${l.x - l.w / 2},494`} fill="#cfe9ff" opacity="0.7" />
          <circle cx={l.x} cy="510" r="4" fill="#5ef2b0" opacity="0.55" />
        </g>
      ))}
      <rect x="690" y="500" width="12" height="28" rx="3" fill="#5a7ea6" opacity="0.75" />
      <rect x="690" y="500" width="12" height="4" rx="2" fill="#cfe9ff" opacity="0.6" />
      <path d="M1010 503 h20 v22 a4 4 0 0 1 -4 4 h-12 a4 4 0 0 1 -4 -4 Z" fill="#3a2418" />
      <path d="M1030 508 q 10 0 10 8 q 0 8 -10 8" stroke="#3a2418" strokeWidth="4" fill="none" />

      {/* the bench */}
      <rect x="556" y="618" width="560" height="14" fill="#1e120c" />
      <rect x="556" y="618" width="560" height="2" fill="#ff9a4a" opacity="0.3" />
      {[580, 1090].map((x) => (
        <rect key={x} x={x - 7} y="630" width="14" height="90" fill="#0e0807" />
      ))}

      {/* the crew, from behind */}
      <Figure id="braid" x={640} y={622}>
        <ellipse cx="-2" cy="-176" rx="25" ry="29" />
        <path d="M-50 4 C -56 -36, -58 -84, -44 -106 C -34 -118, -18 -124, -10 -128 L 10 -128 C 22 -124, 40 -116, 48 -104 C 60 -82, 58 -36, 52 4 Z" />
        <path d="M-6 -160 C -14 -130, -4 -112, -10 -82 C -14 -62, -6 -48, -8 -34 L 4 -34 C 4 -48, -2 -62, 2 -82 C 8 -112, -2 -132, 6 -160 Z" />
      </Figure>
      <Figure id="hood" x={772} y={622}>
        <path d="M-34 -122 C -42 -168, -26 -206, 2 -208 C 30 -206, 42 -168, 34 -122 Z" />
        <path d="M-56 4 C -62 -40, -62 -86, -48 -108 C -36 -124, -18 -128, 0 -128 C 18 -128, 36 -124, 48 -108 C 62 -86, 62 -40, 56 4 Z" />
        <path d="M-50 -100 q 8 -10 16 0 q 8 -10 16 0 q 8 -10 16 0 q 8 -10 16 0 q 8 -10 16 0 q 8 -10 16 0 L 48 -86 L -50 -86 Z" />
      </Figure>
      <Figure id="stand" x={1092} y={742}>
        <ellipse cx="0" cy="-388" rx="26" ry="30" />
        <path d="M-58 -150 C -62 -210, -64 -280, -50 -320 C -40 -340, -20 -350, -10 -354 L 10 -354 C 22 -350, 40 -342, 50 -322 C 62 -290, 62 -220, 56 -150 C 50 -120, 40 -100, 34 0 L 12 0 L 4 -120 L -4 -120 L -12 0 L -34 0 C -40 -100, -52 -120, -58 -150 Z" />
        <path d="M-42 -330 C -66 -350, -82 -376, -94 -410 L -80 -416 C -70 -388, -54 -366, -28 -350 Z" />
        <path d="M-30 -350 C -34 -330, -20 -318, 0 -318 C 20 -318, 34 -330, 30 -350 L 26 -346 C 24 -334, 14 -326, 0 -326 C -14 -326, -24 -334, -26 -346 Z" />
      </Figure>
      <Figure id="knot" x={908} y={622}>
        <ellipse cx="2" cy="-174" rx="26" ry="29" />
        <circle cx="2" cy="-206" r="11" />
        <path d="M-56 4 C -62 -40, -62 -84, -50 -106 C -38 -122, -20 -126, -10 -128 L 12 -128 C 24 -126, 42 -122, 52 -106 C 64 -84, 62 -40, 56 4 Z" />
      </Figure>

      {/* the hearth */}
      <ellipse cx="520" cy="736" rx="96" ry="20" fill="#1a1010" />
      {[-80, -54, -26, 0, 26, 54, 80].map((dx, i) => (
        <ellipse key={dx} cx={520 + dx} cy={736 + (i % 2 ? 4 : -2)} rx="16" ry="10" fill="#3b302c" stroke="#120b09" strokeWidth="3" />
      ))}
      <circle cx="520" cy="690" r="90" fill="url(#hk-core)" className="hk-flicker" />
      <g className="hk-fire">
        <path d="M470 732 C 468 690, 492 672, 496 640 C 512 668, 520 690, 512 732 Z" fill="url(#hk-flame)" />
        <path d="M494 734 C 488 680, 512 650, 520 610 C 536 652, 556 682, 548 734 Z" fill="url(#hk-flame)" />
        <path d="M528 734 C 530 696, 556 680, 562 652 C 576 684, 578 708, 566 734 Z" fill="url(#hk-flame)" />
      </g>
      <rect x="474" y="724" width="92" height="12" rx="6" fill="#241612" transform="rotate(-8 520 730)" />
      <rect x="474" y="724" width="92" height="12" rx="6" fill="#2e1c15" transform="rotate(10 520 730)" />

      {/* the schedule board on its easel, lit by the fire */}
      <g>
        <path d="M188 840 L 238 560 M 412 840 L 362 560 M 300 560 L 300 846" stroke="#2a180f" strokeWidth="12" strokeLinecap="round" />
        <path d="M410 838 L 362 562" stroke="#ff9a4a" strokeWidth="3" opacity="0.45" />
        <rect x="146" y="236" width="308" height="338" rx="8" fill="url(#hk-frame)" />
        <rect x="160" y="250" width="280" height="310" rx="3" fill="#1c2423" />
        <rect x="160" y="250" width="280" height="310" rx="3" fill="url(#hk-firelight)" opacity="0.3" />
        <rect x="140" y="570" width="320" height="12" rx="4" fill="#5a3520" />
        <rect x="140" y="570" width="320" height="3" rx="2" fill="#ffb067" opacity="0.5" />
      </g>
    </svg>
  );
}

/** Near the camera on the right: the food table, the trophy and the open prize chest. */
function NearProps() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <radialGradient id="hk-loot" cx="0.5" cy="0.62" r="0.5">
          <stop offset="0" stopColor="#ffe08a" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#ffb02e" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffb02e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hk-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a5410" />
          <stop offset="0.45" stopColor="#ffd86b" />
          <stop offset="0.7" stopColor="#e0a526" />
          <stop offset="1" stopColor="#6b480c" />
        </linearGradient>
        <linearGradient id="hk-rgb" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff4f8b" />
          <stop offset="0.33" stopColor="#ffd25c" />
          <stop offset="0.66" stopColor="#5ef2b0" />
          <stop offset="1" stopColor="#6fa8ff" />
        </linearGradient>
        <linearGradient id="hk-lid" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6b4027" />
          <stop offset="1" stopColor="#2c180d" />
        </linearGradient>
        <linearGradient id="hk-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a3620" />
          <stop offset="1" stopColor="#2a170e" />
        </linearGradient>
      </defs>
      {/* the food table */}
      <polygon points="1070,620 1500,620 1520,644 1050,644" fill="#3a2316" />
      <polygon points="1070,620 1500,620 1501,623 1069,623" fill="#ffb067" opacity="0.35" />
      <rect x="1050" y="644" width="470" height="22" fill="#1a0f0a" />
      {[1080, 1490].map((x) => (
        <rect key={x} x={x - 9} y="664" width="18" height="230" fill="#120a07" />
      ))}
      <g transform="translate(64 0)">
      {/* pizza boxes, the top one open */}
      <rect x="1100" y="606" width="150" height="16" fill="#c9a277" />
      <rect x="1104" y="592" width="146" height="15" fill="#b8915f" />
      <polygon points="1100,594 1250,594 1240,520 1110,520" fill="#d8b58a" />
      <polygon points="1108,590 1242,590 1234,528 1116,528" fill="#e9cfa8" />
      <rect x="1100" y="590" width="150" height="6" fill="#a37a4a" />
      <ellipse cx="1175" cy="586" rx="56" ry="9" fill="#e0902e" />
      <ellipse cx="1175" cy="585" rx="50" ry="7" fill="#f2c05a" />
      {[-30, -8, 16, 34].map((dx) => (
        <circle key={dx} cx={1175 + dx} cy={584 + (dx % 3)} r="4" fill="#b33424" />
      ))}
      {/* a tankard and a water bottle */}
      <path d="M1268 574 h34 v42 a4 4 0 0 1 -4 4 h-26 a4 4 0 0 1 -4 -4 Z" fill="url(#hk-wood)" />
      <path d="M1302 582 q 14 0 14 14 q 0 14 -14 14" stroke="#4a2c1a" strokeWidth="6" fill="none" />
      <rect x="1266" y="584" width="38" height="4" fill="#8a8f99" opacity="0.7" />
      <rect x="1266" y="604" width="38" height="4" fill="#8a8f99" opacity="0.7" />
      <path className="hk-steam" d="M1278 566 q 8 -12 0 -24 q -8 -12 0 -24 M1292 566 q 8 -12 0 -24" stroke="#fff" strokeOpacity="0.35" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="1330" y="560" width="22" height="60" rx="6" fill="#3d6c9c" opacity="0.9" />
      <rect x="1334" y="552" width="14" height="10" rx="3" fill="#24374f" />
      <rect x="1333" y="566" width="4" height="48" rx="2" fill="#cfe9ff" opacity="0.5" />
      {/* the trophy */}
      <rect x="1386" y="604" width="64" height="18" rx="3" fill="#2a170e" />
      <rect x="1408" y="584" width="20" height="22" fill="url(#hk-gold)" />
      <path d="M1384 508 H1452 C 1452 552, 1438 584, 1418 584 C 1398 584, 1384 552, 1384 508 Z" fill="url(#hk-gold)" />
      <path d="M1386 516 q -24 0 -20 24 q 4 16 22 16 M1450 516 q 24 0 20 24 q -4 16 -22 16" stroke="#c48a1e" strokeWidth="7" fill="none" />
      <path d="M1398 518 C 1398 548, 1404 568, 1412 574" stroke="#fff6cf" strokeWidth="4" fill="none" opacity="0.6" strokeLinecap="round" />
      </g>
      {/* the prize chest, lid thrown back, glowing from inside */}
      <polygon points="1130,756 1366,756 1354,660 1142,660" fill="url(#hk-lid)" />
      {[1166, 1330].map((x) => (
        <polygon key={x} points={`${x - 8},756 ${x + 8},756 ${x + 7 + (x > 1248 ? -2 : 2)},660 ${x - 7 + (x > 1248 ? -2 : 2)},660`} fill="#5d626c" />
      ))}
      <polygon points="1142,660 1354,660 1355,668 1141,668" fill="#7d838f" />
      <polygon points="1140,756 1356,756 1352,736 1144,736" fill="#140b06" />
      <ellipse cx="1248" cy="742" rx="190" ry="120" fill="url(#hk-loot)" className="hk-loot" />
      <g className="hk-prizes">
        <g transform="rotate(-9 1210 740)">
          <rect x="1148" y="714" width="154" height="36" rx="6" fill="#2a2d38" />
          <rect x="1148" y="714" width="154" height="3" rx="1.5" fill="#ffe3a0" opacity="0.55" />
          <rect x="1148" y="747" width="154" height="5" rx="2" fill="url(#hk-rgb)" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={1156 + i * 11.8} y="721" width="8.5" height="8" rx="1.5" fill="#454a59" />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <rect key={i} x={1161 + i * 11.8} y="733" width="8.5" height="8" rx="1.5" fill="#454a59" />
          ))}
        </g>
        <path d="M1262 742 C 1262 684, 1338 684, 1338 742" stroke="#353a47" strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d="M1266 720 C 1270 694, 1330 694, 1334 720" stroke="#ffe3a0" strokeWidth="2" fill="none" opacity="0.45" />
        <rect x="1248" y="724" width="28" height="38" rx="11" fill="#2c303b" />
        <rect x="1324" y="724" width="28" height="38" rx="11" fill="#2c303b" />
        <rect x="1253" y="731" width="4" height="22" rx="2" fill="#5ef2b0" opacity="0.85" />
      </g>
      <rect x="1126" y="754" width="244" height="150" rx="6" fill="url(#hk-wood)" />
      {[790, 826, 862].map((y) => (
        <rect key={y} x="1126" y={y} width="244" height="2" fill="#000" opacity="0.3" />
      ))}
      {[1150, 1346].map((x) => (
        <rect key={x} x={x - 8} y="754" width="16" height="150" fill="#6e737d" opacity="0.85" />
      ))}
      <rect x="1126" y="812" width="244" height="12" fill="#6e737d" opacity="0.6" />
      <rect x="1235" y="798" width="26" height="32" rx="4" fill="#d6a63a" />
      <rect x="1245" y="808" width="6" height="12" rx="3" fill="#3a2410" />
      <rect x="1126" y="754" width="244" height="4" fill="#ffd25c" opacity="0.8" />
      {/* a power bank on the chest, a backpack leaning on it */}
      <rect x="1180" y="738" width="40" height="16" rx="4" fill="#2b2e38" transform="rotate(6 1200 746)" />
      <circle cx="1210" cy="747" r="2" fill="#5ef2b0" />
      <path d="M1378 902 C 1370 840, 1380 790, 1420 780 C 1462 772, 1478 820, 1474 902 Z" fill="#20304f" />
      <path d="M1392 902 C 1390 860, 1398 840, 1424 836 C 1450 834, 1460 860, 1458 902 Z" fill="#2c4170" />
      <path d="M1404 784 C 1406 762, 1440 762, 1442 784" stroke="#141d33" strokeWidth="7" fill="none" />
      <path d="M1384 860 C 1384 820, 1394 796, 1420 788" stroke="#9fd8ff" strokeOpacity="0.35" strokeWidth="3" fill="none" />
      {/* a barrel and firewood at the left */}
      <rect x="-70" y="700" width="170" height="230" rx="30" fill="#24150e" />
      <rect x="-70" y="740" width="170" height="12" fill="#55585f" opacity="0.6" />
      <rect x="-70" y="860" width="170" height="12" fill="#55585f" opacity="0.6" />
      <rect x="88" y="706" width="10" height="220" rx="5" fill="#ff9a4a" opacity="0.35" />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={130 + (i % 3) * 34} cy={890 - Math.floor(i / 3) * 30} rx="18" ry="15" fill="#4a2e1c" stroke="#1e110a" strokeWidth="4" />
      ))}
    </svg>
  );
}

/** Closest to the camera: the frame of the hall (dark posts, a beam) and a lantern. */
function Foreground() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <radialGradient id="hk-lantern" cx="1388" cy="214" r="190" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffc56b" stopOpacity="0.6" />
          <stop offset="0.3" stopColor="#ff9a3c" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hk-post" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#030202" />
          <stop offset="0.8" stopColor="#0b0605" />
          <stop offset="1" stopColor="#2a160c" />
        </linearGradient>
      </defs>
      <rect x="-240" y="-400" width="290" height="1700" fill="url(#hk-post)" />
      <rect x="1556" y="-400" width="300" height="1700" fill="#040202" />
      <rect x="-400" y="-120" width="2400" height="150" fill="#040202" />
      <rect x="-400" y="26" width="2400" height="4" fill="#ff9a4a" opacity="0.18" />
      <circle cx="1388" cy="214" r="190" fill="url(#hk-lantern)" />
      <line x1="1388" y1="30" x2="1388" y2="176" stroke="#0a0605" strokeWidth="4" />
      <path d="M1368 176 H1408 L1416 236 H1360 Z" fill="#1a0f0a" />
      <rect x="1373" y="186" width="30" height="42" rx="4" fill="#ffc56b" className="hk-flicker" />
      <path d="M1362 236 H1414 L1406 250 H1370 Z" fill="#0a0605" />
    </svg>
  );
}

/** Outside, far away: the sky and its stars (still; nothing in here animates, so it's drawn once). */
function OutsideSky() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="hk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#03061a" />
          <stop offset="0.55" stopColor="#0a1640" />
          <stop offset="1" stopColor="#1d2c68" />
        </linearGradient>
      </defs>
      <rect x="-400" y="-400" width="2400" height="1700" fill="url(#hk-sky)" />
      {Array.from({ length: 70 }, (_, i) => (
        <circle key={i} cx={-300 + ((i * 337) % 2200)} cy={-280 + ((i * 191) % 760)} r={i % 5 ? 1.3 : 2} fill="#fff" opacity={0.5 + (i % 3) * 0.2} />
      ))}
    </svg>
  );
}

/** The northern lights: their own element, so their slow sway runs on the GPU without redrawing the sky. */
function Aurora() {
  return (
    <div className="hk__aurora">
      <svg viewBox="-300 -200 2200 520" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="hk-aur-a" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#5ef2b0" stopOpacity="0" />
            <stop offset="0.12" stopColor="#5ef2b0" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#3fd6a0" stopOpacity="0.18" />
            <stop offset="1" stopColor="#9b7bff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hk-aur-b" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#9b7bff" stopOpacity="0" />
            <stop offset="0.15" stopColor="#9b7bff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#ff6fb5" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-300 300 C 100 140, 380 330, 720 210 S 1300 120, 1900 260 L 1900 -60 C 1300 -160, 900 -20, 640 -80 S 0 -60, -300 0 Z" fill="url(#hk-aur-a)" />
        <path d="M-300 210 C 200 80, 520 250, 860 140 S 1500 90, 1900 170 L 1900 -160 C 1400 -200, 900 -110, 600 -160 S 0 -150, -300 -90 Z" fill="url(#hk-aur-b)" />
      </svg>
    </div>
  );
}

/** Mountains on the horizon. */
function Mountains() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
      <polygon points="-400,640 -120,470 80,560 330,410 560,540 760,430 980,560 1220,420 1470,540 1700,450 2000,600 2000,1300 -400,1300" fill="#16224f" />
      <polygon points="330,410 300,438 340,446 362,430" fill="#c9d6ff" opacity="0.35" />
      <polygon points="1220,420 1196,442 1236,450 1252,436" fill="#c9d6ff" opacity="0.35" />
      <polygon points="-400,700 0,590 260,660 520,580 820,660 1120,590 1400,660 1700,600 2000,680 2000,1300 -400,1300" fill="#0f1838" />
    </svg>
  );
}

const PINE = "M0 -170 L 26 -110 L 14 -112 L 40 -58 L 22 -60 L 52 0 L -52 0 L -22 -60 L -40 -58 L -14 -112 L -26 -110 Z";

/** Outside: the snowy ground, trees, and the longhouse with its door open. */
function Outside() {
  const pines = [
    { x: 120, y: 690, s: 1.2 },
    { x: 260, y: 676, s: 0.9 },
    { x: 380, y: 668, s: 0.7 },
    { x: 1500, y: 686, s: 1.1 },
    { x: 1640, y: 700, s: 1.4 },
  ];
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="hk-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24346e" />
          <stop offset="1" stopColor="#0f1838" />
        </linearGradient>
        <linearGradient id="hk-spill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb867" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ffb867" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="hk-doorglow" cx="800" cy="610" r="240" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffb25c" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffb25c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hk-inside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#170c08" />
          <stop offset="1" stopColor="#3a1d0e" />
        </linearGradient>
        <radialGradient id="hk-inside-cool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#6fc3ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#6fc3ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-inside-warm" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff9a3c" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hk-gable" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140c0a" />
          <stop offset="1" stopColor="#24150f" />
        </linearGradient>
      </defs>
      <path d="M-400 660 C 200 640, 600 690, 900 680 S 1600 650, 2000 670 V 1300 H -400 Z" fill="url(#hk-snow)" />
      {pines.map((p, i) => (
        <path key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`} d={PINE} fill="#081026" />
      ))}
      {/* the longhouse: the long side running off to the right, the gable end facing us */}
      <polygon points="1040,600 1430,596 1430,628 1040,702" fill="#1a100c" />
      <rect x="1150" y="610" width="14" height="10" fill="#ffb25c" opacity="0.7" />
      <rect x="1290" y="606" width="12" height="9" fill="#ffb25c" opacity="0.6" />
      <polygon points="800,330 1330,452 1452,566 1062,574" fill="#2a2a3a" />
      <polygon points="800,330 1330,452 1338,462 806,342" fill="#dfe8ff" opacity="0.8" />
      <path d="M1062 574 L 1452 566" stroke="#e9f0ff" strokeWidth="6" opacity="0.6" />
      <rect x="560" y="560" width="480" height="142" fill="url(#hk-gable)" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={580 + i * 40} y1="560" x2={580 + i * 40} y2="702" stroke="#000" strokeOpacity="0.45" strokeWidth="3" />
      ))}
      <path d="M540 576 C 640 520, 740 420, 800 330 C 860 420, 960 520, 1060 576 L 1040 590 C 950 540, 860 460, 800 372 C 740 460, 650 540, 560 590 Z" fill="#33333f" />
      <path d="M540 576 C 640 520, 740 420, 800 330 C 860 420, 960 520, 1060 576" stroke="#e9f0ff" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M560 590 C 650 540, 740 460, 800 372 C 860 460, 950 540, 1040 590 L 1040 560 L 560 560 Z" fill="url(#hk-gable)" />
      {/* crossed carved boards at the peak */}
      <path d="M770 372 L 832 300 C 846 286, 864 292, 856 306 C 850 314, 840 310, 842 302" stroke="#1d120c" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M830 372 L 768 300 C 754 286, 736 292, 744 306 C 750 314, 760 310, 758 302" stroke="#1d120c" strokeWidth="10" fill="none" strokeLinecap="round" />
      {/* light from the door, on the wall and the snow; footprints to the door */}
      <rect x="500" y="400" width="600" height="420" fill="url(#hk-doorglow)" />
      <polygon points="740,702 860,702 1030,900 570,900" fill="url(#hk-spill)" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={772 + (i % 2) * 22 - i * 34} cy={730 + i * 26} rx={6 + i} ry={3 + i * 0.5} fill="#0b1330" opacity="0.6" />
      ))}
      {/* through the open door: the hall inside, small (the big screen, the crew, the fire) */}
      <rect x="740" y="520" width="120" height="180" fill="url(#hk-inside)" />
      <ellipse cx="800" cy="584" rx="64" ry="30" fill="url(#hk-inside-cool)" />
      <circle cx="752" cy="676" r="46" fill="url(#hk-inside-warm)" />
      <rect x="762" y="534" width="76" height="46" rx="2" fill="#6fc3ff" opacity="0.25" />
      <rect x="765" y="537" width="70" height="40" fill="#0a1230" />
      {[
        [770, 543, 26, "#8590ad"],
        [770, 549, 48, "#dfe6f5"],
        [770, 555, 40, "#dfe6f5"],
        [770, 561, 52, "#dfe6f5"],
        [770, 567, 36, "#5ef2b0"],
      ].map(([x, y, w, c]) => (
        <rect key={String(y)} x={Number(x)} y={Number(y)} width={Number(w)} height="2" fill={String(c)} opacity="0.75" />
      ))}
      <rect x="744" y="612" width="112" height="5" fill="#2b1a12" />
      {[772, 791, 810].map((x) => (
        <g key={x} fill="#0a0607">
          <circle cx={x} cy={600} r={5.5} />
          <path d={`M${x - 10} 640 C ${x - 11} 622, ${x - 9} 610, ${x} 608 C ${x + 9} 610, ${x + 11} 622, ${x + 10} 640 Z`} />
        </g>
      ))}
      <g fill="#0a0607">
        <circle cx="834" cy="588" r="5.5" />
        <path d="M826 650 C 824 620, 826 600, 834 596 C 842 600, 844 620, 842 650 Z" />
        <path d="M828 600 L 820 584 L 823 582 L 831 597 Z" />
      </g>
      <path d="M752 690 C 748 676, 752 668, 756 660 C 760 670, 764 678, 760 690 Z" fill="#ffb347" opacity="0.9" />
      <rect x="740" y="690" width="120" height="10" fill="#1d0f08" />
      <g transform="translate(944 640)">
        <rect x="-4" y="0" width="8" height="66" fill="#1d120c" />
        <rect x="-58" y="-34" width="116" height="40" rx="4" fill="#3a2216" />
        <rect x="-58" y="-34" width="116" height="3" fill="#ffb067" opacity="0.5" />
      </g>
    </svg>
  );
}

/** Outside, in front of everything: the door frame, snowdrifts, two near pines. */
function OutsideNear() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
      <rect x="726" y="512" width="16" height="192" fill="#1a0f0a" />
      <rect x="858" y="512" width="16" height="192" fill="#1a0f0a" />
      <rect x="740" y="512" width="3" height="190" fill="#ffb25c" opacity="0.55" />
      <rect x="857" y="512" width="3" height="190" fill="#ffb25c" opacity="0.55" />
      <rect x="716" y="500" width="168" height="22" rx="3" fill="#24150e" />
      <path d="M730 511 h140" stroke="#5a3a24" strokeWidth="3" strokeDasharray="10 6" />
      <rect x="732" y="698" width="136" height="8" fill="#140c09" />
      <path d="M-400 860 C 0 820, 300 880, 600 860 S 1200 820, 2000 870 V 1300 H -400 Z" fill="#0b1433" />
      <path d="M-400 860 C 0 820, 300 880, 600 860 S 1200 820, 2000 870" stroke="#3b4e8f" strokeWidth="4" fill="none" opacity="0.6" />
      <path transform="translate(-30 900) scale(2.3)" d={PINE} fill="#040817" />
      <path transform="translate(1660 910) scale(2.6)" d={PINE} fill="#040817" />
    </svg>
  );
}

/* ------------------------------------------------------------------ the HTML parts of the drawings */

function Screen({ chapter }: { chapter: Chapter }) {
  return (
    <div className="hk__screen">
      <div className="hk__bar">
        <i />
        <i />
        <i />
        <span>hacksb ~ {chapter.id}</span>
      </div>
      <div className="hk__term" key={chapter.id}>
        {chapter.screen.map((l, i) => (
          <span key={i} className={`hk__line${l.c ? ` tl-${l.c}` : ""}`} style={{ "--n": i } as React.CSSProperties}>
            {l.t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Board() {
  return (
    <div className="hk__board">
      <p className="hk__board-head">Sat, March 21</p>
      <ol>
        {BOARD.map(([time, what], i) => (
          <li key={time + what} style={{ "--i": i } as React.CSSProperties}>
            <span>{time}</span> {what}
          </li>
        ))}
      </ol>
      <div className="hk__candle">
        <i className="hk__wax" />
        <i className="hk__flame" />
      </div>
    </div>
  );
}

/** Embers off the fire, dust in the screen's light, snow outside: small HTML dots so they stay cheap. */
function Specks({ kind, n }: { kind: "ember" | "dust" | "snow"; n: number }) {
  return (
    <div className={`hk__specks hk__specks--${kind}`}>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ "--i": i, "--x": ((i * 37) % 100) / 100, "--y": ((i * 61) % 100) / 100 } as React.CSSProperties} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ the section */

export default function HackOpener() {
  const root = useRef<HTMLElement | null>(null);
  const stage = useRef<HTMLDivElement | null>(null);
  const [ch, setCh] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    const all = <T extends HTMLElement>(s: string) => Array.from(st.querySelectorAll<T>(s));
    const roomLayers = all<HTMLDivElement>(".hk__room > .hk__layer");
    const inside = st.querySelector<HTMLDivElement>(".hk__room");
    const outside = st.querySelector<HTMLDivElement>(".hk__out");
    const texts = all<HTMLLIElement>(".hk__chapter");
    const N = CHAPTERS.length;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let shown = -1;
    let moving = 0;

    const update = () => {
      raf = 0;
      const W = st.clientWidth;
      const Hh = st.clientHeight;
      const s0 = Math.max(W / 1600, Hh / 900);
      const narrow = W < 760 || W / Hh < 0.9;
      const r = el.getBoundingClientRect();
      const pin = parseFloat(getComputedStyle(st).top) || 0;
      const run = Math.max(1, el.offsetHeight - Hh);
      const p = clamp((pin - r.top) / run, 0, 1);

      // the free part of the stage, beside (or above) the words
      const area = narrow ? { x0: 0.04, x1: 0.96, y0: 0.03, y1: 0.5 } : { x0: 0.42, x1: 0.97, y0: 0.08, y1: 0.94 };
      const wide: Cam = { x: MID.x, y: narrow ? 380 : MID.y, dz: narrow ? -0.2 : 0, ax: narrow ? 0.5 : 0.6, ay: narrow ? 0.3 : 0.5 };
      // the last move backs the camera out of the hall a little further than the wide shot
      const back: Cam = { x: MID.x, y: MID.y, dz: narrow ? -0.32 : -0.16, ax: 0.5, ay: 0.5 };
      const camFor = (i: number): Cam => {
        const s = SHOTS[i];
        if (!s) return i === 0 ? wide : back;
        const d = DEPTHS[s.layer] ?? 1;
        const z = clamp(Math.min(((area.x1 - area.x0) * W) / (s.w * s0), ((area.y1 - area.y0) * Hh) / (s.h * s0)), 0.7, 3);
        return {
          x: MID.x + (s.x - MID.x) * d,
          y: MID.y + (s.y - MID.y) * d,
          dz: d * (1 - 1 / z),
          ax: (area.x0 + area.x1) / 2,
          ay: (area.y0 + area.y1) / 2,
        };
      };

      // where the camera is: a keyframe at each chapter's middle, gliding between them
      const at = clamp(p * N - 0.5, 0, N - 1);
      let i = Math.min(N - 2, Math.floor(at));
      let u = at - i;
      if (still.matches) {
        // reduced motion: cut from shot to shot instead of moving
        i = Math.min(N - 2, Math.round(at));
        u = Math.round(at) > i ? 1 : 0;
      }
      let cam: Cam;
      let fade = 0; // the hall fading out, 0 to 1
      let out01 = 0; // the outside's own camera move, 0 to 1
      // the foreground beams only frame the wide shot; they're gone once the camera sets off
      const fore = i === 0 ? 1 - smooth(clamp(u / 0.6, 0, 1)) : 0;
      if (i < N - 2) {
        cam = mixCam(camFor(i), camFor(i + 1), glide(u));
      } else {
        // the last move: the camera keeps backing out of the hall while it dissolves into the night outside,
        // where a second camera drifts back from the longhouse door. Only transforms and opacity change.
        cam = mixCam(camFor(i), back, smooth(clamp(u / 0.8, 0, 1)));
        fade = still.matches ? u : smooth(clamp((u - 0.4) / 0.4, 0, 1));
        out01 = still.matches ? u : smooth(clamp((u - 0.3) / 0.7, 0, 1));
      }

      // the room's layers
      const C = { x: W / 2, y: Hh / 2 };
      roomLayers.forEach((layer, n) => {
        const d = DEPTHS[n] ?? 1;
        const gap = d - cam.dz;
        if (gap < 0.06) {
          layer.style.visibility = "hidden";
          return;
        }
        const k = d / gap;
        const tx = cam.ax * W - C.x + ((MID.x - cam.x) * s0) / gap;
        const ty = cam.ay * Hh - C.y + ((MID.y - cam.y) * s0) / gap;
        layer.style.visibility = "";
        layer.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${k.toFixed(4)})`;
        // layers that rush past the camera fade on the way
        // (the props layer is a subject itself, so it only fades once well past its own close-up)
        const last = n === roomLayers.length - 1;
        const o = d >= 1 ? 1 : last ? clamp((1.9 - k) / 0.6, 0, 1) * fore : clamp((2.9 - k) / 0.5, 0, 1);
        layer.style.opacity = o < 1 ? o.toFixed(3) : "";
        if (o === 0) layer.style.visibility = "hidden";
      });

      // outside: drifting back from the door to the whole longhouse (at most 1.45x, so it's cheap to draw)
      const showOut = out01 > 0.001 || fade > 0;
      if (outside) {
        outside.style.visibility = showOut ? "visible" : "hidden";
        if (showOut) {
          const Ze = mix(1.45, narrow ? 0.72 : 1, out01);
          const Xe = { x: mix(DOOR.x, 800, out01), y: mix(DOOR.y, 520, out01) };
          const Ae = { x: mix(0.5, narrow ? 0.5 : 0.64, out01) * W, y: mix(0.5, narrow ? 0.3 : 0.5, out01) * Hh };
          const tx = Ae.x - C.x + (MID.x - Xe.x) * s0 * Ze;
          const ty = Ae.y - C.y + (MID.y - Xe.y) * s0 * Ze;
          outside.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${Ze.toFixed(4)})`;
        }
      }
      if (inside) {
        inside.style.opacity = fade > 0 ? (1 - fade).toFixed(3) : "";
        inside.style.visibility = fade >= 1 ? "hidden" : "";
      }

      // the words: each chapter rises through while its part of the scroll goes by
      texts.forEach((t, n) => {
        const dist = p * N - n - 0.5;
        const held = (n === 0 && dist < 0) || (n === N - 1 && dist > 0);
        const o = held ? 1 : still.matches ? (Math.abs(dist) < 0.5 ? 1 : 0) : clamp((0.5 - Math.abs(dist)) / 0.17, 0, 1);
        t.style.opacity = String(o);
        t.style.setProperty("translate", still.matches || held ? "" : `0 ${(-dist * 70).toFixed(1)}px`);
        t.style.visibility = o > 0 ? "" : "hidden";
      });

      // story beats: the board's day ticks off, the chest lights up
      el.style.setProperty("--day", clamp((p - 0.37) / 0.24, 0, 1).toFixed(3));
      el.style.setProperty("--loot", clamp((p - 0.6) / 0.12, 0, 1).toFixed(3));

      const now = Math.min(N - 1, Math.floor(p * N));
      if (now !== shown) {
        shown = now;
        setCh(now);
      }
      // while the camera moves, the layers are kept as textures; once it stops, they're redrawn sharp
      st.classList.add("is-moving");
      window.clearTimeout(moving);
      moving = window.setTimeout(() => st.classList.remove("is-moving"), 180);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    setLive(true);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    still.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(moving);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      still.removeEventListener("change", onScroll);
    };
  }, []);

  /** Jumps the page to a chapter's shot (the dots). */
  const goTo = (i: number) => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - st.clientHeight;
    const pin = parseFloat(getComputedStyle(st).top) || 0;
    window.scrollTo({ top: top - pin + ((i + 0.5) / CHAPTERS.length) * run, behavior: "smooth" });
  };

  const current = CHAPTERS[ch] ?? CHAPTERS[0];

  return (
    <section ref={root} className={`hk${live ? " is-live" : ""}`} data-ch={current?.id} aria-labelledby="hk-h" style={{ "--chapters": CHAPTERS.length } as React.CSSProperties}>
      <h2 id="hk-h" className="sr-only">
        HackSB, the CS Club hackathon
      </h2>
      <div className="hk__stage" ref={stage}>
        <div className="hk__film" aria-hidden="true">
          <div className="hk__layer hk__out">
            <div className="hk__world">
              <OutsideSky />
              <Aurora />
              <Mountains />
              <Outside />
              <span className="hk__sign">HackSB</span>
              <div className="hk__smoke">
                <i />
                <i />
                <i />
              </div>
              <OutsideNear />
              <Specks kind="snow" n={40} />
            </div>
          </div>
          <div className="hk__room">
            <div className="hk__layer">
              <div className="hk__world">
                <FarWall />
                {current ? <Screen chapter={current} /> : null}
                <Specks kind="dust" n={16} />
              </div>
            </div>
            <div className="hk__layer">
              <div className="hk__world">
                <Room />
                <Board />
                <Specks kind="ember" n={14} />
              </div>
            </div>
            <div className="hk__layer">
              <div className="hk__world">
                <NearProps />
              </div>
            </div>
            <div className="hk__layer">
              <div className="hk__world">
                <Foreground />
              </div>
            </div>
          </div>
          <div className="hk__grade" />
        </div>

        <div className="wrap hk__words">
          <ol className="hk__chapters">
            {CHAPTERS.map((c, i) => (
              <li key={c.id} className="hk__chapter" aria-current={live && i === ch ? "step" : undefined}>
                <span className="hk__step" aria-hidden="true">
                  {i + 1} / {CHAPTERS.length}
                </span>
                <h3>{c.title}</h3>
                {c.body}
              </li>
            ))}
          </ol>
        </div>
        <div className="hk__dots" role="group" aria-label="Chapters">
          {CHAPTERS.map((c, i) => (
            <button key={c.id} type="button" className={i === ch ? "is-on" : ""} onClick={() => goTo(i)} aria-label={`Go to: ${c.title}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
