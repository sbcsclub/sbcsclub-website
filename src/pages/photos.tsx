import type { NextPage } from "next";
import React from "react";
import Gallery from "../components/Gallery";
import Layout from "../components/Layout";
import { photoGroups, photosInGroup } from "../data/photos";

const GalleryPage: NextPage = () => (
  <Layout
    title="Photos"
    description="Photos from SBHS CS Club meetings and hackathons, grouped by school year."
    path="/gallery"
  >
    <section aria-labelledby="page-title" className="bg-ink">
      <div className="wrap py-12 sm:py-16">
        <p className="eyebrow text-gold">~/photos</p>
        <h1 id="page-title" className="section-title mt-3">
          Photos
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">
          Club meetings and hackathons, newest first. Each set is labeled with its school year, so older photos stay
          clearly older.
        </p>
        <nav aria-label="Photo sets" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {photoGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="tag min-h-[2.5rem] border-white/30 px-4 text-white hover:border-gold hover:text-gold">
                  {g.schoolYear} · {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>

    <div className="bg-ink pb-16">
      {photoGroups.map((g) => {
        const list = photosInGroup(g.id);
        if (!list.length) return null;
        return (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="border-t border-white/15">
            <div className="wrap py-10 sm:py-12">
              <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 id={`${g.id}-title`} className="display text-4xl">
                  {g.title} <span className="text-gold">{g.schoolYear}</span>
                </h2>
                <p className="font-mono text-sm text-mutedDark">{g.when}</p>
              </div>
              <p className="mb-6 max-w-2xl text-mutedDark">{g.description}</p>
              <Gallery photos={list} label={`${g.title}, ${g.schoolYear}`} />
            </div>
          </section>
        );
      })}
    </div>
  </Layout>
);

export default GalleryPage;
