import React, { useEffect, useRef } from "react";
import { withBase } from "../lib/base";

const KEYWORDS = new Set([
  "import", "as", "for", "in", "if", "elif", "else", "while", "return", "def", "and", "or", "not",
  "int", "new", "true", "false", "True", "False", "None",
]);
const BUILTINS = new Set(["print", "len", "sum", "max", "min", "round", "zip", "range"]);

// comment | string | number | word | anything else
const TOKEN = /(#.*$|\/\/.*$)|("[^"]*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+|.)/g;

function highlight(line: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let m: RegExpExecArray | null;
  let i = 0;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(line))) {
    const [text, comment, str, num, word] = m;
    let cls = "";
    if (comment) cls = "tk-c";
    else if (str) cls = "tk-s";
    else if (num) cls = "tk-n";
    else if (word && KEYWORDS.has(word)) cls = "tk-k";
    else if (word && BUILTINS.has(word)) cls = "tk-b";
    else if (word && line[TOKEN.lastIndex] === "(") cls = "tk-f";
    out.push(cls ? <span key={i++} className={cls}>{text}</span> : text);
  }
  return out;
}

interface CodeCardProps {
  file: string;
  code: string;
  icon?: { file: string; name: string };
  footer?: React.ReactNode;
  /** Changes when the code changes, so the lines replay their reveal */
  revealKey?: string;
}

/** A dark editor pane: the file's tab, line numbers and highlighted code. */
export default function CodeCard({ file, code, icon, footer, revealKey }: CodeCardProps) {
  const lines = code.split("\n");
  const ref = useRef<HTMLElement | null>(null);
  // the lines type in the first time the card scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.add("is-in");
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="codecard" ref={ref}>
      <figcaption className="codecard__tab">
        {icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={withBase(`/assets/icons/${icon.file}`)} alt="" width={14} height={14} />
        ) : null}
        <span>{file}</span>
      </figcaption>
      <pre className="codecard__body" key={revealKey}>
        <code>
          {lines.map((l, n) => (
            <span className="codecard__line" key={n} style={{ "--n": n } as React.CSSProperties}>
              {highlight(l)}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
      {footer ? <div className="codecard__foot">{footer}</div> : null}
    </figure>
  );
}
