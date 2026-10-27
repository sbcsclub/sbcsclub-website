import { CLUB_TIME_ZONE, MEETING_DAY_ROLLOVER_HOUR, type Meeting } from "../data/meetings";

/** The current date (YYYY-MM-DD) and hour (0–23) in New York. */
export interface ClubClock {
  today: string;
  hour: number;
}

export function clubClock(now: Date = new Date()): ClubClock {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CLUB_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    today: `${get("year")}-${get("month")}-${get("day")}`,
    hour: Number(get("hour")) % 24,
  };
}

export type MeetingStatus = "past" | "today" | "upcoming";

export function meetingStatus(date: string, clock: ClubClock): MeetingStatus {
  if (date < clock.today) return "past";
  if (date > clock.today) return "upcoming";
  return clock.hour >= MEETING_DAY_ROLLOVER_HOUR ? "past" : "today";
}

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  return Math.round((toUtc(to) - toUtc(from)) / 86_400_000);
}

export interface NextMeeting {
  meeting: Meeting;
  status: "today" | "upcoming";
  daysAway: number;
}

/** The next meeting that hasn't finished yet, or null when the published calendar is over. */
export function findNextMeeting(list: Meeting[], clock: ClubClock): NextMeeting | null {
  const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date));
  for (const meeting of sorted) {
    const status = meetingStatus(meeting.date, clock);
    if (status === "past") continue;
    return { meeting, status, daysAway: daysBetween(clock.today, meeting.date) };
  }
  return null;
}

export function relativeDayLabel(next: NextMeeting): string {
  if (next.status === "today") return "Today";
  if (next.daysAway === 1) return "Tomorrow";
  return `In ${next.daysAway} days`;
}

type DateStyle = "long" | "short" | "weekday" | "monthDay";

/** Formats a YYYY-MM-DD date without shifting it across time zones. */
export function formatMeetingDate(date: string, style: DateStyle = "long"): string {
  const options: Record<DateStyle, Intl.DateTimeFormatOptions> = {
    long: { weekday: "long", month: "long", day: "numeric", year: "numeric" },
    short: { weekday: "short", month: "short", day: "numeric" },
    weekday: { weekday: "short" },
    monthDay: { month: "short", day: "numeric" },
  };
  return new Intl.DateTimeFormat("en-US", { ...options[style], timeZone: "UTC" }).format(
    new Date(toUtc(date)),
  );
}

function toUtc(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1, 12);
}
