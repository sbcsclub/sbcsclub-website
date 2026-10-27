/**
 * Club-wide facts and links. Update this file at the start of each school year.
 * See MAINTAINING.md for the yearly checklist.
 */

export const site = {
  name: "South Brunswick High School Computer Science Club",
  shortName: "SBHS CS Club",
  schoolYear: "2026–27",
  /** Production URL, used for canonical links, the sitemap and social previews. */
  url: "https://sbcsclub.vercel.app",
  description:
    "Student-led coding workshops, projects, and hackathons at South Brunswick High School. Start with no experience, or bring what you already know.",
  socialImage: "/og.jpg",

  classroom: {
    url: "https://classroom.google.com/c/ODg1MjMwOTgxMDg4?cjc=b2bvgeri",
    code: "b2bvgeri",
    note: "Sign in with your school Google account.",
  },
  email: "csclub@sbschools.org",
  instagram: { url: "https://www.instagram.com/sbcsclub/", handle: "@sbcsclub" },
  github: { url: "https://github.com/sbcsclub", handle: "sbcsclub" },
} as const;

export type NavItem = { label: string; href: string };

/** Main navigation. Each item points at a homepage section. */
export const mainNav: NavItem[] = [
  { label: "Workshops", href: "/#workshops" },
  { label: "Events", href: "/#events" },
  { label: "About", href: "/#about" },
  { label: "Join", href: "/#join" },
];
