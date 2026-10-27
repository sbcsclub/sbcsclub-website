import type { NextPage } from "next";
import Link from "next/link";
import React from "react";
import { ArrowRight, External } from "../../components/Icons";
import Layout from "../../components/Layout";
import { WorkshopList } from "../../components/WorkshopList";
import { pastWorkshops, workshopsYear } from "../../data/workshops";

const WorkshopsPage: NextPage = () => (
  <Layout
    title="Workshops"
    description="The five 2026–27 SBHS CS Club workshops with rooms, experience levels, and student leads, plus past workshops by school year."
    path="/workshops"
  >
    <section aria-labelledby="page-title" className="bg-ink">
      <div className="wrap py-12 sm:py-16">
        <p className="eyebrow text-gold">~/workshops</p>
        <h1 id="page-title" className="section-title mt-3">
          Workshops
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">
          Each workshop runs for five meetings and is taught by student board members. You take one at a time, then pick
          something new for the last five meetings of the year.
        </p>
        <Link href="/#next-meeting">
          <a className="btn-ghost-dark mt-7">
            Next meeting and rooms <ArrowRight size={18} />
          </a>
        </Link>
      </div>
    </section>

    <div className="on-paper bg-paper text-ink">
      <section aria-labelledby="current-title" className="wrap py-14 sm:py-16">
        <h2 id="current-title" className="display text-4xl sm:text-5xl">
          {workshopsYear}
        </h2>
        <div className="mt-8">
          <WorkshopList />
        </div>
      </section>

      <section id="archive" aria-labelledby="archive-title" className="border-t-2 border-ink bg-paper-2">
        <div className="wrap py-14 sm:py-16">
          <h2 id="archive-title" className="display text-4xl sm:text-5xl">
            Past workshops
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-ink/85">
            Workshop topics change every year based on what board members want to teach. Topics are listed where the
            club&apos;s slides recorded them.
          </p>
          <div className="mt-10 space-y-12">
            {pastWorkshops.map((year) => (
              <section key={year.year} aria-labelledby={`year-${year.year}`}>
                <h3 id={`year-${year.year}`} className="font-mono text-2xl font-bold">
                  {year.year}
                </h3>
                <ul className="mt-4 grid gap-x-8 gap-y-6 border-t-2 border-ink pt-5 sm:grid-cols-2 lg:grid-cols-3">
                  {year.workshops.map((w) => (
                    <li key={w.name}>
                      <h4 className="text-xl font-bold">{w.name}</h4>
                      {w.topics ? <p className="mt-1 text-ink/85">{w.topics.join(" · ")}</p> : null}
                      {w.projects ? (
                        <p className="mt-1 text-sm text-mutedLight">Projects: {w.projects.join(", ")}</p>
                      ) : null}
                      {w.link ? (
                        <a href={w.link.href} target="_blank" rel="noopener noreferrer" className="link-light mt-1 inline-block text-sm font-semibold">
                          {w.link.label} <External size={13} className="inline" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  </Layout>
);

export default WorkshopsPage;
