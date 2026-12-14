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

## Design system

One hand-written stylesheet, `src/styles/globals.css` (no framework, no kit). The site is the club's Viking world (SBHS's mascot is a Viking), drawn by hand in SVG in `components/Scene.tsx`: a fjord at night under the northern lights, a longship with the logo's black-and-gold sail and crest, sea-chart islands for the calendar, a warm hall for the hackathon, and a sunset for the join band.

- **Colors:** night navy `#0b1430`, sea blue `#14306a`, ice `#edf3f8`, text navy `#14203f`, and the logo's gold `#fcc001` for buttons and highlights. Each workshop crew has its own colour (`color` in `src/data/workshops.ts`), used on its shield and cards. Never use gold text on white.
- **Fonts:** Archivo for everything, with headlines in a moderately wide cut (`font-stretch: 112%`) at 800–850 weight. JetBrains Mono is for real code and the class code. Caveat is the handwriting, used only for small notes (polaroid captions, the map's "next stop", the note by the ship).
- **Motion:** the aurora drifts, stars twinkle, the ship bobs and the waves roll. The scene shifts a little with the mouse, and the ship sails right as you scroll. Everything stops for visitors who ask for reduced motion.
- **Photos:** only sharp, well-lit photos of students at work, shown near their own 4:3 shape at moderate sizes. Export from the camera original at 2400px (`scripts/optimize-photo.py <original> <out.webp> --max 2400`). Phone selfies, posed couch or floor shots and dark or blurry photos stay off the homepage. Weak photos that were retired live in `source-media/retired-photos/`.
- **Pages:** the top tabs are Home, Workshops, Calendar, Hackathons, Photos and About (`PAGES` in `components/Site.tsx`). The homepage is a short tour, and each section links to its page. `/events` and `/gallery` redirect to `/hackathons` and `/photos` (`next.config.mjs`).
- **Effects** (`components/Fx.tsx`): the WebGL northern lights (they fall back to the SVG aurora without WebGL), the headline whose letters swell near the cursor, shooting stars (click the sky for one), count-up numbers, the tools ticker, card spotlights and magnetic gold buttons. In `components/Scene.tsx` there's the `</>` constellation, the ship that hops and says something useful when clicked (`crewLines`: the next meeting, the class code, pickup time), and the entrance where the mountains rise and the ship sails in. Sections reveal on scroll, a progress line runs under the nav, and pages fade between each other with the browser's View Transitions. Browsers without these features simply show the page. Everything respects reduced motion, and the canvases pause off screen.
- **More effects:** the logbook photos are a filmstrip (on wide screens the section pins and they slide sideways as you scroll; on phones you swipe). Snow falls in the hero from December to February (New York time), with the mouse as wind. Section headings decode from code symbols on first view, a warm light follows the cursor in the sea chart and the hackathon hall (`data-lantern`), and the hero text fades as you scroll past it. Every inner page's header (`PageHead` in `components/Site.tsx`) has the same life as the homepage: the WebGL aurora behind the mountains, a title that reacts to the cursor, parallax, shooting stars, winter snow and the lantern. Workshop pages show their crew's shield, photo pages pin every photo up as a polaroid, and code samples type themselves in when they scroll into view.
- **Live water and light:** the aurora curtains bend like a flexible string toward the cursor (a 40-point spring simulation in `AuroraGL`, smoothed in the shader) and brighten round it, and a click on the sky sends a ring of light and a ripple through them. It runs at the screen's frame rate and drops to half rate on slow devices. Every wavy section edge (`WaveEdge` in `components/Scene.tsx`) is a small spring simulation: the cursor pushes the surface as it passes, ripples travel and settle, and a click or tap near it makes a splash; it only runs while the water moves. The lantern works by distance, so a cursor just outside a dark section still lights its nearest edge. The tools ticker speeds up with scroll speed, runs backwards after you scroll up, and leans into the motion.
- **The sea chart you can steer** (`VoyagePlay` in `components/Meetings.tsx`): click the sea serpent and it follows the cursor, facing where it's going. On the route it reads the gap between the two meetings around it; away from the route, how many meetings are left from there. Click the ship and it sails along the route, reading how long until the meeting it's nearest (that island lights up); let go and it sails back to the next meeting. Steer the serpent into the ship and it dives, knocks the ship into the air and surfaces on the far side. Arrow keys and Escape work too. Everything reads from `src/data/meetings.ts`.
- **The HackSB opener** (`components/HackOpener.tsx`, top of the hackathon page): one night in a longhouse, filmed by a camera that moves as you scroll. The stage pins and the camera glides between five shots: the whole hall, a push in to the big screen (tracks), the schedule board with a candle clock that burns down (the day), the prize chest and food, and a pull back out of the door into the snow (HackSB 2027 and its countdown). The room is four flat layers at different depths (`DEPTHS`), so moves have parallax; each shot is a box in one layer (`SHOTS`). The words live in `CHAPTERS`, the board's times in `BOARD`. Each year: replace last year's tracks, schedule (`BOARD` and the "day" chapter) and prizes, and keep plans labelled as plans until the board confirms them. Reduced motion cuts between shots instead of moving.
- **The club terminal** (`components/Terminal.tsx`): press <kbd>`</kbd> on any page, or use the footer button, for a command line with `help`, `next`, `hackathon`, `workshops`, `join`, `fees`, `ls`, `cd <page>`, `contact`, `date`, `clear` and `exit`. Up and down recall commands and Tab completes them. Every answer comes from the data files (meetings, events, workshops, faq, site), so there's nothing to update in the terminal itself; add a command by adding a `case` and a line in `COMMANDS`.
- **Photos on the homepage:** the "from the logbook" polaroids (`LOGBOOK` in `src/pages/index.tsx`) open the full-screen viewer, and their handwritten captions come from each photo's `caption`. Keep them sharp, and never add effects that analyze people in photos (colours, faces).
- **The board** on `/about` is grouped by workshop team (each workshop's `leads`), with officers and advisors as plain lists from `src/data/people.ts`. Keep it flat: everyone gets the same card, and no one person is highlighted.
- **Counts** on the homepage (workshops, meetings, student leaders, advisors) are counted from the data files. Don't type numbers in by hand.
- **Workshop meeting photos:** add them to `src/data/photos.ts` with group `"workshops-2026"`. The first three show up on the homepage under "What a meeting looks like", and the whole set opens the photo page.
- **Code previews:** each workshop's `snippet` in `src/data/workshops.ts` is a few lines in the spirit of its early lessons. Keep it short (under 10 lines) and runnable, and never call an API the workshop doesn't use.
- Tool icons are the real logos in `public/assets/icons/`. Never draw one.
- Internal links are plain `<a>` tags (the `next/link` lint rule is off).
- The social preview `public/og.jpg` is 1200×630. If you change the hero, re-render it to match.
- **Icons:** `favicon.ico` (16/32/48), `favicon.png` and `icon-192/512.png` are transparent, made from `public/sbcsclub/logo-outline.png` (the white outline keeps them visible on dark tabs). `apple-touch-icon.png` sits on black, because iOS can't show transparency.

## Local-only folders

`source-media/` is git-ignored. It holds original hackathon photos and video, the previous uncommitted gallery component, and redesign screenshots. It never deploys. Delete it once the originals are safe in Drive.

## Hosting: Vercel and GitHub Pages

The same code deploys to two places on every push to `master`:

- **Vercel** (`https://sbcsclub.vercel.app`): a normal Next.js build (`npm run build`).
- **GitHub Pages** (`https://sbcsclub.github.io/sbcsclub-website/`): a static export (`npm run build:pages`), built and published by `.github/workflows/pages.yml`. It's there for networks that block Vercel.

The Pages site lives in the `/sbcsclub-website` folder, so every internal link and public file path goes through `withBase()` (`src/lib/base.ts`). Use it for any new `href="/..."` or `src="/..."`. Without it, the link works on Vercel but breaks on Pages. To test the Pages build locally, run `npm run build:pages`, then serve the folder that contains `out` renamed to `sbcsclub-website`.

One-time setup: repo **Settings > Pages > Source: GitHub Actions**.

## Hackathon, sponsors and alumni

- The next hackathon's date lives in `src/data/events.ts` (`date: "YYYY-MM-DD"`, `status: "upcoming"`). It drives the homepage countdown, the gold flag on the calendar's sea chart, the calendar file and the Hackathons page.
- Past sponsors are in `src/data/sponsors.ts`, each with its website and logo (from the sponsor's own site, in `public/sponsors/`). Set `logoHasName: true` when the logo already spells out the name.
- Colleges former club members went to are in `src/data/alumni.ts`, strongest CS programs first. Each has its seal or logo in `public/colleges/` (from Wikipedia / Wikimedia Commons). Add a school only once the board confirms it, and never list individual students.

