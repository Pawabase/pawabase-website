import { useEffect, useRef, useState, type ReactNode } from "react";

import { ArrowRight2 } from "iconsax-react";

import { LightSection } from "./LightSection";
import { OpenSourceSection } from "./OpenSourceSection";
import { SdkSection } from "./SdkSection";
import { ConnectSection } from "./ConnectSection";
import { HeroStack } from "./HeroStack";
import { OutcomesSection } from "./OutcomesSection";
import { Shell } from "./Shell";
import { PlatformBento } from "./PlatformBento";

/*
 * The home page, in Tailwind, laid out to the measurements of the reference recording at a 1440px window: a 1320px column on a
 * 48.333px unit (--u), solid outer rails and dashed inner rails, full-width section lines, card rows whose joints carry small squares.
 * Every colour is a variable on the root so the toggle in the last section can turn the page green ("hacker mode").
 * Card pictures are layered and quiet: tiles with an inner ring, panels that fade out at their edges, dashed connectors with stops,
 * rings that turn slowly; each picture rises into place the first time it scrolls into view.
 */

import { U } from "./theme";

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";
const ease = "ease-[cubic-bezier(.22,1,.36,1)]";

/* ── small pieces ─────────────────────────────────────────────────────────────────────────────────────────────────── */

/** True once the element has scrolled into view (and stays true). */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/** Letters that settle from noise into the text, once, when shown. */
function useScramble(text: string, run: boolean) {
  const [out, setOut] = useState(text.replace(/[^\s/]/g, " "));
  useEffect(() => {
    if (!run) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      setOut([...text].map((c, i) => (/[\s/]/.test(c) || frame > i * 1.6 + 6 ? c : chars[(i * 7 + frame * 13) % chars.length])).join(""));
      if (frame > text.length * 1.6 + 8) window.clearInterval(id);
    }, 38);
    return () => window.clearInterval(id);
  }, [run, text]);
  return out;
}

/** A 4px square where lines meet. */
function Joint({ x, y }: { x: number | string; y: number | string }) {
  return <i className="pointer-events-none absolute z-[2] -ml-0.5 -mt-0.5 size-1 bg-(--joint)" style={{ left: x, top: y }} />;
}
function Corners() {
  return <>{[["0", "0"], ["100%", "0"], ["0", "100%"], ["100%", "100%"]].map(([x, y]) => <Joint key={x + y} x={x} y={y} />)}</>;
}

/** The reference's grid: a 2-unit tile with solid edges and dashed lines through its middle. */
function GridBg({ id }: { id: string }) {
  const t = 2 * U;
  return (
    <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <pattern id={id} width={t} height={t} patternUnits="userSpaceOnUse">
          <path d={`M${U} 0V${t}M0 ${U}H${t}`} stroke="var(--dash)" strokeDasharray="4 4" fill="none" />
          <path d={`M0.5 0V${t}M0 0.5H${t}`} stroke="var(--line-soft)" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/* ── the hero picture: a recording of Studio, in a soft frame, rising into place ────────────────────────────────────── */

/** The agents Pawabase works with (through its MCP server and agent skill): their own logos, from the LobeHub icon set. */
/* ── under the hero's words: the products as panels, one open at a time (ogbon.com's shape) ──────────────────────────── */

/**
 * A fine field of dots behind the hero. Near the pointer they swell, darken and lean away from it, then ease back when it leaves.
 * Drawn on a canvas, only while something is moving; still for people who ask for less motion.
 */
function HeroDots() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 22, REACH = 150;
    let w = 0, h = 0, dpr = 1, raf = 0;
    const target = { x: -9999, y: -9999 }, cur = { x: -9999, y: -9999, k: 0 };
    let on = false;
    const tone = () => getComputedStyle(canvas).getPropertyValue("--tone-rgb").trim() || "28 29 31";
    const draw = () => {
      raf = 0;
      cur.x += (target.x - cur.x) * 0.18; cur.y += (target.y - cur.y) * 0.18;
      cur.k += ((on ? 1 : 0) - cur.k) * 0.08;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const rgb = tone().split(/\s+/).join(",");
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const dx = x - cur.x, dy = y - cur.y, d = Math.hypot(dx, dy);
          const f = d < REACH ? (1 - d / REACH) ** 2 * cur.k : 0;
          const push = f * 6, nx = d ? dx / d : 0, ny = d ? dy / d : 0;
          ctx.fillStyle = `rgba(${rgb},${0.13 + f * 0.5})`;
          ctx.beginPath(); ctx.arc(x + nx * push, y + ny * push, 0.9 + f * 1.4, 0, Math.PI * 2); ctx.fill();
        }
      }
      const moving = Math.abs(target.x - cur.x) > 0.3 || Math.abs(target.y - cur.y) > 0.3 || Math.abs((on ? 1 : 0) - cur.k) > 0.01;
      if (moving) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const size = () => {
      const r = canvas.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); kick();
    };
    const move = (e: PointerEvent) => {
      if (still) return;
      const r = canvas.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      target.x = e.clientX - r.left; target.y = e.clientY - r.top;
      if (inside && !on && cur.k < 0.02) { cur.x = target.x; cur.y = target.y; }
      on = inside; kick();
    };
    const ro = new ResizeObserver(size); ro.observe(canvas); size();
    window.addEventListener("pointermove", move, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full mask-b-from-30% mask-b-to-62%" />;
}

function Hero() {
  return (
    <header className="relative z-[1] -mt-[72px] overflow-hidden border-b border-(--line) bg-(--page) pt-[72px]">
      <HeroDots />
      <div className="relative"><HeroStack /></div>
    </header>
  );
}

/** A section: full width, with a line across the whole window under it. The page's outer rails are its only side lines. */
function Section({ children, className = "" }: { children: ReactNode; rails?: boolean; className?: string }) {
  return (
    <section className="relative z-[1] border-b border-(--line)">
      <div className={`relative mx-auto w-[1320px] max-w-[calc(100%-32px)] ${className}`}>
        {children}
      </div>
    </section>
  );
}

/* ── testimonials ───────────────────────────────────────────────────────────────────────────────────────────────────── */

type Person = { who: string; role: string; quote: string; photo: string };

/**
 * What people say, as a slideshow: the portrait on the left and the quote on the right, one person at a time. It moves on by
 * itself every few seconds while in view (not while the pointer is on it), and the arrows step through by hand. Portraits
 * cross-fade; the quote rises in; the name and role type themselves out again for each person.
 */
function Testimonial({ id, people }: { id: string; people: Person[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [at, setAt] = useState(0);
  const [hold, setHold] = useState(false);
  const p = people[at];
  const name = useScramble(p.who.toUpperCase(), seen), title = useScramble(`// ${p.role.toUpperCase()}`, seen);
  const step = (d: number) => setAt((i) => (i + d + people.length) % people.length);
  const SLIDE = 8000;
  useEffect(() => {
    if (!seen || hold || people.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => step(1), SLIDE);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, hold, at]);
  const arrow = "grid size-8 cursor-pointer place-items-center rounded-[8px] border border-(--line) bg-transparent text-(--ink) transition-colors hover:border-(--faint)";
  return (
    <Section rails={false}>
      <div ref={ref} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} className="relative h-[calc(var(--u)*10)] max-lg:h-auto max-lg:px-6 max-lg:py-12" aria-roledescription="carousel" aria-label="What people say">
        <GridBg id={`${id}-grid`} />
        {/* the portraits, stacked, the current one shown */}
        <div className={`absolute left-[calc(var(--u)*2)] top-[98px] h-[290px] w-[290px] transition-opacity duration-1000 ${seen ? "opacity-100" : "opacity-0"} max-lg:relative max-lg:left-0 max-lg:top-0`}>
          {people.map((x, i) => (
            <img key={x.who} src={x.photo} alt={i === at ? x.who : ""} width={290} height={290}
              className={`absolute inset-0 block size-full rounded-[16px] bg-[#e9eaed] object-contain transition-[opacity,transform] duration-700 ${ease} ${i === at ? "scale-100 opacity-100" : "scale-[0.98] opacity-0"}`} />
          ))}
        </div>
        {/* the quote, who said it, and the controls */}
        <div className="absolute left-[calc(var(--u)*8)] right-[calc(var(--u)*2)] top-[146px] flex h-[calc(var(--u)*4)] flex-col items-start justify-center gap-5 bg-(--page) pl-[38px] pr-[60px] max-lg:relative max-lg:inset-auto max-lg:mt-6 max-lg:h-auto max-lg:p-6" aria-live="polite">
          <q key={p.who} className={`-indent-2.5 animate-[word-in_.7s_cubic-bezier(.22,1,.36,1)_both] pl-2.5 text-[18px] leading-[1.3] tracking-[-0.015em] text-(--ink) [quotes:none] transition-opacity duration-1000 ${seen ? "opacity-100" : "opacity-0"}`}>“{p.quote}”</q>
          <div className={`${mono} pl-2.5 text-[11px] leading-[1.5] tracking-[0.04em] text-(--soft)`}>{name} {title}</div>
          <span className="max-lg:hidden"><Corners /></span>
        </div>
        {people.length > 1 && (
          <div className="absolute bottom-[54px] right-[calc(var(--u)*2)] flex items-center gap-3 max-lg:relative max-lg:bottom-0 max-lg:right-0 max-lg:mt-6">
            <span className="relative h-px w-16 overflow-hidden bg-(--line)">
              <i key={`${at}-${hold}`} className="absolute inset-y-0 left-0 bg-(--ink)" style={{ width: "100%", transformOrigin: "left", animation: hold || !seen ? "none" : `grow-x ${SLIDE}ms linear both` }} />
            </span>
            <button type="button" aria-label="Previous" onClick={() => step(-1)} className={arrow}><ArrowRight2 size={14} color="currentColor" className="rotate-180" /></button>
            <button type="button" aria-label="Next" onClick={() => step(1)} className={arrow}><ArrowRight2 size={14} color="currentColor" /></button>
          </div>
        )}
      </div>
    </Section>
  );
}

/* ── the page ───────────────────────────────────────────────────────────────────────────────────────────────────────── */

export function DevLanding() {
  return (
    <Shell>
      <OutcomesSection before={<><Hero /><PlatformBento /><ConnectSection /></>} after={<>

      {/* NOTE: both quotes were drafted for the people named (Honour's second sentence, all of Uche's); get each person's sign-off on the wording before this goes live */}
      <Testimonial id="t1" people={[
        { who: "Honour", role: "CEO, Pxxl", photo: "/people/honour.png", quote: "I'm super bullish on Pawabase. It already does what used to take a whole backend team, and it's only getting started." },
        { who: "Uche Ogbu", role: "Head of Engineering and DevOps", photo: "/people/uche.png", quote: "I've used a lot of backend tools. Pawabase is the first one that feels complete." },
      ]} />

      <LightSection />

      <OpenSourceSection />

      <SdkSection />

      </>} />
    </Shell>
  );
}
