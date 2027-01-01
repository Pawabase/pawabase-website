import { useEffect, useRef, useState, type ReactNode } from "react";

/*
 * What the blog's moving diagrams share: a canvas that is sharp on any screen, takes its colours from the site's look (light or dark),
 * draws only while it is on screen, and stands still for a reader who asked for less movement or pressed pause. Around it: the
 * diagram's own controls, a line of numbers, and the caption. Before the script runs (and in feeds) the caption tells the story alone.
 */

export type Faces = { top: string; left: string; right: string };
export type Paint = { blue: Faces; lit: Faces; white: Faces; bad: string; accent: string; text: string; muted: string; faint: string; page: string; line: (alpha: number) => string };
/** One frame: the canvas and its size, seconds since it began, seconds since the last frame, and whether it should stand still. */
export type Frame = { ctx: CanvasRenderingContext2D; w: number; h: number; t: number; dt: number; still: boolean; paint: Paint; small: boolean };
export type Point = [number, number];

const FONT = `"Timeless Sans", system-ui, sans-serif`, MONO = `"JetBrains Mono", ui-monospace, monospace`;

function paintOf(el: Element): Paint {
  const s = getComputedStyle(el), v = (name: string) => s.getPropertyValue(name).trim(), faces = (a: string, b: string, c: string): Faces => ({ top: v(a), left: v(b), right: v(c) });
  const line = v("--art-line") || "154 185 255";
  return {
    blue: faces("--a-2c396b", "--a-1b2447", "--a-121835"), lit: faces("--a-53648f", "--a-36446e", "--a-232e50"), white: { top: "#ece5ff", left: "#a994ee", right: "#5b46ac" },
    bad: v("--a-ff9c9c"), accent: v("--a-c9d8ff"), text: v("--ix-text"), muted: v("--ix-muted"), faint: v("--ix-faint"), page: v("--ix-page"), line: (alpha) => `rgb(${line} / ${alpha})`,
  };
}

export function Stage({ draw, label, height, tall, controls, readout, caption, still = 2, onPick, onDrag }: {
  draw: (f: Frame) => void; label: string; height: number;
  /** the height on a phone, when it should differ */
  tall?: number;
  controls?: ReactNode; readout?: ReactNode; caption: ReactNode;
  /** the second a still picture is taken at */
  still?: number;
  onPick?: (x: number, y: number) => void; onDrag?: (dx: number, dy: number) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null), latest = useRef(draw), kick = useRef(() => {}), paused = useRef(false);
  const [stopped, setStopped] = useState(false);
  latest.current = draw;
  useEffect(() => { kick.current(); });
  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    paused.current = calm.matches; setStopped(calm.matches);
    let raf = 0, w = 0, h = 0, seen = false, t = calm.matches ? still : 0, last = 0, paint = paintOf(el);
    const frame = (at: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (at - last) / 1000) : 0; last = at;
      if (!paused.current) t += dt;
      ctx.clearRect(0, 0, w, h); ctx.globalAlpha = 1; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.setLineDash([]);
      latest.current({ ctx, w, h, t, dt: paused.current ? 0 : dt, still: paused.current, paint, small: w < 520 });
      if (seen && !paused.current) raf = requestAnimationFrame(frame);
    };
    kick.current = () => { if (!raf && w) raf = requestAnimationFrame(frame); };
    const size = () => {
      const r = el.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      if (!r.width) return;
      w = r.width; h = r.height; el.width = Math.round(w * dpr); el.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); kick.current();
    };
    const sized = new ResizeObserver(size), look = new MutationObserver(() => { paint = paintOf(el); kick.current(); });
    const near = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; if (seen) kick.current(); }, { rootMargin: "80px" });
    sized.observe(el); near.observe(el);
    const page = el.closest("[data-theme]"); if (page) look.observe(page, { attributes: true, attributeFilter: ["data-theme"] });
    document.fonts?.ready.then(() => kick.current());
    return () => { sized.disconnect(); near.disconnect(); look.disconnect(); cancelAnimationFrame(raf); raf = 0; kick.current = () => {}; };
  }, [still]);

  const held = useRef<{ x: number; y: number; far: number } | null>(null);
  const at = (e: React.PointerEvent): Point => { const r = e.currentTarget.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  return (
    <figure className="bp-figure dg">
      {controls && <div className="dg-controls">{controls}</div>}
      <div className="dg-stage" style={{ "--dg-h": `${height}px`, "--dg-tall": `${tall ?? height}px` } as React.CSSProperties}>
        <canvas ref={canvas} role="img" aria-label={label} className={onDrag ? "drag" : onPick ? "pick" : ""}
          onPointerDown={(e) => { const [x, y] = at(e); held.current = { x, y, far: 0 }; if (onDrag) e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { const p = held.current; if (!p || !onDrag) return; const [x, y] = at(e); onDrag(x - p.x, y - p.y); p.far += Math.hypot(x - p.x, y - p.y); p.x = x; p.y = y; kick.current(); }}
          onPointerUp={(e) => { const p = held.current; held.current = null; if (p && p.far < 6) onPick?.(...at(e)); }}
          onPointerCancel={() => { held.current = null; }} />
        <button type="button" className="dg-pause" aria-label={stopped ? "Play the diagram" : "Pause the diagram"} onClick={() => { paused.current = !paused.current; setStopped(paused.current); kick.current(); }}>
          <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">{stopped ? <path d="M3 1.5v9l7-4.500z" fill="currentColor" /> : <path d="M2.500 1.500h2.500v9h-2.500zM7 1.500h2.500v9h-2.500z" fill="currentColor" />}</svg>
        </button>
      </div>
      {readout && <div className="dg-readout">{readout}</div>}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** A row of choices, one of them on. */
export function Choice<T extends string | number>({ label, options, value, onChange }: { label: string; options: { value: T; name: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="dg-choice" role="group" aria-label={label}>
      <span>{label}</span>
      <div>{options.map((o) => <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>{o.name}</button>)}</div>
    </div>
  );
}

export const Number = ({ name, children }: { name: string; children: ReactNode }) => <div><dt>{name}</dt><dd>{children}</dd></div>;

// ── drawing ──────────────────────────────────────────────────────────────

export const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = (k: number) => { const n = clamp(k); return n * n * (3 - 2 * n); };

export function shape(ctx: CanvasRenderingContext2D, points: Point[], fill?: string | null, stroke?: string | null, width = 1) {
  ctx.beginPath(); points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}
export function stroke(ctx: CanvasRenderingContext2D, points: Point[], colour: string, width = 1, dash: number[] = []) {
  ctx.beginPath(); points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
}
export function write(ctx: CanvasRenderingContext2D, words: string, x: number, y: number, { colour, size = 12, align = "left", mono = false }: { colour: string; size?: number; align?: CanvasTextAlign; mono?: boolean }) {
  ctx.font = `400 ${size}px ${mono ? MONO : FONT}`; ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.fillStyle = colour; ctx.fillText(words, x, y);
}

export type Iso = (x: number, y: number, z?: number) => Point;
/** A view from above one corner: x runs down to the right, y down to the left, z up. */
export const iso = (ox: number, oy: number, s: number): Iso => (x, y, z = 0) => [ox + (x - y) * 0.866 * s, oy + (x + y) * 0.5 * s - z * s];

/** A block standing at (x, y, z), its nearest corner at (x + w, y + d). */
export function box(ctx: CanvasRenderingContext2D, at: Iso, x: number, y: number, z: number, w: number, d: number, h: number, f: Faces, edge?: string) {
  shape(ctx, [at(x, y + d, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x, y + d, z + h)], f.left, f.left, 0.6);
  shape(ctx, [at(x + w, y, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x + w, y, z + h)], f.right, f.right, 0.6);
  shape(ctx, [at(x, y, z + h), at(x + w, y, z + h), at(x + w, y + d, z + h), at(x, y + d, z + h)], f.top, edge ?? f.top, edge ? 1 : 0.6);
}
/** The same block as lines only. */
export function wire(ctx: CanvasRenderingContext2D, at: Iso, x: number, y: number, z: number, w: number, d: number, h: number, colour: string, dash: number[] = [3, 3]) {
  const a = z + h;
  stroke(ctx, [at(x, y, a), at(x + w, y, a), at(x + w, y + d, a), at(x, y + d, a), at(x, y, a)], colour, 1, dash);
  for (const [i, j] of [[x, y + d], [x + w, y + d], [x + w, y]]) stroke(ctx, [at(i, j, z), at(i, j, a)], colour, 1, dash);
}
/** Where you are after going k (0 to 1) of the way along a path. */
export function along(path: [number, number, number][], k: number): [number, number, number] {
  const far = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1], p[2] - path[i][2])); let left = clamp(k) * far.reduce((a, b) => a + b, 0);
  for (let i = 0; i < far.length; i++) { if (left <= far[i]) { const q = far[i] ? left / far[i] : 0, a = path[i], b = path[i + 1]; return [mix(a[0], b[0], q), mix(a[1], b[1], q), mix(a[2], b[2], q)]; } left -= far[i]; }
  return path[path.length - 1];
}
