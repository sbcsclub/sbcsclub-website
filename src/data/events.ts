/**
 * Club events and outside opportunities.
 * Only add numbers (participants, prizes, judges) once they're confirmed by dated club records.
 */

export interface ClubEvent {
  id: string;
  name: string;
  schoolYear: string;
  when: string;
  /** YYYY-MM-DD, when the date is set (powers the countdown and the calendar marker) */
  date?: string;
  status: "past" | "upcoming" | "unannounced";
  summary: string;
  /** Photo ids from src/data/photos.ts */
  photoIds: string[];
  video?: {
    src: string;
    poster: string;
    width: number;
    height: number;
    title: string;
    description: string;
  };
}

/** Our own events, newest first. */
export const clubEvents: ClubEvent[] = [
  {
    id: "hackathon-2026-27",
    name: "HackSB 2027",
    schoolYear: "2026–27",
    when: "Saturday, April 3, 2027",
    date: "2027-04-03",
    status: "upcoming",
    summary: "HackSB 2027 at South Brunswick High School. The time and tracks will be posted on the hackathon page and in Google Classroom.",
    photoIds: [],
  },
  {
    id: "hackathon-2025-26",
    name: "HackSB 2026",
    schoolYear: "2025–26",
    when: "Saturday, March 21, 2026",
    status: "past",
    summary:
      "Students split into small teams, took over the cafeteria tables, and built projects on their laptops. Between coding sessions, teams tried to crack a lockbox puzzle using paper clues.",
    photoIds: [
      "hackathon-team-table",
      "hackathon-lockbox",
      "hackathon-team-pizza",
      "hackathon-cafeteria",
      "hackathon-puzzle-cards",
      "hackathon-four",
    ],
    video: {
      src: "/media/hackathon-2025-26-lockbox.mp4",
      poster: "/media/hackathon-2025-26-lockbox-poster.webp",
      width: 640,
      height: 360,
      title: "Lockbox puzzle (20 seconds)",
      description:
        "Short clip: a team leans over a table, passing papers and pencils while trying to open a small metal lockbox. Background chatter, no narration.",
    },
  },
];

export interface Opportunity {
  name: string;
  href: string;
  what: string;
  howWeHelp?: string;
}

/** Competitions run by other organizations. Listed at the 2026–27 kickoff. */
export const opportunities: Opportunity[] = [
  {
    name: "USA Computing Olympiad (USACO)",
    href: "https://usaco.org/",
    what: "Online programming contests held several times a year, with Bronze, Silver, Gold, and Platinum divisions.",
    howWeHelp: "The Competitive Programming workshop practices with real USACO Bronze problems.",
  },
  {
    name: "Congressional App Challenge",
    href: "https://www.congressionalappchallenge.us/",
    what: "A yearly app competition for students, run by members of the U.S. House for their districts. Check the official site for this year's deadline.",
  },
  {
    name: "Garden State Cyber CTF",
    href: "https://gardenstate.ctfd.io/",
    what: "A capture-the-flag cybersecurity competition for New Jersey high school students. Teams of up to four register through a teacher or advisor.",
    howWeHelp: "Ask an advisor if you want to form a team.",
  },
];
