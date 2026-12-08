import type { NextPage } from "next";
import React from "react";
import Gallery from "../components/Gallery";
import Layout, { PageHead } from "../components/Site";
import { clubEvents, opportunities } from "../data/events";
import { photosInGroup } from "../data/photos";

const EventsPage: NextPage = () => {
  const hack = clubEvents.find((e) => e.id === "hackathon-2025-26");
  const upcoming = clubEvents.find((e) => e.status !== "past");

  return (
    <Layout
      title="Hackathons"
      description="Photos and a short video from the SBHS CS Club hackathon in March 2026, plus outside competitions members can enter."
      path="/hackathons"
    >
      <div className="pg">
        <PageHead labelledBy="ev-h" title="The hackathon">
          <p className="t-lead">{hack?.summary}</p>
          {upcoming ? <p className="page-head__note">The 2026–27 hackathon date hasn’t been announced yet. We’ll post it in Google Classroom.</p> : null}
        </PageHead>

        <section className="pg-section" aria-label="Video from March 2026">
          <div className="wrap grid">
            <div className="span-5 pg-head">
              <h2>A look inside</h2>
              <p>Twenty seconds of a team working on the lockbox puzzle.</p>
            </div>
            {hack?.video ? (
              <div className="span-6 start-7 pg-video">
                <video controls preload="none" playsInline poster={hack.video.poster} aria-label={hack.video.description}>
                  <source src={hack.video.src} type="video/mp4" />
                </video>
              </div>
            ) : null}
          </div>
        </section>

        <section className="pg-section" aria-labelledby="ph-h">
          <div className="wrap">
            <h2 id="ph-h" style={{ marginBottom: "var(--s-6)" }}>
              Photos from March 2026
            </h2>
            <Gallery photos={photosInGroup("hackathon-2026")} label="Hackathon photos, March 2026" listClassName="gal gal--polaroid" itemClassName={() => "polaroid"} caption={(p) => p.caption} />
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
