import React, { useId, useMemo, useState } from "react";

/**
 * The Day 1 mini project from Intro to Control Systems: simulate a sensor, add noise, smooth it with a
 * moving average. A fixed random seed keeps the chart the same on every load.
 */
const N = 90;
const W = 600;
const H = 220;
const PAD = 16;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function buildSignal() {
  const rand = seeded(27);
  const truth = Array.from({ length: N }, (_, t) => 0.5 + 0.32 * Math.sin(t / 10) + (t > 55 ? 0.12 : 0));
  const noisy = truth.map((v) => v + (rand() - 0.5) * 0.42);
  return { truth, noisy };
}

const average = (values: number[], size: number) =>
  values.map((_, i) => {
    const slice = values.slice(Math.max(0, i - size + 1), i + 1);
    return slice.reduce((a, b) => a + b, 0) / slice.length;
  });

const points = (values: number[]) =>
  values
    .map((v, i) => `${(PAD + (i / (N - 1)) * (W - 2 * PAD)).toFixed(1)},${(H - PAD - Math.min(1.1, Math.max(-0.1, v)) * (H - 2 * PAD)).toFixed(1)}`)
    .join(" ");

export default function NoiseFilterDemo() {
  const id = useId();
  const [size, setSize] = useState(5);
  const { truth, noisy } = useMemo(buildSignal, []);
  const filtered = useMemo(() => average(noisy, size), [noisy, size]);
  const lag = ((size - 1) / 2).toFixed(1).replace(".0", "");

  return (
    <div className="demo">
      <label htmlFor={id}>Readings to average: {size}</label>
      <div>
        <input id={id} type="range" min={1} max={15} value={size} onChange={(e) => setSize(Number(e.target.value))} />
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-d`} style={{ width: "100%", height: "auto", marginTop: "var(--s-4)" }}>
        <polyline points={points(noisy)} fill="none" stroke="var(--muted)" strokeOpacity={0.45} strokeWidth={1.5} />
        <polyline points={points(truth)} fill="none" stroke="var(--ink)" strokeWidth={1.5} strokeDasharray="5 5" />
        <polyline points={points(filtered)} fill="none" stroke="var(--ink)" strokeWidth={3} strokeLinejoin="round" />
      </svg>
      <p id={`${id}-d`} className="muted" style={{ marginTop: "var(--s-3)" }}>
        {size === 1
          ? "With one reading, the raw sensor noise comes straight through."
          : `Averaging the last ${size} readings smooths the noise, but the thick line now trails the dashed true signal by about ${lag} readings. That trade-off is why the workshop moves on to better filters.`}
      </p>
    </div>
  );
}
