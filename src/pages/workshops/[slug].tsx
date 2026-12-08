/* eslint-disable @next/next/no-img-element */
import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import React from "react";
import NoiseFilterDemo from "../../components/demos/NoiseFilterDemo";
import TwoPointerDemo from "../../components/demos/TwoPointerDemo";
import CodeCard from "../../components/Code";
import { Shield } from "../../components/Scene";
import Layout, { Arrow, PageHead } from "../../components/Site";
import { meetingGroups } from "../../data/meetings";
import { getWorkshop, workshops, type WorkshopSlug } from "../../data/workshops";
import { formatMeetingDate } from "../../lib/meetings";
import { withBase } from "../../lib/base";

interface Props {
  slug: WorkshopSlug;
}

const round1 = meetingGroups[1]?.meetings ?? [];
const roundDates =
  round1.length > 1
    ? `${formatMeetingDate(round1[0]?.date ?? "", "monthDay")} to ${formatMeetingDate(round1[round1.length - 1]?.date ?? "", "monthDay")}`
    : "";

const WorkshopPage: NextPage<Props> = ({ slug }) => {
  const w = getWorkshop(slug);
  if (!w) return null;
  const i = workshops.findIndex((x) => x.slug === slug);
  const next = workshops[(i + 1) % workshops.length];
  const later = w.lessons.slice(1);

  return (
    <Layout title={w.name} description={`${w.summary} ${w.room}, ${w.level.label.toLowerCase()}.`} path={`/workshops/${w.slug}`}>
      <div className="pg">
        <PageHead
          labelledBy="w-h"
          title={w.name}
          eyebrow={
            <nav className="pg-crumbs" aria-label="Breadcrumb">
              <a href={withBase("/")}>Home</a>
              <span aria-hidden="true">/</span>
              <a href={withBase("/workshops")}>Workshops</a>
            </nav>
          }
          aside={<Shield color={w.color} icon={w.icons[w.icons.length > 1 ? 1 : 0]} size={170} />}
        >
          <p className="t-lead">{w.summary}</p>
        </PageHead>

        <section className="pg-section" aria-label="Workshop facts">
          <div className="wrap">
            <dl className="pg-facts" style={{ "--c": w.color } as React.CSSProperties}>
              <div>
                <dt>Room</dt>
                <dd>{w.room}</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>{w.level.label}</dd>
              </div>
              <div>
                <dt>Leads</dt>
                <dd>{w.leads.join(", ")}</dd>
              </div>
              <div>
                <dt>Meetings</dt>
                <dd>Five, {roundDates}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="pg-section" aria-labelledby="about-h">
          <div className="wrap grid">
            <div className="span-6">
              <h2 id="about-h">What you learn</h2>
              <div className="stack-5" style={{ marginTop: "var(--s-5)" }}>
                {w.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p>{w.level.detail}</p>
                {w.caution ? <p className="muted">{w.caution}</p> : null}
              </div>
            </div>
            <div className="span-5 start-8 stack-5">
              <div className="card" style={{ padding: "var(--s-6)" }}>
                <h3>{w.build.title}</h3>
                <p style={{ marginTop: "var(--s-3)" }}>{w.build.description}</p>
              </div>
              <CodeCard file={w.snippet.file} code={w.snippet.code} icon={w.icons[0]} />
            </div>
          </div>
        </section>

        <section className="pg-section" aria-labelledby="plan-h">
          <div className="wrap grid">
            <div className="span-6">
              <h2 id="plan-h">Day 1</h2>
              <ul className="rows" style={{ marginTop: "var(--s-5)" }}>
                {w.day1.map((d) => (
                  <li key={d}>
                    <span className="rows__name" style={{ fontWeight: 400 }}>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-5 start-8">
              <h2>Later meetings</h2>
              {later.length ? (
                <ol className="pg-steps" style={{ marginTop: "var(--s-5)" }}>
                  {later.map((l) => (
                    <li key={l.title}>
                      <h3>{l.title}</h3>
                      <ul>
                        {l.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              ) : (
                <p style={{ marginTop: "var(--s-5)" }}>{w.lessonsNote}</p>
              )}
              <p className="muted" style={{ marginTop: "var(--s-6)" }}>
                Planned from {w.basedOn}. Plans can change during the year.
              </p>
            </div>
          </div>
        </section>

        {w.slug === "competitive-programming-algorithms" || w.slug === "intro-to-control-systems" ? (
          <section className="pg-section ground-surface" aria-labelledby="demo-h">
            <div className="wrap grid">
              <div className="span-5">
                <h2 id="demo-h">{w.slug === "intro-to-control-systems" ? "Smooth a noisy sensor" : "Try the two-pointer search"}</h2>
                <p style={{ marginTop: "var(--s-4)" }}>
                  {w.slug === "intro-to-control-systems"
                    ? "The Day 1 mini project, small enough to play with. Average more readings and watch the noise drop and the delay grow."
                    : "The Day 1 example. In a sorted list, start at both ends and move inward until the pair adds up to the target."}
                </p>
              </div>
              <div className="span-6 start-7">{w.slug === "intro-to-control-systems" ? <NoiseFilterDemo /> : <TwoPointerDemo />}</div>
            </div>
          </section>
        ) : null}

        <section className="pg-section" aria-labelledby="tools-h">
          <div className="wrap grid">
            <div className="span-5">
              <h2 id="tools-h">Tools and links</h2>
              <p style={{ marginTop: "var(--s-4)" }}>Bring a charged laptop. Workshop slides and code go in the club’s Google Classroom.</p>
            </div>
            <ul className="rows span-6 start-7">
              {w.tools.map((t) => (
                <li key={t}>
                  <span className="rows__name">{t}</span>
                </li>
              ))}
              {w.links.map((l) => (
                <li key={l.href}>
                  <span className="rows__name">
                    <a className="link" href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label}
                    </a>
                    {l.note ? <small style={{ display: "block", fontWeight: 400, color: "var(--muted)" }}>{l.note}</small> : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {next ? (
          <section className="pg-section" aria-label="Next workshop">
            <div className="wrap">
              <a className="link" href={withBase(`/workshops/${next.slug}`)}>
                Next workshop: {next.name}
                <Arrow />
              </a>
            </div>
          </section>
        ) : null}
      </div>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = () => ({
  paths: workshops.map((w) => ({ params: { slug: w.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const w = typeof params?.slug === "string" ? getWorkshop(params.slug) : undefined;
  return w ? { props: { slug: w.slug } } : { notFound: true };
};

export default WorkshopPage;
