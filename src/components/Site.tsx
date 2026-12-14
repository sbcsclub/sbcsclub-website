import Head from "next/head";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { site } from "../data/site";
import { AuroraGL, KineticTitle, ShootingStars, Snow, useSiteFx } from "./Fx";
import { MiniScene, SunsetScene, WaveEdge } from "./Scene";
import Terminal, { openTerminal } from "./Terminal";
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from "./Icons";
import { withBase } from "../lib/base";

/** The site's pages, one tab each. */
export const PAGES = [
  { label: "Home", href: "/" },
  { label: "Workshops", href: "/workshops" },
  { label: "Calendar", href: "/calendar" },
  { label: "Hackathons", href: "/hackathons" },
  { label: "Photos", href: "/photos" },
  { label: "About", href: "/about" },
];

function isCurrent(href: string, path: string) {
  return href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
}

export const MAIN_ACTION = "Join Google Classroom";

export function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg className={`arrow${external ? " arrow--out" : ""}`} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h9M8.5 4 12.5 8l-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function JoinButton({ tone = "gold", className = "" }: { tone?: "gold" | "ink"; className?: string }) {
  return (
    <a className={`btn btn--${tone} ${className}`} href={site.classroom.url} target="_blank" rel="noopener noreferrer">
      {MAIN_ACTION}
      <Arrow external />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Logo() {
  return (
    <a className="logo" href={withBase("/")} aria-label={`${site.shortName}, home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBase("/brand/logo-mark-64.png")} alt="" width={34} height={34} />
      <span>SBHS CS Club</span>
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useRouter();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${open ? " is-open" : ""}`}>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <div className="wrap nav__bar">
        <Logo />
        <nav className="nav__tabs" id="nav-tabs" aria-label="Main">
          {PAGES.map((p) => {
            const current = isCurrent(p.href, pathname);
            return (
              <a key={p.href} href={withBase(p.href)} className={current ? "is-current" : undefined} aria-current={current ? "page" : undefined}>
                {p.label}
              </a>
            );
          })}
          <JoinButton className="nav__join-sm" />
        </nav>
        <JoinButton className="nav__join" />
        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-tabs"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Menu</span>
          <span className="nav__burger" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

function CopyCode() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.classroom.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="code-chip">
      <span className="code-chip__label">Class code</span>
      <code className="code-chip__code">{site.classroom.code}</code>
      <button type="button" className="code-chip__copy" onClick={copy}>
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Class code copied" : ""}
      </span>
    </div>
  );
}

/** Every page ends the same way: the gold join band, then the footer. */
function Closing() {
  return (
    <>
      <section className="join" id="join" aria-labelledby="join-h">
        <SunsetScene />
        <div className="wrap join__grid">
          <div>
            <h2 id="join-h" className="join__title">
              Join the crew for {site.schoolYear}
            </h2>
            <p className="join__lead">
              Join our Google Classroom with your school account. That’s where we post meeting dates, rooms and slides.
              Joining late? Email <a href={`mailto:${site.email}`}>{site.email}</a> and we’ll help you pick a workshop.
            </p>
          </div>
          <div className="join__action">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="join__mascot" src={withBase("/sbcsclub/logo-outline.png")} alt="" width={150} height={150} loading="lazy" />
            <CopyCode />
            <JoinButton tone="gold" className="btn--lg magnetic" />
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="wrap">
          <div className="footer__grid">
            <div className="footer__brand">
              <Logo />
              <p>Student-led coding workshops at South Brunswick High School.</p>
              <button type="button" className="term-open" onClick={openTerminal}>
                <span className="term-open__icon" aria-hidden="true">&gt;_</span>
                Open the club terminal
                <kbd aria-label="or press the backtick key">`</kbd>
              </button>
            </div>
            <div className="footer__col">
              <h2>Pages</h2>
              <ul>
                {PAGES.slice(1).map((p) => (
                  <li key={p.href}>
                    <a href={withBase(p.href)}>{p.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer__col">
              <h2>Contact</h2>
              <ul>
                <li>
                  <a href={`mailto:${site.email}`}>
                    <MailIcon />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                    <InstagramIcon />
                    Instagram {site.instagram.handle}
                  </a>
                </li>
                <li>
                  <a href={site.linkedin.url} target="_blank" rel="noopener noreferrer">
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={site.github.url} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon />
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>© 2026 SBHS Computer Science Club · South Brunswick High School, Monmouth Junction, NJ</span>
            <span className="footer__end">
              <span>
                Website by{" "}
                <a href="https://samuelasefa.vercel.app/" target="_blank" rel="noopener noreferrer">
                  Sammy
                </a>
              </span>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  // a quick, smooth glide to the top (about half a second, however long the page)
                  const start = window.scrollY;
                  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || start < 1) return window.scrollTo(0, 0);
                  const t0 = performance.now();
                  const step = (now: number) => {
                    const k = Math.min(1, (now - t0) / 520);
                    window.scrollTo(0, start * Math.pow(1 - k, 3));
                    if (k < 1) requestAnimationFrame(step);
                  };
                  requestAnimationFrame(step);
                }}
              >
                Back to top
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

/**
 * The top of an inner page: its title over a small piece of the fjord, with the same life as the homepage:
 * the WebGL aurora, a title that reacts to the cursor, mouse parallax, shooting stars (click the sky),
 * winter snow and a lantern glow. `eyebrow` sits above the title, `aside` on the right.
 */
export function PageHead({
  labelledBy,
  title,
  eyebrow,
  aside,
  next = "#fff",
  children,
}: {
  labelledBy: string;
  title: string;
  eyebrow?: React.ReactNode;
  aside?: React.ReactNode;
  next?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  return (
    <section className="page-head" ref={ref} aria-labelledby={labelledBy} data-lantern>
      <MiniScene host={ref} aurora={<AuroraGL host={ref} />} />
      <ShootingStars host={ref} />
      <Snow host={ref} />
      <div className="lantern" aria-hidden="true" />
      <div className={`wrap page-head__inner${aside ? " page-head__inner--aside" : ""}`}>
        <div className="page-head__text">
          {eyebrow}
          <KineticTitle id={labelledBy} words={title.split(" ")} className="page-head__title kt--inline" />
          {children}
        </div>
        {aside ? <div className="page-head__aside">{aside}</div> : null}
      </div>
      <WaveEdge color={next} className="wave-edge--bottom" />
    </section>
  );
}

interface SeoProps {
  /** The page's own title. The homepage passes none. */
  title?: string;
  description?: string;
  path: string;
  noindex?: boolean;
}

function Seo({ title, description = site.description, path, noindex }: SeoProps) {
  const fullTitle = title ? `${title}: SBHS CS Club` : "SBHS CS Club: coding workshops at South Brunswick High School";
  const url = `${site.url}${path === "/" ? "" : path}`;
  const image = `${site.url}${site.socialImage}`;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.shortName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
}

export default function Layout({ children, ...seo }: SeoProps & { children: React.ReactNode }) {
  useSiteFx();
  return (
    <>
      <Seo {...seo} />
      <Nav />
      <main id="top">{children}</main>
      <Closing />
      <Terminal pages={PAGES} />
    </>
  );
}
