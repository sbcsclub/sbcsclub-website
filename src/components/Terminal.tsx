import React, { useEffect, useRef, useState } from "react";
import { clubEvents } from "../data/events";
import { faq } from "../data/faq";
import { meetings } from "../data/meetings";
import { site } from "../data/site";
import { workshops } from "../data/workshops";
import { withBase } from "../lib/base";
import { clubClock, daysBetween, findNextMeeting, formatMeetingDate, relativeDayLabel } from "../lib/meetings";

/*
  The club terminal: a small command line with the club's real details. Open it with the ` key on any page
  (or the footer button). Everything it prints comes from the same data files as the rest of the site.
  Up and down go through what you typed; Tab completes a command or a page name.
*/

const OPEN_EVENT = "sbcs:terminal";

/** Opens the terminal from anywhere (the footer button uses it). */
export function openTerminal() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

type Line = { id: number; kind: "in" | "out" | "err"; body: React.ReactNode };
type Page = { label: string; href: string };

const COMMANDS: { name: string; does: string }[] = [
  { name: "next", does: "the next meeting" },
  { name: "hackathon", does: "the hackathon date and countdown" },
  { name: "workshops", does: "this year's workshops, rooms and levels" },
  { name: "join", does: "how to join (the Google Classroom code)" },
  { name: "fees", does: "what the club costs" },
  { name: "ls", does: "the site's pages" },
  { name: "cd <page>", does: "go to a page, like cd calendar" },
  { name: "contact", does: "email, Instagram and GitHub" },
  { name: "date", does: "today's date in New York" },
  { name: "clear", does: "clear the screen" },
  { name: "exit", does: "close the terminal" },
];
const NAMES = ["help", ...COMMANDS.map((c) => c.name.split(" ")[0] as string)];

const slugOf = (label: string) => label.toLowerCase();

function Link({ href, children, external = false }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export default function Terminal({ pages }: { pages: Page[] }) {
  const dialog = useRef<HTMLDialogElement | null>(null);
  const input = useRef<HTMLInputElement | null>(null);
  const screen = useRef<HTMLDivElement | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const back = useRef(-1);
  const id = useRef(0);

  const print = (kind: Line["kind"], body: React.ReactNode) => setLines((l) => [...l, { id: ++id.current, kind, body }]);

  const open = () => {
    const d = dialog.current;
    if (!d || d.open) return;
    if (!lines.length) print("out", <>SBHS CS Club terminal. Type <b>help</b> to see the commands.</>);
    d.showModal();
    window.setTimeout(() => input.current?.focus(), 0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "`" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
      e.preventDefault();
      open();
    };
    const onOpen = () => open();
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  });

  useEffect(() => {
    const s = screen.current;
    if (s) s.scrollTop = s.scrollHeight;
  }, [lines]);

  const pageFor = (name: string): Page | undefined => {
    const n = name.toLowerCase().replace(/^\/+|\/+$/g, "");
    if (n === "" || n === "~" || n === "home") return pages[0];
    const page = pages.find((p) => slugOf(p.label) === n || p.href.slice(1) === n);
    if (page) return page;
    const w = workshops.find((x) => n === `workshops/${x.slug}` || x.slug === n);
    return w ? { label: w.name, href: `/workshops/${w.slug}` } : undefined;
  };

  const run = (raw: string) => {
    const text = raw.trim();
    print("in", text);
    if (!text) return;
    const [cmd = "", ...rest] = text.split(/\s+/);
    const arg = rest.join(" ");
    const clock = clubClock();
    switch (cmd.toLowerCase()) {
      case "help":
        print(
          "out",
          <dl className="term__help">
            {COMMANDS.map((c) => (
              <React.Fragment key={c.name}>
                <dt>{c.name}</dt>
                <dd>{c.does}</dd>
              </React.Fragment>
            ))}
          </dl>,
        );
        break;
      case "next": {
        const next = findNextMeeting(meetings, clock);
        if (!next) print("out", "The 2026–27 meeting calendar has ended.");
        else
          print(
            "out",
            <>
              Next meeting: {formatMeetingDate(next.meeting.date)} ({relativeDayLabel(next).toLowerCase()}).
              {next.meeting.note ? <> {next.meeting.note}</> : null} <Link href={withBase("/calendar")}>Full calendar</Link>
            </>,
          );
        break;
      }
      case "hackathon": {
        const h = clubEvents.find((e) => e.status === "upcoming" && e.date);
        if (!h?.date) print("out", "The next hackathon's date isn't set yet.");
        else {
          const days = daysBetween(clock.today, h.date);
          print(
            "out",
            <>
              {h.when}. {days > 1 ? `${days} days to go.` : days === 1 ? "Tomorrow." : days === 0 ? "Today." : ""}{" "}
              <Link href={withBase("/hackathons")}>Hackathon page</Link>
            </>,
          );
        }
        break;
      }
      case "workshops":
        print(
          "out",
          <ul className="term__list">
            {workshops.map((w) => (
              <li key={w.slug}>
                <Link href={withBase(`/workshops/${w.slug}`)}>{w.name}</Link>{" "}
                <span>
                  {w.room}. {w.level.label}.
                </span>
              </li>
            ))}
          </ul>,
        );
        break;
      case "join":
        print(
          "out",
          <>
            Join the Google Classroom with code <b>{site.classroom.code}</b>. {site.classroom.note}{" "}
            <Link href={site.classroom.url} external>
              Open Google Classroom
            </Link>
          </>,
        );
        break;
      case "fees":
        print("out", faq.find((f) => /fees/i.test(f.q))?.a ?? "Ask a board member.");
        break;
      case "ls":
      case "pages":
        print(
          "out",
          <ul className="term__pages">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={withBase(p.href)}>{slugOf(p.label)}</Link>
              </li>
            ))}
          </ul>,
        );
        break;
      case "cd":
      case "open": {
        const page = pageFor(arg);
        if (!page) print("err", arg ? `No page called "${arg}". Type ls to see the pages.` : "Name a page, like cd calendar.");
        else {
          print("out", `Opening ${page.label}…`);
          window.setTimeout(() => window.location.assign(withBase(page.href)), 250);
        }
        break;
      }
      case "contact":
        print(
          "out",
          <ul className="term__list">
            <li>
              <Link href={`mailto:${site.email}`}>{site.email}</Link>
            </li>
            <li>
              <Link href={site.instagram.url} external>
                Instagram {site.instagram.handle}
              </Link>
            </li>
            <li>
              <Link href={site.linkedin.url} external>
                LinkedIn {site.linkedin.handle}
              </Link>
            </li>
            <li>
              <Link href={site.github.url} external>
                GitHub {site.github.handle}
              </Link>
            </li>
          </ul>,
        );
        break;
      case "date":
        print("out", formatMeetingDate(clock.today));
        break;
      case "clear":
        setLines([]);
        break;
      case "exit":
      case "quit":
        dialog.current?.close();
        break;
      default:
        print("err", `Command not found: ${cmd}. Type help to see the commands.`);
    }
  };

  const complete = () => {
    const [cmd = "", ...rest] = value.split(" ");
    if (!rest.length) {
      const hits = NAMES.filter((n) => n.startsWith(cmd.toLowerCase()));
      if (hits.length === 1) setValue(`${hits[0]} `);
      else if (hits.length > 1) print("out", hits.join("   "));
      return;
    }
    if (cmd === "cd" || cmd === "open") {
      const part = rest.join(" ").toLowerCase();
      const names = [...pages.map((p) => slugOf(p.label)), ...workshops.map((w) => `workshops/${w.slug}`)];
      const hits = names.filter((n) => n.startsWith(part));
      if (hits.length === 1) setValue(`${cmd} ${hits[0]}`);
      else if (hits.length > 1) print("out", hits.join("   "));
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (value.trim()) history.current.push(value.trim());
      back.current = -1;
      run(value);
      setValue("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      complete();
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      const h = history.current;
      if (!h.length) return;
      e.preventDefault();
      const up = e.key === "ArrowUp";
      let i = back.current === -1 ? (up ? h.length - 1 : -1) : back.current + (up ? -1 : 1);
      i = Math.max(-1, Math.min(h.length - 1, i));
      back.current = i;
      setValue(i === -1 ? "" : (h[i] ?? ""));
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <dialog
      ref={dialog}
      className="term"
      aria-labelledby="term-title"
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close();
      }}
    >
      <div className="term__bar">
        <span className="term__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <h2 id="term-title">sbcs ~ club terminal</h2>
        <button type="button" className="term__close" onClick={() => dialog.current?.close()} aria-label="Close the terminal">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="term__screen" ref={screen} role="log" aria-live="polite" onClick={() => input.current?.focus()}>
        {lines.map((l) =>
          l.kind === "in" ? (
            <p className="term__in" key={l.id}>
              <span className="term__prompt" aria-hidden="true">
                sbcs:~$
              </span>{" "}
              {l.body}
            </p>
          ) : (
            <div className={`term__out${l.kind === "err" ? " term__out--err" : ""}`} key={l.id}>
              {l.body}
            </div>
          ),
        )}
        <form
          className="term__line"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <label className="term__prompt" htmlFor="term-input">
            sbcs:~$<span className="sr-only"> Type a command</span>
          </label>
          <input
            id="term-input"
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
          />
        </form>
      </div>
    </dialog>
  );
}
