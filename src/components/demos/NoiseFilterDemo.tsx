import React, { useId, useMemo, useState } from "react";

/**
 * Day 1 mini project from Intro to Control Systems: simulate a sensor, add noise,
 * and smooth it with a moving average. Uses a fixed random seed so the chart is stable.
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

function movingAverage(values: number[], windowSize: number) {
  return values.map((_, i) => {
    const start = Math.max(0, i - windowSize + 1);
    const slice = values.slice(start, i + 1);
    return slice.reduce((a, b) => a + b, 0) / slice.length;
  });
}

function toPoints(values: number[]) {
  return values
    .map((v, i) => {
      const x = PAD + (i / (N - 1)) * (W - PAD * 2);
      const y = H - PAD - Math.min(1.1, Math.max(-0.1, v)) * (H - PAD * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export default function NoiseFilterDemo() {
  const id = useId();
  const [size, setSize] = useState(5);
  const { truth, noisy } = useMemo(buildSignal, []);
  const filtered = useMemo(() => movingAverage(noisy, size), [noisy, size]);
  const lag = ((size - 1) / 2).toFixed(1).replace(".0", "");

  return (
    <div className="rounded-xl border-2 border-gold bg-ink p-5 text-white sm:p-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <label htmlFor={id} className="font-semibold">
          Moving-average window
        </label>
        <input
          id={id}
          type="range"
          min={1}
          max={15}
          step={1}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="w-48 accent-[#fcc001]"
        />
        <output htmlFor={id} className="font-mono text-gold">
          {size} {size === 1 ? "reading" : "readings"}
        </output>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 h-auto w-full" role="img" aria-labelledby={`${id}-desc`}>
        <rect x={0} y={0} width={W} height={H} fill="#151515" rx={8} />
        <polyline points={toPoints(noisy)} fill="none" stroke="rgba(245,239,225,0.35)" strokeWidth={1.5} />
        <polyline points={toPoints(truth)} fill="none" stroke="#f5efe1" strokeWidth={2} strokeDasharray="6 6" />
        <polyline points={toPoints(filtered)} fill="none" stroke="#fcc001" strokeWidth={3} strokeLinejoin="round" />
      </svg>
      <p id={`${id}-desc`} className="mt-3 text-sm text-mutedDark">
        {size === 1
          ? "A window of 1 is the raw sensor: every bit of noise comes through."
          : `Averaging the last ${size} readings smooths out the noise, but the gold line now trails the true signal by about ${lag} readings. That trade-off is why the workshop moves on to better filters.`}
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-mutedDark" aria-hidden="true">
        <li>
          <span className="mr-1.5 inline-block h-0.5 w-5 bg-white/40 align-middle" />
          raw sensor
        </li>
        <li>
          <span className="mr-1.5 inline-block h-0.5 w-5 border-t-2 border-dashed border-paper align-middle" />
          true signal
        </li>
        <li>
          <span className="mr-1.5 inline-block h-1 w-5 bg-gold align-middle" />
          filtered
        </li>
      </ul>
    </div>
  );
}
