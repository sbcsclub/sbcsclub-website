import React, { useState } from "react";
import { workshops } from "../data/workshops";
import CodeCard from "./Code";
import { Shield } from "./Scene";
import { Arrow } from "./Site";
import { withBase } from "../lib/base";

/**
 * The five workshops as one list. Pointing at (or tabbing to) a workshop shows a few lines of the code
 * like the ones you write early in that workshop, and what you build by the end. Every row is a plain link to the workshop's page.
 */
export default function WorkshopPicker() {
  const [active, setActive] = useState(0);
  const w = workshops[active] ?? workshops[0];
  if (!w) return null;

  return (
    <div className="picker">
      <ul className="picker__list">
        {workshops.map((ws, i) => (
          <li key={ws.slug}>
            <a
              className={`picker__row spot${i === active ? " is-active" : ""}`}
              href={withBase(`/workshops/${ws.slug}`)}
              style={{ "--c": ws.color } as React.CSSProperties}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <Shield color={ws.color} icon={ws.icons[ws.icons.length > 1 ? 1 : 0]} />
              <span className="picker__text">
                <span className="picker__name">{ws.name}</span>
                <span className="picker__meta">
                  <span className={`level level--${ws.level.tone}`}>{ws.level.label}</span>
                  <span className="picker__room">{ws.room}</span>
                </span>
              </span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
      <div className="picker__preview" aria-hidden="true" style={{ "--c": w.color } as React.CSSProperties}>
        <CodeCard
          file={w.snippet.file}
          code={w.snippet.code}
          icon={w.icons[0]}
          revealKey={w.slug}
          footer={
            <>
              <span className="codecard__label">You build</span>
              <span>{w.build.title}</span>
            </>
          }
        />
      </div>
    </div>
  );
}
