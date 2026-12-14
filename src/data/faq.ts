/**
 * Homepage questions. Keep it to five or six, each answer under 50 words and starting with the answer.
 * Only state policies the board or advisors have announced; point anything undecided to the advisors.
 */
export interface FaqItem {
  q: string;
  a: string;
}

// Source: 2026–27 kickoff slides. Confirm the amounts each year (the ship on the sea chart reads the dues too).
export const clubDues = "$15";
export const districtFee = "$35";

export const faq: FaqItem[] = [
  {
    q: "Do I need coding experience?",
    a: "No. Intro to Python is made for first-time coders. Each workshop lists the experience it expects, so pick the one that fits.",
  },
  {
    q: "Can I switch workshops partway through?",
    a: "You pick a new workshop for the last five meetings. To switch sooner, ask a board member.",
  },
  {
    // Source: 2026–27 kickoff slides. Confirm the amounts each year.
    q: "Does the club have fees?",
    a: `Yes, two. There’s the district’s ${districtFee} Pay to Participate fee, which you pay on Community Pass, and ${clubDues} in club dues.`,
  },
];
