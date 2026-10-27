import clsx from "clsx";
import React, { useMemo, useState } from "react";

/** The two-pointer example from the Competitive Programming Day 1 slides: find a pair summing to 26. */
const NUMS = [2, 7, 11, 15, 21];
const TARGET = 26;

interface Step {
  left: number;
  right: number;
  sum: number;
  result: "small" | "big" | "found";
}

function buildSteps(): Step[] {
  const steps: Step[] = [];
  let left = 0;
  let right = NUMS.length - 1;
  while (left < right) {
    const sum = (NUMS[left] ?? 0) + (NUMS[right] ?? 0);
    const result = sum === TARGET ? "found" : sum < TARGET ? "small" : "big";
    steps.push({ left, right, sum, result });
    if (result === "found") break;
    if (result === "small") left += 1;
    else right -= 1;
  }
  return steps;
}

export default function TwoPointerDemo() {
  const steps = useMemo(buildSteps, []);
  const [i, setI] = useState(0);
  const step = steps[i] ?? steps[0];
  if (!step) return null;
  const done = step.result === "found";
  const pairs = (NUMS.length * (NUMS.length - 1)) / 2;

  const explanation = {
    small: "Too small. Move L right to get a bigger number.",
    big: "Too big. Move R left to get a smaller number.",
    found: `Found it in ${i + 1} checks. Checking every pair could take ${pairs}.`,
  }[step.result];

  return (
    <div className="rounded-xl border-2 border-ink bg-paper p-5 text-ink sm:p-6">
      <p className="font-mono text-sm">
        nums = [{NUMS.join(", ")}] · target = {TARGET}
      </p>

      <ol className="mt-5 grid grid-cols-5 gap-2" aria-label="Sorted array">
        {NUMS.map((n, idx) => {
          const isL = idx === step.left;
          const isR = idx === step.right;
          const active = isL || isR;
          return (
            <li key={n} className="flex flex-col items-center">
              <span
                className={clsx(
                  "flex aspect-square w-full max-w-[4.5rem] items-center justify-center rounded-lg border-2 font-mono text-xl font-bold sm:text-2xl",
                  active ? (done ? "border-ink bg-gold" : "border-ink bg-ink text-gold") : "border-ink/30",
                )}
              >
                {n}
              </span>
              <span className="mt-1 h-6 font-mono text-sm font-bold" aria-hidden="true">
                {isL ? "▲ L" : isR ? "▲ R" : ""}
              </span>
            </li>
          );
        })}
      </ol>

      <p className="mt-3 font-mono text-base" aria-live="polite">
        Check {i + 1}: {NUMS[step.left]} + {NUMS[step.right]} = <strong>{step.sum}</strong>. {explanation}
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        {/* aria-disabled (not disabled) keeps keyboard focus on the button when the search finishes */}
        <button
          type="button"
          className={clsx("btn-ink min-h-[2.75rem] py-2", done && "cursor-not-allowed opacity-50")}
          aria-disabled={done}
          onClick={() => {
            if (!done) setI((v) => Math.min(v + 1, steps.length - 1));
          }}
        >
          Next step
        </button>
        <button type="button" className="btn-ghost-light min-h-[2.75rem] py-2" onClick={() => setI(0)}>
          Start over
        </button>
      </div>
    </div>
  );
}
