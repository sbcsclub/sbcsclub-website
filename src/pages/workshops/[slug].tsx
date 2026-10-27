import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Link from "next/link";
import React from "react";
import NoiseFilterDemo from "../../components/demos/NoiseFilterDemo";
import TwoPointerDemo from "../../components/demos/TwoPointerDemo";
import { ChevronLeft, ChevronRight, External } from "../../components/Icons";
import Layout from "../../components/Layout";
import Window from "../../components/Window";
import WorkshopArt from "../../components/WorkshopArt";
import { LevelTag } from "../../components/WorkshopList";
import { meetingGroups } from "../../data/meetings";
import { site } from "../../data/site";
import { getWorkshop, workshops, workshopsYear, type WorkshopSlug } from "../../data/workshops";
import { formatMeetingDate } from "../../lib/meetings";

interface Props {
  slug: WorkshopSlug;
}

const roundOne = meetingGroups.find((g) => g.title === "Workshop round 1")?.meetings ?? [];
const roundOneStart = roundOne[0]?.date;
const roundOneEnd = roundOne[roundOne.length - 1]?.date;

const linkKindLabel = { slides: "Slides", code: "Code", practice: "Practice", tool: "Tool" } as const;

const WorkshopPage: NextPage<Props> = ({ slug }) => {
  const w = getWorkshop(slug);
  if (!w) return null;
  const index = workshops.findIndex((x) => x.slug === slug);
  const prev = workshops[(index - 1 + workshops.length) % workshops.length];
  const next = workshops[(index + 1) % workshops.length];

  return (
    <Layout title={w.name} description={`${w.summary} ${w.room}. ${w.level.label}.`} path={`/workshops/${w.slug}`}>
      {/* HEADER */}
      <section aria-labelledby="workshop-title" className="bg-ink">
        <div className="wrap pb-12 pt-8 sm:pb-16">
          <nav aria-label="Breadcrumb" className="font-mono text-sm text-mutedDark">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/">
                  <a className="hover:text-gold">Home</a>
                </Link>
                <span aria-hidden="true"> /</span>
              </li>
              <li>
                <Link href="/workshops">
                  <a className="hover:text-gold">Workshops</a>
                </Link>
                <span aria-hidden="true"> /</span>
              </li>
              <li aria-current="page" className="text-white">
                {w.short}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="eyebrow text-gold">Workshop · {workshopsYear}</p>
              <h1 id="workshop-title" className="display mt-3 text-[2.9rem] leading-[0.9] sm:text-6xl lg:text-7xl">
                {w.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">{w.summary}</p>
            </div>
            <Window path={`~/workshops/${w.slug}`} bodyClassName="p-6">
              <WorkshopArt slug={w.slug} className="mx-auto h-auto w-full max-w-sm" />
            </Window>
          </div>

          <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border-2 border-gold bg-gold/60 sm:grid-cols-2 lg:grid-cols-[0.85fr_1.35fr_1fr_1fr]">
            <div className="bg-ink p-5">
              <dt className="eyebrow text-gold">Room</dt>
              <dd className="mt-2 font-mono text-3xl font-bold leading-tight">{w.room}</dd>
            </div>
            <div className="bg-ink p-5">
              <dt className="eyebrow text-gold">Experience</dt>
              <dd className="mt-2">
                <LevelTag level={w.level} tone="dark" />
                <p className="mt-2 text-sm text-mutedDark">{w.level.detail}</p>
              </dd>
            </div>
            <div className="bg-ink p-5">
              <dt className="eyebrow text-gold">Leads</dt>
              <dd className="mt-2 text-lg font-semibold leading-snug">{w.leads.join(", ")}</dd>
            </div>
            <div className="bg-ink p-5">
              <dt className="eyebrow text-gold">Meetings</dt>
              <dd className="mt-2 leading-snug">
                <span className="text-lg font-semibold">5 meetings</span>
                {roundOneStart && roundOneEnd ? (
                  <span className="block text-sm text-mutedDark">
                    Round 1: {formatMeetingDate(roundOneStart, "monthDay")}, {roundOneStart.slice(0, 4)} to{" "}
                    {formatMeetingDate(roundOneEnd, "monthDay")}, {roundOneEnd.slice(0, 4)}.{" "}
                    <Link href="/#calendar">
                      <a className="link-dark text-white">All dates</a>
                    </Link>
                  </span>
                ) : null}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* BODY */}
      <div className="on-paper bg-paper text-ink">
        <div className="wrap grid gap-14 py-14 sm:py-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div className="min-w-0">
            <section aria-labelledby="about-title">
              <h2 id="about-title" className="display text-4xl sm:text-5xl">
                What it&apos;s about
              </h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink/85">
                {w.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {w.caution ? (
                <p className="mt-5 rounded-lg border-2 border-ink bg-paper-2 px-4 py-3 font-semibold">{w.caution}</p>
              ) : null}
            </section>

            <section aria-labelledby="day1-title" className="mt-14">
              <h2 id="day1-title" className="display text-4xl sm:text-5xl">
                Day 1
              </h2>
              <ul className="mt-5 space-y-2.5">
                {w.day1.map((item) => (
                  <li key={item} className="grid grid-cols-[1.5rem_1fr] gap-2 text-lg leading-snug">
                    <span className="mt-2 h-2.5 w-2.5 bg-gold ring-2 ring-ink" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="plan-title" className="mt-14">
              <h2 id="plan-title" className="display text-4xl sm:text-5xl">
                Planned lessons
              </h2>
              <p className="mt-2 text-mutedLight">
                From {w.basedOn}. Plans can change during the year.{w.lessonsNote ? ` ${w.lessonsNote}` : ""}
              </p>
              <ol className="mt-6 border-l-4 border-ink">
                {w.lessons.map((step) => (
                  <li key={step.title} className="relative pb-7 pl-6 last:pb-0">
                    <span className="absolute -left-[0.6rem] top-1.5 h-4 w-4 rounded-sm border-2 border-ink bg-gold" aria-hidden="true" />
                    <h3 className="text-xl font-bold leading-snug">{step.title}</h3>
                    <ul className="mt-2 space-y-1 text-[1.05rem] text-ink/85">
                      {step.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>

            {w.slug === "competitive-programming-algorithms" ? (
              <section aria-labelledby="demo-title" className="mt-14">
                <h2 id="demo-title" className="display text-4xl sm:text-5xl">
                  Try it: two pointers
                </h2>
                <p className="mt-2 max-w-2xl text-lg text-ink/85">
                  The Day 1 example. In a sorted list, start one pointer at each end and move them toward each other
                  until the pair adds up to the target.
                </p>
                <div className="mt-5">
                  <TwoPointerDemo />
                </div>
              </section>
            ) : null}

            {w.slug === "intro-to-control-systems" ? (
              <section aria-labelledby="demo-title" className="mt-14">
                <h2 id="demo-title" className="display text-4xl sm:text-5xl">
                  Try it: smooth a noisy sensor
                </h2>
                <p className="mt-2 max-w-2xl text-lg text-ink/85">
                  The Day 1 mini project in miniature. Drag the slider to average more readings and watch what happens to
                  the noise, and to the delay.
                </p>
                <div className="mt-5">
                  <NoiseFilterDemo />
                </div>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6" aria-label="Workshop summary">
            <Window tone="gold" path="planned build" bodyClassName="p-6">
              <h2 className="eyebrow">What you&apos;ll build</h2>
              <p className="mt-2 text-2xl font-bold leading-tight">{w.build.title}</p>
              <p className="mt-3 leading-relaxed">{w.build.description}</p>
            </Window>

            <div className="rounded-xl border-2 border-ink p-6">
              <h2 className="eyebrow">Tools</h2>
              <ul className="mt-3 space-y-1.5">
                {w.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <h2 className="eyebrow mt-6">Bring</h2>
              <p className="mt-2">A charged laptop. Sign in to Google Classroom with your school account.</p>
            </div>

            {w.links.length ? (
              <div className="rounded-xl border-2 border-ink p-6">
                <h2 className="eyebrow">Links</h2>
                <ul className="mt-3 space-y-3">
                  {w.links.map((l) => (
                    <li key={l.href}>
                      <span className="block font-mono text-[0.7rem] uppercase tracking-wider text-mutedLight">
                        {linkKindLabel[l.kind]}
                        {l.note ? ` · ${l.note}` : ""}
                      </span>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-light font-semibold">
                        {l.label}
                        <External size={14} className="ml-1 inline" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="rounded-xl bg-ink p-6 text-white">
              <h2 className="text-xl font-semibold">Not a member yet?</h2>
              <p className="mt-2 text-mutedDark">
                Join the Classroom with code <span className="font-mono text-gold">{site.classroom.code}</span>, then email{" "}
                <a href={`mailto:${site.email}`} className="link-dark text-white">
                  {site.email}
                </a>{" "}
                about joining this workshop.
              </p>
              <a href={site.classroom.url} target="_blank" rel="noopener noreferrer" className="btn-gold mt-4 w-full">
                Join Google Classroom <External size={18} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </aside>
        </div>

        <nav aria-label="Other workshops" className="border-t-2 border-ink">
          <div className="wrap grid gap-3 py-8 sm:grid-cols-3 sm:items-center">
            {prev ? (
              <Link href={`/workshops/${prev.slug}`}>
                <a className="group inline-flex items-center gap-2 font-semibold">
                  <ChevronLeft size={20} />
                  <span className="link-light">{prev.name}</span>
                </a>
              </Link>
            ) : (
              <span />
            )}
            <Link href="/workshops">
              <a className="link-light text-center font-semibold">All workshops</a>
            </Link>
            {next ? (
              <Link href={`/workshops/${next.slug}`}>
                <a className="group inline-flex items-center justify-end gap-2 font-semibold sm:text-right">
                  <span className="link-light">{next.name}</span>
                  <ChevronRight size={20} />
                </a>
              </Link>
            ) : null}
          </div>
        </nav>
      </div>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = () => ({
  paths: workshops.map((w) => ({ params: { slug: w.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const slug = params?.slug;
  const w = typeof slug === "string" ? getWorkshop(slug) : undefined;
  if (!w) return { notFound: true };
  return { props: { slug: w.slug } };
};

export default WorkshopPage;
