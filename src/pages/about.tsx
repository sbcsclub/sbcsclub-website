import type { NextPage } from "next";
import React from "react";
import { AlumniBanners } from "../components/Banners";
import { Shield } from "../components/Scene";
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from "../components/Icons";
import Layout, { PageHead } from "../components/Site";
import { advisors, board } from "../data/people";
import { site } from "../data/site";
import { workshops } from "../data/workshops";
import { withBase } from "../lib/base";

/*
  Who runs the club, shown flat: everyone gets the same card. The board is grouped by the workshop each
  member teaches (from each workshop's leads in src/data/workshops.ts), then the officer roles and the
  teacher advisors as plain lists.
*/

const initials = (name: string) =>
  name
    .replace(/\./g, "")
    .split(" ")
    .map((p) => p[0])
    .join("");

const AboutPage: NextPage = () => {
  const officers = board.filter((m) => m.role !== "Board Member");
  const roleOf = (name: string) => board.find((m) => m.name === name)?.role;

  return (
    <Layout
      title="About"
      description="Who runs the SBHS CS Club: the student board members who teach each workshop, the executive board, and the teacher advisors."
      path="/about"
    >
      <div className="pg">
        <PageHead labelledBy="about-h" title="About the club">
            <p className="t-lead">
              SBHS CS Club is run by students. A board of {board.length} students plans the year and teaches every
              workshop, and {advisors.length} teachers help us out as advisors.
            </p>
          </PageHead>

        <section className="pg-section" aria-labelledby="teams-h">
          <div className="wrap">
            <div className="section__head">
              <h2 id="teams-h">The board, by workshop</h2>
              <p>Every board member teaches one of this year’s five workshops.</p>
            </div>
            <ul className="teams">
              {workshops.map((w) => (
                <li key={w.slug} className="team spot" style={{ "--c": w.color } as React.CSSProperties}>
                  <a className="team__head" href={withBase(`/workshops/${w.slug}`)}>
                    <Shield color={w.color} icon={w.icons[w.icons.length > 1 ? 1 : 0]} size={40} />
                    <span className="team__text">
                      <span className="team__name">{w.name}</span>
                      <span className="team__room">{w.room}</span>
                    </span>
                  </a>
                  <ul className="team__leads">
                    {w.leads.map((name) => {
                      const role = roleOf(name);
                      return (
                        <li key={name}>
                          <span className="team__mono" aria-hidden="true">
                            {initials(name)}
                          </span>
                          <span>
                            {name}
                            {role && role !== "Board Member" ? <span className="team__role">{role}</span> : null}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pg-section" aria-label="Executive board and advisors">
          <div className="wrap roles">
            <div>
              <h2>Executive board</h2>
              <ul className="role-list">
                {officers.map((m) => (
                  <li key={m.name}>
                    <span className="role-list__name">{m.name}</span>
                    <span className="role-list__role">{m.role}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Teacher advisors</h2>
              <ul className="role-list">
                {advisors.map((a) => (
                  <li key={a}>
                    <span className="role-list__name">{a}</span>
                    <span className="role-list__role">Advisor</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="pg-section alumni alumni--page" aria-labelledby="al-h">
          <div className="wrap">
            <div className="section__head">
              <h2 id="al-h">Where our club alumni went</h2>
              <p>Former club members have gone on to these schools.</p>
            </div>
            <AlumniBanners />
          </div>
        </section>

        <section className="pg-section ground-surface" aria-labelledby="contact-h">
          <div className="wrap">
            <h2 id="contact-h">Get in touch</h2>
            <ul className="contact-cards">
              <li>
                <a className="contact-card contact-card--mail" href={`mailto:${site.email}`}>
                  <span className="contact-card__tile">
                    <MailIcon />
                  </span>
                  <span className="contact-card__label">Email</span>
                  <span className="contact-card__value">{site.email}</span>
                </a>
              </li>
              <li>
                <a className="contact-card contact-card--ig" href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                  <span className="contact-card__tile">
                    <InstagramIcon />
                  </span>
                  <span className="contact-card__label">Instagram</span>
                  <span className="contact-card__value">{site.instagram.handle}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className="contact-card contact-card--in" href={site.linkedin.url} target="_blank" rel="noopener noreferrer">
                  <span className="contact-card__tile">
                    <LinkedInIcon letters />
                  </span>
                  <span className="contact-card__label">LinkedIn</span>
                  <span className="contact-card__value">{site.linkedin.handle}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className="contact-card contact-card--gh" href={site.github.url} target="_blank" rel="noopener noreferrer">
                  <span className="contact-card__tile">
                    <GitHubIcon />
                  </span>
                  <span className="contact-card__label">GitHub</span>
                  <span className="contact-card__value">github.com/{site.github.handle}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default AboutPage;
