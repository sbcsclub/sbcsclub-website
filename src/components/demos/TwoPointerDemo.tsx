import React, { useMemo, useState } from "react";

/** The two-pointer example from the Competitive Programming Day 1 slides: find a pair that adds up to 26. */
const NUMS = [2, 7, 11, 15, 21];
const TARGET = 26;

type Step = { left: number; right: number; sum: number; result: "small" | "big" | "found" };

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
  const say = {
    small: "Too small, so L moves right to a bigger number.",
    big: "Too big, so R moves left to a smaller number.",
    found: `Found in ${i + 1} checks. Trying every pair could take ${pairs}.`,
  }[step.result];

  return (
    <div className="demo">
      <p className="muted">
        nums = [{NUMS.join(", ")}], target = {TARGET}
      </p>
      <ol className="demo-cells" aria-label="Sorted list">
        {NUMS.map((n, idx) => {
          const on = idx === step.left || idx === step.right;
          return (
            <li key={n} style={{ listStyle: "none" }}>
              <span className={`demo-cell${on ? (done ? " is-hit" : " is-on") : ""}`}>{n}</span>
              <div className="demo-ptr" aria-hidden="true">
                {idx === step.left ? "L" : idx === step.right ? "R" : ""}
              </div>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" style={{ marginTop: "var(--s-4)" }}>
        Check {i + 1}: {NUMS[step.left]} + {NUMS[step.right]} = {step.sum}. {say}
      </p>
      <div className="btn-row" style={{ marginTop: "var(--s-5)" }}>
        {/* aria-disabled keeps keyboard focus on the button when the search finishes */}
        <button
          type="button"
          className="btn btn--primary"
          aria-disabled={done}
          onClick={() => {
            if (!done) setI((v) => Math.min(v + 1, steps.length - 1));
          }}
        >
          Run the next check
        </button>
        <button type="button" className="btn btn--secondary" onClick={() => setI(0)}>
          Start the search over
        </button>
      </div>
    </div>
  );
}
