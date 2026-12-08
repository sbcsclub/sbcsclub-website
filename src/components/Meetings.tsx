import React from "react";
import { clubEvents } from "../data/events";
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

function Serpent() {
  return (
    <div className="serpent" style={{ left: `${widest.mid}%` }} aria-hidden="true">
      <svg viewBox="0 0 140 60" focusable="false">
        <g className="serpent__body">
          <path d="M6 44 C 12 31, 22 31, 28 44 Z" fill="#2fbf7f" />
          <path d="M38 44 C 46 16, 66 16, 74 44 Z" fill="#2fbf7f" />
          <path d="M50 22 l4 -7 l4 6 M60 22 l4 -6 l3 7" stroke="#1d7d52" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
          <path d="M86 44 C 88 26, 100 12, 118 13 C 132 14, 136 24, 128 28 C 120 31, 106 30, 104 44 Z" fill="#2fbf7f" />
          <path d="M96 24 l2 -8 l5 6" stroke="#1d7d52" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
          <circle cx={122} cy={19} r={2.6} fill="#0b1430" />
          <path d="M131 25 q 5 1 6 5" stroke="#ff8fc8" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
        <path d="M0 45 q 9 -5 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0" stroke="rgba(255,255,255,.4)" strokeWidth="2" fill="none" />
      </svg>
      <span>{Math.round(widest.gap / 7)} weeks between meetings</span>
    </div>
  );
}

export function YearTrace() {
  const { clock, next } = useYear();
  const nextDate = next?.meeting.date;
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
      <div className={`voyage${clock ? " is-live" : ""}`}>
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
          <Serpent />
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
                <li key={m.date} className={`voyage__stop ${s}`} style={{ left: `${pos(m.date)}%`, top: `${wobble(i)}%` }}>
                  {s === "is-next" ? <ShipMark /> : null}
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
