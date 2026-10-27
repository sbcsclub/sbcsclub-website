import React, { useEffect } from "react";
import type { FaqItem } from "../data/faq";
import { ChevronDown } from "./Icons";

/** Native <details> accordion: works with keyboard, touch, screen readers, and without JavaScript. */
export default function Faq({ items }: { items: FaqItem[] }) {
  // Open a question when a link points straight at it, e.g. /#faq-credit
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      if (!id.startsWith("faq-")) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        // Re-scroll after opening, since the page may have loaded before the browser jumped to the hash.
        window.requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <div className="divide-y-2 divide-ink/15 border-y-2 border-ink/15">
      {items.map((item) => (
        <details key={item.id} id={`faq-${item.id}`} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold leading-snug sm:text-xl">
            <h3>{item.question}</h3>
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink transition-transform group-open:rotate-180">
              <ChevronDown size={16} />
            </span>
          </summary>
          <div className="max-w-3xl pb-6 text-[1.05rem] text-ink/85">
            {item.answer.map((p, i) => (
              <p key={i} className={i > 0 ? "mt-3" : undefined}>
                {p}
              </p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
