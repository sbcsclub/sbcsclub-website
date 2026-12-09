/**
 * Advisors and student board.
 * Sources: 2026–27 kickoff slides (advisors) and the club's 2026–27 board announcement (titles).
 * Use names and titles exactly as the board announced them. Don't add specialties.
 */

export const advisors = ["Mr. Schiff", "Ms. Robles", "Mr. Trainor"];

export type BoardRole = "President" | "Vice President" | "Secretary & Outreach" | "Board Member";

export interface BoardMember {
  name: string;
  role: BoardRole;
}

export const boardYear = "2026–27";

export const board: BoardMember[] = [
  { name: "Samuel A.", role: "President" },
  { name: "Parasme K.", role: "Vice President" },
  { name: "Namrata P.", role: "Secretary & Outreach" },
  { name: "Ishanya M.", role: "Secretary & Outreach" },
  { name: "Raghuram D.", role: "Board Member" },
  { name: "Shubh K.", role: "Board Member" },
  { name: "Daksh G.", role: "Board Member" },
  { name: "Haripranav Y.", role: "Board Member" },
  { name: "Gowri S.", role: "Board Member" },
  { name: "Arham J.", role: "Board Member" },
  { name: "Rohan P.", role: "Board Member" },
  { name: "Darsh S.", role: "Board Member" },
  { name: "Aarush S.", role: "Board Member" },
  { name: "Abhiram D.", role: "Board Member" },
  { name: "Nikhil G.", role: "Board Member" },
  { name: "Arav B.", role: "Board Member" },
];
