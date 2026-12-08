import type { NextPage } from "next";
import Link from "next/link";
import React from "react";
import Gallery from "../components/Gallery";
import { ArrowRight } from "../components/Icons";
import Layout from "../components/Layout";
import Photo from "../components/Photo";
import Window from "../components/Window";
import { clubEvents, opportunities } from "../data/events";
import { getPhoto, photosInGroup } from "../data/photos";

const EventsPage: NextPage = () => {
  const upcoming = clubEvents.filter((e) => e.status !== "past");
  const hackathon = clubEvents.find((e) => e.id === "hackathon-2025-26");
  const hacksb = clubEvents.find((e) => e.id === "hacksb-2023-24");

  return (
    <Layout
      title="Events"
      description="SBHS CS Club hackathons, including a photo and video recap of the 2025–26 hackathon, plus outside competitions members can enter."
      path="/events"
    >
      <section aria-labelledby="page-title" className="bg-ink">
        <div className="wrap py-12 sm:py-16">
          <p className="eyebrow text-gold">~/events</p>
          <h1 id="page-title" className="section-title mt-3">
            Events
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">
            The club runs its own hackathons and points members to outside competitions. Here&apos;s what&apos;s coming up
            and what&apos;s already happened.
          </p>
          {upcoming.map((e) => (
            <div key={e.id} className="mt-8 max-w-3xl rounded-xl border-2 border-gold p-5">
              <p className="eyebrow text-gold">Coming up</p>
              <h2 className="mt-1 text-2xl font-semibold">{e.name}</h2>
              <p className="mt-1 text-mutedDark">
                <span className="font-semibold text-white">{e.when}.</span> {e.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {hackathon ? (
        <section aria-labelledby="recap-title" className="on-paper bg-paper text-ink">
          <div className="wrap py-14 sm:py-16">
            <p className="flex flex-wrap gap-2">
              <span className="tag border-ink">Past event</span>
              <span className="tag border-ink">{hackathon.schoolYear} school year</span>
              <span className="tag border-ink">{hackathon.when}</span>
            </p>
            <h2 id="recap-title" className="display mt-4 text-5xl sm:text-6xl">
              {hackathon.name} recap
            </h2>
            <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
              <div className="space-y-4 text-lg text-ink/85">
                <p>{hackathon.summary}</p>
                <p>The video and photos below are from the club&apos;s own hackathon folder.</p>
              </div>
              {hackathon.video ? (
                <Window as="figure" tone="light" path="~/hackathon/lockbox.mp4">
                  <video
                    controls
                    preload="none"
                    playsInline
                    poster={hackathon.video.poster}
                    width={hackathon.video.width}
                    height={hackathon.video.height}
                    className="block aspect-video h-auto w-full bg-ink"
                    aria-describedby="video-desc"
                  >
                    <source src={hackathon.video.src} type="video/mp4" />
                    Your browser can&apos;t play this video.
                  </video>
                  <figcaption className="px-4 py-3">
                    <span className="font-semibold">{hackathon.video.title}.</span>{" "}
                    <span id="video-desc" className="text-mutedLight">
                      {hackathon.video.description}
                    </span>
                  </figcaption>
                </Window>
              ) : null}
            </div>

            <h3 className="eyebrow mt-14 text-mutedLight">Photos · select one to enlarge</h3>
            <div className="mt-4">
              <Gallery photos={photosInGroup("hackathon-2026")} label="Hackathon photos, March 2026" tone="light" />
            </div>
          </div>
        </section>
      ) : null}

      {hacksb ? (
        <section aria-labelledby="hacksb-title" className="on-paper border-t-2 border-ink bg-paper-2 text-ink">
          <div className="wrap grid gap-8 py-14 sm:py-16 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="flex flex-wrap gap-2">
                <span className="tag border-ink">Past event</span>
                <span className="tag border-ink">{hacksb.schoolYear} school year</span>
              </p>
              <h2 id="hacksb-title" className="display mt-4 text-5xl">
                {hacksb.name}
              </h2>
              <p className="mt-4 text-lg text-ink/85">{hacksb.summary}</p>
            </div>
            <figure>
              <Photo photo={getPhoto("hacksb-group")} className="rounded-xl" aspect="aspect-[4/3]" sizes="(min-width: 1024px) 46vw, 94vw" />
              <figcaption className="mt-2 text-sm text-mutedLight">
                Group photo in HackSB shirts. The camera&apos;s date stamp reads May 17, 2024.
              </figcaption>
            </figure>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="outside-title" className="bg-ink">
        <div className="wrap py-14 sm:py-16">
          <h2 id="outside-title" className="display text-5xl">
            Outside competitions
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-mutedDark">
            These are run by other organizations, not by the club. They were shared with members at the 2026–27 kickoff.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {opportunities.map((o) => (
              <li key={o.name} className="border-t-4 border-gold pt-4">
                <h3 className="text-2xl font-semibold leading-snug">
                  <a href={o.href} target="_blank" rel="noopener noreferrer" className="link-dark">
                    {o.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                <p className="mt-2 text-mutedDark">{o.what}</p>
                {o.howWeHelp ? <p className="mt-2 font-semibold">{o.howWeHelp}</p> : null}
              </li>
            ))}
          </ul>
          <Link href="/gallery">
            <a className="btn-ghost-dark mt-12">
              All club photos <ArrowRight size={18} />
            </a>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default EventsPage;
