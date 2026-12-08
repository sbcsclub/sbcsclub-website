/**
 * Club photos shown on the site.
 *
 * Rules for captions:
 *  - Describe what's visible and when it was taken (from the file's date or a date stamp).
 *  - Don't name students or guess anyone's role from how they look.
 *  - Keep each photo's school year accurate. Older photos stay labeled as older.
 *
 * Adding a photo: run `python3 scripts/optimize-photo.py <original> public/photos/<year>/<name>.webp`
 * and paste the printed width, height and blurDataURL here. Full steps in MAINTAINING.md.
 */

export type PhotoGroupId = "workshops-2026" | "kickoff-2026" | "hackathon-2026" | "meeting-2024" | "club-2021";

export interface PhotoGroup {
  id: PhotoGroupId;
  title: string;
  schoolYear: string;
  when: string;
  description: string;
}

export const photoGroups: PhotoGroup[] = [
  {
    // Meeting 2 (Oct 27, 2026) onward. Add photos with group "workshops-2026" and they appear on the
    // homepage under "What a meeting looks like" (the first three) and at the top of /gallery.
    id: "workshops-2026",
    title: "Workshop meetings",
    schoolYear: "2026–27",
    when: "From Oct 27, 2026",
    description: "Students in their workshop rooms.",
  },
  {
    id: "kickoff-2026",
    title: "Kickoff meeting",
    schoolYear: "2026–27",
    when: "Oct 6, 2026",
    description: "Workshop sign-ups, a trivia game, and the first group photo of the year.",
  },
  {
    id: "hackathon-2026",
    title: "CS Club Hackathon",
    schoolYear: "2025–26",
    when: "March 2026",
    description: "Teams coding at cafeteria tables, plus a hands-on lockbox puzzle.",
  },
  {
    id: "meeting-2024",
    title: "Club meeting in the cafeteria",
    schoolYear: "2024–25",
    when: "Oct 14, 2024 (date stamp)",
    description: "A full cafeteria during a club meeting.",
  },
  {
    id: "club-2021",
    title: "Club photo",
    schoolYear: "2021–22",
    when: "2021–22",
    description: "From the club's photo archive.",
  },
];

export interface Photo {
  id: string;
  group: PhotoGroupId;
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
  alt: string;
  caption: string;
  /** CSS object-position used when the photo is cropped */
  position?: string;
}

export const photos: Photo[] = [
  // 2026–27 kickoff (photo files dated Oct 6, 2026)
  {
    id: "kickoff-lab",
    group: "kickoff-2026",
    src: "/photos/2026-27/kickoff-lab.webp",
    width: 1600,
    height: 1205,
    blurDataURL:
      "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAQAgCdASoQAAwAA4BaJZQCw7ENZXg+zJ6QAOJXUhRFPUjCMRysq960fNvK1slwcesx9mejEClcUXNH9wm/pIyxnLF5IAvAAAA=",
    alt: "Wide view of a computer lab with rows of monitors, students at the desks, and a slide on the projector.",
    caption: "A full computer lab on kickoff day.",
    position: "50% 50%",
  },
  {
    id: "kickoff-trivia-board",
    group: "kickoff-2026",
    src: "/photos/2026-27/kickoff-trivia-board.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQAgCdASoQAAwAA4BaJYwAAuhdI/I89xCAAP2+AZBuNDgbDCKCb+SLlyVa220gTTdU1X0ztJkuMWGhVHBmRVPo+b8aHPTPqLlbe9m7AKK1vQAmMg1ha90TRbxuC4AA",
    alt: "Students at computer desks face a projected trivia board with categories and point values.",
    caption: "Trivia on the projector during the kickoff.",
    position: "55% 50%",
  },
  {
    id: "kickoff-group",
    group: "kickoff-2026",
    src: "/photos/2026-27/kickoff-group.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAQCdASoQAAwAA4BaJZQAAvmAiGRhfaAA/t/Dj5L7aK7ABqdvqmn8UEm918+ZeQft/+L3rsZtOSI78+9Yve6n530G//JRcYhBGB9e64Sn5AknrwALhh7IAAA=",
    alt: "Group photo of a large group of students in a classroom, standing in front of a pulled-down projector screen.",
    caption: "Group photo at the end of the kickoff.",
    position: "50% 60%",
  },

  // 2025–26 hackathon (photo files dated March 2026)
  {
    id: "hackathon-team-table",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-team-table.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAwAgCdASoQAAwAA4BaJZQCw7YvW9OFiDysAAD94VFoDvX6eiRWiy8dn6bUjE7n+xI8/mp09M1H/1Jjh1oB6PeewoPR7pkEa0YFbQczEhMvzPJMxaXsA68gn947NZgy8P4AAA==",
    alt: "A team around a cafeteria table covered with laptops and water bottles, smiling at the camera.",
    caption: "A team settles in at the hackathon.",
    position: "50% 55%",
  },
  {
    id: "hackathon-lockbox",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-lockbox.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoQAAwAA4BaJZQCdAEO9+4apRB0AP7WJVgM6MF9R8+lHGdnl2vWiyA/92u0Png9rAXXzWZCnT2cEw8WU8RXay/zrrzXLjhJRdYhSvbU4Rz0MkFA3lQyj4O9nQmAAA==",
    alt: "Students huddle over a table, working on a small metal lockbox and paper clues.",
    caption: "Cracking the lockbox puzzle.",
    position: "50% 50%",
  },
  {
    id: "hackathon-team-pizza",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-team-pizza.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAABwAgCdASoQAAwAA4BaJYgCdAYwxqpLdpixPU0AAP6RbuNaQ3MuBOmg140BeYWX51S520VnYU9gPa2Fkt24wuO8LzgwqAm1HlTAmddAr5EzSelOYHeEHPnlsQujP8HrXHYTGGgA",
    alt: "Four students at a round table with laptops and an open pizza box.",
    caption: "Laptops, water bottles, one pizza box.",
    position: "50% 50%",
  },
  {
    id: "hackathon-cafeteria",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-cafeteria.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQAgCdASoQAAwAA4BaJYgCdAEORj4IIA2AAP7ts7YltdAvGzxYsNdV/Z3IR5ReTbrwSVTgjRQMpyyP/1WP9Ceuv2xGvwkauEsY03OrLNHV4VaCu5Xxk912cAmJQJAxeSYOIaR9ialEeqNUUAAAAA==",
    alt: "Students spread across cafeteria tables with laptops; a team in front smiles at the camera.",
    caption: "Teams spread out across the cafeteria.",
    position: "50% 55%",
  },
  {
    id: "hackathon-pair",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-pair.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAABQAgCdASoQAAwAA4BaJYwCdAYulbbBe3NOY7AA/vAWWhIVdibGqNvwTkkefnXS13GoXMPqel5qqPsRn1LZuXjGLLCW1iYC53wRz7u6pVdbXCzMQQAL+RwuWX0FAS5qPv4ItI9549v7QAAA",
    alt: "Two students at a cafeteria table with laptops, smiling.",
    caption: "Hackathon, March 2026.",
    position: "40% 50%",
  },
  {
    id: "hackathon-four",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-four.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAABQAgCdASoQAAwAA4BaJZQC7AYtpbL1cdjApAAA/vOv1ewQtTzlNS4GCXg52hMqwXL9YV++eXncjoQm4k7gFPw2Qfve3oISWnkgaYuwhIKbP7BDI8kTwwg1E+EE4YbjBGE6tvMcCCRzAAAA",
    alt: "Four students coding at a round table by the cafeteria windows.",
    caption: "Heads down at a window table.",
    position: "50% 55%",
  },
  {
    id: "hackathon-trio-laptops",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-trio-laptops.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAQCdASoQAAwAA4BaJYwCdAEO4ynn+gAA/gug4lixvxHw7a2p4E76UYjGMWFcvRe9c8Xde/t1ZmAOeb4WmlF/WOTcpzHaNk/FW51QYhYD1zmioaVAdwgqUAA=",
    alt: "Three students at a table with sticker-covered laptops.",
    caption: "Hackathon, March 2026.",
    position: "50% 45%",
  },
  {
    id: "hackathon-puzzle-cards",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-puzzle-cards.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADwAQCdASoQAAwAA4BaJYwAAsdlJzg2mpAA/uHRzNrZ1z6Hy6DfrOi2V89ilg13XGu411cTjvvdZEpBnFibav1Kl5GFCMt04l49k5RBprtBNSCHTvjPX/vvyVrlQMYnjrzBW9Qbr/YEAAAA",
    alt: "Two students arrange paper cards on a table to work out a puzzle.",
    caption: "Sorting puzzle cards.",
    position: "50% 50%",
  },
  {
    id: "hackathon-stickers",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-stickers.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAQAgCdASoQAAwAA4BaJQBOgMYYtp31BmEmAP5m2pE/CPtsjcSOX34+NlIuCG0T/0h43J3p1uwDLK4jpZK8tCiz4+tK26O8UfP/qOo73BxordpqdOsaVyWmQ1TcUJhPKkHWcAAA",
    alt: "Two students at laptops in the cafeteria; one laptop is covered in stickers.",
    caption: "Hackathon, March 2026.",
    position: "50% 55%",
  },
  {
    id: "hackathon-team-photo",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-team-photo.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAwAgCdASoQAAwAA4BaJQBYdsX66Q8hEthg9AD+8IHyK6hTsvaHYWC2HcITf3C7f3sA91gf7+kLfzDhjLcDqwUl9f7OCEPaGy6pMwljaJvGjZu6lBkPM+pTgQZZAga8p+YwAAAA",
    alt: "Six students pose together in front of a classroom door and window.",
    caption: "A team photo.",
    position: "50% 40%",
  },
  {
    id: "hackathon-trio",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-trio.webp",
    width: 2400,
    height: 1800,
    blurDataURL:
      "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADwAQCdASoQAAwAA4BaJZgCdAC292cBbsAA/uej379dAIgMMwGUmRPgi9SrGr9wTNZDrh4S89gaO3WmpDzprmrKFmz6HbehC1/Q1vhZx+eiOPsNVfdF6dXyF+AUXCnF55yIb0NNniiFS+AA",
    alt: "Three students pose arm in arm next to a bulletin board.",
    caption: "Hackathon, March 2026.",
    position: "50% 35%",
  },

  // 2024–25 (camera date stamp Oct 14, 2024)
  {
    id: "meeting-cafeteria-wide",
    group: "meeting-2024",
    src: "/photos/2024-25/meeting-cafeteria-wide.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAADwAQCdASoQAAwAA4BaJbACdAEfbpN2PUwA/qoJ6mPJ3XwM+uAef/L/8dnTF1CeMKdmxwV4Y8RAnbWL0MUxhG1/zktHO3Z0AtLJyW5mOIGFPLap3iBf/44ATguzzSK/DkAAAA==",
    alt: "A packed cafeteria with students at many tables; a group in front looks at the camera.",
    caption: "A packed cafeteria, Oct 2024.",
    position: "50% 55%",
  },
  {
    id: "meeting-cafeteria-table",
    group: "meeting-2024",
    src: "/photos/2024-25/meeting-cafeteria-table.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAABQAgCdASoQAAwAA4BaJbACdAYtzndohEB5A0AA91CfI1aSrmVbZMNwr72c2qA/vaBjWUT4eOAp8ZXDt3ewhJcRqmTuMVdVbv7o9yLcKhiK0zA5Q4K93Yfabq1axhmuJhjngAAA",
    alt: "Students sit around a cafeteria table, smiling at the camera.",
    caption: "Club meeting, Oct 2024.",
    position: "45% 55%",
  },
  {
    id: "meeting-cafeteria-group",
    group: "meeting-2024",
    src: "/photos/2024-25/meeting-cafeteria-group.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACQAgCdASoQAAwAA4BaJQBOkCYjHF3HzsCLuFGJwAD+bLDNeCnWP/u6WQObOc/BWN9/hQfgDkRIhcLcCXYpFFMCL73PXjXH1nPjEnveAB+TOr0GyHMfOSGW+++C4i+diBQXJ8bD+AAAAA==",
    alt: "A group of students around a round cafeteria table with a laptop.",
    caption: "Club meeting, Oct 2024.",
    position: "50% 50%",
  },


  // 2021–22
  {
    id: "club-group",
    group: "club-2021",
    src: "/photos/2021-22/club-group.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAwAgCdASoQAAwAA4BaJQBOgCPQL54ixR9H4AD+W7CkXMlrbPOoDZF82fug6QV+EjOutnkW82BwBsL2ViZO3N3S13PHSZApUVn+vRO3oDQae5PzanLS8AAA",
    alt: "Club members pose in a school hallway, several in black T-shirts with the Viking logo.",
    caption: "CS Club, 2021–22.",
    position: "50% 60%",
  },
];

export function getPhoto(id: string): Photo {
  const photo = photos.find((p) => p.id === id);
  if (!photo) throw new Error(`Unknown photo id: ${id}`);
  return photo;
}

export function photosInGroup(group: PhotoGroupId): Photo[] {
  return photos.filter((p) => p.group === group);
}
