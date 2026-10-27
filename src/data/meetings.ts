/**
 * Published 2026–27 meeting calendar.
 * Source: 2026–27 kickoff slides and board planning doc. "Meeting dates are subject to change."
 *
 * To update: edit the dates below (YYYY-MM-DD). The site works out the next meeting
 * on its own using New York time, so nothing else needs to change.
 */

export const CLUB_TIME_ZONE = "America/New_York";

/**
 * After this hour (New York time) on a meeting day, the site treats that meeting as finished
 * and shows the next one. Club reminders list pickup around 4:00 PM and a 4:15 PM late bus,
 * so 6 PM is a safe cutoff.
 */
export const MEETING_DAY_ROLLOVER_HOUR = 18;

export interface Meeting {
  /** YYYY-MM-DD in New York time */
  date: string;
  /** Short label shown next to the date. Only add labels the board has announced. */
  label?: string;
  /** One-line instruction for members, shown in the "next meeting" panel. */
  note?: string;
}

export interface MeetingGroup {
  title: string;
  description?: string;
  meetings: Meeting[];
}

export const meetingGroups: MeetingGroup[] = [
  {
    title: "Kickoff",
    meetings: [
      {
        date: "2026-10-06",
        label: "Kickoff",
        note: "First meeting of the year: club overview and workshop sign-ups.",
      },
    ],
  },
  {
    title: "Workshop round 1",
    description: "Five meetings in the workshop you signed up for.",
    meetings: [
      {
        date: "2026-10-27",
        label: "First workshop meeting",
        note: "Go straight to your workshop room.",
      },
      { date: "2026-11-24" },
      { date: "2026-12-08" },
      { date: "2027-01-05" },
      { date: "2027-01-26" },
    ],
  },
  {
    title: "Workshop round 2",
    description: "Pick something new for the last five meetings.",
    meetings: [
      { date: "2027-02-16" },
      { date: "2027-03-02" },
      { date: "2027-03-30" },
      { date: "2027-04-13" },
      { date: "2027-04-27" },
    ],
  },
];

export const meetings: Meeting[] = meetingGroups.flatMap((g) => g.meetings);

export const meetingLogistics = {
  when: "After school on selected Tuesdays",
  bring: "A charged laptop",
  pickup: "Pickup around 4:00 PM. Late bus at 4:15 PM.",
  changes: "Dates can change. Check Google Classroom for updates.",
};
