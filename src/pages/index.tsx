import type { NextPage } from "next";
import React, { useRef } from "react";
import { AuroraGL, CountUp, KineticTitle, Marquee, ShootingStars, Snow } from "../components/Fx";
import Gallery from "../components/Gallery";
import { AlumniBanners } from "../components/Banners";
import { DaysUntil, hackathon, NextMeetingChip, YearTrace } from "../components/Meetings";
import Pic from "../components/Photo";
import { HeroScene, WaveEdge } from "../components/Scene";
import Layout, { Arrow, JoinButton } from "../components/Site";
import WorkshopPicker from "../components/WorkshopPicker";
import { faq } from "../data/faq";
import { meetingLogistics, meetings } from "../data/meetings";
import { advisors, board } from "../data/people";
import { getPhoto, photosInGroup } from "../data/photos";
import { site } from "../data/site";
import { formatMeetingDate } from "../lib/meetings";
import { workshops } from "../data/workshops";
import { withBase } from "../lib/base";

/*
  Homepage: a short voyage through the club's world, each stop handing off to a page in the top tabs.
  1 hero          the fjord at night, a WebGL aurora, shooting stars, the club's longship (click it)
  2 logbook       a filmstrip of polaroids: the page pins and they slide sideways as you scroll
    counts        this year's numbers, counted from the data
  3 the voyage    the calendar as a sea chart                   -> /calendar
  4 crews         the five workshops, each with its shield      -> /workshops
  5 a meeting     four steps
  6 hackathon     a warm hall, three photos                     -> /hackathons
  7 the crew      the executive board, equal cards              -> /about
  8 alumni        banners (with logos) for the colleges former club members went to
  9 questions
*/

const LOGBOOK = [
  "hackathon-four",
  "hackathon-puzzle-cards",
  "hackathon-pair",
  "hackathon-lockbox",
  "hackathon-team-pizza",
  "hackathon-cafeteria",
  "hackathon-stickers",
  "hackathon-trio",
];

/** The real tools this year's workshops use (from src/data/workshops.ts), for the ticker. */
const TOOLS = [
  { name: "Python", icon: "python.svg" },
  { name: "Java", icon: "java.svg" },
  { name: "pandas", icon: "pandas-icon.svg" },
  { name: "NumPy", icon: "numpy.svg" },
  { name: "VS Code", icon: "visual-studio-code.svg" },
  { name: "matplotlib" },
  { name: "SuperCollider" },
  { name: "LeetCode" },
  { name: "USACO" },
  { name: "HackerRank" },
  { name: "Pololu 3pi+ robots" },
];

const STEPS = [
  {
    title: "Go to your room",
    text: "After school, head to your workshop’s room. Bring a charged laptop.",
    color: "#2f8f9d",
    icon: <path d="M8 34V18L20 9l12 9v16H8Zm9 0v-9h6v9" />,
  },
  {
    title: "Learn it live",
    text: "The leads teach a short lesson and code it in front of you.",
    color: "#7b5ce0",
    icon: <path d="M6 9h28v18H6zM14 33h12M20 27v6M16 15l-4 3 4 3M24 15l4 3-4 3" />,
  },
  {
    title: "Try it yourself",
    text: "Do a few practice problems, then work on your project. The leads walk around and help.",
    color: "#d4472f",
    icon: <path d="M9 11h22v14H9zM5 29h30l-3 4H8zM13 16h6M13 20h10" />,
  },
  {
    title: "Build something",
    text: "Every workshop ends with a project you show off. Then you pick a new workshop.",
    color: "#e0a100",
    icon: <path d="M13 7h14v8a7 7 0 0 1-14 0V7Zm0 3H8a5 5 0 0 0 5 6m14-6h5a5 5 0 0 1-5 6M20 22v6m-6 5h12l-2-5h-8z" />,
  },
];

const initials = (name: string) =>
  name
    .replace(/\./g, "")
    .split(" ")
    .map((p) => p[0])
    .join("");

const Home: NextPage = () => {
  const heroRef = useRef<HTMLElement>(null);
  const officers = board.filter((m) => m.role !== "Board Member");
  const crewOf = (name: string) => workshops.find((w) => w.leads.includes(name));
  const meetingPhotos = photosInGroup("workshops-2026").slice(0, 3);
  const counts = [
    [workshops.length, "workshops", "#2f8f9d"],
    [meetings.length, "meetings this year", "#7b5ce0"],
    [board.length, "student leaders", "#d4472f"],
    [advisors.length, "teacher advisors", "#c88a00"],
  ] as const;

  return (
    <Layout path="/">
      {/* 1. Hero */}
      <section className="hero" ref={heroRef} aria-labelledby="hero-h">
        <HeroScene host={heroRef} aurora={<AuroraGL host={heroRef} />} />
        <ShootingStars host={heroRef} />
        <Snow host={heroRef} />
        <div className="wrap hero__content">
          <p className="hero__school">South Brunswick High School</p>
          <KineticTitle id="hero-h" className="hero__title" words={["Computer", "Science", "Club"]} />
          <p className="hero__lead">
            Pick one of five workshops taught by other students, learn something new, and build a project you’re proud
            of. Never coded before? That’s totally fine.
          </p>
          <div className="btn-row">
            <JoinButton className="magnetic" />
            <a className="btn btn--ghost" href={withBase("/workshops")}>
              See the workshops
            </a>
          </div>
          <NextMeetingChip />
        </div>
        <WaveEdge color="var(--ice)" className="wave-edge--bottom" />
      </section>

      {/* 2. Logbook */}
      <section className="logbook" aria-labelledby="log-h">
        <div className="logbook__pin">
          <div className="wrap logbook__head">
            <h2 id="log-h" className="logbook__title">
              from the logbook
            </h2>
            <p className="logbook__hint" aria-hidden="true">
              <span className="logbook__hint--rail">keep scrolling →</span>
              <span className="logbook__hint--swipe">swipe →</span>
            </p>
          </div>
          <Gallery
            photos={LOGBOOK.map(getPhoto)}
            label="Hackathon photos, March 2026"
            listClassName="polaroids"
            itemClassName={(i) => `polaroid polaroid--${i + 1}`}
            sizes={() => "(min-width: 1024px) 300px, 46vw"}
            caption={(p) => p.caption}
          />
        </div>
      </section>

      <section className="counts-band" aria-label="This year">
        <div className="wrap">
          <ul className="counts">
            {counts.map(([n, label, color]) => (
              <li key={label} className="spot" style={{ "--c": color } as React.CSSProperties}>
                <span className="counts__n">
                  <CountUp value={n} />
                </span>
                <span className="counts__label">{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <WaveEdge color="var(--sea)" className="wave-edge--bottom" />
      </section>

      <div className="marquee-band">
        <Marquee label="Tools our workshops use" items={TOOLS} />
      </div>

      {/* 3. The voyage (calendar) */}
      <section className="calendar" aria-labelledby="cal-h" data-lantern>
        <div className="lantern" aria-hidden="true" />
        <div className="wrap">
          <div className="calendar__head">
            <h2 id="cal-h">
              The <span className="nowrap">{site.schoolYear}</span> voyage
            </h2>
            <div className="calendar__aside">
              <p>
                {meetings.length} stops, all on Tuesdays after school. {meetingLogistics.pickup} Come to at least half of
                them to get club credit.
              </p>
              <a className="link link--light" href={withBase("/calendar")}>
                Full calendar <Arrow />
              </a>
            </div>
          </div>
          <YearTrace />
        </div>
        <WaveEdge color="#fff" className="wave-edge--bottom" />
      </section>

      {/* 4. Crews (workshops) */}
      <section className="section" aria-labelledby="ws-h">
        <div className="wrap">
          <div className="section__head section__head--split">
            <div>
              <h2 id="ws-h">Pick your crew</h2>
              <p>
                Five workshops, each taught by students in its own room. Pick one for the first five meetings, then a new
                one for the last five.
              </p>
            </div>
            <a className="btn btn--line" href={withBase("/workshops")}>
              All workshop details <Arrow />
            </a>
          </div>
          <WorkshopPicker />
        </div>
      </section>

      {/* 5. A meeting */}
      <section className="section section--ice" aria-labelledby="mt-h">
        <div className="wrap">
          <div className="section__head">
            <h2 id="mt-h">How a meeting goes</h2>
          </div>
          <ol className="steps">
            {STEPS.map((st, i) => (
              <li key={st.title} className="steps__item" style={{ "--c": st.color } as React.CSSProperties}>
                <span className="steps__icon" aria-hidden="true">
                  <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    {st.icon}
                  </svg>
                  <span className="steps__n">{i + 1}</span>
                </span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
          {meetingPhotos.length ? (
            <div className={`photo-row photo-row--${meetingPhotos.length}`}>
              {meetingPhotos.map((p) => (
                <div className="frame" key={p.id}>
                  <Pic photo={p} sizes="(min-width: 1024px) 400px, 92vw" />
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <WaveEdge color="var(--hall)" className="wave-edge--bottom" />
      </section>

      {/* 6. Hackathon */}
      <section className="section section--hall" aria-labelledby="hk-h" data-lantern>
        <div className="lantern" aria-hidden="true" />
        <div className="embers" aria-hidden="true" />
        <div className="wrap hack">
          <div className="hack__text">
            <h2 id="hk-h">The hackathon</h2>
            <p>
              In March 2026, teams took over the cafeteria to build projects on their laptops. Between coding sessions,
              they tried to crack a lockbox puzzle.
            </p>
            {hackathon?.date ? (
              <p className="hack__next">
                <span>Next hackathon</span>
                <strong>{formatMeetingDate(hackathon.date, "long")}</strong>
                <DaysUntil date={hackathon.date} className="hack__count" />
              </p>
            ) : null}
            <a className="btn btn--gold" href={withBase("/hackathons")}>
              Hackathon photos and video <Arrow />
            </a>
          </div>
          <div className="mosaic">
            {["hackathon-team-table", "hackathon-team-photo", "hackathon-trio-laptops"].map((id, i) => (
              <div className={`frame frame--warm mosaic__${"abc"[i]}`} key={id}>
                <Pic photo={getPhoto(id)} sizes={i === 0 ? "(min-width: 1024px) 560px, 92vw" : "(min-width: 1024px) 380px, 46vw"} />
              </div>
            ))}
          </div>
        </div>
        <WaveEdge color="#fff" className="wave-edge--bottom" />
      </section>

      {/* 7. The crew */}
      <section className="section" aria-labelledby="ab-h">
        <div className="wrap lead-team">
          <div className="lead-team__text">
            <h2 id="ab-h">Meet the crew</h2>
            <p>
              A board of {board.length} students runs the club and teaches every workshop. {advisors.join(", ")} are our
              teacher advisors.
            </p>
            <a className="btn btn--line" href={withBase("/about")}>
              Meet the whole board <Arrow />
            </a>
          </div>
          <ul className="officer-grid">
            {officers.map((m) => (
              <li key={m.name} className="officer spot" style={{ "--c": crewOf(m.name)?.color ?? "#2f8f9d" } as React.CSSProperties}>
                <span className="officer__mono" aria-hidden="true">
                  {initials(m.name)}
                </span>
                <span className="officer__name">{m.name}</span>
                <span className="officer__role">{m.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Where our club alumni went */}
      <section className="alumni" aria-labelledby="al-h">
        <div className="wrap">
          <div className="section__head">
            <h2 id="al-h">Where our club alumni went</h2>
            <p>Former club members have gone on to these schools.</p>
          </div>
          <AlumniBanners />
        </div>
        <WaveEdge color="var(--ice)" className="wave-edge--bottom" />
      </section>

      {/* 9. Questions */}
      <section className="section section--ice" aria-labelledby="q-h">
        <div className="wrap faq-grid">
          <div className="section__head">
            <h2 id="q-h">Questions</h2>
            <p>
              Ask an advisor, or{" "}
              <a className="link" href={`mailto:${site.email}`}>
                email the club
              </a>
              .
            </p>
          </div>
          <div className="faq">
            {faq.map((item, i) => (
              <details key={item.q} open={i === 0} className="spot">
                <summary>
                  <span>{item.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
