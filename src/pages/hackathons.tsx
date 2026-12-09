import type { NextPage } from "next";
import React from "react";
import { SponsorBanners } from "../components/Banners";
import Gallery from "../components/Gallery";
import HackOpener from "../components/HackOpener";
import { WaveEdge } from "../components/Scene";
import { DaysUntil, hackathon } from "../components/Meetings";
import Layout, { PageHead } from "../components/Site";
import { clubEvents, opportunities } from "../data/events";
import { photosInGroup } from "../data/photos";
import { withBase } from "../lib/base";
import { formatMeetingDate } from "../lib/meetings";

const EventsPage: NextPage = () => {
  const hack = clubEvents.find((e) => e.id === "hackathon-2025-26");

  return (
    <Layout
      title="Hackathons"
      description="HackSB, the SBHS CS Club hackathon: HackSB 2027 is on April 3, 2027. Last year’s tracks, schedule and prizes, photos and video, past sponsors, and outside competitions."
      path="/hackathons"
    >
      <div className="pg">
        <PageHead labelledBy="ev-h" title="HackSB" next="var(--hall)">
          <p className="t-lead">
            HackSB is the CS Club’s hackathon: one Saturday at SBHS to build a project with your team, learn something
            new at the workshops, and compete for prizes.
          </p>
          {hackathon?.date ? (
            <p className="hack__next hack__next--head">
              <span>Next hackathon</span>
              <strong>{formatMeetingDate(hackathon.date, "long")}</strong>
              <DaysUntil date={hackathon.date} className="hack__count" />
            </p>
          ) : null}
        </PageHead>

        <HackOpener />
        <div className="hackop-edge">
          <WaveEdge color="#fff" className="wave-edge--bottom" />
        </div>

        <section className="pg-section" aria-labelledby="ph-h">
          <div className="wrap">
            <h2 id="ph-h" style={{ marginBottom: "var(--s-6)" }}>
              Photos from HackSB 2026
            </h2>
            <Gallery photos={photosInGroup("hackathon-2026")} label="HackSB 2026 photos" listClassName="gal gal--polaroid" itemClassName={() => "polaroid"} caption={(p) => p.caption} />
          </div>
        </section>

        <section className="pg-section" aria-label="Video from HackSB 2026">
          <div className="wrap grid">
            <div className="span-5 pg-head">
              <h2>A look inside</h2>
              <p>Twenty seconds of a team working on the lockbox puzzle.</p>
            </div>
            {hack?.video ? (
              <div className="span-6 start-7 pg-video">
                <video controls preload="none" playsInline poster={withBase(hack.video.poster)} aria-label={hack.video.description}>
                  <source src={withBase(hack.video.src)} type="video/mp4" />
                </video>
              </div>
            ) : null}
          </div>
        </section>

        <section className="pg-section sponsors" aria-labelledby="sp-h">
          <div className="wrap">
            <div className="section__head">
              <h2 id="sp-h">Past sponsors</h2>
              <p>
                Thank you to the companies that have backed our hackathons. Sponsoring puts your name in front of
                South Brunswick High School’s student coders, on the day and on this page.
              </p>
            </div>
            <SponsorBanners />
          </div>
        </section>

        <section className="pg-section" aria-labelledby="out-h">
          <div className="wrap grid">
            <div className="span-5 pg-head">
              <h2 id="out-h">Outside competitions</h2>
              <p>Other groups run these. We shared them at the kickoff.</p>
            </div>
            <ul className="rows span-6 start-7">
              {opportunities.map((o) => (
                <li key={o.name}>
                  <span className="rows__name">
                    <a className="link" href={o.href} target="_blank" rel="noopener noreferrer">
                      {o.name}
                    </a>
                  </span>
                  <p>
                    {o.what}
                    {o.howWeHelp ? ` ${o.howWeHelp}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default EventsPage;
