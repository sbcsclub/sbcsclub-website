import React, { useEffect, useRef, useState } from "react";
import { clubEvents } from "../data/events";
import { clubDues } from "../data/faq";
import { meetingGroups, meetings } from "../data/meetings";
import { daysBetween, findNextMeeting, formatMeetingDate, meetingStatus, relativeDayLabel, type ClubClock } from "../lib/meetings";
import { useClubClock } from "../lib/useClubClock";

/*
  The year as a sea chart: one island per meeting on a true time scale, so the winter gap shows. The
  static page (built once) never claims a date is next: the sailed (gold) part of the route, which ends
  at today, and the ship at the next stop appear once the browser has read today's date in New York time.
*/

const first = meetings[0]?.date ?? "2026-10-06";
const last = meetings[meetings.length - 1]?.date ?? first;
const span = Math.max(1, daysBetween(first, last));
const pos = (date: string) => Math.min(100, Math.max(0, (daysBetween(first, date) / span) * 100));

const GROUP_LABEL: Record<string, string> = {
  Kickoff: "Kickoff",
  "Workshop round 1": "Round 1: your first workshop",
  "Workshop round 2": "Round 2: something new",
};

function useYear() {
  const clock = useClubClock();
  const next = clock ? findNextMeeting(meetings, clock) : null;
  return { clock, next };
}

function statusOf(date: string, clock: ClubClock | null, nextDate?: string) {
  if (!clock) return "";
  if (date === nextDate) return "is-next";
  return meetingStatus(date, clock) === "past" ? "is-past" : "";
}

/** One line for the hero: the next meeting, linking down to the calendar. */
export function NextMeetingChip() {
  const { clock, next } = useYear();
  let text = "Meetings are after school on selected Tuesdays";
  if (clock && next) text = `Next meeting: ${formatMeetingDate(next.meeting.date, "short")}, ${relativeDayLabel(next).toLowerCase()}`;
  else if (clock) text = "The 2026–27 calendar has ended";
  return (
    <a className={`next-chip${clock && next ? " is-live" : ""}`} href="#calendar">
      <span className="next-chip__dot" aria-hidden="true" />
      {text}
    </a>
  );
}

/** A tiny rocky island with a pine, and a gold flag once the meeting is done. */
function Island({ done }: { done: boolean }) {
  return (
    <svg className="island" viewBox="0 0 48 34" aria-hidden="true" focusable="false">
      <path d="M2 30 C 6 18, 14 13, 21 15 C 27 7, 38 12, 46 30 Z" fill="#3c7d6c" />
      <path d="M21 15 C 27 7, 38 12, 41 20 C 34 16, 28 16, 21 15 Z" fill="#e8eef8" opacity="0.9" />
      <path d="M12 22 L 16 12 L 20 22 Z" fill="#163f37" />
      {done ? (
        <>
          <line x1="33" y1="16" x2="33" y2="2" stroke="#2a1a10" strokeWidth="1.6" />
          <path d="M33 2 L 44 5.5 L 33 9 Z" fill="#fcc001" />
        </>
      ) : null}
    </svg>
  );
}

/** The ship that marks the next stop. */
function ShipMark() {
  return (
    <svg className="ship-mark" viewBox="0 0 60 50" aria-hidden="true" focusable="false">
      <rect x="28.5" y="2" width="3" height="34" fill="#5a3a22" />
      <path d="M14 6 H46 C48 16 48 26 45 32 H15 C12 26 12 16 14 6 Z" fill="#fcc001" />
      <path d="M22 6 h6 v26 h-6 z M34 6 h6 v26 h-6 z" fill="#17171b" />
      <path d="M4 36 H56 C52 44 44 48 30 48 C16 48 8 44 4 36 Z" fill="#9a6337" />
      <path d="M56 36 C 60 32, 60 26, 56 24" stroke="#fcc001" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const wobble = (i: number) => 50 + Math.sin(i * 1.35) * 24;

/** The year's hackathon, once its date is set. */
export const hackathon = clubEvents.find((e) => e.status === "upcoming" && e.date);

/** Where a date falls on the route (the route's height between the two meetings around it). */
function routeY(date: string) {
  const i = meetings.findIndex((m) => m.date > date);
  if (i <= 0) return wobble(i < 0 ? meetings.length - 1 : 0);
  const a = meetings[i - 1];
  const b = meetings[i];
  if (!a || !b) return 50;
  const k = (pos(date) - pos(a.date)) / Math.max(0.001, pos(b.date) - pos(a.date));
  return wobble(i - 1) + (wobble(i) - wobble(i - 1)) * k;
}

/** "In 116 days" until a date, worked out in New York time; nothing until the browser knows today. */
export function DaysUntil({ date, className = "" }: { date: string; className?: string }) {
  const clock = useClubClock();
  if (!clock) return null;
  const d = daysBetween(clock.today, date);
  if (d < 0) return null;
  return <span className={className}>{d === 0 ? "Today!" : d === 1 ? "Tomorrow" : `${d} days to go`}</span>;
}

/** The longest stretch between two meetings, where an old sea chart would draw a sea serpent. */
const widest = meetings.slice(1).reduce(
  (best, m, i) => {
    const prev = meetings[i];
    const gap = prev ? daysBetween(prev.date, m.date) : 0;
    // ties go to the later gap, out past the stretch already sailed
    return gap >= best.gap && prev ? { gap, mid: (pos(prev.date) + pos(m.date)) / 2 } : best;
  },
  { gap: 0, mid: 50 },
);

/* ------------------------------------------------------------------ the chart you can play with */

/** Each meeting's place on the chart, in percent of the chart's width and height. */
const STOPS = meetings.map((m, i) => ({ date: m.date, x: pos(m.date), y: wobble(i) }));

/** The route's height (percent) at a point across the chart (percent), on the same curves the chart draws. */
function routeYAt(x: number): number {
  const a = STOPS[0];
  const z = STOPS[STOPS.length - 1];
  if (!a || !z) return 50;
  if (x <= a.x) return a.y;
  if (x >= z.x) return z.y;
  const i = Math.max(1, STOPS.findIndex((st) => st.x >= x));
  const p = STOPS[i - 1] ?? a;
  const c = STOPS[i] ?? z;
  // each piece is a cubic with flat ends: x(t) = p.x + (c.x - p.x)(1.5t(1-t) + t³), y(t) = p.y + (c.y - p.y)(3t² - 2t³)
  let lo = 0;
  let hi = 1;
  for (let n = 0; n < 18; n++) {
    const t = (lo + hi) / 2;
    if (p.x + (c.x - p.x) * (1.5 * t * (1 - t) + t * t * t) < x) lo = t;
    else hi = t;
  }
  const t = (lo + hi) / 2;
  return p.y + (c.y - p.y) * (3 * t * t - 2 * t * t * t);
}

const monthDay = (date: string) => formatMeetingDate(date, "monthDay");

/** What the serpent reads out: on the route, the gap it's in; away from it, the meetings still ahead of it. */
function serpentSays(x: number, nearRoute: boolean) {
  const before = STOPS.filter((st) => st.x <= x);
  const prev = before[before.length - 1];
  const next = STOPS.find((st) => st.x > x);
  if (nearRoute && prev && next) {
    const days = daysBetween(prev.date, next.date);
    const span = days % 7 === 0 ? `${days / 7} ${days === 7 ? "week" : "weeks"}` : `${days} days`;
    return `${span} between ${monthDay(prev.date)} and ${monthDay(next.date)}`;
  }
  const left = STOPS.length - before.length;
  return left === 0 ? "No meetings left from here" : `${left} ${left === 1 ? "meeting" : "meetings"} left from here`;
}

/** What the ship reads out: the meeting it's nearest, and how far that is from today. */
function shipSays(x: number, today: string) {
  let best = 0;
  STOPS.forEach((st, i) => {
    if (Math.abs(st.x - x) < Math.abs((STOPS[best]?.x ?? 0) - x)) best = i;
  });
  const stop = STOPS[best];
  if (!stop) return { index: -1, text: "" };
  const d = daysBetween(today, stop.date);
  const when = d === 0 ? "today" : d === 1 ? "tomorrow" : d === -1 ? "yesterday" : d > 1 ? `in ${d} days` : `${-d} days ago`;
  return { index: best, text: `${monthDay(stop.date)}: ${when}` };
}

/** The first thing the ship says when you take the helm, before it reads out meetings. */
const DUES_LINE = `Toll for the voyage: ${clubDues} in club dues`;

type Mode = "idle" | "serpent" | "ship" | "battle";
const WATERLINE = 39; // px from the top of the serpent's drawing to the water it swims in
const SHIP_LIFT = 59; // px from an island's anchor up to the middle of the ship above it

/**
 * The sea serpent and the ship, both steerable. Click the serpent and it follows the cursor, looking where
 * it's going: on the route it reads the gap between two meetings, away from it how many meetings are left.
 * Click the ship and it sails along the route, reading how long until the meeting it's nearest. Click again
 * (or press Escape) to let go. Steer the serpent into the ship and it dives under, knocks the ship into the
 * air and comes up on the other side.
 */
function VoyagePlay({ today, home, onAim, onSteer }: { today: string | null; home: number; onAim: (i: number) => void; onSteer: (who: Mode) => void }) {
  const layer = useRef<HTMLDivElement | null>(null);
  const serp = useRef<HTMLButtonElement | null>(null);
  const ship = useRef<HTMLButtonElement | null>(null);
  const [mode, setMode] = useState<Mode>("idle");
  const [serpText, setSerpText] = useState(`${Math.round(widest.gap / 7)} weeks between meetings`);
  const [shipText, setShipText] = useState("");
  const [said, setSaid] = useState("");
  const [serpFx, setSerpFx] = useState("");
  const [shipFx, setShipFx] = useState("");
  const [splash, setSplash] = useState<{ n: number; x: number; y: number } | null>(null);
  const homeStop = STOPS[home];
  const hasShip = !!today && !!homeStop;

  // everything that moves every frame lives here, outside React
  const st = useRef({
    W: 0,
    H: 0,
    sx: 0, // serpent, px (x across, y = its waterline)
    sy: 0,
    tx: 0,
    ty: 0,
    face: 1,
    hx: homeStop?.x ?? 0, // ship, percent across the chart
    htx: homeStop?.x ?? 0,
    mode: "idle" as Mode,
    duesAt: -1, // where the ship was when it was taken; it talks dues until it sails off from there
    amp: 0, // how hard the serpent is swimming (the last value handed to CSS)
    raf: 0,
    last: 0,
    ready: false,
  });

  const setModeBoth = (m: Mode) => {
    st.current.mode = m;
    setMode(m);
    onSteer(m);
  };

  useEffect(() => {
    const s = st.current;
    s.hx = s.htx = homeStop?.x ?? 0;
  }, [homeStop?.x]);

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const s = st.current;
    const place = () => {
      const se = serp.current;
      if (se) se.style.transform = `translate(${s.sx.toFixed(1)}px, ${s.sy.toFixed(1)}px)`;
      const sh = ship.current;
      if (sh) {
        const y = (routeYAt(s.hx) / 100) * s.H;
        const slope = ((routeYAt(s.hx + 0.6) - routeYAt(s.hx - 0.6)) / 1.2) * (s.H / Math.max(1, s.W));
        const tilt = Math.max(-18, Math.min(18, (Math.atan(slope) * 180) / Math.PI));
        sh.style.transform = `translate(${((s.hx / 100) * s.W).toFixed(1)}px, ${y.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;
      }
      se?.style.setProperty("--face", String(s.face));
    };
    const measure = () => {
      const r = el.getBoundingClientRect();
      const first = !s.ready;
      if (!first) {
        s.sx = s.tx = (s.sx / Math.max(1, s.W)) * r.width;
        s.sy = s.ty = (s.sy / Math.max(1, s.H)) * r.height;
      }
      s.W = r.width;
      s.H = r.height;
      if (first) {
        s.sx = s.tx = (widest.mid / 100) * r.width;
        s.sy = s.ty = 0.66 * r.height + WATERLINE;
        s.ready = true;
        el.dataset.placed = ""; // from here on the pieces are placed in pixels (React doesn't own this attribute)
      }
      place();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (s.last || now)) / 1000);
      s.last = now;
      const ease = 1 - Math.exp(-dt * 7);
      const dx = s.tx - s.sx;
      const dy = s.ty - s.sy;
      s.sx += dx * ease;
      s.sy += dy * ease;
      if (Math.abs(dx) > 0.6 && s.mode !== "battle") s.face = dx > 0 ? 1 : -1;
      // the faster it moves, the harder it swims (CSS eases between values, so this never jumps)
      const speed = dt > 0 ? Math.hypot(dx, dy) * ease / dt : 0;
      const amp = (s.mode === "serpent" ? 1.25 : 1) * (1 + Math.min(1.6, speed / 260));
      if (Math.abs(amp - s.amp) > 0.05) {
        s.amp = amp;
        serp.current?.style.setProperty("--swim", amp.toFixed(2));
      }
      s.hx += (s.htx - s.hx) * (1 - Math.exp(-dt * 6));
      place();

      if (s.mode === "serpent") {
        const routeY = (routeYAt((s.sx / s.W) * 100) / 100) * s.H;
        setSerpText(serpentSays((s.sx / s.W) * 100, Math.abs(s.sy - 20 - routeY) < 36));
        // the easter egg: the serpent reaches the ship
        if (hasShip && ship.current) {
          const shipX = (s.hx / 100) * s.W;
          const shipY = (routeYAt(s.hx) / 100) * s.H - SHIP_LIFT;
          const shipWater = shipY + 25; // the waterline under the ship's hull
          const headX = s.sx + s.face * 40;
          if (Math.abs(headX - shipX) < 40 && Math.abs(s.sy - shipWater) < 30) battle(shipX, shipY);
        }
      } else if (s.mode === "ship" && today) {
        if (s.duesAt >= 0 && Math.abs(s.hx - s.duesAt) > 1.5) s.duesAt = -1;
        if (s.duesAt < 0) {
          const read = shipSays(s.hx, today);
          setShipText(read.text);
          onAim(read.index);
        }
      }
      const settled = Math.abs(s.tx - s.sx) < 0.3 && Math.abs(s.ty - s.sy) < 0.3 && Math.abs(s.htx - s.hx) < 0.02;
      if (s.mode === "idle" && settled) {
        s.amp = 1;
        serp.current?.style.setProperty("--swim", "1");
        s.raf = 0;
        return;
      }
      s.raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!s.raf) {
        s.last = 0;
        s.raf = requestAnimationFrame(tick);
      }
    };
    (st.current as unknown as { wake: () => void }).wake = wake;

    const battle = (shipX: number, shipY: number) => {
      const dir = s.face;
      setModeBoth("battle");
      s.tx = s.sx;
      s.ty = s.sy;
      setSerpFx("is-diving");
      window.setTimeout(() => {
        setShipFx("is-bumped");
        setSplash({ n: Date.now(), x: shipX, y: shipY + 30 });
      }, 360);
      window.setTimeout(() => {
        // it passes under the ship and comes up on the far side
        s.sx = s.tx = Math.max(30, Math.min(s.W - 30, shipX + dir * 96));
        s.sy = s.ty = shipY + 25;
        setSerpFx("is-surfacing");
      }, 640);
      window.setTimeout(() => {
        // then it swims off a little, back down to open water below the route
        s.tx = Math.max(60, Math.min(s.W - 60, shipX + dir * 150));
        s.ty = 0.66 * s.H + WATERLINE;
        wake();
      }, 1250);
      window.setTimeout(() => setSplash({ n: Date.now(), x: shipX, y: shipY + 30 }), 1380);
      window.setTimeout(() => {
        setShipFx("");
        setSerpFx("");
        setModeBoth("idle");
        const routeY = (routeYAt((s.tx / s.W) * 100) / 100) * s.H;
        setSerpText(serpentSays((s.tx / s.W) * 100, Math.abs(s.ty - 20 - routeY) < 36));
        wake();
      }, 1750);
    };

    // steering: the cursor (or a tap, on touch screens) sets where the serpent or ship heads
    const local = (e: { clientX: number; clientY: number }) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const aimAt = (e: { clientX: number; clientY: number }) => {
      const p = local(e);
      if (s.mode === "serpent") {
        s.tx = Math.max(-10, Math.min(s.W + 10, p.x));
        s.ty = Math.max(-30, Math.min(s.H + 20, p.y + WATERLINE - 14));
      } else if (s.mode === "ship") {
        s.htx = Math.max(0, Math.min(100, (p.x / s.W) * 100));
      }
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if ((s.mode === "serpent" || s.mode === "ship") && e.pointerType === "mouse") aimAt(e);
    };
    // on touch screens, a tap sets where the serpent or ship heads
    const onDown = (e: PointerEvent) => {
      if ((s.mode === "serpent" || s.mode === "ship") && e.pointerType !== "mouse") {
        const t = e.target as Element;
        if (!t.closest(".vserp, .vship")) aimAt(e);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasShip, today]);

  const wake = () => (st.current as unknown as { wake?: () => void }).wake?.();

  const release = () => {
    const s = st.current;
    if (s.mode === "serpent") {
      setModeBoth("idle");
      const routeY = (routeYAt((s.tx / s.W) * 100) / 100) * s.H;
      setSaid(serpentSays((s.tx / s.W) * 100, Math.abs(s.ty - 20 - routeY) < 36));
    } else if (s.mode === "ship") {
      s.htx = homeStop?.x ?? s.hx; // the ship sails back to the next stop
      setModeBoth("idle");
      setShipText("");
      onAim(-1);
      setSaid("The ship sailed back to the next meeting.");
    }
    wake();
  };

  // while steering, a mouse click anywhere (or Escape) lets go
  useEffect(() => {
    if (mode !== "serpent" && mode !== "ship") return;
    const onClick = (e: MouseEvent) => {
      if ((e as PointerEvent).pointerType && (e as PointerEvent).pointerType !== "mouse") return;
      release();
    };
    const onKey = (e: KeyboardEvent) => {
      const s = st.current;
      if (e.key === "Escape") release();
      if (s.mode === "ship" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.preventDefault();
        s.duesAt = -1;
        const i = shipSays(s.htx, today ?? "").index + (e.key === "ArrowRight" ? 1 : -1);
        const stop = STOPS[Math.max(0, Math.min(STOPS.length - 1, i))];
        if (stop) s.htx = stop.x;
        if (today && stop) setSaid(shipSays(stop.x, today).text);
        wake();
      }
      if (s.mode === "serpent" && e.key.startsWith("Arrow")) {
        e.preventDefault();
        const step = s.W / 40;
        if (e.key === "ArrowRight") s.tx = Math.min(s.W, s.tx + step);
        if (e.key === "ArrowLeft") s.tx = Math.max(0, s.tx - step);
        if (e.key === "ArrowUp") s.ty = Math.max(-30, s.ty - 16);
        if (e.key === "ArrowDown") s.ty = Math.min(s.H + 20, s.ty + 16);
        const routeY = (routeYAt((s.tx / s.W) * 100) / 100) * s.H;
        setSaid(serpentSays((s.tx / s.W) * 100, Math.abs(s.ty - 20 - routeY) < 36));
        wake();
      }
    };
    const t = window.setTimeout(() => window.addEventListener("click", onClick), 0);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const grab = (who: "serpent" | "ship") => (e: React.MouseEvent) => {
    e.stopPropagation();
    const s = st.current;
    if (s.mode === "serpent" || s.mode === "ship") return release();
    if (s.mode !== "idle") return;
    setModeBoth(who);
    setSaid(who === "serpent" ? "Steering the serpent. Use the arrow keys or the mouse; Escape lets go." : `Steering the ship. ${DUES_LINE}. Left and right arrows go between meetings; Escape lets go.`);
    if (who === "ship") {
      s.duesAt = s.hx;
      setShipText(DUES_LINE);
    }
    wake();
  };

  return (
    <div className={`voyage__play is-${mode}`} ref={layer}>
      <button
        type="button"
        ref={serp}
        className={`vserp${mode === "serpent" ? " is-held" : ""}`}
        style={{ left: `${widest.mid}%`, top: `calc(66% + ${WATERLINE}px)` }}
        onClick={grab("serpent")}
        aria-pressed={mode === "serpent"}
        aria-label="Sea serpent: steer it over the chart to read the gaps between meetings"
      >
        <span className={`vserp__swim ${serpFx}`}>
          <svg viewBox="0 0 140 46" focusable="false" aria-hidden="true">
            <g className="serpent__body">
              {/* three parts that rise and sink in turn, so a wave runs from the head back to the tail */}
              <g className="vserp__part vserp__part--tail">
                <path d="M6 46 C 12 31, 22 31, 28 46 Z" fill="#2fbf7f" />
              </g>
              <g className="vserp__part vserp__part--mid">
                <path d="M38 46 C 46 16, 66 16, 74 46 Z" fill="#2fbf7f" />
                <path d="M50 22 l4 -7 l4 6 M60 22 l4 -6 l3 7" stroke="#1d7d52" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
                <path d="M44 34 C 50 24, 62 24, 68 34" stroke="#7ff0c2" strokeWidth="1.6" fill="none" opacity="0.5" strokeLinecap="round" />
              </g>
              <g className="vserp__part vserp__part--head">
                <path d="M86 46 C 88 26, 100 12, 118 13 C 132 14, 136 24, 128 28 C 120 31, 106 30, 104 46 Z" fill="#2fbf7f" />
                <path d="M96 24 l2 -8 l5 6" stroke="#1d7d52" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
                <circle cx={122} cy={19} r={2.6} fill="#0b1430" />
                <path className="vserp__tongue" d="M131 25 q 5 1 6 5" stroke="#ff8fc8" strokeWidth="2" fill="none" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </span>
        <svg className="vserp__water" viewBox="0 0 140 8" focusable="false" aria-hidden="true">
          <path className="vserp__ripple" d="M-36 4 q 9 -5 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0" stroke="rgba(255,255,255,.4)" strokeWidth="2" fill="none" />
        </svg>
        <span className="vserp__label" aria-hidden="true">
          {serpText}
        </span>
        <span className="voyage__hint" aria-hidden="true">
          {mode === "serpent" ? "Click to let go" : "Click to steer"}
        </span>
      </button>

      {hasShip ? (
        <button
          type="button"
          ref={ship}
          className={`vship${mode === "ship" ? " is-held" : ""}`}
          style={{ left: `${homeStop?.x ?? 0}%`, top: `${homeStop?.y ?? 50}%` }}
          onClick={grab("ship")}
          aria-pressed={mode === "ship"}
          aria-label="The ship: sail it along the route to see how long until each meeting"
        >
          <span className={`vship__hop ${shipFx}`}>
            <ShipMark />
          </span>
          {mode === "ship" && shipText ? (
            <span className="vship__label" aria-hidden="true">
              {shipText}
            </span>
          ) : null}
          <span className="voyage__hint" aria-hidden="true">
            {mode === "ship" ? "Click to let go" : "Click to sail ahead"}
          </span>
        </button>
      ) : null}

      {splash ? (
        <span key={splash.n} className="vsplash" style={{ transform: `translate(${splash.x}px, ${splash.y}px)` }} aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </span>
      ) : null}
      <span className="sr-only" aria-live="polite">
        {said}
      </span>
    </div>
  );
}

export function YearTrace() {
  const { clock, next } = useYear();
  const [aim, setAim] = useState(-1);
  const [steer, setSteer] = useState<Mode>("idle");
  const nextDate = next?.meeting.date;
  const home = nextDate ? meetings.findIndex((m) => m.date === nextDate) : -1;
  const today = clock?.today;
  const progress = today ? (today < first ? 0 : pos(today)) : 0;
  const points = meetings.map((m, i) => [pos(m.date) * 10, wobble(i)] as const);
  const route = points
    .map(([x, y], i) => {
      if (i === 0) return `M ${x} ${y}`;
      const [px, py] = points[i - 1] ?? [x, y];
      const dx = (x - px) / 2;
      return `C ${px + dx} ${py}, ${x - dx} ${y}, ${x} ${y}`;
    })
    .join(" ");

  return (
    <>
      {/* Wide screens: a sea chart, one island per meeting on a true time scale */}
      <div className={`voyage${clock ? " is-live" : ""} is-${steer}`}>
        <div className="voyage__groups" aria-hidden="true">
          {meetingGroups.map((g) => {
            const a = pos(g.meetings[0]?.date ?? first);
            const b = pos(g.meetings[g.meetings.length - 1]?.date ?? first);
            return (
              <span key={g.title} className={`voyage__group${a === b ? " is-point" : ""}`} style={{ left: `${a}%`, width: `${b - a}%` }}>
                <span>{GROUP_LABEL[g.title] ?? g.title}</span>
              </span>
            );
          })}
        </div>
        <div className="voyage__sea">
          <svg className="voyage__route" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
              <clipPath id="voyage-sailed">
                <rect x="0" y="0" width={progress * 10} height="100" />
              </clipPath>
            </defs>
            <path d={route} className="voyage__path" vectorEffect="non-scaling-stroke" />
            <path d={route} className="voyage__sailed" clipPath="url(#voyage-sailed)" vectorEffect="non-scaling-stroke" />
          </svg>
          <VoyagePlay today={clock?.today ?? null} home={home} onAim={setAim} onSteer={setSteer} />
          {hackathon?.date && hackathon.date >= first && hackathon.date <= last ? (
            <div className="voyage__event" style={{ left: `${pos(hackathon.date)}%`, top: `${routeY(hackathon.date)}%` }}>
              <span className="voyage__flag" aria-hidden="true" />
              <span className="voyage__event-label">Hackathon, {formatMeetingDate(hackathon.date, "monthDay")}</span>
            </div>
          ) : null}
          <ol className="voyage__stops" aria-label="2026–27 meeting dates">
            {meetings.map((m, i) => {
              const s = statusOf(m.date, clock, nextDate);
              return (
                <li key={m.date} className={`voyage__stop ${s}${aim === i ? " is-aimed" : ""}`} style={{ left: `${pos(m.date)}%`, top: `${wobble(i)}%` }}>
                  <Island done={s === "is-past"} />
                  <span className="voyage__date">
                    <span className="sr-only">{formatMeetingDate(m.date, "long")}</span>
                    <span aria-hidden="true">{formatMeetingDate(m.date, "monthDay")}</span>
                    {s === "is-next" ? <span className="sr-only">, the next meeting</span> : null}
                    {s === "is-past" ? <span className="sr-only">, done</span> : null}
                  </span>
                  {s === "is-next" && next ? (
                    <span className="voyage__tag" aria-hidden="true">
                      next stop, {relativeDayLabel(next).toLowerCase()}!
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Phones: the same voyage, island by island down the page */}
      <div className="vtrace">
        {meetingGroups.map((g) => (
          <div className="vtrace__group" key={g.title}>
            <h3>{GROUP_LABEL[g.title] ?? g.title}</h3>
            <ol>
              {g.meetings.map((m) => {
                const s = statusOf(m.date, clock, nextDate);
                return (
                  <li key={m.date} className={s}>
                    <Island done={s === "is-past"} />
                    <span>{formatMeetingDate(m.date, "short")}</span>
                    {s === "is-next" && next ? <span className="vtrace__tag">next stop, {relativeDayLabel(next).toLowerCase()}</span> : null}
                    {s === "is-past" ? <span className="sr-only">, done</span> : null}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </>
  );
}

/** Every round with its dates, the next one marked, for the calendar page. */
export function RoundLists() {
  const { clock, next } = useYear();
  return (
    <div className="rounds">
      {meetingGroups.map((g) => (
        <section className="round" key={g.title} aria-label={GROUP_LABEL[g.title] ?? g.title}>
          <h3>{GROUP_LABEL[g.title] ?? g.title}</h3>
          {g.description ? <p className="round__desc">{g.description}</p> : null}
          <ul className="round__list">
            {g.meetings.map((m) => {
              const s = statusOf(m.date, clock, next?.meeting.date);
              return (
                <li key={m.date} className={s}>
                  <span className="round__date">{formatMeetingDate(m.date, "short")}</span>
                  <span className="round__note">
                    {s === "is-next" && next ? <strong>Next, {relativeDayLabel(next).toLowerCase()}. </strong> : null}
                    {m.note ?? m.label ?? ""}
                  </span>
                  <span className="round__state">{s === "is-past" ? "Done" : ""}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** A calendar file with every meeting as an all-day event (the club hasn't published start times). */
export function calendarFile(): string {
  const stamp = "20261001T000000Z";
  const day = (d: string) => d.replace(/-/g, "");
  const nextDay = (d: string) => {
    const [y, m, dd] = d.split("-").map(Number);
    const t = new Date(Date.UTC(y ?? 2026, (m ?? 1) - 1, (dd ?? 1) + 1));
    return t.toISOString().slice(0, 10).replace(/-/g, "");
  };
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SBHS CS Club//Meetings//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:SBHS CS Club",
    ...(hackathon?.date
      ? [
          "BEGIN:VEVENT",
          `UID:hackathon-${hackathon.date}@sbcsclub`,
          `DTSTAMP:${stamp}`,
          `DTSTART;VALUE=DATE:${day(hackathon.date)}`,
          `DTEND;VALUE=DATE:${nextDay(hackathon.date)}`,
          "SUMMARY:SBHS CS Club hackathon",
          "DESCRIPTION:Details will be posted in Google Classroom.",
          "END:VEVENT",
        ]
      : []),
    ...meetings.flatMap((m) => [
      "BEGIN:VEVENT",
      `UID:${m.date}@sbcsclub`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${day(m.date)}`,
      `DTEND;VALUE=DATE:${nextDay(m.date)}`,
      `SUMMARY:CS Club${m.label ? `: ${m.label}` : " meeting"}`,
      "DESCRIPTION:After school. Dates can change\\, so check Google Classroom.",
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}
