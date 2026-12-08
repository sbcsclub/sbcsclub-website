/* eslint-disable @next/next/no-img-element */
import type { NextPage } from "next";
import React from "react";
import CodeCard from "../../components/Code";
import { Shield } from "../../components/Scene";
import Layout, { Arrow, PageHead } from "../../components/Site";
import { pastWorkshops, workshops, workshopsYear } from "../../data/workshops";
import { withBase } from "../../lib/base";

const WorkshopsPage: NextPage = () => (
  <Layout
    title="Workshops"
    description="The five 2026–27 SBHS CS Club workshops with their rooms, experience levels and student leads, plus past workshops by school year."
    path="/workshops"
  >
    <div className="pg">
      <PageHead labelledBy="ws-h" title={`Workshops for ${workshopsYear}`}>
          <p className="t-lead">
            Pick one for the first five meetings, then a new one for the last five. Students on the board teach every
            workshop, each in its own room.
          </p>
        </PageHead>

      <section className="pg-section" aria-label="This year's workshops">
        <div className="wrap">
          <ul className="ws-cards">
            {workshops.map((w) => (
              <li key={w.slug} className="ws-card spot" style={{ "--c": w.color } as React.CSSProperties}>
                <div className="ws-card__info">
                  <div className="ws-card__icons">
                    <Shield color={w.color} size={56} icon={w.icons[w.icons.length > 1 ? 1 : 0]} />
                    {w.icons.map((ic) => (
                      <img key={ic.file} src={withBase(`/assets/icons/${ic.file}`)} alt={ic.name} width={26} height={26} loading="lazy" />
                    ))}
                  </div>
                  <h2>
                    <a href={withBase(`/workshops/${w.slug}`)}>{w.name}</a>
                  </h2>
                  <p>{w.summary}</p>
                  <dl className="ws-card__facts">
                    <div>
                      <dt>Room</dt>
                      <dd>{w.room}</dd>
                    </div>
                    <div>
                      <dt>Experience</dt>
                      <dd>
                        <span className={`level level--${w.level.tone}`}>{w.level.label}</span>
                      </dd>
                    </div>
                    <div>
                      <dt>Leads</dt>
                      <dd>{w.leads.join(", ")}</dd>
                    </div>
                  </dl>
                  <a className="btn btn--line" href={withBase(`/workshops/${w.slug}`)}>
                    Open the workshop <Arrow />
                  </a>
                </div>
                <div className="ws-card__code" aria-hidden="true">
                  <CodeCard file={w.snippet.file} code={w.snippet.code} icon={w.icons[0]} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pg-section ground-surface" id="archive" aria-labelledby="past-h">
        <div className="wrap">
          <div className="pg-head">
            <h2 id="past-h">Past workshops</h2>
            <p>Topics change every year, based on what board members want to teach.</p>
          </div>
          <div className="grid" style={{ marginTop: "var(--s-7)" }}>
            {pastWorkshops.map((y) => (
              <div className="span-4" key={y.year}>
                <h3>{y.year}</h3>
                <ul className="rows" style={{ marginTop: "var(--s-4)" }}>
                  {y.workshops.map((pw) => (
                    <li key={pw.name}>
                      <span className="rows__name">
                        {pw.link ? (
                          <a className="link" href={pw.link.href} target="_blank" rel="noopener noreferrer">
                            {pw.name}
                          </a>
                        ) : (
                          pw.name
                        )}
                        {pw.topics ? <small>{pw.topics.join(", ")}</small> : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  </Layout>
);

export default WorkshopsPage;
