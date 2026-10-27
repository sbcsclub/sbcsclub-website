import clsx from "clsx";
import React from "react";

/**
 * Terminal-style window frame, the visual thread from the club's Instagram posts.
 * The title bar is decoration; put real headings and content inside the body.
 */
export type WindowTone = "dark" | "light" | "gold";

const toneClasses: Record<WindowTone, { frame: string; bar: string; path: string }> = {
  dark: { frame: "border-gold bg-ink text-white", bar: "border-gold/70 bg-ink-2", path: "text-gold" },
  light: { frame: "border-ink bg-paper text-ink", bar: "border-ink bg-paper-2", path: "text-ink" },
  gold: { frame: "border-ink bg-gold text-ink", bar: "border-ink bg-gold", path: "text-ink" },
};

interface WindowProps {
  path?: string;
  tone?: WindowTone;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
  as?: "div" | "figure" | "section" | "article";
  id?: string;
  "aria-labelledby"?: string;
}

export default function Window({
  path,
  tone = "dark",
  className,
  bodyClassName,
  children,
  as: Tag = "div",
  ...rest
}: WindowProps) {
  const t = toneClasses[tone];
  return (
    <Tag className={clsx("window", t.frame, className)} {...rest}>
      <div className={clsx("window-bar", t.bar)} aria-hidden="true">
        <span className="flex shrink-0 gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] ring-1 ring-black/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] ring-1 ring-black/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] ring-1 ring-black/20" />
        </span>
        {path ? <span className={clsx("window-path", t.path)}>{path}</span> : null}
      </div>
      <div className={bodyClassName}>{children}</div>
    </Tag>
  );
}
