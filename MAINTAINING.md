# Maintaining the SBHS CS Club website

Almost everything you'll update lives in `src/data/`. You shouldn't need to touch page layouts to change dates, rooms, leads, or photos.

## Where to update things

| What | File |
| --- | --- |
| Meeting dates, first-meeting notes, pickup/late-bus line | `src/data/meetings.ts` |
| Workshops: rooms, leads, experience level, lessons, planned build, links | `src/data/workshops.ts` |
| Past workshops archive (by school year) | `pastWorkshops` in `src/data/workshops.ts` |
| Board members and titles, advisors | `src/data/people.ts` |
| Classroom link and code, email, Instagram, GitHub, school year, site URL | `src/data/site.ts` |
| Hackathons and outside competitions | `src/data/events.ts` |
| Photos and captions | `src/data/photos.ts` and `public/photos/<school-year>/` |
| FAQ | `src/data/faq.ts` |
| Sitemap (list of page URLs) | `public/sitemap.xml` |

## The next-meeting panel

You never edit "next meeting" by hand. The site reads today's date in New York time and picks the first meeting in `meetings.ts` that hasn't finished.

- On a meeting day it says **Today** until 6 PM, then moves to the next date (`MEETING_DAY_ROLLOVER_HOUR`).
- After the last date it says the calendar has ended.
- Dates must be `YYYY-MM-DD`. Only add a `label` (like "Kickoff") when the board has announced it.

## Start-of-year checklist

1. `site.ts`: update `schoolYear`, Classroom URL and code.
2. `meetings.ts`: replace the dates and group titles.
3. `people.ts`: copy titles exactly from the board announcement. Use first name + last initial.
4. `workshops.ts`:
   - Move last year's workshops into `pastWorkshops` (name plus a few topics).
   - Add the new workshops. Write from the leads' own slides and outlines, and mark future lessons as planned.
   - If you rename or add a workshop, also add its `slug` to `WorkshopSlug`, add an illustration in `src/components/WorkshopArt.tsx`, and update `public/sitemap.xml`.
5. `events.ts`: add the new hackathon date when it's confirmed; move last year's to a recap.
6. `faq.ts`: re-check credit requirements and fees against the kickoff slides.
7. Run the checks below, then push to `master` (Vercel deploys automatically).

## Adding a photo

1. Keep the original in the club Drive. Don't commit originals or videos to `public/` (they slow the site and Vercel's deploy).
2. iPhone HEIC files: convert first on a Mac: `sips -s format jpeg IMG_1234.HEIC --out IMG_1234.jpg`
3. Make the web copy (needs Python with Pillow):
   ```bash
   python3 scripts/optimize-photo.py IMG_1234.jpg public/photos/2026-27/my-photo.webp
   ```
   Add `--lift 0.85` to brighten a backlit photo.
4. Paste the printed width, height and blurDataURL into a new entry in `src/data/photos.ts`, with:
   - `alt`: what's in the photo, for someone who can't see it.
   - `caption`: short and factual. Use the date from the file, not a guess.
   - `position`: which part to keep when cropped (e.g. `"50% 40%"` keeps faces near the top).

Caption rules: don't name students, don't guess anyone's role (judge, mentor, advisor) from a photo, and keep older photos labeled with their real school year.

## Content rules

- Only publish what the board, advisors, or workshop leads have written down. If something isn't decided, say so or point people to the advisors.
- Don't add numbers (members, participants, prizes, judges) unless they come from dated club records.
- Keep internal officer notes (classroom rules, attendance tracking, sign-up sheets) off the site.
- Don't link Drive folders or files that need a school login or contain student info.

## Checks before you push

```bash
npm install
npm run lint
npm run typecheck
npm run build
```

`npm run dev` starts a local preview at http://localhost:3000.

## Design notes

- Colors: black `#0b0b0c`, gold `#fcc001` (sampled from the logo), warm paper `#f5efe1`. Defined in `tailwind.config.cjs` and `src/styles/globals.css`. Never put gold text on the paper background; it's too faint to read.
- Fonts: Barlow Condensed (headlines), Barlow (text), JetBrains Mono (labels, dates, rooms). Loaded in `src/pages/_document.tsx`.
- The terminal window frame (`src/components/Window.tsx`) and the gold pixel squares come from the club's Instagram posts. Use them for framing, not on every block.
- Workshop illustrations are hand-written SVG in `src/components/WorkshopArt.tsx`. Each draws something from that workshop's real Day 1 material.

## Local-only folders

`source-media/` is git-ignored. It holds original hackathon photos and video, the previous uncommitted gallery component, and redesign screenshots. It never deploys. Delete it once the originals are safe in Drive.
