import React, { useEffect, useRef, useState } from "react";
import { DaysUntil } from "./Meetings";
import { JoinButton } from "./Site";
import { formatMeetingDate } from "../lib/meetings";

/*
  The top of the hackathon page: a longhouse where a Viking crew codes on laptops under a big wall screen.
  On wide screens the scene pins while you scroll, and each chapter types itself onto the screen: what a
  hackathon is, last year's four tracks, the day, prizes and food, then HackSB 2027 with its countdown. The
  crew reacts (the clock on the wall runs through the day, food and a trophy land on the table, everyone
  cheers at the end). On phones the chapters stack, each with its own small screen.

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
  stickers: string[];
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
    stickers: ["Teams of up to 4", "All skill levels"],
  },
  {
    id: "tracks",
    title: "Last year’s four tracks",
    body: (
      <>
        <p>Each team picked one. Two tracks asked teams to use AI in a meaningful way, and two were built without it.</p>
        <ul className="hackop__tracks">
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
    stickers: ["4 tracks", "AI and no-AI"],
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
      { t: "08:30  check-in              Blue Cafe", c: "m" },
      { t: "09:15  coding starts", c: "g" },
      { t: "09:45  SQL Basics workshop   Library" },
      { t: "11:00  spikeball tournament  Alcove" },
      { t: "12:00  lunch and bake sale" },
      { t: "01:30  escape room, chess, AI agents" },
      { t: "03:15  Python automation     Red Cafe" },
      { t: "04:30  coding ends, judging begins", c: "g" },
      { t: "04:30  typing, gaming, karaoke" },
      { t: "06:00  prizes", c: "k" },
    ],
    stickers: ["Breakfast, lunch and dinner", "Workshops all day"],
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
      { t: "breakfast  lunch  dinner   ✓", c: "g" },
    ],
    stickers: ["$1,000 in prizes", "No entry fee last year"],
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
        <div className="hackop__cta">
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
    stickers: ["April 3, 2027", "See you there"],
  },
];

function Screen({ chapter, live }: { chapter: Chapter; live: boolean }) {
  return (
    <div className={`hackop__term${live ? " is-live" : ""}`} key={chapter.id}>
      {chapter.screen.map((l, i) => (
        <span key={i} className={`hackop__line${l.c ? ` tl-${l.c}` : ""}`} style={{ "--n": i } as React.CSSProperties}>
          {l.t}
        </span>
      ))}
      {chapter.id === "next" ? <DaysUntil date={DATE_2027} className="hackop__count" /> : null}
    </div>
  );
}

/** One Viking at the table: seated behind a laptop, helmet on, typing. */
function Viking({ x, skin, beard, tunic, kind, sticker }: { x: number; skin: string; beard: string; tunic: string; kind: "beard" | "braids" | "short"; sticker: React.ReactNode }) {
  return (
    <g className={`viking viking--${kind}`} transform={`translate(${x} 0)`}>
      <g className="viking__type">
        {/* body and arms (the arms go down behind the laptop to the keys) */}
        <path d="M-78 470 C -78 420, -60 398, 0 398 C 60 398, 78 420, 78 470 Z" fill={tunic} />
        <path className="viking__arm" d="M-74 452 C -86 440, -84 420, -66 414" stroke={tunic} strokeWidth="22" strokeLinecap="round" fill="none" />
        <path className="viking__arm" d="M74 452 C 86 440, 84 420, 66 414" stroke={tunic} strokeWidth="22" strokeLinecap="round" fill="none" />
        <g className="viking__head">
          {kind === "braids" ? (
            <>
              <path d="M-34 360 C -44 390, -42 420, -36 446" stroke={beard} strokeWidth="11" strokeLinecap="round" fill="none" />
              <path d="M34 360 C 44 390, 42 420, 36 446" stroke={beard} strokeWidth="11" strokeLinecap="round" fill="none" />
            </>
          ) : null}
          <circle cx="0" cy="366" r="34" fill={skin} />
          {kind === "beard" ? <path d="M-30 372 C -30 412, -14 432, 0 436 C 14 432, 30 412, 30 372 C 20 384, -20 384, -30 372 Z" fill={beard} /> : null}
          {kind === "short" ? <path d="M-24 380 C -22 400, -10 410, 0 410 C 10 410, 22 400, 24 380 C 14 388, -14 388, -24 380 Z" fill={beard} /> : null}
          {kind !== "braids" ? <path d="M-12 386 q 12 6 24 0" stroke="#2a1608" strokeWidth="3" fill="none" strokeLinecap="round" /> : <path d="M-9 388 q 9 6 18 0" stroke="#7a3b2b" strokeWidth="3" fill="none" strokeLinecap="round" />}
          <g className="viking__eyes">
            <ellipse cx="-12" cy="364" rx="3.6" ry="4.4" fill="#1a0e08" />
            <ellipse cx="12" cy="364" rx="3.6" ry="4.4" fill="#1a0e08" />
          </g>
          {/* the helmet: a steel dome, a gold band and a nose guard */}
          <path d="M-37 358 C -37 322, 37 322, 37 358 Z" fill="#9aa7b8" />
          <path d="M-37 358 C -37 322, 0 318, 0 322 L 0 358 Z" fill="#b9c4d2" />
          <rect x="-38" y="350" width="76" height="9" rx="3" fill="#fcc001" />
          <rect x="-3.5" y="356" width="7" height="20" rx="3" fill="#9aa7b8" />
        </g>
      </g>
      {/* the laptop, lid toward us, with a sticker */}
      <path d="M-70 404 H 70 L 66 470 H -66 Z" fill="#c7d0dc" />
      <path d="M-70 404 H 70 L 69 414 H -69 Z" fill="#e3e9f1" />
      <g transform="translate(0 438)">{sticker}</g>
      {/* arms up for a cheer (shown later in the scroll) */}
      <g className="viking__cheer">
        <path d="M-60 420 C -84 390, -92 356, -86 330" stroke={tunic} strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M60 420 C 84 390, 92 356, 86 330" stroke={tunic} strokeWidth="20" strokeLinecap="round" fill="none" />
        <circle cx="-86" cy="324" r="12" fill={skin} />
        <circle cx="86" cy="324" r="12" fill={skin} />
      </g>
    </g>
  );
}

function Longhouse() {
  return (
    <svg className="hackop__scene" viewBox="0 0 960 640" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lh-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a1f14" />
          <stop offset="1" stopColor="#241109" />
        </linearGradient>
        <radialGradient id="lh-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffbf6b" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffbf6b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lh-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1230" />
          <stop offset="1" stopColor="#1d2c66" />
        </linearGradient>
        <linearGradient id="lh-table" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a6538" />
          <stop offset="1" stopColor="#7a4a26" />
        </linearGradient>
      </defs>
      {/* the wall: planks and roof beams */}
      <rect width="960" height="640" fill="url(#lh-wall)" />
      {Array.from({ length: 16 }, (_, i) => (
        <line key={i} x1={i * 62 + 20} y1="0" x2={i * 62 + 20} y2="470" stroke="rgba(0,0,0,0.22)" strokeWidth="3" />
      ))}
      <path d="M0 0 H960 V22 L480 6 L0 22 Z" fill="#170a05" />
      <path d="M0 22 L480 6 L960 22" stroke="#4a2a1a" strokeWidth="6" fill="none" />
      {/* a window with the northern lights */}
      <g transform="translate(46 150)">
        <rect x="-8" y="-8" width="156" height="146" rx="10" fill="#170a05" />
        <rect width="140" height="130" rx="6" fill="url(#lh-night)" />
        <path className="lh-aurora" d="M-4 70 C 30 30, 70 60, 100 34 S 140 40, 146 26" stroke="#5ef2b0" strokeWidth="10" fill="none" opacity="0.7" strokeLinecap="round" />
        <path d="M-4 84 C 34 52, 74 76, 104 54 S 140 56, 146 46" stroke="#9b7bff" strokeWidth="6" fill="none" opacity="0.45" strokeLinecap="round" />
        {[[22, 22], [60, 16], [112, 20], [30, 104], [92, 96], [124, 110]].map(([cx, cy], i) => (
          <circle key={i} className="twinkle" cx={cx} cy={cy} r={1.8} fill="#fff" style={{ animationDelay: `${i * 0.5}s` }} />
        ))}
        <path d="M0 102 L 30 84 L 52 98 L 84 76 L 140 104 V 130 H 0 Z" fill="#141c3f" />
        <line x1="70" y1="0" x2="70" y2="130" stroke="#170a05" strokeWidth="6" />
        <line x1="0" y1="65" x2="140" y2="65" stroke="#170a05" strokeWidth="6" />
      </g>
      {/* the wall clock runs through the day as you scroll */}
      <g transform="translate(116 380)" className="lh-clock">
        <circle r="34" fill="#f3ead6" stroke="#170a05" strokeWidth="6" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="0" y1="-26" x2="0" y2="-21" stroke="#3a2a1a" strokeWidth="2.5" transform={`rotate(${i * 30})`} />
        ))}
        <line className="lh-clock__h" x1="0" y1="0" x2="0" y2="-15" stroke="#170a05" strokeWidth="4" strokeLinecap="round" />
        <line className="lh-clock__m" x1="0" y1="0" x2="0" y2="-24" stroke="#170a05" strokeWidth="2.5" strokeLinecap="round" />
        <circle r="3" fill="#c8452f" />
      </g>
      {/* shields on the wall */}
      <g transform="translate(874 150)">
        <circle r="44" fill="#17171b" />
        <path d="M0 -44 A 44 44 0 0 1 44 0 H 0 Z M0 44 A 44 44 0 0 1 -44 0 H 0 Z" fill="#fcc001" />
        <circle r="44" fill="none" stroke="#6b4a2a" strokeWidth="6" />
        <circle r="9" fill="#b9c4d2" />
      </g>
      <g transform="translate(884 300)">
        <circle r="36" fill="#2f8f9d" />
        <path d="M0 -36 V 36 M-36 0 H 36" stroke="#f3ead6" strokeWidth="7" />
        <circle r="36" fill="none" stroke="#6b4a2a" strokeWidth="5" />
        <circle r="7" fill="#b9c4d2" />
      </g>
      {/* a hanging lantern and its glow */}
      <circle cx="210" cy="96" r="120" fill="url(#lh-glow)" className="lh-flicker" />
      <line x1="210" y1="10" x2="210" y2="70" stroke="#170a05" strokeWidth="3" />
      <path d="M196 70 H224 L230 112 H190 Z" fill="#2a1608" />
      <rect x="198" y="78" width="24" height="28" rx="3" fill="#ffc35c" className="lh-flicker" />
      {/* the big screen's frame (the screen itself is HTML on top) */}
      <line x1="380" y1="10" x2="380" y2="40" stroke="#170a05" strokeWidth="5" />
      <line x1="680" y1="10" x2="680" y2="40" stroke="#170a05" strokeWidth="5" />
      <rect x="238" y="34" width="584" height="310" rx="16" fill="#0a0f22" stroke="#170a05" strokeWidth="6" />
      <rect x="250" y="46" width="560" height="286" rx="8" fill="#0f1a3a" />
      {/* the crew */}
      <Viking
        x={230}
        skin="#f1c9a5"
        beard="#d9772b"
        tunic="#2f8f9d"
        kind="beard"
        sticker={<circle r="14" fill="#fcc001" stroke="#17171b" strokeWidth="3" />}
      />
      <Viking
        x={480}
        skin="#8d5a3b"
        beard="#1d1410"
        tunic="#c8452f"
        kind="short"
        sticker={
          <text y="7" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="20" fontWeight="700" fill="#17171b">
            {"</>"}
          </text>
        }
      />
      <Viking
        x={730}
        skin="#e0a77c"
        beard="#e8c15a"
        tunic="#6b4fd1"
        kind="braids"
        sticker={<rect x="-16" y="-11" width="32" height="22" rx="6" fill="#5ef2b0" stroke="#17171b" strokeWidth="3" />}
      />
      {/* the table */}
      <path d="M20 466 H940 L960 520 H0 Z" fill="url(#lh-table)" />
      <rect y="518" width="960" height="122" fill="#4f301b" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={i * 120 + 60} y1="520" x2={i * 120 + 60} y2="640" stroke="rgba(0,0,0,0.25)" strokeWidth="3" />
      ))}
      {/* the club's name carved into the front of the table */}
      <g transform="translate(480 586)">
        <rect x="-150" y="-36" width="300" height="72" rx="10" fill="#3d2414" stroke="#2a170c" strokeWidth="4" />
        <text y="16" textAnchor="middle" fontFamily="Archivo, sans-serif" fontSize="46" fontWeight="800" fill="#2a170c" letterSpacing="2">
          HackSB
        </text>
        <text y="14" textAnchor="middle" fontFamily="Archivo, sans-serif" fontSize="46" fontWeight="800" fill="#c08a52" letterSpacing="2">
          HackSB
        </text>
        <circle cx="-132" cy="-18" r="4" fill="#8a6a4a" />
        <circle cx="132" cy="-18" r="4" fill="#8a6a4a" />
        <circle cx="-132" cy="18" r="4" fill="#8a6a4a" />
        <circle cx="132" cy="18" r="4" fill="#8a6a4a" />
      </g>
      {/* props that land on the table later: pizza, a mug, a trophy */}
      <g className="lh-prop lh-prop--pizza" transform="translate(352 470)">
        <path d="M-44 -6 H44 L40 4 H-40 Z" fill="#e8d2a6" />
        <path d="M-40 -6 L-40 -40 H40 L40 -6 Z" fill="#f2e2bd" transform="skewX(-8)" />
        <circle cx="-14" cy="-10" r="6" fill="#c8452f" />
        <circle cx="12" cy="-12" r="6" fill="#c8452f" />
      </g>
      <g className="lh-prop lh-prop--mug" transform="translate(606 470)">
        <rect x="-12" y="-30" width="24" height="30" rx="4" fill="#f3ead6" />
        <path d="M12 -24 q 12 0 12 10 q 0 10 -12 10" stroke="#f3ead6" strokeWidth="5" fill="none" />
        <path className="lh-steam" d="M-4 -38 q 6 -8 0 -16 M6 -38 q 6 -8 0 -16" stroke="rgba(255,255,255,0.5)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      <g className="lh-prop lh-prop--trophy" transform="translate(860 470)">
        <rect x="-20" y="-10" width="40" height="10" rx="2" fill="#6b4a2a" />
        <rect x="-5" y="-26" width="10" height="16" fill="#fcc001" />
        <path d="M-22 -66 H22 C 22 -40, 12 -26, 0 -26 C -12 -26, -22 -40, -22 -66 Z" fill="#fcc001" />
        <path d="M-22 -60 q -14 0 -12 14 q 2 8 12 8 M22 -60 q 14 0 12 14 q -2 8 -12 8" stroke="#fcc001" strokeWidth="5" fill="none" />
      </g>
      {/* confetti for the last chapter */}
      <g className="lh-confetti">
        {Array.from({ length: 26 }, (_, i) => (
          <rect
            key={i}
            x={40 + ((i * 137) % 880)}
            y={-20}
            width="10"
            height="16"
            rx="2"
            fill={["#fcc001", "#5ef2b0", "#ff6f91", "#7fa4ff", "#ffffff"][i % 5]}
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}

export default function HackOpener() {
  const root = useRef<HTMLElement | null>(null);
  const [ch, setCh] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 900px)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!wide.matches) return;
      const r = el.getBoundingClientRect();
      const run = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / run));
      el.style.setProperty("--p", p.toFixed(4));
      setCh(Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onMode = () => {
      setPinned(wide.matches);
      // stacked (phones): the big screen shows HackSB 2027 and its countdown; each chapter has its own screen
      if (!wide.matches) setCh(CHAPTERS.length - 1);
      update();
    };
    onMode();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    wide.addEventListener("change", onMode);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wide.removeEventListener("change", onMode);
    };
  }, []);

  /** Jumps the page to a chapter (the dots on the side). */
  const goTo = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / CHAPTERS.length) * run, behavior: "smooth" });
  };

  const current = CHAPTERS[ch] ?? CHAPTERS[0];

  return (
    <section
      ref={root}
      className={`hackop${pinned ? " is-pinned" : ""}`}
      data-ch={current?.id}
      aria-labelledby="hackop-h"
      style={{ "--chapters": CHAPTERS.length } as React.CSSProperties}
      data-lantern
    >
      <h2 id="hackop-h" className="sr-only">
        HackSB, the CS Club hackathon
      </h2>
      <div className="hackop__stage">
        <div className="lantern" aria-hidden="true" />
        <div className="wrap hackop__grid">
          <ol className="hackop__chapters">
            {CHAPTERS.map((c, i) => (
              <li key={c.id} className={`hackop__chapter${i === ch ? " is-on" : ""}`} aria-current={pinned && i === ch ? "step" : undefined}>
                <span className="hackop__step" aria-hidden="true">
                  {i + 1} / {CHAPTERS.length}
                </span>
                <h3>{c.title}</h3>
                {c.body}
                <div className="hackop__mini">
                  <Screen chapter={c} live />
                </div>
              </li>
            ))}
          </ol>
          <div className="hackop__art">
            <div className="hackop__frame">
              <Longhouse />
              <div className="hackop__screen" aria-hidden="true">
                <div className="hackop__bar">
                  <i />
                  <i />
                  <i />
                  <span>hacksb ~ {current?.id}</span>
                </div>
                {current ? <Screen chapter={current} live /> : null}
              </div>
              {current?.stickers.map((s, i) => (
                <span key={`${current.id}-${s}`} className={`hackop__sticker hackop__sticker--${i}`} aria-hidden="true">
                  {s}
                </span>
              ))}
            </div>
            <div className="hackop__dots" role="group" aria-label="Chapters">
              {CHAPTERS.map((c, i) => (
                <button key={c.id} type="button" className={i === ch ? "is-on" : ""} onClick={() => goTo(i)} aria-label={`Go to: ${c.title}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
