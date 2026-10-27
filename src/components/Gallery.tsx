import clsx from "clsx";
import Image from "next/future/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import type { Photo as PhotoData } from "../data/photos";
import { ChevronLeft, ChevronRight, CloseIcon } from "./Icons";
import Photo from "./Photo";

interface GalleryProps {
  photos: PhotoData[];
  /** Label for the viewer, e.g. "Kickoff meeting photos" */
  label: string;
  className?: string;
  tone?: "dark" | "light";
}

/**
 * Photo grid with a full-screen viewer.
 * The viewer is a native <dialog> opened with showModal(), so the page behind it is inert.
 * Escape, the close button, or a tap outside the photo closes it; focus returns to the
 * thumbnail that opened it and the page keeps its scroll position.
 */
export default function Gallery({ photos, label, className, tone = "dark" }: GalleryProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);
  const savedScroll = useRef(0);

  const open = (i: number) => {
    setIndex(i);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      savedScroll.current = window.scrollY;
      document.documentElement.style.overflow = "hidden";
      dialog.showModal();
    }
  };

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // Runs for every way the dialog closes (button, Escape, backdrop).
  const onClose = () => {
    document.documentElement.style.overflow = "";
    window.scrollTo({ top: savedScroll.current, behavior: "auto" });
    const i = index;
    setIndex(null);
    if (i !== null) triggerRefs.current[i]?.focus({ preventScroll: true });
  };

  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    [],
  );

  const current = index !== null ? photos[index] : undefined;

  return (
    <>
      <ul className={clsx("grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4", className)}>
        {photos.map((p, i) => (
          <li key={p.id}>
            <button
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => open(i)}
              className={clsx(
                "group block w-full overflow-hidden rounded-lg border-2 text-left",
                tone === "dark" ? "border-white/15 hover:border-gold" : "border-ink/20 hover:border-ink",
              )}
              aria-label={`View larger: ${p.alt}`}
            >
              <Photo
                photo={p}
                alt=""
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 48vw"
                imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <p className={clsx("mt-1.5 text-sm leading-snug", tone === "dark" ? "text-mutedDark" : "text-mutedLight")}>
              {p.caption}
            </p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="photo-viewer"
        aria-label={label}
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div
          className="flex h-full w-full flex-col"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onTouchStart={(e) => {
            touchStart.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const start = touchStart.current;
            const end = e.changedTouches[0]?.clientX;
            touchStart.current = null;
            if (start === null || end === undefined) return;
            const dx = end - start;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <p className="font-mono text-sm text-gold" aria-live="polite">
              {index !== null ? `${index + 1} / ${photos.length}` : ""}
            </p>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-white/40 px-4 font-semibold hover:border-gold hover:text-gold"
              autoFocus
            >
              <CloseIcon size={18} /> Close
            </button>
          </div>

          <div
            className="relative mx-auto min-h-0 w-full max-w-6xl flex-1 px-4 sm:px-16"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            {current ? (
              <Image
                key={current.id}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                placeholder={current.blurDataURL ? "blur" : "empty"}
                blurDataURL={current.blurDataURL}
                className="object-contain"
              />
            ) : null}
          </div>

          <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => step(-1)}
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white/40 hover:border-gold hover:text-gold"
            >
              <ChevronLeft size={22} />
              <span className="sr-only">Previous photo</span>
            </button>
            <p className="min-w-0 flex-1 text-center text-base text-white/90">{current?.caption}</p>
            <button
              type="button"
              onClick={() => step(1)}
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white/40 hover:border-gold hover:text-gold"
            >
              <ChevronRight size={22} />
              <span className="sr-only">Next photo</span>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
