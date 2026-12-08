import type { NextPage } from "next";
import React from "react";
import { calendarFile, RoundLists, YearTrace } from "../components/Meetings";
import { WaveEdge } from "../components/Scene";
import Layout, { JoinButton, PageHead } from "../components/Site";
import { meetingLogistics, meetings } from "../data/meetings";
import { site } from "../data/site";

const CalendarPage: NextPage = () => (
  <Layout
    title="Calendar"
    description={`Every SBHS CS Club meeting date for ${site.schoolYear}, with pickup times and what counts for club credit.`}
    path="/calendar"
  >
    <div className="pg">
      <PageHead labelledBy="cal-h" next="var(--sea)">
          <h1 id="cal-h">Meeting calendar</h1>
          <p className="t-lead">
            {meetings.length} meetings this year, all on Tuesdays after school. Dates can change, so Google Classroom always
            has the latest.
          </p>
          <div className="btn-row">
            <a className="btn btn--ghost" href={calendarFile()} download="sbcsclub-2026-27.ics">
              Add all dates to my calendar
            </a>
            <JoinButton tone="gold" />
          </div>
        </PageHead>

      <section className="calendar calendar--page" aria-label="The year at a glance">
        <div className="wrap">
          <YearTrace />
        </div>
        <WaveEdge color="#fff" className="wave-edge--bottom" />
      </section>

      <section className="pg-section" aria-labelledby="rounds-h">
        <div className="wrap">
          <h2 id="rounds-h">Every date</h2>
          <RoundLists />
        </div>
      </section>

      <section className="pg-section ground-surface" aria-labelledby="days-h">
        <div className="wrap">
          <h2 id="days-h">On meeting days</h2>
          <dl className="facts">
            <div>
              <dt>When</dt>
              <dd>Tuesdays, right after school</dd>
            </div>
            <div>
              <dt>Pickup</dt>
              <dd>Around 4:00 PM</dd>
            </div>
            <div>
              <dt>Late bus</dt>
              <dd>4:15 PM</dd>
            </div>
            <div>
              <dt>Bring</dt>
              <dd>{meetingLogistics.bring}</dd>
            </div>
            <div>
              <dt>Club credit</dt>
              <dd>Come to at least half the meetings</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  </Layout>
);

export default CalendarPage;
