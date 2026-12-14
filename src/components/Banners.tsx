/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef } from "react";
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

/**
 * The banners hang from their tops and swing when the cursor brushes them: each is a damped pendulum, pushed
 * by how far the cursor moves across it (more near the bottom hem, where the lever is longer). Nothing snaps
 * back when the cursor leaves; the cloth just settles.
 */
function useBannerSwing(list: React.RefObject<HTMLUListElement>) {
  useEffect(() => {
    const ul = list.current;
    if (!ul || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(ul.querySelectorAll<HTMLElement>(".college"));
    const rest: number[] = items.map((_, i) => (i % 2 ? 1.5 : -1.5));
    const angle = rest.slice();
    const spin = items.map(() => 0);
    let raf = 0;
    let last = 0;
    let px: number | null = null;
    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - (last || now)) / 1000);
      last = now;
      let busy = false;
      items.forEach((el, i) => {
        // about 1.3 s a swing, gently damped: two or three visible swings, then still
        spin[i] += (-24 * ((angle[i] ?? 0) - (rest[i] ?? 0)) - 1.6 * (spin[i] ?? 0)) * dt;
        angle[i] = (angle[i] ?? 0) + (spin[i] ?? 0) * dt;
        const off = (angle[i] ?? 0) - (rest[i] ?? 0);
        if (Math.abs(off) > 0.02 || Math.abs(spin[i] ?? 0) > 0.05) busy = true;
        el.style.rotate = `${(rest[i] ?? 0) + 9 * Math.tanh(off / 9)}deg`;
      });
      raf = busy ? requestAnimationFrame(tick) : 0;
      if (!busy) last = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const dx = px === null ? 0 : Math.max(-60, Math.min(60, e.clientX - px));
      px = e.clientX;
      if (!dx) return;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
        const lever = 0.35 + 0.65 * ((e.clientY - r.top) / r.height); // pushing the hem swings it more
        spin[i] = (spin[i] ?? 0) - dx * 0.2 * lever; // pushing right swings the hem right (a negative turn)
      });
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      px = null;
    };
    ul.addEventListener("pointermove", onMove);
    ul.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ul.removeEventListener("pointermove", onMove);
      ul.removeEventListener("pointerleave", onLeave);
      items.forEach((el) => el.style.removeProperty("rotate"));
    };
  }, [list]);
}

/** The colleges former club members went to, each a hanging banner in the school's colours with its logo. */
export function AlumniBanners() {
  const list = useRef<HTMLUListElement>(null);
  useBannerSwing(list);
  return (
    <ul className="colleges" ref={list}>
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
