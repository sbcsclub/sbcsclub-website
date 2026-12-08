/* eslint-disable @next/next/no-img-element */
import React from "react";
import { alumniColleges } from "../data/alumni";
import { site } from "../data/site";
import { pastSponsors, sponsorSubject } from "../data/sponsors";
import { withBase } from "../lib/base";
import { formatMeetingDate } from "../lib/meetings";
import { DaysUntil, hackathon } from "./Meetings";

/*
  Two kinds of cloth: Viking banners for the hackathon's sponsors (with a third banner asking the next
  sponsor in), and college banners for where former club members went.
*/

const hostOf = (href: string) => href.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function SponsorBanners() {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(sponsorSubject)}`;
  return (
    <div className="banners">
      <span className="banners__pole" aria-hidden="true" />
      <ul className="banners__list">
        {pastSponsors.map((s) => (
          <li key={s.name} className="banner" style={{ "--c": s.color } as React.CSSProperties}>
            <div className="banner__cloth">
              <span className="banner__year">{s.year} sponsor</span>
              <a className={`banner__plaque${s.logoHasName ? " banner__plaque--wide" : ""}`} href={s.href} target="_blank" rel="noopener noreferrer">
                <img src={withBase(s.logo)} alt={`${s.name} logo`} loading="lazy" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <span className={s.logoHasName ? "banner__name banner__name--small" : "banner__name"}>{s.name}</span>
              <a className="banner__link" href={s.href} target="_blank" rel="noopener noreferrer">
                {hostOf(s.href)}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </li>
        ))}
        <li className="banner banner--open">
          <div className="banner__cloth">
            <span className="banner__year">Open for 2027</span>
            <span className="banner__name">Your company here</span>
            {hackathon?.date ? (
              <span className="banner__date">
                {formatMeetingDate(hackathon.date, "long")}
                <DaysUntil date={hackathon.date} className="banner__count" />
              </span>
            ) : null}
            <a className="btn btn--gold banner__cta magnetic" href={mail}>
              Sponsor the hackathon
            </a>
          </div>
        </li>
      </ul>
    </div>
  );
}

/** The colleges former club members went to, each a hanging banner in the school's colours with its logo. */
export function AlumniBanners() {
  return (
    <ul className="colleges">
      {alumniColleges.map((c) => (
        <li key={c.short} className="college" style={{ "--a": c.colors[0], "--b": c.colors[1] } as React.CSSProperties} title={c.name}>
          <div className="college__cloth">
            <span className="college__plaque">
              <img src={withBase(`/colleges/${c.logo}`)} alt="" loading="lazy" />
            </span>
            <span className="college__name" aria-hidden="true">
              {c.short}
            </span>
            <span className="sr-only">{c.name}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
