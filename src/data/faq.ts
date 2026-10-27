/**
 * Frequently asked questions. Keep answers short and only state policies the board or advisors
 * have announced. When something isn't decided, point people to the advisors or the club email.
 */

import { advisors } from "./people";
import { site } from "./site";
import { workshops } from "./workshops";

const roomList = workshops.map((w) => `${w.name} in ${w.room}`).join(", ");

export interface FaqItem {
  id: string;
  question: string;
  /** Paragraphs. Plain text only. */
  answer: string[];
}

export const faq: FaqItem[] = [
  {
    id: "beginners",
    question: "Can I join if I've never coded?",
    answer: [
      "Yes. No experience is needed to join the club. Intro to Python is built for first-time coders, and Finance + Quantitative Computing is planned as beginner-friendly.",
    ],
  },
  {
    id: "meeting",
    question: "What happens at a meeting?",
    answer: [
      "After school, go straight to your workshop's room. The student leads teach a short lesson, often coding live, and then you practice and work on your project. Each workshop runs for five meetings.",
    ],
  },
  {
    id: "bring",
    question: "What should I bring?",
    answer: [
      "A charged laptop. Some workshops install software on Day 1, so check your workshop's page. You'll also want your school Google account for Classroom.",
    ],
  },
  {
    id: "where",
    question: "Where do I go?",
    answer: [
      `Each workshop has its own room: ${roomList}. Room assignments are also in the next-meeting panel at the top of the homepage.`,
    ],
  },
  {
    id: "late",
    question: "Can I join after the kickoff?",
    answer: [
      `Join the Google Classroom with code ${site.classroom.code}, then email ${site.email} or ask an advisor so someone can help you pick a workshop.`,
    ],
  },
  {
    id: "choose",
    question: "How do I choose or change workshops?",
    answer: [
      "Workshop sign-ups happened at the Oct 6 kickoff through a Google Form. You take one workshop for the first five meetings and choose something new for the last five.",
      "If you need to switch partway through, ask an advisor or a board member.",
    ],
  },
  {
    id: "credit",
    question: "What counts toward club credit?",
    answer: [
      "The 2026–27 kickoff slides list three requirements: attend at least half of the meetings, pay the district's Pay to Participate fee ($35) through Community Pass, and pay club dues ($15). How dues are collected will be announced later.",
      `For anything about credit that isn't covered here, ask ${advisors.slice(0, -1).join(", ")}, or ${advisors[advisors.length - 1] ?? ""}.`,
    ],
  },
  {
    id: "classes",
    question: "Some workshops mention CS21 or AP CSA. Do I need those classes?",
    answer: [
      "No. They're South Brunswick computer science courses, mentioned only as a rough guide to the experience a workshop expects. Each workshop page explains its level in plain terms.",
    ],
  },
];
