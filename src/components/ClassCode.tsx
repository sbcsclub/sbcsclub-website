import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";
import { site } from "../data/site";
import { CheckIcon, CopyIcon } from "./Icons";

/** The Google Classroom code with a copy button. Works without JavaScript as plain text. */
export default function ClassCode({ tone = "dark", className }: { tone?: "dark" | "light" | "gold"; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const codeRef = useRef<HTMLElement | null>(null);
  const copied = state === "copied";

  useEffect(() => {
    if (state === "idle") return;
    const id = window.setTimeout(() => setState("idle"), 3000);
    return () => window.clearTimeout(id);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.classroom.code);
      setState("copied");
      return;
    } catch {
      // Clipboard API unavailable (older browser or blocked); try the legacy route.
    }
    const el = codeRef.current;
    const selection = window.getSelection();
    if (el && selection) {
      const range = document.createRange();
      range.selectNodeContents(el);
      selection.removeAllRanges();
      selection.addRange(range);
      // execCommand is deprecated but still the only fallback in some browsers.
      const ok = document.execCommand?.("copy") ?? false;
      setState(ok ? "copied" : "manual");
    } else {
      setState("manual");
    }
  };

  const styles = {
    dark: "border-white/25 text-white",
    light: "border-ink/30 text-ink",
    gold: "border-ink text-ink",
  }[tone];

  return (
    <div className={clsx("inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border-2 px-4 py-2.5", styles, className)}>
      <span className="eyebrow opacity-80">Class code</span>
      <code ref={codeRef} className={clsx("font-mono text-xl font-bold tracking-wider", tone === "dark" ? "text-gold" : "")}>
        {site.classroom.code}
      </code>
      <button
        type="button"
        onClick={copy}
        className={clsx(
          "inline-flex min-h-[2.25rem] items-center gap-1.5 rounded-full px-3 text-sm font-semibold",
          tone === "dark" ? "bg-white/10 hover:bg-white/20" : "bg-ink/10 hover:bg-ink/20",
        )}
      >
        {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        {copied ? "Copied" : state === "manual" ? "Selected" : "Copy"}
        <span className="sr-only"> the class code</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Class code copied" : state === "manual" ? "Code selected. Copy it with Ctrl+C or Cmd+C." : ""}
      </span>
    </div>
  );
}
