import clsx from "clsx";
import Link from "next/link";
import React from "react";
import { meetingGroups, meetingLogistics, meetings } from "../data/meetings";
import { workshops } from "../data/workshops";
import { findNextMeeting, formatMeetingDate, meetingStatus, relativeDayLabel } from "../lib/meetings";
import { useClubClock } from "../lib/useClubClock";
import { ArrowDown, ArrowRight } from "./Icons";

/** Compact one-liner for the hero. */
export function NextMeetingInline() {
  const clock = useClubClock();
  const next = clock ? findNextMeeting(meetings, clock) : null;

  let text: React.ReactNode = <span className="text-mutedDark">{meetingLogistics.when}</span>;
  if (clock && next) {
    text = (
      <>
        <span className="text-mutedDark">Next meeting</span>{" "}
        <span className="font-semibold text-white">{formatMeetingDate(next.meeting.date, "short")}</span>{" "}
        <span className="rounded-full bg-gold px-2 py-0.5 text-ink">{relativeDayLabel(next)}</span>
      </>
    );
  } else if (clock && !next) {
    text = <span className="text-mutedDark">The 2026–27 meeting calendar has ended</span>;
  }

  return (
    <a
      href="#next-meeting"
      className="group inline-flex min-h-[2.75rem] flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-white/20 px-3 py-2 font-mono text-sm hover:border-gold"
    >
      {text}
      <span className="inline-flex items-center gap-1 text-gold">
        rooms <ArrowDown size={14} />
      </span>
    </a>
  );
}

/** Workshop → room lookup, the most-checked detail on meeting days. */
export function RoomTable({ className }: { className?: string }) {
  return (
    <table className={clsx("w-full border-collapse text-left", className)}>
      <caption className="sr-only">Workshop rooms</caption>
      <thead>
        <tr className="border-b-2 border-ink">
          <th scope="col" className="eyebrow py-2 pr-4">
            Workshop
          </th>
          <th scope="col" className="eyebrow py-2 text-right">
            Room
          </th>
        </tr>
      </thead>
      <tbody>
        {workshops.map((w) => (
          <tr key={w.slug} className="border-b border-ink/25">
            <th scope="row" className="py-3 pr-4 align-middle text-base font-semibold leading-snug sm:text-lg">
              <Link href={`/workshops/${w.slug}`}>
                <a className="link-light">{w.name}</a>
              </Link>
            </th>
            <td className="whitespace-nowrap py-3 text-right align-middle font-mono text-lg font-bold sm:text-2xl">
              {w.room.replace(/^Room /, "")}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Gold band under the hero: next meeting + where to go. */
export function NextMeetingBand() {
  const clock = useClubClock();
  const next = clock ? findNextMeeting(meetings, clock) : null;

  let heading: React.ReactNode;
  let body: React.ReactNode;

  if (!clock) {
    heading = "Meetings";
    body = <p className="text-lg">{meetingLogistics.when}. See every date in the calendar below.</p>;
  } else if (!next) {
    heading = "That's a wrap for 2026–27";
    body = (
      <p className="text-lg">
        The published meeting calendar has ended. Watch Google Classroom for next year&apos;s dates.
      </p>
    );
  } else {
    heading = formatMeetingDate(next.meeting.date, "long");
    body = (
      <>
        <p className="flex flex-wrap items-center gap-2">
          <span className="tag border-ink bg-ink text-gold">{relativeDayLabel(next)}</span>
          {next.meeting.label ? <span className="tag border-ink">{next.meeting.label}</span> : null}
        </p>
        <p className="mt-4 text-xl font-semibold leading-snug">
          {next.meeting.note ?? "Go to your workshop's room."}
        </p>
      </>
    );
  }

  return (
    <section id="next-meeting" aria-labelledby="next-meeting-title" className="on-gold relative bg-gold text-ink">
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-14">
        <div className="min-h-[15rem]">
          <p className="eyebrow">{clock && !next ? "Meetings" : "Next meeting"}</p>
          <h2 id="next-meeting-title" className="display mt-3 text-[2.6rem] sm:text-6xl">
            {heading}
          </h2>
          <div className="mt-4">{body}</div>
          <ul className="mt-6 space-y-1.5 text-base">
            <li>
              <span className="font-semibold">When:</span> {meetingLogistics.when}
            </li>
            <li>
              <span className="font-semibold">Bring:</span> {meetingLogistics.bring}
            </li>
            <li>
              <span className="font-semibold">Getting home:</span> {meetingLogistics.pickup}
            </li>
          </ul>
          <p className="mt-5 text-sm">
            {meetingLogistics.changes}{" "}
            <a href="#calendar" className="link-light font-semibold">
              All dates
            </a>
          </p>
        </div>
        <div>
          <h3 className="eyebrow">Where to go</h3>
          <RoomTable className="mt-3" />
        </div>
      </div>
    </section>
  );
}

/** Full calendar, grouped by kickoff and the two workshop rounds. */
export function MeetingCalendar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const clock = useClubClock();
  const next = clock ? findNextMeeting(meetings, clock) : null;
  const dark = tone === "dark";

  return (
    <div id="calendar" className="grid gap-8 sm:grid-cols-3">
      {meetingGroups.map((group) => (
        <div key={group.title}>
          <h3 className={clsx("eyebrow", dark ? "text-gold" : "text-ink")}>{group.title}</h3>
          {group.description ? (
            <p className={clsx("mt-1 text-sm", dark ? "text-mutedDark" : "text-mutedLight")}>{group.description}</p>
          ) : null}
          <ol className="mt-3 space-y-1.5">
            {group.meetings.map((m) => {
              const status = clock ? meetingStatus(m.date, clock) : null;
              const isNext = next?.meeting.date === m.date;
              return (
                <li
                  key={m.date}
                  className={clsx(
                    "flex items-baseline justify-between gap-3 rounded-md px-3 py-2 font-mono text-[0.95rem]",
                    isNext
                      ? "bg-gold font-bold text-ink"
                      : dark
                      ? "border border-white/15"
                      : "border border-ink/20",
                    status === "past" && !isNext && (dark ? "text-white/45" : "text-ink/45"),
                  )}
                >
                  <span>
                    <span className="inline-block w-10">{formatMeetingDate(m.date, "weekday")}</span>
                    {formatMeetingDate(m.date, "monthDay")}
                    <span className={clsx("ml-1", isNext ? "" : "opacity-70")}>{m.date.slice(0, 4)}</span>
                  </span>
                  <span className="text-right text-xs uppercase tracking-wide">
                    {isNext ? "Next" : status === "past" ? "Past" : m.label ?? ""}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
      <p className={clsx("text-sm sm:col-span-3", dark ? "text-mutedDark" : "text-mutedLight")}>
        {meetingLogistics.changes}{" "}
        <Link href="/#faq">
          <a className={dark ? "link-dark" : "link-light"}>
            Questions? See the FAQ <ArrowRight size={14} className="inline" />
          </a>
        </Link>
      </p>
    </div>
  );
}
