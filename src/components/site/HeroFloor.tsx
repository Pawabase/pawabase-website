import { useEffect, useRef, type ReactNode } from "react";

/*
 * A page's opening. It has the page's ground, so the column's side lines start under it, where there is a line for them to hang from.
 * Beside the words is a floor of tiles, some of them raised as the blocks of the site's pictures are. The tiles near the pointer rise,
 * and settle when it leaves. Nothing moves by itself after the first second.
 */

const HALF = 46, RISE = 26, REACH = 190, LIFT = 62;
const BLUE = ["--a-2c396b", "--a-1b2447", "--a-121835"], LIT = ["--a-53648f", "--a-36446e", "--a-232e50"], WHITE = ["#ece5ff", "#a994ee", "#5b46ac"];

/** The same number between 0 and 1 for the same tile of the same page, every time. */
const chance = (i: number, j: number, seed: number) => { const n = Math.sin(i * 127.1 + j * 311.7 + seed * 74.7) * 43758.5453; return n - Math.floor(n); };
const seedOf = (name: string) => [...name].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7);

function Floor({ name, sides }: { name: string; sides: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches, seed = seedOf(name);
    type Tile = { x: number; y: number; rest: number; h: number; look: number };
    let tiles: Tile[] = [], w = 0, h = 0, raf = 0, born = 0, paint: string[][] = [], line = "";
    const pointer = { x: 0, y: 0, k: 0, on: false };

    const colours = () => {
      const s = getComputedStyle(canvas), v = (c: string) => (c.startsWith("--") ? s.getPropertyValue(c).trim() : c);
      paint = [BLUE, LIT, WHITE].map((set) => set.map(v)); line = `rgb(${v("--art-line")} / 0.1)`;
    };
    const lay = () => {
      tiles = [];
      // where the words end: the floor starts after them, whatever the screen and the headline
      const words = document.createRange(), title = canvas.parentElement?.querySelector("h1"), from = canvas.getBoundingClientRect().left;
      if (title) words.selectNodeContents(title);
      const ends = Math.max(w * 0.5, ...[...(title ? words.getClientRects() : [])].map((b) => b.right - from)) + 28;
      const clear = (x: number) => (sides ? Math.max(x, w - x) : x) - HALF > ends;
      canvas.style.maskImage = `linear-gradient(transparent, #000 90px), linear-gradient(90deg, ${sides ? `#000 ${w - ends - 130}px, transparent ${w - ends}px, ` : ""}transparent ${ends}px, #000 ${ends + 130}px)`;
      // where the blocks gather: beside the words, or on both sides of words that are in the middle
      const spots = sides ? [[w * 0.06, h * 0.62], [w * 0.94, h * 0.55]] : [[Math.max(w * 0.86, (ends + w) / 2), h * 0.56]], wide = sides ? 240 : 310;
      const rows = Math.ceil(h / RISE) + 8, cols = Math.ceil(w / HALF) + 2;
      for (let r = 0; r < rows; r++) for (let c = r % 2 ? -1 : 0; c < cols; c += 2) {
        const x = c * HALF, y = r * RISE - RISE, i = (r + c) / 2, j = (r - c) / 2;
        const near = Math.max(...spots.map(([sx, sy]) => 1 - Math.hypot(x - sx, (y - sy) * 1.35) / wide), 0);
        const luck = chance(i, j, seed), up = near > 0 && clear(x) && luck < near * 0.72;
        tiles.push({ x, y, h: 0, rest: up ? 8 + near * 84 * chance(j, i, seed + 3) : 0, look: up && near > 0.35 && chance(i + 9, j, seed) > 0.72 ? 1 : 0 });
      }
      // one block of each page is the bright one
      const tall = tiles.filter((t) => t.rest > 24 && t.y < h * 0.78 && t.y > h * 0.34 && t.x < w * 0.92 && t.x > w * 0.07).sort((a, b) => chance(a.x, a.y, seed) - chance(b.x, b.y, seed))[0];
      if (tall) tall.look = 2;
    };
    const face = (fill: string, ...p: number[]) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]); ctx.closePath(); ctx.fill(); };
    const draw = (at: number) => {
      raf = 0; born ||= at;
      pointer.k += ((pointer.on ? 1 : 0) - pointer.k) * 0.09;
      const age = still ? 1 : Math.min(1, (at - born) / 1100);
      let moving = age < 1 || Math.abs((pointer.on ? 1 : 0) - pointer.k) > 0.005;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = line; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = -h * (HALF / RISE); x < w + HALF; x += HALF * 2) { ctx.moveTo(x, 0); ctx.lineTo(x + h * (HALF / RISE), h); ctx.moveTo(x + h * (HALF / RISE), 0); ctx.lineTo(x, h); }
      ctx.stroke();
      const G = 2.5, a = HALF - G, b = (RISE * a) / HALF;
      for (const t of tiles) {
        const d = Math.hypot(t.x - pointer.x, (t.y - pointer.y) * 1.5), f = d < REACH ? (1 - d / REACH) ** 2 * pointer.k : 0;
        // the floor rises from the left, tile after tile, when the page opens
        const late = Math.max(0, Math.min(1, age * 1.9 - (t.x / w) * 0.9)), open = 1 - (1 - late) ** 3;
        const want = t.rest * open + f * LIFT;
        t.h = still ? t.rest : t.h + (want - t.h) * 0.22;
        if (Math.abs(want - t.h) > 0.15) moving = true;
        if (t.h < 1) continue;
        const { x } = t, y = t.y - t.h, [top, left, right] = paint[t.look];
        ctx.globalAlpha = Math.min(1, t.h / 9);
        face(left, x - a, y, x, y + b, x, y + b + t.h, x - a, y + t.h);
        face(right, x + a, y, x, y + b, x, y + b + t.h, x + a, y + t.h);
        face(top, x, y - b, x + a, y, x, y + b, x - a, y);
      }
      ctx.globalAlpha = 1;
      if (moving) kick();
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const size = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      if (!r.width) return;
      w = r.width; h = r.height; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      colours(); lay(); kick();
    };
    const move = (e: PointerEvent) => {
      if (still || e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect(), on = e.clientY >= r.top && e.clientY <= r.bottom;
      if (!on && !pointer.on) return;
      pointer.on = on;
      if (on) { pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; }
      kick();
    };
    const gone = () => { pointer.on = false; kick(); };
    const sized = new ResizeObserver(size), look = new MutationObserver(() => { colours(); kick(); });
    sized.observe(canvas); document.fonts?.ready.then(size);
    const page = canvas.closest("[data-theme]"); if (page) look.observe(page, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("pointermove", move, { passive: true }); document.documentElement.addEventListener("pointerleave", gone);
    return () => { sized.disconnect(); look.disconnect(); window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", gone); cancelAnimationFrame(raf); };
  }, [name, sides]);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[72px] h-[calc(100%-72px)] w-full max-xl:hidden" style={{ maskComposite: "intersect" }} />;
}

/** `name` picks how the blocks stand, so each page has its own. `sides` is for words in the middle. */
export function HeroGround({ name, sides = false, children }: { name: string; sides?: boolean; children: ReactNode }) {
  return (
    <section className="relative z-[1] -mt-[72px] overflow-hidden border-b border-(--line) bg-(--page) pt-[72px]" aria-labelledby="page-title">
      <Floor name={name} sides={sides} />
      <div className="relative">{children}</div>
    </section>
  );
}
