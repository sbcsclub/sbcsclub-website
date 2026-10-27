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

export type PhotoGroupId = "kickoff-2026" | "hackathon-2026" | "meeting-2024" | "hacksb-2024" | "club-2021";

export interface PhotoGroup {
  id: PhotoGroupId;
  title: string;
  schoolYear: string;
  when: string;
  description: string;
}

export const photoGroups: PhotoGroup[] = [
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
    id: "hacksb-2024",
    title: "HackSB",
    schoolYear: "2023–24",
    when: "May 17, 2024 (date stamp)",
    description: "Group photo in HackSB shirts.",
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
    id: "kickoff-couch",
    group: "kickoff-2026",
    src: "/photos/2026-27/kickoff-couch.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAABQAgCdASoQAAwAA4BaJYwCsAEVcit1QZHDsAAA/uJI299OF1GCccZXtVeQWnUxCgLoIRy9cf+pz/gnrQzdUc4izQ8wu7Cpu92X2UDYgmlS8JxTpKoMvsirwd4j9NqpObUMLnWAXgAAAA==",
    alt: "A group of students packed onto a couch and chairs with laptops, smiling and making peace signs under a “Keep Calm and Code On” poster.",
    caption: "Kickoff day, Oct 6, 2026.",
    position: "50% 60%",
  },
  {
    id: "kickoff-laptops",
    group: "kickoff-2026",
    src: "/photos/2026-27/kickoff-laptops.webp",
    width: 1600,
    height: 1205,
    blurDataURL:
      "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAABwAgCdASoQAAwAA4BaJQBWAMW/Btuv5/D6NXYAAP7O9eRJuWDV8d4Ubu/VnlPbViW6sDFFVQ5HFl0pehfZRQdY7QPjgIH6AuhX8UdljpfK3pjp4k9obrxHkoplAAAA",
    alt: "Two students smile at the camera from a table with their laptops open.",
    caption: "Laptops out at the kickoff.",
    position: "55% 45%",
  },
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
    id: "kickoff-trivia-teams",
    group: "kickoff-2026",
    src: "/photos/2026-27/kickoff-trivia-teams.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADwAQCdASoQAAwAA4BaJYgCw7Dvn6wKSAAA+OVWo8fpgEkPcAxbrx/OErYwu50cZkV9qYKpaEmZDdF0geDd089M/BHS1fthGq2EeNATACXsz5HhySXcZGgiKr77k6HsIHIEAAAA",
    alt: "Students gather in front of the projected trivia board while others watch from their seats.",
    caption: "Picking the next trivia question.",
    position: "45% 55%",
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
  {
    id: "kickoff-friends",
    group: "kickoff-2026",
    src: "/photos/2026-27/kickoff-friends.webp",
    width: 1600,
    height: 1205,
    blurDataURL:
      "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwAgCdASoQAAwAA4BaJQBOgCF5JIV4/W6sAAD+zXwfHqOm2N7u4rotD451Kthr5EwnbzkRvwsxKk4/DGsj8+LvFa74tXlizaRGuHcHz2dHDkoMN0FgAA==",
    alt: "Three students grin at the camera; one holds a laptop under an arm.",
    caption: "Kickoff, Oct 6, 2026.",
    position: "60% 45%",
  },
  {
    id: "kickoff-floor",
    group: "kickoff-2026",
    src: "/photos/2026-27/kickoff-floor.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAwAgCdASoQAAwAA4BaJYwCdAYsjuINYF4cQAD+rsvgcjkv/YMhglUtF+y4Nit48PZy19B6Uh6hgqHaXuXhiqOYEHowGKpGHh9mAxxCPtqHzMn1IVqNAAAA",
    alt: "A few students sit on the carpet against a wall, relaxed, giving thumbs-up and peace signs.",
    caption: "Finding a spot on the floor.",
    position: "50% 60%",
  },

  // 2025–26 hackathon (photo files dated March 2026)
  {
    id: "hackathon-team-table",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-team-table.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQAgCdASoQAAwAA4BaJZQAD5JtVkxbeuKgAPyI27yrK5BYRoCD2o6DzUlTl+DWGxm4B7NRO1WT5LRENrO7gCv84xBra+3KdOzqSt9Y5B4gOnTvmOmx6SJSQ3OWNCAA",
    alt: "A team around a cafeteria table covered with laptops and water bottles, smiling at the camera.",
    caption: "A team settles in at the hackathon.",
    position: "50% 55%",
  },
  {
    id: "hackathon-lockbox",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-lockbox.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAAAQAgCdASoQAAwAA4BaJZQAAudoiu1/pn0oAP7Hep5nEOnKtWLq565dd2r+F2vC7NoO3rmwF62IFToEheagj/pYpCeOqv/mqMfEWSgjb/9jT2U8lEa1YIueC4BnwKYAAAA=",
    alt: "Students huddle over a table, working on a small metal lockbox and paper clues.",
    caption: "Cracking the lockbox puzzle.",
    position: "50% 50%",
  },
  {
    id: "hackathon-team-pizza",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-team-pizza.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAADQAQCdASoQAAwAA4BaJQBOgMX6bWJ0sAD+W3XDuijRbHFMulrVaHC3J9i/B74crAK6FGtRa7mE2F3vD8Xhl94bu0fMYM4JnXQA7H2xwMPJssqX3ylEM7Z+ygerfrVvaAA=",
    alt: "Four students at a round table with laptops and an open pizza box.",
    caption: "Laptops, water bottles, one pizza box.",
    position: "50% 50%",
  },
  {
    id: "hackathon-cafeteria",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-cafeteria.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAAAQAgCdASoQAAwAA4BaJQBOgCHc23HLRqUAAP7ts7KWAIJ/4+gpTTXibQcdYNpLYfkg30iCh8BREjpgrSQnrr98rzhxMHvTv2twfEN5MhaRcc+v2ZTeeWr0VNpVo1OfrQjUexK321Z4YAAA",
    alt: "Students spread across cafeteria tables with laptops; a team in front smiles at the camera.",
    caption: "Teams spread out across the cafeteria.",
    position: "50% 55%",
  },
  {
    id: "hackathon-pair",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-pair.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAABQAgCdASoQAAwAA4BaJYwC7AYu5bbBENW5UwAA/vAWWpI3YiGPLOYFVouy2WrnWDV7M+P3pjC8FmI2xzT9PzLws54dbbNONRUmhXY0RmE1xcbvBnyJTImZuninqRjGj4V6NCwTXI0AAA==",
    alt: "Two students at a cafeteria table with laptops, smiling.",
    caption: "Hackathon, March 2026.",
    position: "40% 50%",
  },
  {
    id: "hackathon-four",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-four.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAwAgCdASoQAAwAA4BaJZwAD40tYjQU0Cm0AAD+86/V7BC1POU1LgX52EIltDuMWdI+S6xbhlHto4pqQOhWRHVOGdCZpgxDOdvFip6TdhdFuf7WPuxM01GTPsZOcK+7bxhiHVFlYyA4AA==",
    alt: "Four students coding at a round table by the cafeteria windows.",
    caption: "Heads down at a window table.",
    position: "50% 55%",
  },
  {
    id: "hackathon-trio-laptops",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-trio-laptops.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADwAQCdASoQAAwAA4BaJZQC7AEOwEPoVQAA/gug4lixvyPAlCqCeTw7rZhBSmHldg6Z+EXuYtW0VMp0w8pVDvvsSgZvjsflQmWUppK3g8TxwfoQl5OQAA==",
    alt: "Three students at a table with sticker-covered laptops.",
    caption: "Hackathon, March 2026.",
    position: "50% 45%",
  },
  {
    id: "hackathon-puzzle-cards",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-puzzle-cards.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAwAgCdASoQAAwAA4BaJYwAD5JxewifYpkCQAD+13Hos9Hg+LxThJ4xt4d6w7GFj9CeHQF/OpSB6NpCicWGETDdHPT5fvM8dVGk0wmHuMd8dxD62LKxOiSSpRpfRjg6fX+1cuLlfKsAAA==",
    alt: "Two students arrange paper cards on a table to work out a puzzle.",
    caption: "Sorting puzzle cards.",
    position: "50% 50%",
  },
  {
    id: "hackathon-stickers",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-stickers.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADwAQCdASoQAAwAA4BaJQBOgBuK7Vc2hYAA/mbT28fgOrMG7RifINcimzsEREh7eSduXjiWOwjb9E6ePjVLe2EDiPi8zjJUdCI7mvOaOxJg81yxiNnXi5ZJUCkuAhA6l47gwAAA",
    alt: "Two students at laptops in the cafeteria; one laptop is covered in stickers.",
    caption: "Hackathon, March 2026.",
    position: "50% 55%",
  },
  {
    id: "hackathon-team-photo",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-team-photo.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAwAgCdASoQAAwAA4BaJQBOgMX/h1bML90GAAD+7i6WMw2FO2Nobj9/I7y1uGiFl1vzoB8wCq2PzVaQhuxb0zhz/F6kCank6T48cf5LhRPlaPQKYxe/FRBD6JgNEMfCmmAAAA==",
    alt: "Six students pose together in front of a classroom door and window.",
    caption: "A team photo.",
    position: "50% 40%",
  },
  {
    id: "hackathon-trio",
    group: "hackathon-2026",
    src: "/photos/2025-26/hackathon-trio.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAAAQAgCdASoQAAwAA4BaJZACdADp5WF8/apQAP7no9+/XQCJJtebyB/+ClSjv8DDAGnf24THkeG9+w6VlPko5imlNSpfHIAoVvQ1vhY10lt+kYzBhZtwyhr36W5rry4a6iCGn2vabrDnAAAA",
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

  // 2023–24 (camera date stamp May 17, 2024)
  {
    id: "hacksb-group",
    group: "hacksb-2024",
    src: "/photos/2023-24/hacksb-group.webp",
    width: 1600,
    height: 1200,
    blurDataURL:
      "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAwAgCdASoQAAwAA4BaJaACdAEQg/KowUrU4ADLSpms8D72g/yvMFt8kiCPQCKVessJfpKz64aDPqZ2otsckqZL/Kja7VmgpSlABD+AAAA=",
    alt: "Students and adults pose in two rows; many wear black HackSB T-shirts with a Viking logo.",
    caption: "HackSB group photo, May 2024.",
    position: "50% 55%",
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
