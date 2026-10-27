import type { NextPage } from "next";
import Link from "next/link";
import React from "react";
import ClassCode from "../components/ClassCode";
import Faq from "../components/Faq";
import { ArrowDown, ArrowRight, External, GitHubIcon, InstagramIcon, MailIcon } from "../components/Icons";
import Layout from "../components/Layout";
import { MeetingCalendar, NextMeetingBand, NextMeetingInline } from "../components/Meetings";
import Photo from "../components/Photo";
import Window from "../components/Window";
import { WorkshopDock, WorkshopList } from "../components/WorkshopList";
import { clubEvents, opportunities } from "../data/events";
import { faq } from "../data/faq";
import { advisors, board, boardYear } from "../data/people";
import { getPhoto } from "../data/photos";
import { site } from "../data/site";
import { workshops } from "../data/workshops";

const leadsBy = (name: string) => workshops.filter((w) => w.leads.includes(name));

const Home: NextPage = () => {
  const hackathon = clubEvents.find((e) => e.id === "hackathon-2025-26");
  const upcoming = clubEvents.find((e) => e.status !== "past");

  return (
    <Layout path="/">
      {/* HERO */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ink">
        <span className="pixels right-4 top-6 hidden lg:block" aria-hidden="true" />
        <div className="wrap grid gap-12 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-16">
          <div>
            <p className="eyebrow text-gold">
              sbhs@csclub:~$ <span className="text-white/70">{site.schoolYear} school year</span>
            </p>
            <h1 id="hero-title" className="mt-5">
              <span className="block text-lg font-semibold text-white/90 sm:text-2xl">South Brunswick High School</span>{" "}
              <span className="display mt-3 block text-[3.15rem] leading-[0.86] text-white sm:text-[5rem] lg:text-[5.6rem] xl:text-[6.4rem]">
                <span className="block">Computer</span> <span className="text-gold">Science</span> Club
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{site.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={site.classroom.url} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Join Google Classroom
                <External size={18} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href="#workshops" className="btn-ghost-dark">
                Explore workshops
                <ArrowDown size={18} />
              </a>
            </div>
            <div className="mt-6 flex flex-col items-start gap-3">
              <ClassCode />
              <NextMeetingInline />
            </div>
          </div>

          <div className="relative">
            <Window as="figure" path="~/photos/kickoff-2026-10-06.jpg" className="relative z-10">
              <Photo
                photo={getPhoto("kickoff-couch")}
                aspect="aspect-[4/3]"
                priority
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 94vw"
              />
              <figcaption className="flex items-center justify-between gap-3 px-3 py-2 text-sm text-mutedDark">
                <span>Kickoff day, Oct 6, 2026</span>
                <Link href="/gallery">
                  <a className="link-dark shrink-0 text-white">More photos</a>
                </Link>
              </figcaption>
            </Window>
            <div className="relative z-20 -mt-2 sm:px-3">
              <WorkshopDock />
            </div>
          </div>
        </div>
      </section>

      <NextMeetingBand />

      {/* WORKSHOPS */}
      <section id="workshops" aria-labelledby="workshops-title" className="on-paper bg-paper text-ink">
        <div className="wrap py-16 sm:py-20">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:items-end">
            <div>
              <p className="eyebrow text-mutedLight">~/workshops · {site.schoolYear}</p>
              <h2 id="workshops-title" className="section-title mt-3">
                Workshops
              </h2>
            </div>
            <p className="max-w-2xl text-lg text-ink/85">
              Pick one workshop for the first five meetings. Student leads teach it in their own room, and you finish with
              something you built. For the last five meetings, you choose something new. Rooms and experience levels are
              listed for each.
            </p>
          </div>
          <div className="mt-10">
            <WorkshopList />
          </div>
          <p className="mt-6">
            <Link href="/workshops#archive">
              <a className="link-light font-semibold">
                Past workshops, 2023–24 to 2025–26 <ArrowRight size={16} className="inline" />
              </a>
            </Link>
          </p>
        </div>
      </section>

      {/* INSIDE A MEETING */}
      <section aria-labelledby="meeting-title" className="bg-ink">
        <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">~/meetings</p>
            <h2 id="meeting-title" className="section-title mt-3">
              What a meeting looks like
            </h2>
            <ol className="mt-8 space-y-5">
              {[
                ["Go to your room", "Head straight to your workshop's room after school with a charged laptop."],
                ["Learn it live", "The leads teach a short lesson and code it in front of you."],
                ["Try it yourself", "Practice problems first, then time on your project. Leads walk around to help."],
                ["Build something", "Each workshop works toward a project, like a Python stats program or a cruise-control simulation."],
              ].map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-mono text-lg font-bold text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-1 text-mutedDark">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Window path="~/how-cs-club-works.sh" className="mt-10" bodyClassName="p-5 font-mono text-sm sm:text-[0.95rem]">
              <h3 className="sr-only">How the year works</h3>
              <p className="text-gold">$ ./how-cs-club-works</p>
              <ol className="mt-3 space-y-1.5 text-white/90">
                <li>1. Join CS Club (Google Classroom)</li>
                <li>2. Choose a workshop</li>
                <li>3. Learn + build for 5 meetings</li>
                <li>4. Complete your project</li>
                <li>5. Choose something new for the last 5 meetings</li>
              </ol>
              <p className="mt-3 text-mutedDark"># from the 2026–27 kickoff slides</p>
            </Window>
          </div>

          <div className="grid content-start gap-3">
            <figure>
              <Photo
                photo={getPhoto("kickoff-lab")}
                aspect="aspect-[16/10]"
                className="rounded-xl"
                sizes="(min-width: 1024px) 46vw, 94vw"
              />
              <figcaption className="mt-2 text-sm text-mutedDark">{getPhoto("kickoff-lab").caption}</figcaption>
            </figure>
            <div className="grid grid-cols-2 gap-3">
              {["kickoff-trivia-board", "kickoff-laptops"].map((id) => (
                <figure key={id}>
                  <Photo photo={getPhoto(id)} aspect="aspect-[4/3]" className="rounded-xl" sizes="(min-width: 1024px) 23vw, 46vw" />
                  <figcaption className="mt-2 text-sm text-mutedDark">{getPhoto(id).caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" aria-labelledby="events-title" className="on-paper bg-paper text-ink">
        <div className="wrap py-16 sm:py-20">
          <p className="eyebrow text-mutedLight">~/events</p>
          <h2 id="events-title" className="section-title mt-3">
            Events
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-ink/85">
            Our own hackathons, plus outside competitions that members can enter.
          </p>

          {upcoming ? (
            <div className="mt-10 flex flex-col gap-3 rounded-xl border-2 border-ink bg-ink p-5 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow text-gold">Coming up</p>
                <h3 className="mt-1 text-2xl font-semibold">{upcoming.name}</h3>
              </div>
              <p className="max-w-xl text-mutedDark">
                <span className="font-semibold text-white">{upcoming.when}.</span> {upcoming.summary}
              </p>
            </div>
          ) : null}

          {hackathon ? (
            <article className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12" aria-labelledby="recap-title">
              <div>
                <p className="flex flex-wrap gap-2">
                  <span className="tag border-ink">Past event</span>
                  <span className="tag border-ink">{hackathon.when}</span>
                </p>
                <h3 id="recap-title" className="display mt-4 text-4xl sm:text-5xl">
                  {hackathon.name} {hackathon.schoolYear}
                </h3>
                <p className="mt-4 text-lg text-ink/85">{hackathon.summary}</p>
                <Link href="/events">
                  <a className="btn-ink mt-6">
                    Photos and video from the hackathon <ArrowRight size={18} />
                  </a>
                </Link>
              </div>
              <div className="grid grid-cols-6 gap-3">
                <Photo
                  photo={getPhoto("hackathon-team-table")}
                  aspect="aspect-[4/3]"
                  className="col-span-6 rounded-xl sm:col-span-4 sm:row-span-2 sm:aspect-auto"
                  sizes="(min-width: 1024px) 38vw, (min-width: 640px) 62vw, 94vw"
                />
                <Photo
                  photo={getPhoto("hackathon-lockbox")}
                  aspect="aspect-[4/3]"
                  className="col-span-3 rounded-xl sm:col-span-2"
                  sizes="(min-width: 1024px) 19vw, (min-width: 640px) 31vw, 47vw"
                />
                <Photo
                  photo={getPhoto("hackathon-team-pizza")}
                  aspect="aspect-[4/3]"
                  className="col-span-3 rounded-xl sm:col-span-2"
                  sizes="(min-width: 1024px) 19vw, (min-width: 640px) 31vw, 47vw"
                />
              </div>
            </article>
          ) : null}

          <div className="mt-16">
            <h3 className="eyebrow text-mutedLight">Outside competitions</h3>
            <p className="mt-2 text-ink/85">Run by other organizations, not the club. Shared with members at the kickoff.</p>
            <ul className="mt-5 grid gap-6 md:grid-cols-3">
              {opportunities.map((o) => (
                <li key={o.name} className="flex flex-col border-t-4 border-ink pt-4">
                  <h4 className="text-xl font-semibold leading-snug">
                    <a href={o.href} target="_blank" rel="noopener noreferrer" className="link-light">
                      {o.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </h4>
                  <p className="mt-2 text-ink/85">{o.what}</p>
                  {o.howWeHelp ? <p className="mt-2 text-sm font-semibold">{o.howWeHelp}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ABOUT / TEAM */}
      <section id="about" aria-labelledby="about-title" className="on-paper border-t-2 border-ink bg-paper-2 text-ink">
        <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-mutedLight">~/about</p>
            <h2 id="about-title" className="section-title mt-3">
              Run by students
            </h2>
            <div className="mt-6 space-y-4 text-lg text-ink/85">
              <p>
                SBHS CS Club is a student-led club at South Brunswick High School. The student board plans the year, and
                board members teach every workshop.
              </p>
              <p>Teacher advisors support the club and answer questions about membership and credit.</p>
            </div>
            <div className="mt-8 rounded-xl border-2 border-ink p-5">
              <h3 className="eyebrow">Advisors</h3>
              <ul className="mt-3 space-y-1 text-xl font-semibold">
                {advisors.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="eyebrow">
              {boardYear} board <span className="text-mutedLight">· as announced by the club</span>
            </h3>
            <ul className="mt-4 divide-y divide-ink/20 border-y-2 border-ink">
              {board.map((m) => {
                const led = leadsBy(m.name);
                return (
                  <li key={m.name} className="grid gap-x-4 gap-y-0.5 py-3 sm:grid-cols-[9.5rem_1fr]">
                    <span className="text-lg font-semibold">{m.name}</span>
                    <span className="text-[0.98rem]">
                      <span className={m.role === "Board Member" ? "text-mutedLight" : "font-semibold"}>{m.role}</span>
                      {led.length ? (
                        <span className="text-mutedLight">
                          {" · leads "}
                          {led.map((w, i) => (
                            <React.Fragment key={w.slug}>
                              {i > 0 ? ", " : ""}
                              <Link href={`/workshops/${w.slug}`}>
                                <a className="link-light text-ink">{w.name}</a>
                              </Link>
                            </React.Fragment>
                          ))}
                        </span>
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section id="join" aria-labelledby="join-title" className="bg-ink">
        <div className="wrap py-16 sm:py-20">
          <p className="eyebrow text-gold">~/join</p>
          <h2 id="join-title" className="section-title mt-3">
            Join the club
          </h2>
          <ol className="mt-10 grid gap-4 lg:grid-cols-3">
            <li>
              <Window tone="gold" path="step 1" className="h-full" bodyClassName="on-gold p-6">
                <h3 className="text-2xl font-bold">Join Google Classroom</h3>
                <p className="mt-2">
                  Announcements, date changes, and workshop materials go here. {site.classroom.note}
                </p>
                <a href={site.classroom.url} target="_blank" rel="noopener noreferrer" className="btn-ink mt-5 w-full sm:w-auto">
                  Open Google Classroom <External size={18} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <div className="mt-4">
                  <ClassCode tone="gold" />
                </div>
              </Window>
            </li>
            <li>
              <Window path="step 2" className="h-full" bodyClassName="p-6">
                <h3 className="text-2xl font-bold">Pick a workshop</h3>
                <p className="mt-2 text-mutedDark">
                  Sign-ups for the first round happened at the Oct 6 kickoff. Joining now? Email{" "}
                  <a href={`mailto:${site.email}`} className="link-dark text-white">
                    {site.email}
                  </a>{" "}
                  and an officer will help you choose.
                </p>
                <a href="#workshops" className="btn-ghost-dark mt-5">
                  Compare workshops <ArrowDown size={18} />
                </a>
              </Window>
            </li>
            <li>
              <Window path="step 3" className="h-full" bodyClassName="p-6">
                <h3 className="text-2xl font-bold">Show up</h3>
                <p className="mt-2 text-mutedDark">
                  After school on meeting days, go to your workshop&apos;s room with a charged laptop. Club credit asks
                  you to attend at least half of the meetings, plus the fees explained in{" "}
                  <a href="#faq-credit" className="link-dark text-white">
                    the FAQ
                  </a>
                  .
                </p>
              </Window>
            </li>
          </ol>

          <div className="mt-16">
            <h3 className="display text-4xl">Meeting calendar</h3>
            <p className="mt-2 text-mutedDark">All published 2026–27 dates. Meetings are on Tuesdays after school.</p>
            <div className="mt-6">
              <MeetingCalendar />
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
            <h3 className="eyebrow text-gold">Contact</h3>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-lg hover:text-gold">
              <MailIcon /> {site.email}
            </a>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-lg hover:text-gold">
              <InstagramIcon /> {site.instagram.handle}
            </a>
            <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-lg hover:text-gold">
              <GitHubIcon /> github.com/{site.github.handle}
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="on-paper bg-paper text-ink">
        <div className="wrap grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow text-mutedLight">~/faq</p>
            <h2 id="faq-title" className="section-title mt-3">
              Questions
            </h2>
            <p className="mt-4 text-lg text-ink/85">
              Still unsure? Email{" "}
              <a href={`mailto:${site.email}`} className="link-light font-semibold">
                {site.email}
              </a>{" "}
              or ask an advisor.
            </p>
          </div>
          <Faq items={faq} />
        </div>
      </section>
    </Layout>
  );
};

export default Home;
