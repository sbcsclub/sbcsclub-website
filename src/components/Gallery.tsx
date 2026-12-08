import Image from "next/future/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import type { Photo as PhotoData } from "../data/photos";
import Pic from "./Photo";
import { withBase } from "../lib/base";

interface GalleryProps {
  photos: PhotoData[];
  /** Names the viewer for screen readers, e.g. "Kickoff meeting photos" */
  label: string;
  /** Layout of the grid (default: the photo page's even grid) */
  listClassName?: string;
  itemClassName?: (index: number) => string | undefined;
  sizes?: (index: number) => string;
  /** Photos on the first screen load right away */
  eager?: boolean;
  /** A line under each photo, inside its button (the polaroids' handwriting) */
  caption?: (photo: PhotoData) => React.ReactNode;
}

const DEFAULT_SIZES = "(min-width: 1024px) 410px, (min-width: 640px) 45vw, 50vw";

/**
 * A photo grid; a click opens a full-screen viewer (a native <dialog> opened with showModal, so the
 * page behind is inert). Escape, the close button or a tap outside the photo closes it; arrow keys and
 * swipes move between photos; focus returns to the photo that opened it and the page keeps its place.
 */
export default function Gallery({ photos, label, listClassName = "gal", itemClassName, sizes, eager, caption }: GalleryProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const touchX = useRef<number | null>(null);
  const savedScroll = useRef(0);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    const d = dialogRef.current;
    if (d && !d.open) {
      savedScroll.current = window.scrollY;
      document.documentElement.style.overflow = "hidden";
      d.showModal();
    }
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const onClose = () => {
    document.documentElement.style.overflow = "";
    window.scrollTo({ top: savedScroll.current, behavior: "auto" });
    const i = index;
    setIndex(null);
    if (i !== null) triggers.current[i]?.focus({ preventScroll: true });
  };
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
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

  useEffect(() => () => void (document.documentElement.style.overflow = ""), []);

  const current = index !== null ? photos[index] : undefined;

  return (
    <>
      <ul className={listClassName}>
        {photos.map((p, i) => (
          <li key={p.id} className={itemClassName?.(i)}>
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              className="gal__btn m-zoom"
              onClick={() => open(i)}
              aria-label={`View larger: ${p.alt}`}
            >
              <Pic photo={p} alt="" sizes={sizes?.(i) ?? DEFAULT_SIZES} priority={eager && i === 0} eager={eager} />
              {caption ? <span className="gal__caption">{caption(p)}</span> : null}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label={label}
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          const end = e.changedTouches[0]?.clientX;
          touchX.current = null;
          if (start !== null && end !== undefined && Math.abs(end - start) > 50) step(end < start ? 1 : -1);
        }}
      >
        <div className="viewer__bar">
          <p aria-live="polite">{index !== null ? `${index + 1} of ${photos.length}` : ""}</p>
          {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
          <button type="button" className="btn btn--secondary" onClick={close} autoFocus>
            Close
          </button>
        </div>
        <div
          className="viewer__stage"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          {current ? (
            <Image
              key={current.id}
              src={withBase(current.src)}
              alt={current.alt}
              fill
              sizes="100vw"
              placeholder={current.blurDataURL ? "blur" : "empty"}
              blurDataURL={current.blurDataURL}
              style={{ objectFit: "contain" }}
            />
          ) : null}
        </div>
        <div className="viewer__bar">
          <button type="button" className="btn btn--secondary" onClick={() => step(-1)}>
            Previous photo
          </button>
          <button type="button" className="btn btn--secondary" onClick={() => step(1)}>
            Next photo
          </button>
        </div>
      </dialog>
    </>
  );
}
