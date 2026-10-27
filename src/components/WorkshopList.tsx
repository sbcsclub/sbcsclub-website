import clsx from "clsx";
import Link from "next/link";
import React from "react";
import type { LevelTone, Workshop } from "../data/workshops";
import { workshops } from "../data/workshops";
import { ArrowRight } from "./Icons";
import WorkshopArt from "./WorkshopArt";

const levelSteps: Record<LevelTone, number> = { open: 1, some: 2, experienced: 3 };

/** Experience level as text plus a small three-step meter (the meter is decoration). */
export function LevelTag({ level, tone = "light" }: { level: Workshop["level"]; tone?: "light" | "dark" }) {
  const filled = levelSteps[level.tone];
  const dark = tone === "dark";
  return (
    <span
      className={clsx(
        "tag normal-case tracking-normal",
        level.tone === "open"
          ? dark
            ? "border-gold bg-gold text-ink"
            : "border-ink bg-ink text-gold"
          : dark
          ? "border-white/40 text-white"
          : "border-ink text-ink",
      )}
    >
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={clsx("h-2 w-2 rounded-[2px] border border-current", n <= filled && "bg-current")} />
        ))}
      </span>
      {level.label}
    </span>
  );
}

export function roomLabel(room: string) {
  return room.replace(/^Room /, "");
}

/** Editorial list of current workshops, used on the homepage and /workshops. */
export function WorkshopList({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol className="border-t-2 border-ink">
      {workshops.map((w, i) => (
        <li
          key={w.slug}
          className="group relative grid grid-cols-[4.75rem_1fr] gap-x-4 gap-y-3 border-b-2 border-ink py-6 transition-colors hover:bg-paper-2 sm:grid-cols-[8.5rem_1fr_auto] sm:gap-x-6 lg:grid-cols-[2.5rem_10rem_1fr_10rem_2rem] lg:items-center"
        >
          <span className="hidden font-mono text-sm lg:block" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="row-span-2 self-start rounded-lg bg-ink p-1.5 sm:row-span-1 sm:p-2 lg:self-center">
            <WorkshopArt slug={w.slug} className="h-auto w-full" />
          </div>
          <div className="min-w-0">
            <Heading className="display text-[1.9rem] leading-[0.95] sm:text-4xl">
              <Link href={`/workshops/${w.slug}`}>
                <a className="stretched-link decoration-gold decoration-4 underline-offset-4 group-hover:underline">{w.name}</a>
              </Link>
            </Heading>
            <p className="mt-2 max-w-xl text-[1.02rem] leading-snug text-ink/85">{w.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              <LevelTag level={w.level} />
              <span className="text-sm text-mutedLight">Leads: {w.leads.join(", ")}</span>
            </div>
          </div>
          <div className="col-start-2 sm:col-start-auto sm:text-right lg:text-left">
            <span className="eyebrow block text-mutedLight">Room</span>
            <span className="font-mono text-xl font-bold leading-tight sm:text-2xl">{roomLabel(w.room)}</span>
          </div>
          <ArrowRight
            size={26}
            className="hidden transition-transform group-hover:translate-x-1 lg:block"
          />
        </li>
      ))}
    </ol>
  );
}

/** Five small "app" tiles under the hero photo. */
export function WorkshopDock() {
  return (
    <ul className="flex flex-wrap justify-center gap-2" aria-label="Workshops and rooms">
      {workshops.map((w) => (
        <li key={w.slug} className="w-[calc((100%-1rem)/3)] sm:w-[calc((100%-2rem)/5)]">
          <Link href={`/workshops/${w.slug}`}>
            <a className="group flex h-full flex-col rounded-xl border-2 border-white/20 bg-ink-2 p-2 transition-colors hover:border-gold">
              <WorkshopArt slug={w.slug} className="h-auto w-full" />
              <span className="mt-1.5 block text-sm font-semibold leading-tight text-white group-hover:text-gold">
                {w.short}
                <span className="sr-only">: {w.name}</span>
              </span>
              <span className="mt-0.5 block font-mono text-[0.7rem] leading-tight text-gold">
                <span className="sr-only">Room </span>
                {roomLabel(w.room)}
              </span>
            </a>
          </Link>
        </li>
      ))}
    </ul>
  );
}
