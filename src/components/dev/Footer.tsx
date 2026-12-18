import { useEffect, useRef } from "react";
import { ArrowRight2, Moon, Sun1 } from "iconsax-react";
import { DOCS, SIGN_UP } from "@/lib/links";

/*
 * The end of the page: a call to start, then the footer. The footer is a field of fine dots that swell under the pointer (the
 * same dots as the hero), link columns, and the light/dark switch. Colours all come from the page's variables, so both follow
 * the theme.
 */

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";
export type Theme = "light" | "dark";

/* ── call to start ──────────────────────────────────────────────────────────────────────────────────────────────────── */

export function Cta() {
  return (
    <section className="relative z-[1] overflow-hidden border-b border-(--line)">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,var(--dotc)_1px,transparent_1.3px)] bg-[length:14px_14px] mask-radial-[60%_100%] mask-radial-at-bottom mask-radial-from-0% mask-radial-to-100%" />
      <div className="relative mx-auto flex w-[1320px] max-w-[calc(100%-32px)] flex-col items-center px-6 py-36 text-center max-lg:py-24">
        <h2 className="m-0 max-w-[760px] text-[60px] font-medium leading-[1.02] tracking-[-0.035em] text-(--ink) max-lg:text-[38px]">
          Build your whole backend this afternoon.
        </h2>
        <p className="m-0 mt-6 max-w-[520px] text-[18px] leading-[1.5] text-(--soft)">
          Start free. Shape it in Studio, write it as code, or ask Pawa.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={SIGN_UP} className="flex h-11 items-center gap-1.5 rounded-[10px] bg-(--key) px-5 text-[15px] font-medium text-(--key-ink) no-underline transition-opacity hover:opacity-90">
            Start building <ArrowRight2 size={14} color="currentColor" />
          </a>
          <a href={DOCS} className="flex h-11 items-center rounded-[10px] bg-(--tone)/[0.06] px-5 text-[15px] font-medium text-(--ink) no-underline transition-colors hover:bg-(--tone)/[0.1]">
            Read the docs
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── footer ─────────────────────────────────────────────────────────────────────────────────────────────────────────── */

const COLS: [string, [string, string][]][] = [
  ["Product", [["Database", "/products/database"], ["Sign-in", "/products/authentication"], ["Storage", "/products/storage"], ["Flows", "/products/flows"], ["Policies", "/products/policies"], ["Observability", "/products/observability"], ["Pricing", "/pricing"]]],
  ["Developers", [["Docs", DOCS], ["Quickstarts", `${DOCS}/quickstarts/javascript`], ["REST API", `${DOCS}/database/rest-api`], ["MCP", `${DOCS}/mcp/overview`], ["CLI", "https://github.com/Pawabase/pawabase-cli"], ["SKILL.md", "/SKILL.md"]]],
  ["Company", [["About", "/company"], ["Blog", "/blog"], ["Careers", "/company/careers"], ["Contact", "/company/contact"]]],
  ["Legal", [["Privacy", "/legal/privacy"], ["Terms", "/legal/terms"], ["Cookies", "/legal/cookies"], ["DPA", "/legal/dpa"]]],
];

/** A band of fine dots that swell under the pointer, fading at the top. Still when the pointer is away or motion is reduced. */
function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, g = c?.getContext("2d");
    if (!c || !g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, raf = 0, col = "28,29,31";
    const p = { x: -999, y: -999, k: 0, on: false };
    const size = () => {
      const r = c.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      col = getComputedStyle(c).getPropertyValue("--tone-rgb").trim().split(/\s+/).join(",") || col;
    };
    const draw = () => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      p.k += ((p.on ? 1 : 0) - p.k) * 0.12;
      const S = 12;
      for (let y = S / 2; y < H; y += S) for (let x = S / 2; x < W; x += S) {
        const v = y / H;
        let r = 0.5 + v * v * 1.3, a = 0.05 + v * 0.16;
        if (p.k > 0.01) { const d = Math.hypot(x - p.x, y - p.y); if (d < 170) { const h = (1 - d / 170) ** 2 * p.k; r += h * 2.6; a += h * 0.45; } }
        g.fillStyle = `rgba(${col},${a})`; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
      if (p.on || p.k > 0.01) raf = requestAnimationFrame(draw); else raf = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => {
      if (still) return;
      const r = c.getBoundingClientRect(); p.x = e.clientX - r.left; p.y = e.clientY - r.top;
      p.on = p.x >= 0 && p.y >= 0 && p.x <= r.width && p.y <= r.height; kick();
    };
    size(); draw();
    const ro = new ResizeObserver(() => { size(); draw(); }); ro.observe(c);
    const mo = new MutationObserver(() => { size(); draw(); });
    mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["data-theme"] });
    window.addEventListener("pointermove", move, { passive: true });
    return () => { ro.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full mask-t-from-40% mask-t-to-100%" />;
}

/** One switch: on is dark, off is light. */
function ThemeSwitch({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  const on = theme === "dark";
  const Ic = on ? Moon : Sun1;
  return (
    <button type="button" role="switch" aria-checked={on} aria-label="Dark mode" onClick={() => setTheme(on ? "light" : "dark")}
      className="flex cursor-pointer items-center gap-3 border-0 bg-transparent p-0 font-[inherit] text-[13.5px] text-(--soft) transition-colors hover:text-(--ink)">
      <span className={`relative h-[22px] w-[40px] shrink-0 rounded-full transition-colors duration-300 ${on ? "bg-[#3b5bc8]" : "bg-(--tone)/[0.15]"}`}>
        <span className={`absolute top-[3px] grid size-4 place-items-center rounded-full bg-[#ffffff] transition-[left] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${on ? "left-[21px]" : "left-[3px]"}`}>
          <Ic size={10} color={on ? "#3b5bc8" : "#80858d"} variant="Bold" />
        </span>
      </span>
      Dark mode
    </button>
  );
}

export function Footer({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  return (
    <footer className="relative z-[1] overflow-hidden">
      <div className="relative mx-auto w-[1320px] max-w-[calc(100%-32px)] px-6 pt-24 max-lg:pt-16">
        <div className="grid grid-cols-[1.3fr_repeat(4,1fr)] gap-10 max-lg:grid-cols-2">
          <div className="max-lg:col-span-2">
            <img src={theme === "dark" ? "/brand/horizontal-white.svg" : "/brand/horizontal-black.svg"} width={128} height={20} alt="Pawabase" className="block h-auto w-[128px]" />
            <p className="m-0 mt-5 max-w-[260px] text-[15px] leading-[1.5] text-(--soft)">One platform for your whole backend.</p>
            <a href="mailto:teams@pawabase.com" className={`${mono} mt-6 inline-block text-[13px] text-(--ink) no-underline underline-offset-4 hover:underline`}>teams@pawabase.com</a>
            <div className="mt-6"><ThemeSwitch theme={theme} setTheme={setTheme} /></div>
          </div>
          {COLS.map(([head, links]) => (
            <div key={head}>
              <p className="m-0 text-[13px] text-(--faint)">{head}</p>
              <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
                {links.map(([t, h]) => <li key={t}><a href={h} className="text-[14.5px] text-(--ink) no-underline transition-opacity hover:opacity-60">{t}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-20 h-[220px] max-lg:h-[160px]">
        <DotField />
        <div className="relative mx-auto flex h-full w-[1320px] max-w-[calc(100%-32px)] items-end justify-between gap-6 px-6 pb-8 max-md:flex-col-reverse max-md:items-start">
          <div className="flex items-center gap-5 text-[13px] text-(--soft)">
            <span>© {new Date().getFullYear()} Pawabase</span>
            <a href="https://github.com/Pawabase" aria-label="GitHub" className="text-(--soft) transition-colors hover:text-(--ink)">
              <svg viewBox="0 0 16 16" fill="currentColor" className="size-4" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.71 1.23 1.87.87 2.33.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.74.54 1.49v2.21c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
