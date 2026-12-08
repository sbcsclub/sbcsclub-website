/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import { withBase } from "../lib/base";

/*
  The site's effects, each small and self-contained. Every one checks prefers-reduced-motion and either
  draws a single still frame or does nothing, and the canvas ones pause off screen and in background tabs.
    AuroraGL      the northern lights as a WebGL shader (falls back to the SVG aurora without WebGL); the curtains
                  lean toward the cursor and brighten round it, and a click sends a ring of light through them
    KineticTitle  a headline whose letters swell wider, bolder and gold near the cursor (Archivo's axes)
    ShootingStars one now and then, and one wherever you click the sky
    CountUp       a number that counts up the first time it scrolls into view
    Marquee       a ticker that loops; hovering pauses it
    useGlobalFx   card spotlights that follow the cursor, and gold buttons that lean toward it
    useSiteFx     all the page-wide ones: decoding headings, the lantern glow, and the ticker's scroll speed
  The section edges (WaveEdge in Scene.tsx) ripple like water, and the terminal lives in Terminal.tsx.
*/

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ------------------------------------------------------------------ the northern lights */

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t; uniform float m; uniform vec3 q; uniform vec3 k;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
float ring(vec2 uv){
  float d=length((uv-k.xy)*vec2(r.x/r.y,1.));
  return exp(-pow((d-k.z*.5)*8.,2.))*exp(-k.z*1.1);
}
vec4 curtain(vec2 uv,float base,float amp,float freq,float speed,float height,vec3 c1,vec3 c2,float seed){
  float x=uv.x*freq+m*.35+seed;
  float line=base+amp*sin(x*1.7+t*speed)+amp*1.2*(fbm(vec2(x*.9,t*speed*.6+seed))-.5);
  /* the curtain leans toward the cursor */
  line+=clamp(q.y-line,-.14,.14)*.45*q.z*exp(-pow((uv.x-q.x)*3.,2.));
  float d=uv.y-line;
  float shape=exp(-max(d,0.)/height)*exp(-max(-d,0.)/.014);
  float rays=.45+.55*fbm(vec2(x*7.,t*.7+seed*3.));
  float fade=smoothstep(0.,.3,uv.x)*smoothstep(1.,.8,uv.x);
  float near=length((uv-q.xy)*vec2(r.x/r.y,1.));
  float a=shape*rays*fade*(1.+.28*q.z*exp(-near*near*8.))*(1.+1.7*ring(uv));
  vec3 col=mix(c1,c2,clamp(d/height,0.,1.));
  return vec4(col*a,a);
}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec4 a=curtain(uv,.42,.09,2.3,.22,.26,vec3(.37,.95,.69),vec3(.62,.48,1.),0.);
  vec4 b=curtain(uv,.62,.07,1.6,-.15,.18,vec3(.25,.82,.86),vec3(1.,.55,.82),4.);
  vec4 c=a*.72+b*.48; /* about 20% softer than full strength */
  /* a click sends a faint ring of light across the sky */
  float g=ring(uv)*.12;
  c+=vec4(vec3(.45,1.,.78)*g,g);
  gl_FragColor=vec4(c.rgb,clamp(c.a,0.,.8));
}`;

export function AuroraGL({ host }: { host: React.RefObject<HTMLElement> }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const el = host.current;
    if (!canvas || !el) return;
    // failIfMajorPerformanceCaveat: no GPU (software rendering) means no shader; the SVG aurora stays instead
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, failIfMajorPerformanceCaveat: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");
    const uM = gl.getUniformLocation(prog, "m");
    const uQ = gl.getUniformLocation(prog, "q");
    const uK = gl.getUniformLocation(prog, "k");

    const SCALE = 0.5; // half resolution: the aurora is soft anyway, and it's four times cheaper
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * SCALE));
      canvas.height = Math.max(1, Math.round(r.height * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    // q: the cursor in the canvas (0 to 1, y up) and how present it is; k: the last click and its age in seconds
    const q = { x: 0.5, y: 0.5, z: 0, target: 0 };
    const k = { x: 0, y: 0, age: 99 };
    const draw = (seconds: number, mouse: number) => {
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, seconds);
      gl.uniform1f(uM, mouse);
      gl.uniform3f(uQ, q.x, q.y, q.z);
      gl.uniform3f(uK, k.x, k.y, k.age);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    resize();
    el.classList.add("has-gl");
    const still = reduced();
    let raf = 0;
    let last = 0;
    let visible = true;
    let mx = 0;
    let target = 0;
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden || now - last < 33) return; // about 30 frames a second
      const dt = Math.min(0.1, (now - (last || now)) / 1000);
      last = now;
      mx += (target - mx) * 0.04;
      q.z += (q.target - q.z) * 0.06;
      if (k.age < 99) k.age = k.age > 4 ? 99 : k.age + dt;
      draw(18 + (now - start) / 1000, mx);
    };
    const toCanvas = (e: { clientX: number; clientY: number }) => {
      const c = canvas.getBoundingClientRect();
      return { x: (e.clientX - c.left) / c.width, y: 1 - (e.clientY - c.top) / c.height };
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const p = toCanvas(e);
      q.x += (p.x - q.x) * (q.z < 0.05 ? 1 : 0.35);
      q.y += (p.y - q.y) * (q.z < 0.05 ? 1 : 0.35);
      q.target = e.pointerType === "mouse" ? 1 : 0;
    };
    const onLeave = () => {
      q.target = 0;
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button, input, dialog, .ship-click")) return;
      const p = toCanvas(e);
      if (p.y < 0) return;
      k.x = p.x;
      k.y = p.y;
      k.age = 0;
    };
    const ro = new ResizeObserver(() => {
      resize();
      if (still) draw(18, 0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
    });
    io.observe(el);
    if (still) draw(18, 0);
    else {
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      el.addEventListener("click", onClick);
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("click", onClick);
      el.classList.remove("has-gl");
    };
  }, [host]);

  return <canvas className="aurora-gl" ref={ref} aria-hidden="true" />;
}

/* ------------------------------------------------------------------ the headline */

export function KineticTitle({ id, words, className = "" }: { id: string; words: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const h = ref.current;
    const host = h?.closest("section");
    if (!h || !host || reduced() || !finePointer()) return;
    const letters = Array.from(h.querySelectorAll<HTMLElement>(".kt__l"));
    let centers: { x: number; y: number }[] = [];
    let frame = 0;
    const measure = () => {
      centers = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
    };
    const onEnter = () => measure();
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!centers.length) measure();
        letters.forEach((l, i) => {
          const c = centers[i];
          if (!c) return;
          const d = Math.hypot(e.clientX - c.x, (e.clientY - c.y) * 1.3);
          let f = Math.max(0, 1 - d / 240);
          f = f * f * (3 - 2 * f);
          l.style.setProperty("--f", f.toFixed(3));
        });
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      letters.forEach((l) => l.style.setProperty("--f", "0"));
    };
    const onScroll = () => {
      centers = [];
    };
    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  let n = 0;
  return (
    <h1 id={id} className={`kt ${className}`} ref={ref}>
      <span className="sr-only">{words.join(" ")}</span>
      {words.map((w) => (
        <span className="kt__w" aria-hidden="true" key={w}>
          {Array.from(w).map((ch, i) => (
            <span className="kt__l" key={i} style={{ "--i": n++ } as React.CSSProperties}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

/* ------------------------------------------------------------------ shooting stars */

interface Star {
  id: number;
  x: number;
  y: number;
  a: number;
}

export function ShootingStars({ host }: { host: React.RefObject<HTMLElement> }) {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const el = host.current;
    if (!el || reduced()) return;
    let n = 0;
    const timers: number[] = [];
    const spawn = (x: number, y: number) => {
      const id = ++n;
      setStars((s) => [...s.slice(-5), { id, x, y, a: 146 + Math.random() * 18 }]);
      timers.push(window.setTimeout(() => setStars((s) => s.filter((st) => st.id !== id)), 1700));
    };
    const auto = () => {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && !document.hidden) spawn(r.width * (0.45 + Math.random() * 0.5), r.height * (0.03 + Math.random() * 0.25));
      timers.push(window.setTimeout(auto, 4200 + Math.random() * 4200));
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest("a, button, input, dialog, .ship-click")) return;
      const r = el.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top);
    };
    timers.push(window.setTimeout(auto, 2200));
    el.addEventListener("click", onClick);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      el.removeEventListener("click", onClick);
    };
  }, [host]);

  return (
    <div className="shooting" aria-hidden="true">
      {stars.map((s) => (
        <span key={s.id} className="shoot" style={{ left: s.x, top: s.y, "--a": `${s.a}deg` } as React.CSSProperties}>
          <i />
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ numbers that count up */

export function CountUp({ value }: { value: number }) {
  const [n, setN] = useState(value);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - start) / 1300);
          setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return <span ref={ref}>{n}</span>;
}

/* ------------------------------------------------------------------ the ticker */

export function Marquee({ label, items }: { label: string; items: { name: string; icon?: string }[] }) {
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <li key={it.name}>
          {it.icon ? <img src={withBase(`/assets/icons/${it.icon}`)} alt="" width={26} height={26} loading="lazy" /> : <span className="marquee__dot" />}
          {it.name}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" role="region" aria-label={label}>
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ spotlights and magnetic buttons */

export function useGlobalFx() {
  useEffect(() => {
    if (!finePointer()) return;
    const still = reduced();
    let pulled: HTMLElement | null = null;
    let lit: HTMLElement | null = null;
    // the glow belongs to the card under the cursor only; leaving a card clears it
    const unlight = () => {
      if (!lit) return;
      lit.style.removeProperty("--sx");
      lit.style.removeProperty("--sy");
      lit = null;
    };
    const onMove = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || !t.closest) return;
      const spot = t.closest<HTMLElement>(".spot");
      if (lit && lit !== spot) unlight();
      if (spot) {
        lit = spot;
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--sx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }
      if (still) return;
      const m = t.closest<HTMLElement>(".magnetic");
      if (pulled && pulled !== m) {
        pulled.style.translate = "";
        pulled = null;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        m.style.translate = `${(dx * 12).toFixed(1)}px ${(dy * 10).toFixed(1)}px`;
        pulled = m;
      }
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) {
        unlight();
        if (pulled) pulled.style.translate = "";
        pulled = null;
      }
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);
}

/* ------------------------------------------------------------------ winter snow (December to February) */

interface Flake {
  x: number;
  y: number;
  r: number;
  v: number;
  sway: number;
  phase: number;
}

/** Snow over the hero in winter (by the month in New York). The mouse is the wind. */
export function Snow({ host }: { host: React.RefObject<HTMLElement> }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const month = Number(
      new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "numeric" }).format(new Date()),
    );
    setOn(!reduced() && (month === 12 || month === 1 || month === 2));
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    const el = host.current;
    const ctx = canvas?.getContext("2d");
    if (!on || !canvas || !el || !ctx) return;
    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let wind = 0;
    let lastX: number | null = null;
    let raf = 0;
    let visible = true;
    let last = 0;
    const make = (y?: number): Flake => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 0.8 + Math.random() * 2.4,
      v: 0.35 + Math.random() * 0.9,
      sway: 0.3 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
    });
    const resize = () => {
      w = canvas.width = el.clientWidth;
      h = canvas.height = el.clientHeight;
      const count = Math.round(Math.min(130, (w * h) / 11000));
      flakes = Array.from({ length: count }, () => make());
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const dt = Math.min(3, (now - (last || now)) / 16.7);
      last = now;
      wind *= 0.96;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += 0.012 * dt;
        f.y += f.v * dt * (0.6 + f.r / 3);
        f.x += (Math.sin(f.phase) * f.sway * 0.4 + wind * (f.r / 2)) * dt;
        if (f.y > h + 4) Object.assign(f, make(-4));
        if (f.x > w + 4) f.x = -4;
        if (f.x < -4) f.x = w + 4;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${(0.35 + f.r / 5).toFixed(2)})`;
        ctx.fill();
      }
    };
    const onMove = (e: PointerEvent) => {
      if (lastX !== null) wind = Math.max(-4, Math.min(4, wind + (e.clientX - lastX) * 0.02));
      lastX = e.clientX;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
    });
    io.observe(el);
    resize();
    el.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
    };
  }, [on, host]);

  return on ? <canvas className="snow" ref={ref} aria-hidden="true" /> : null;
}

/* ------------------------------------------------------------------ headings that decode, and lantern light */

const GLYPHS = "01<>/{}[]#=+*;:_";

/** Section headings decode from code symbols into words the first time they scroll into view. */
function useDecodeHeadings() {
  useEffect(() => {
    if (reduced()) return;
    const heads = Array.from(document.querySelectorAll<HTMLElement>("main h2")).filter(
      (h) => h.children.length === 0 && !h.classList.contains("sr-only") && (h.textContent ?? "").length < 48,
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          const text = el.textContent ?? "";
          el.setAttribute("aria-label", text);
          const start = performance.now();
          const DURATION = 520;
          const tick = (now: number) => {
            const k = Math.min(1, (now - start) / DURATION);
            const shown = Math.floor(k * text.length);
            el.textContent = Array.from(text)
              .map((ch, i) => (i < shown || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
              .join("");
            if (k < 1) requestAnimationFrame(tick);
            else {
              el.textContent = text;
              el.removeAttribute("aria-label");
            }
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 },
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);
}

/**
 * A warm light that follows the cursor across every [data-lantern] section. It works by distance, not by
 * which section the cursor is in: each section gets the cursor's position relative to itself (even when
 * the cursor is outside it), so a cursor just below a dark band still lights that band's nearest edge,
 * and the light fades with distance. CSS glides the light after the cursor and fades it in and out.
 */
function useLantern() {
  useEffect(() => {
    if (!finePointer()) return;
    const root = document.documentElement;
    let x = -9999;
    let y = -9999;
    let frame = 0;
    const update = () => {
      frame = 0;
      document.querySelectorAll<HTMLElement>("[data-lantern]").forEach((zone) => {
        const r = zone.getBoundingClientRect();
        if (r.bottom < -700 || r.top > window.innerHeight + 700) return;
        zone.style.setProperty("--gx", `${x - r.left}px`);
        zone.style.setProperty("--gy", `${y - r.top}px`);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      root.classList.add("lantern-on");
      schedule();
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) root.classList.remove("lantern-on");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("pointerout", onOut);
      root.classList.remove("lantern-on");
    };
  }, []);
}

/**
 * Scroll speed drives the tools ticker: it runs faster the faster you scroll, turns round when you scroll
 * back up, and leans into the motion. It only works while scrolling, then settles at normal speed.
 */
function useScrollSpeed() {
  useEffect(() => {
    if (reduced()) return;
    const bands = Array.from(document.querySelectorAll<HTMLElement>(".marquee"));
    if (!bands.length) return;
    let lastY = window.scrollY;
    let speed = 0;
    let dir = 1;
    let raf = 0;
    const tick = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      speed += (dy - speed) * 0.18;
      if (Math.abs(dy) > 0.5) dir = dy > 0 ? 1 : -1;
      const boost = Math.min(7, Math.abs(speed) * 0.16);
      bands.forEach((band) => {
        band.getAnimations({ subtree: true }).forEach((a) => {
          a.playbackRate = dir * (1 + boost);
        });
        band.style.transform = `skewX(${Math.max(-7, Math.min(7, -speed * 0.12)).toFixed(2)}deg)`;
      });
      if (Math.abs(speed) < 0.05 && Math.abs(dy) < 0.05) {
        raf = 0;
        bands.forEach((band) => {
          band.style.transform = "";
          band.getAnimations({ subtree: true }).forEach((an) => (an.playbackRate = dir));
        });
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}

/** Everything page-wide in one call (used by the layout). */
export function useSiteFx() {
  useGlobalFx();
  useDecodeHeadings();
  useLantern();
  useScrollSpeed();
}
