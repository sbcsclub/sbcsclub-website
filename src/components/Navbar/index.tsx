import clsx from "clsx";
import Image from "next/future/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { mainNav, site } from "../../data/site";
import { CloseIcon, External, MenuIcon } from "../Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const router = useRouter();

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Close on Escape, on a tap outside the header, and after navigating.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  useEffect(() => {
    const onRoute = () => setOpen(false);
    router.events.on("routeChangeStart", onRoute);
    router.events.on("hashChangeStart", onRoute);
    return () => {
      router.events.off("routeChangeStart", onRoute);
      router.events.off("hashChangeStart", onRoute);
    };
  }, [router.events]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur supports-[backdrop-filter]:bg-ink/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="wrap flex h-[var(--header-h)] items-center gap-4">
        <Link href="/">
          <a className="flex min-w-0 items-center gap-3 rounded-md" aria-label={`${site.shortName} home`}>
            <Image src="/brand/logo-mark.png" alt="" width={38} height={38} priority className="h-[38px] w-auto" />
            <span className="display truncate text-[1.45rem] tracking-wide text-white">
              SBHS <span className="text-gold">CS Club</span>
            </span>
          </a>
        </Link>

        <ul className="ml-auto hidden items-center gap-1 md:flex">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <a className="rounded-md px-3 py-2 font-medium text-white/90 transition-colors hover:text-gold">{item.label}</a>
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={site.classroom.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold hidden min-h-[2.5rem] px-4 py-2 text-sm md:inline-flex"
        >
          Join Classroom
          <External size={16} />
          <span className="sr-only">(opens Google Classroom in a new tab)</span>
        </a>

        <button
          ref={buttonRef}
          type="button"
          className="ml-auto inline-flex h-11 items-center gap-2 rounded-full border-2 border-white/30 px-4 font-semibold text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className={clsx("border-t border-white/10 bg-ink md:hidden")}
      >
        <ul className="wrap flex flex-col py-3">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <a
                  className="flex items-center justify-between border-b border-white/10 py-4 text-xl font-semibold text-white"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/gallery">
              <a className="flex items-center justify-between border-b border-white/10 py-4 text-xl font-semibold text-white" onClick={() => setOpen(false)}>
                Photos
              </a>
            </Link>
          </li>
          <li className="pt-5">
            <a href={site.classroom.url} target="_blank" rel="noopener noreferrer" className="btn-gold w-full">
              Join Google Classroom
              <External size={18} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <p className="mt-3 text-center font-mono text-sm text-mutedDark">
              Class code <span className="text-gold">{site.classroom.code}</span>
            </p>
          </li>
        </ul>
      </div>
    </header>
  );
}
