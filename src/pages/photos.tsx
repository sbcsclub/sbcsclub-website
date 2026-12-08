import type { NextPage } from "next";
import React from "react";
import Gallery from "../components/Gallery";
import Layout, { PageHead } from "../components/Site";
import { photoGroups, photosInGroup } from "../data/photos";

const GalleryPage: NextPage = () => (
  <Layout title="Photos" description="Photos from SBHS CS Club meetings and hackathons, grouped by school year." path="/photos">
    <div className="pg">
      <PageHead labelledBy="g-h" title="Club photos">
          <p className="t-lead">Meetings and hackathons, newest first. Tap any photo to see it bigger.</p>
        </PageHead>
      {photoGroups.map((g) => {
        const list = photosInGroup(g.id);
        if (!list.length) return null;
        return (
          <section className="pg-section" id={g.id} key={g.id} aria-labelledby={`${g.id}-h`}>
            <div className="wrap">
              <h2 id={`${g.id}-h`} style={{ marginBottom: "var(--s-2)" }}>
                {g.title}, {g.schoolYear}
              </h2>
              <p className="muted" style={{ marginBottom: "var(--s-6)" }}>
                {g.when}
              </p>
              <Gallery photos={list} label={`${g.title}, ${g.schoolYear}`} listClassName="gal gal--polaroid" itemClassName={() => "polaroid"} caption={(p) => p.caption} />
            </div>
          </section>
        );
      })}
    </div>
  </Layout>
);

export default GalleryPage;
