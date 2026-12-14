/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import { meetings } from "../data/meetings";
import { site } from "../data/site";
import { findNextMeeting, formatMeetingDate } from "../lib/meetings";
import { useClubClock } from "../lib/useClubClock";
import { withBase } from "../lib/base";

/*
  The club's world, drawn by hand in SVG: a fjord at night under the northern lights, and a Viking
  longship (SBHS's mascot is a Viking) with the club's black-and-gold sail and crest.
  Pieces: HeroScene (homepage), MiniScene (inner page headers), Ship, WaveEdge (section edges), Shield.
  Motion: the aurora drifts, stars twinkle, the ship bobs and the waves roll; the layers shift a little
  with the mouse and the ship sails right as you scroll. All of it stops with reduced motion.
*/

const W = 1440;

/** A small seeded random generator, so the stars land in the same places on every render. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A filled wave band that is wider than the scene by one period each side, so it can roll and loop. */
function wave(baseY: number, amp: number, period: number, bottom: number, phase = 0) {
  const width = W + period * 2;
  let d = `M 0 ${bottom} L 0 ${baseY.toFixed(1)}`;
  for (let x = 0; x <= width; x += 12) {
    const y = baseY + Math.sin((x / period) * Math.PI * 2 + phase) * amp;
    d += ` L ${x} ${y.toFixed(1)}`;
  }
  return `${d} L ${width} ${bottom} Z`;
}

function crest(baseY: number, amp: number, period: number, phase = 0) {
  const width = W + period * 2;
  let d = "";
  for (let x = 0; x <= width; x += 12) {
    const y = baseY + Math.sin((x / period) * Math.PI * 2 + phase) * amp;
    d += `${x === 0 ? "M" : " L"} ${x} ${y.toFixed(1)}`;
  }
  return d;
}

const FAR =
  "M-140 540 L0 520 L80 455 L150 480 L250 360 L330 430 L410 395 L520 300 L610 410 L700 380 L780 440 L900 350 L990 420 L1080 390 L1170 300 L1260 400 L1350 360 L1440 420 L1580 440 L1580 640 L-140 640 Z";
const PEAKS: [number, number][] = [
  [250, 360],
  [520, 300],
  [900, 350],
  [1170, 300],
];
const MID_LEFT = "M-140 640 L-140 480 L0 470 L90 430 L170 480 L260 410 L360 500 L450 470 L560 570 L640 640 Z";
const MID_RIGHT = "M1580 640 L1580 430 L1440 440 L1360 470 L1290 430 L1200 520 L1120 640 Z";
const CLIFF_RIGHT = "M1580 640 L1580 486 L1440 486 C 1360 478, 1240 478, 1196 498 C 1160 516, 1140 580, 1120 640 Z";

const snowCap = ([x, y]: [number, number]) =>
  `M ${x - 30} ${y + 32} L ${x} ${y} L ${x + 32} ${y + 36} L ${x + 16} ${y + 30} L ${x + 5} ${y + 40} L ${x - 9} ${y + 28} Z`;

function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d={`M ${x} ${y - 34 * s} L ${x + 10 * s} ${y - 16 * s} L ${x + 6 * s} ${y - 16 * s} L ${x + 14 * s} ${y} L ${x - 14 * s} ${y} L ${x - 6 * s} ${y - 16 * s} L ${x - 10 * s} ${y - 16 * s} Z`}
      fill="#0a1230"
    />
  );
}

const SAIL = "M -112 -256 L 112 -256 C 128 -190, 128 -116, 108 -62 L -108 -62 C -128 -116, -128 -190, -112 -256 Z";
const SHIELD_COLORS = ["#fcc001", "#d4472f", "#2f8f9d", "#eef2f8", "#7b5ce0", "#2a9d6a", "#fcc001"];

function Helmet({ x }: { x: number }) {
  return (
    <g>
      <path d={`M ${x - 15} -66 C ${x - 26} -70, ${x - 29} -84, ${x - 22} -93`} stroke="#f3ead6" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d={`M ${x + 15} -66 C ${x + 26} -70, ${x + 29} -84, ${x + 22} -93`} stroke="#f3ead6" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d={`M ${x - 17} -48 A 17 19 0 0 1 ${x + 17} -48 Z`} fill="#a9b3c8" />
      <path d={`M ${x - 9} -60 A 9 9 0 0 1 ${x - 1} -64`} stroke="#e6ebf5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x={x - 18} y={-51} width={36} height={6} rx={2} fill="#7d879e" />
      <rect x={x - 2} y={-66} width={4} height={18} rx={2} fill="#7d879e" />
    </g>
  );
}

/** The longship. Its origin is the middle of the waterline. `mono` draws it as one colour (a silhouette). */
export function Ship({ id, mono, note, subnote }: { id: string; mono?: string; note?: string; subnote?: string }) {
  const wood = mono ?? `url(#${id}-wood)`;
  const gold = mono ?? "#fcc001";
  return (
    <g>
      {!mono ? (
        <defs>
          <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b07642" />
            <stop offset="1" stopColor="#6a3f22" />
          </linearGradient>
          <clipPath id={`${id}-sail`}>
            <path d={SAIL} />
          </clipPath>
        </defs>
      ) : null}
      {/* rigging */}
      <path d="M 0 -282 L 196 -40 M 0 -282 L -190 -40" stroke={mono ?? "#2a1a10"} strokeWidth="1.6" opacity={mono ? 1 : 0.55} />
      {/* mast, yard, sail */}
      <rect x={-6} y={-288} width={12} height={262} rx={3} fill={mono ?? "#5a3a22"} />
      <rect x={-124} y={-264} width={248} height={9} rx={4.5} fill={mono ?? "#6b4426"} />
      {mono ? (
        <path d={SAIL} fill={mono} />
      ) : (
        <g clipPath={`url(#${id}-sail)`}>
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={-128 + i * 32} y={-260} width={32} height={204} fill={i % 2 ? "#17171b" : "#fcc001"} />
          ))}
          <path d="M 40 -260 C 70 -190, 72 -120, 60 -56 L 130 -56 L 130 -260 Z" fill="#000" opacity="0.14" />
          <circle cx={0} cy={-158} r={50} fill="#17171b" stroke="#fcc001" strokeWidth="3" />
          <image href={withBase("/sbcsclub/logo-outline.png")} x={-42} y={-200} width={84} height={84} />
        </g>
      )}
      <path className="pennant" d="M 6 -288 L 54 -278 L 6 -266 Z" fill={mono ?? "#d4472f"} />
      {/* oars */}
      {[-130, -70, -10, 50, 110].map((x) => (
        <line key={x} x1={x} y1={-8} x2={x - 34} y2={46} stroke={mono ?? "#6b4426"} strokeWidth="4.5" strokeLinecap="round" />
      ))}
      {/* the crew, and someone has brought a laptop */}
      {!mono ? (
        <g>
          <Helmet x={-125} />
          <Helmet x={-25} />
          <Helmet x={100} />
          <ellipse cx={34} cy={-56} rx={26} ry={16} fill="#7ff0ff" opacity="0.28" />
          <rect x={22} y={-66} width={26} height={17} rx={2} fill="#14203f" stroke="#9af4ff" strokeWidth="2" />
          <path d="M 27 -61 h 8 M 27 -56 h 13" stroke="#9af4ff" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ) : null}
      {/* hull */}
      <path d="M -186 -30 L 186 -30 C 172 10, 120 34, 0 36 C -120 34, -172 10, -186 -30 Z" fill={wood} />
      {!mono ? (
        <g stroke="#5a341c" strokeWidth="2" fill="none" opacity="0.7">
          <path d="M -178 -14 C -140 16, 140 16, 178 -14" />
          <path d="M -164 2 C -120 26, 120 26, 164 2" />
        </g>
      ) : null}
      <rect x={-186} y={-34} width={372} height={7} rx={3.5} fill={mono ?? "#c98a4e"} />
      {/* the dragon prow and the curled stern, gold */}
      <path d="M 176 -30 C 204 -54, 208 -102, 192 -132 C 182 -152, 204 -170, 224 -162 C 242 -155, 242 -134, 226 -130" stroke={gold} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M 222 -164 L 236 -182 L 238 -160 Z" fill={gold} />
      {!mono ? <circle cx={222} cy={-148} r={3} fill="#17171b" /> : null}
      <path d="M -176 -30 C -202 -52, -206 -96, -192 -120 C -184 -134, -202 -148, -216 -140 C -228 -132, -222 -116, -208 -118" stroke={gold} strokeWidth="11" strokeLinecap="round" fill="none" />
      {/* shields along the rail */}
      {SHIELD_COLORS.map((c, i) => {
        const x = -150 + i * 50;
        return (
          <g key={x}>
            <circle cx={x} cy={-28} r={19} fill={mono ?? c} stroke={mono ?? "#3b2414"} strokeWidth="3.5" />
            {!mono ? (
              <>
                <path d={`M ${x} -45 L ${x} -11 M ${x - 17} -28 L ${x + 17} -28`} stroke="#3b2414" strokeWidth="2" opacity="0.45" />
                <circle cx={x} cy={-28} r={5.5} fill="#d8dce6" stroke="#3b2414" strokeWidth="1.5" />
              </>
            ) : null}
          </g>
        );
      })}
      {note ? (
        <g className="ship-note">
          <text x={150} y={-268} transform="rotate(-6 150 -268)">
            {note}
          </text>
          {subnote ? (
            <text className="ship-note__sub" x={196} y={-238} transform="rotate(-6 196 -238)">
              {subnote}
            </text>
          ) : null}
          <path d="M 190 -250 C 178 -226, 160 -212, 128 -200" stroke="#ffe08a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M 142 -210 L 126 -200 L 143 -194" stroke="#ffe08a" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
    </g>
  );
}

function Sky({ id, height, stars, seed = 7 }: { id: string; height: number; stars: number; seed?: number }) {
  const r = seeded(seed);
  const pts = Array.from({ length: stars }, () => ({
    x: r() * W,
    y: r() * height * 0.55,
    s: 0.6 + r() * 1.4,
    o: 0.35 + r() * 0.6,
    t: r() < 0.35,
    d: (r() * 4).toFixed(2),
  }));
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070f27" />
          <stop offset="0.45" stopColor="#15204f" />
          <stop offset="0.72" stopColor="#35306b" />
          <stop offset="1" stopColor="#7a497b" />
        </linearGradient>
        <linearGradient id={`${id}-aur1`} x1="0" x2="1">
          <stop offset="0" stopColor="#5ef2b0" stopOpacity="0" />
          <stop offset="0.3" stopColor="#5ef2b0" stopOpacity="0.95" />
          <stop offset="0.62" stopColor="#3fd0d4" stopOpacity="0.85" />
          <stop offset="1" stopColor="#9b7bff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-aur2`} x1="0" x2="1">
          <stop offset="0" stopColor="#9b7bff" stopOpacity="0" />
          <stop offset="0.4" stopColor="#b58cff" stopOpacity="0.8" />
          <stop offset="0.75" stopColor="#ff8fc8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff8fc8" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-blur`} x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
      </defs>
      <rect width={W} height={height} fill={`url(#${id}-sky)`} />
      <g className="px px-1">
        {pts.map((p, i) => (
          <circle
            key={i}
            className={p.t ? "twinkle" : undefined}
            style={p.t ? ({ animationDelay: `${p.d}s` } as React.CSSProperties) : undefined}
            cx={p.x.toFixed(1)}
            cy={p.y.toFixed(1)}
            r={p.s.toFixed(2)}
            fill="#fff"
            opacity={p.o.toFixed(2)}
          />
        ))}
      </g>
    </g>
  );
}

function Aurora({ id, y = 0 }: { id: string; y?: number }) {
  return (
    <g className="px px-2">
      <g transform={`translate(0 ${y})`} filter={`url(#${id}-blur)`}>
        <path className="aurora aurora--a" d="M -120 220 C 200 120, 430 310, 730 190 S 1210 90, 1580 210" stroke={`url(#${id}-aur1)`} strokeWidth="96" fill="none" opacity="0.6" />
        <path className="aurora aurora--b" d="M -120 120 C 260 50, 530 220, 830 110 S 1270 40, 1580 130" stroke={`url(#${id}-aur2)`} strokeWidth="60" fill="none" opacity="0.45" />
      </g>
    </g>
  );
}

function useParallax(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const set = (k: string, v: number) => el.style.setProperty(k, v.toFixed(3));
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        set("--mx", ((e.clientX - r.left) / r.width - 0.5) * 2);
        set("--my", ((e.clientY - r.top) / r.height - 0.5) * 2);
      });
    };
    const onScroll = () => {
      const h = el.offsetHeight || 1;
      set("--sy", Math.min(1, Math.max(0, window.scrollY / h)));
    };
    onScroll();
    el.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref]);
}

/** The homepage's scene. Pass the section it sits in, so the mouse anywhere over it moves the layers. */
/** What the crew says when you click the ship: plain, useful things, in order. */
function crewLines(nextMeeting: string | null) {
  return [
    nextMeeting ? `Next meeting: ${nextMeeting}` : "We meet on Tuesdays.",
    "Bring a charged laptop.",
    `Class code: ${site.classroom.code}`,
    "Pickup is around 4:00 PM.",
    "No experience needed to start.",
    "Five workshops this year.",
  ];
}

/** The </> constellation, star by star (viewBox units), and the lines that join them. */
const CONSTELLATION: [number, number][][] = [
  [
    [880, 115],
    [830, 170],
    [880, 225],
  ],
  [
    [915, 232],
    [955, 108],
  ],
  [
    [990, 115],
    [1040, 170],
    [990, 225],
  ],
];

/** The homepage's scene, in three layers: the sky, the WebGL aurora (passed in as `aurora`), then the land and sea. */
export function HeroScene({ host, aurora }: { host: React.RefObject<HTMLElement>; aurora?: React.ReactNode }) {
  useParallax(host);
  const id = "h";
  const [talk, setTalk] = useState<{ line: string; key: number } | null>(null);
  const [hop, setHop] = useState(0);
  const timer = useRef(0);
  const said = useRef(0);
  const clock = useClubClock();
  const next = clock ? findNextMeeting(meetings, clock) : null;
  const sayIt = () => {
    window.clearTimeout(timer.current);
    const lines = crewLines(next ? formatMeetingDate(next.meeting.date, "short") : null);
    const line = lines[said.current % lines.length] ?? "";
    said.current += 1;
    setHop((h) => h + 1);
    setTalk((t) => ({ line, key: (t?.key ?? 0) + 1 }));
    timer.current = window.setTimeout(() => setTalk(null), 3200);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const bubbleW = talk ? Math.max(170, talk.line.length * 12.5 + 44) : 0;

  return (
    <>
      <svg className="scene scene--sky" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="h-moon">
            <stop offset="0" stopColor="#fff3cf" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
          </radialGradient>
        </defs>
        <Sky id={id} height={820} stars={95} />
        <g className="px px-1">
          <circle cx={1210} cy={140} r={130} fill="url(#h-moon)" />
          <circle cx={1210} cy={140} r={44} fill="#fbf0cf" />
          <circle cx={1196} cy={128} r={8} fill="#efdfb4" />
          <circle cx={1224} cy={152} r={5} fill="#efdfb4" />
        </g>
        <g className="px px-1 constellation">
          {CONSTELLATION.map((pts, i) => (
            <path key={i} d={pts.map(([x, y], j) => `${j ? "L" : "M"} ${x} ${y}`).join(" ")} pathLength={1} className="constellation__line" style={{ animationDelay: `${1.4 + i * 0.35}s` } as React.CSSProperties} />
          ))}
          {CONSTELLATION.flat().map(([x, y], i) => (
            <g key={i} className="constellation__star" style={{ animationDelay: `${1.2 + i * 0.12}s` } as React.CSSProperties}>
              <circle cx={x} cy={y} r={8} fill="#fff" opacity="0.18" />
              <circle cx={x} cy={y} r={2.8} fill="#fff" />
            </g>
          ))}
        </g>
        <g className="aurora-svg">
          <Aurora id={id} />
        </g>
      </svg>
      {aurora}
      <svg className="scene scene--land" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="h-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#27468f" />
            <stop offset="1" stopColor="#0d2050" />
          </linearGradient>
          <linearGradient id="h-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#40458f" />
            <stop offset="1" stopColor="#262a63" />
          </linearGradient>
          <linearGradient id="h-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#262e6b" />
            <stop offset="1" stopColor="#151d4c" />
          </linearGradient>
        </defs>
        <g className="px px-3">
          <g className="land-in land-in--far">
            <path d={FAR} fill="url(#h-far)" />
            {PEAKS.map((p) => (
              <path key={p[0]} d={snowCap(p)} fill="#dfe6fb" opacity="0.9" />
            ))}
          </g>
        </g>
        <g className="px px-4">
          <g className="land-in land-in--mid">
            <path d={MID_LEFT} fill="url(#h-mid)" />
            <path d={MID_RIGHT} fill="url(#h-mid)" />
            <path d={CLIFF_RIGHT} fill="#0d1434" />
            {[1206, 1222, 1330, 1348, 1366].map((x, i) => (
              <Pine key={x} x={x} y={490 + (x < 1220 ? 4 : 0)} s={0.8 + (i % 3) * 0.15} />
            ))}
            {/* a longhouse on the cliff, its window lit */}
            <circle className="window-glow" cx={1268} cy={474} r={34} fill="#ffb347" opacity="0.18" />
            <rect x={1232} y={462} width={74} height={22} rx={2} fill="#3a2627" />
            <path d="M 1224 464 L 1269 438 L 1314 464 Z" fill="#5b3a2b" />
            <path d="M 1224 464 L 1214 454 M 1314 464 L 1324 454" stroke="#5b3a2b" strokeWidth="4" strokeLinecap="round" />
            <rect x={1263} y={469} width={12} height={15} rx={1} fill="#ffc35c" />
          </g>
        </g>
        <rect x={-140} y={600} width={W + 280} height={220} fill="url(#h-sea)" />
        <g className="px px-4 shimmer" opacity="0.5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={1180 - i * 6 + (i % 2) * 18} y={612 + i * 13} width={60 - i * 6} height={3} rx={1.5} fill="#fbf0cf" />
          ))}
        </g>
        <g className="birds px px-2" stroke="#d9e2ff" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M 1070 300 q 7 -7 14 0 q 7 -7 14 0" />
          <path d="M 1108 280 q 5 -5 10 0 q 5 -5 10 0" />
          <path d="M 1046 276 q 4 -4 8 0 q 4 -4 8 0" />
        </g>
        <g className="wave wave--back">
          <path d={wave(618, 6, 220, 820, 0.4)} fill="#2a4f9a" />
          <path d={crest(618, 6, 220, 0.4)} stroke="#7fa6ff" strokeWidth="2" fill="none" opacity="0.35" />
        </g>
        <g className="ship-pos">
          <g transform="translate(860 646)">
            <g className="sail-in">
              <g className={`ship-hop${hop ? " is-hop" : ""}`} key={hop}>
                <g className="ship-bob ship-click" onClick={sayIt}>
                  <Ship id={id} note="the CS Club crew" subnote="(click the ship!)" />
                </g>
              </g>
              {talk ? (
                <g className="splash" key={`s${talk.key}`}>
                  {[-150, -100, -40, 40, 100, 150].map((x, i) => (
                    <circle key={x} cx={x} cy={14} r={4 + (i % 3)} fill="#cfe0ff" style={{ "--dx": `${x * 0.25}px` } as React.CSSProperties} />
                  ))}
                </g>
              ) : null}
              {talk ? (
                <g className="bubble" key={`b${talk.key}`}>
                  <rect x={-bubbleW / 2} y={-368} width={bubbleW} height={56} rx={18} fill="#fff" />
                  <path d="M -14 -314 L 4 -290 L 14 -314 Z" fill="#fff" />
                  <text x={0} y={-332} textAnchor="middle">
                    {talk.line}
                  </text>
                </g>
              ) : null}
            </g>
          </g>
        </g>
        <g className="wave wave--mid">
          <path d={wave(664, 9, 260, 820, 1.2)} fill="#1d3f82" />
          <path d={crest(664, 9, 260, 1.2)} stroke="#9fc0ff" strokeWidth="2.5" fill="none" opacity="0.4" />
        </g>
        <g className="wave wave--front">
          <path d={wave(724, 12, 320, 820, 2.1)} fill="#13306a" />
          <path d={crest(724, 12, 320, 2.1)} stroke="#a9c6ff" strokeWidth="2.5" fill="none" opacity="0.35" />
        </g>
      </svg>
    </>
  );
}

/** A short version of the fjord for the top of inner pages, layered like the hero so the WebGL aurora sits behind the mountains. */
export function MiniScene({ host, aurora }: { host?: React.RefObject<HTMLElement>; aurora?: React.ReactNode }) {
  useParallax(host ?? { current: null });
  const id = "m";
  return (
    <>
      <svg className="scene scene--sky" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <Sky id={id} height={360} stars={60} seed={11} />
        <g className="aurora-svg">
          <Aurora id={id} y={-70} />
        </g>
      </svg>
      {aurora}
      <svg className="scene scene--land" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="m-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#40458f" />
            <stop offset="1" stopColor="#262a63" />
          </linearGradient>
        </defs>
        <g className="px px-3">
          <g transform="translate(0 -235)">
            <g className="land-in land-in--far">
              <path d={FAR} fill="url(#m-far)" />
              {PEAKS.map((p) => (
                <path key={p[0]} d={snowCap(p)} fill="#dfe6fb" opacity="0.85" />
              ))}
            </g>
          </g>
        </g>
        <g className="px px-4">
          <g transform="translate(0 -235)">
            <g className="land-in land-in--mid">
              <path d={MID_RIGHT} fill="#1b2457" />
            </g>
          </g>
        </g>
        <rect x={-140} y={296} width={W + 280} height={64} fill="#1d3f82" />
        <g className="px px-4">
          <g transform="translate(1110 304) scale(0.24)">
            <g className="ship-bob">
              <Ship id={id} mono="#0b1636" />
            </g>
          </g>
        </g>
        <g className="wave wave--mid">
          <path d={wave(312, 5, 260, 360, 0.8)} fill="#183775" />
        </g>
      </svg>
    </>
  );
}

/** A wavy edge where one section meets the next. */
const WAVE_PATH = "M0 34 C 180 8, 360 8, 540 30 S 900 56, 1080 30 S 1320 10, 1440 26 L1440 60 L0 60 Z";
/** The same curve as three cubic pieces (the S commands written out), so the ripple can sample it. */
type Pt = [number, number];
const WAVE_CURVE: [Pt, Pt, Pt, Pt][] = [
  [[0, 34], [180, 8], [360, 8], [540, 30]],
  [[540, 30], [720, 52], [900, 56], [1080, 30]],
  [[1080, 30], [1260, 4], [1320, 10], [1440, 26]],
];
const RIPPLE_POINTS = 73; // every 20 units across the 1440-wide wave

/** Reads a number from an array, 0 past either end. */
const at = (list: ArrayLike<number>, i: number) => list[i] ?? 0;

/** A point on a cubic Bézier at t. */
function bezier([a, b, c, d]: [Pt, Pt, Pt, Pt], t: number): Pt {
  const u = 1 - t;
  const w0 = u * u * u;
  const w1 = 3 * u * u * t;
  const w2 = 3 * u * t * t;
  const w3 = t * t * t;
  return [w0 * a[0] + w1 * b[0] + w2 * c[0] + w3 * d[0], w0 * a[1] + w1 * b[1] + w2 * c[1] + w3 * d[1]];
}

/** The wave's height at each ripple point, read off the curve. */
function waveHeights(): number[] {
  const pts: Pt[] = WAVE_CURVE.flatMap((piece) => Array.from({ length: 121 }, (_, i) => bezier(piece, i / 120)));
  return Array.from({ length: RIPPLE_POINTS }, (_, i) => {
    const x = (i * 1440) / (RIPPLE_POINTS - 1);
    const j = Math.max(1, pts.findIndex((p) => p[0] >= x));
    const [x0, y0] = pts[j - 1] ?? [0, 34];
    const [x1, y1] = pts[j] ?? [1440, 26];
    return x1 === x0 ? y1 : y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  });
}

/**
 * The wavy edge where one section meets the next. It's live water: moving the cursor across it pushes the
 * surface, the ripples travel along it and settle, and a click (or a tap) near it makes a splash. A small
 * spring simulation runs only while the water is moving; otherwise it's the plain curve.
 */
export function WaveEdge({ color, className = "" }: { color: string; className?: string }) {
  const svg = useRef<SVGSVGElement | null>(null);
  const path = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const el = svg.current;
    const shape = path.current;
    if (!el || !shape || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const base = waveHeights();
    const N = base.length;
    const step = 1440 / (N - 1);
    const d = new Float32Array(N); // how far each point sits below its resting height (viewBox units)
    const v = new Float32Array(N);
    const y = (i: number) => at(base, i) + at(d, i);
    let raf = 0;
    let visible = false;
    let lastX: number | null = null;
    let lastY: number | null = null;
    let last = 0;

    const render = () => {
      let out = `M0 ${y(0).toFixed(1)}`;
      for (let i = 1; i < N; i++) {
        const x0 = (i - 1) * step;
        out += ` Q${x0.toFixed(1)} ${y(i - 1).toFixed(1)} ${(x0 + step / 2).toFixed(1)} ${((y(i - 1) + y(i)) / 2).toFixed(1)}`;
      }
      out += ` L1440 ${y(N - 1).toFixed(1)} L1440 60 L0 60 Z`;
      shape.setAttribute("d", out);
    };
    const tick = (now: number) => {
      raf = 0;
      let energy = 0;
      // steps of 1/120 s, so the water moves at the same speed on every screen
      const steps = last ? Math.max(1, Math.min(6, Math.round((now - last) / (1000 / 120)))) : 2;
      last = now;
      for (let pass = 0; pass < steps; pass++) {
        for (let i = 0; i < N; i++) {
          const here = at(d, i);
          const left = i > 0 ? at(d, i - 1) : here;
          const right = i < N - 1 ? at(d, i + 1) : here;
          v[i] = (at(v, i) + 0.2 * (left + right - 2 * here) - 0.02 * here) * 0.945;
        }
        for (let i = 0; i < N; i++) {
          d[i] = Math.max(-11, Math.min(11, at(d, i) + at(v, i)));
          energy += Math.abs(at(d, i)) + Math.abs(at(v, i));
        }
      }
      if (energy < 0.4 * (steps / 2)) {
        last = 0;
        d.fill(0);
        v.fill(0);
        shape.setAttribute("d", WAVE_PATH);
        return;
      }
      render();
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    /** Pushes the water near a screen point (positive pushes it down), if the point is close enough. */
    const push = (clientX: number, clientY: number, amount: number, reach: number) => {
      const r = el.getBoundingClientRect();
      if (clientX < r.left || clientX > r.right) return;
      const i = Math.round(((clientX - r.left) / r.width) * (N - 1));
      const gap = Math.abs(clientY - (r.top + (y(i) / 60) * r.height));
      if (gap > reach) return;
      const f = 1 - gap / reach;
      for (let j = -3; j <= 3; j++) {
        if (i + j >= 0 && i + j < N) v[i + j] = at(v, i + j) + amount * f * Math.exp(-(j * j) / 3);
      }
      wake();
    };
    const onMove = (e: PointerEvent) => {
      const dx = lastX === null ? 0 : e.clientX - lastX;
      const dy = lastY === null ? 0 : e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!visible || e.pointerType !== "mouse") return;
      const amount = Math.max(-1.5, Math.min(1.5, dy * 0.08 + Math.min(Math.abs(dx), 40) * 0.018));
      if (Math.abs(amount) > 0.05) push(e.clientX, e.clientY, amount, 46);
    };
    const onDown = (e: PointerEvent) => {
      if (visible) push(e.clientX, e.clientY, 3.2, 70);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
    });
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <svg ref={svg} className={`wave-edge ${className}`} viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path ref={path} d={WAVE_PATH} style={{ fill: color }} />
    </svg>
  );
}

/** The join band's sunset: the sun on the horizon and the longship sailing off, in silhouette. */
export function SunsetScene() {
  return (
    <svg className="scene" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="j-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2c7a" />
          <stop offset="0.45" stopColor="#b2477e" />
          <stop offset="0.8" stopColor="#ff8a5c" />
          <stop offset="1" stopColor="#ffc56b" />
        </linearGradient>
        <linearGradient id="j-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a3a86" />
          <stop offset="1" stopColor="#2a1f5c" />
        </linearGradient>
      </defs>
      <rect width={W} height={420} fill="url(#j-sky)" />
      <circle cx={1060} cy={346} r={92} fill="#ffd27a" />
      <circle cx={1060} cy={346} r={130} fill="#ffd27a" opacity="0.25" />
      <path d="M0 346 L120 318 L210 334 L330 296 L420 330 L520 312 L600 346 Z" fill="#5a2f6e" opacity="0.8" />
      <path d="M1440 346 L1380 320 L1300 336 L1230 312 L1170 346 Z" fill="#5a2f6e" opacity="0.8" />
      <rect y={344} width={W} height={76} fill="url(#j-sea)" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={1010 + (i % 2) * 22 - i * 4} y={356 + i * 12} width={100 - i * 18} height={3} rx={1.5} fill="#ffd27a" opacity="0.55" />
      ))}
      <g className="sail-off">
        <g transform="translate(1010 352) scale(0.4)">
          <Ship id="j" mono="#2a1640" />
        </g>
      </g>
      <g className="wave wave--mid">
        <path d={wave(380, 5, 260, 420, 1)} fill="#251a52" />
      </g>
    </svg>
  );
}

/** A round Viking shield in a crew's colour, with the crew's main tool in the middle. */
export function Shield({ color, icon, size = 48 }: { color: string; icon?: { file: string; name: string }; size?: number }) {
  return (
    <span className="shield" style={{ "--c": color, "--s": `${size}px` } as React.CSSProperties} aria-hidden="true">
      {icon ? <img src={withBase(`/assets/icons/${icon.file}`)} alt="" width={size * 0.36} height={size * 0.36} /> : null}
    </span>
  );
}
