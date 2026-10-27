/**
 * Club events and outside opportunities.
 * Only add numbers (participants, prizes, judges) once they're confirmed by dated club records.
 */

export interface ClubEvent {
  id: string;
  name: string;
  schoolYear: string;
  when: string;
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
    name: "2026–27 Hackathon",
    schoolYear: "2026–27",
    when: "Date not announced yet",
    status: "unannounced",
    summary: "The board hasn't set a date. It will be posted in Google Classroom when it's confirmed.",
    photoIds: [],
  },
  {
    id: "hackathon-2025-26",
    name: "CS Club Hackathon",
    schoolYear: "2025–26",
    when: "March 2026",
    status: "past",
    summary:
      "Students formed small teams, took over the cafeteria tables, and built projects on their laptops. Between coding sessions, teams crowded around a lockbox puzzle with paper clues.",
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
  {
    id: "hacksb-2023-24",
    name: "HackSB",
    schoolYear: "2023–24",
    when: "May 2024",
    status: "past",
    summary: "An earlier club hackathon. Participants wore black HackSB shirts with the Viking logo.",
    photoIds: ["hacksb-group"],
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
