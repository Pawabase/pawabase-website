import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRotateLeft, ArrowUp2, Data, Flash, Link21, ShieldTick } from "iconsax-react";

/*
 * Pawa, the AI that builds in Studio. The section is tall and its inside stays pinned while you scroll through it. It opens on
 * nothing but the chat box in the middle. Scrolling moves the conversation on a step at a time: your request appears, Pawa reads
 * the tables and types out its plan with the four changes, you say yes, it applies them and types that it is done. Each step plays
 * at its own pace once reached, and waits for the one before it to finish, so scrolling fast never jumbles the order. Scrolling
 * back takes steps away again.
 */

const INK = "var(--ink)", SOFT = "var(--soft)", FAINT = "var(--faint)", GREEN = "#2c8a54";
const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";

const ASK = "Add product reviews: customers rate what they bought, and only they can edit their own.";
const YES = "Yes, apply them";
const PLAN = "Here is the plan for Sell4me. Customers can review products from their own orders; everyone can read reviews.";
const DONE = "Done. Reviews are live: customers can rate what they bought and edit only their own. The seller gets a note for each new one.";
const CHANGES: [typeof Data, string, string][] = [
  [Data, "table", "reviews · product_id, user_id, rating 1–5, body"],
  [ShieldTick, "policy", "reviews: anyone reads, only the author edits"],
  [Link21, "route", "GET /rest/v1/reviews?product_id=…"],
  [Flash, "flow", "notify_seller on review.created"],
];

// how far through the section (0–1) each step is reached
const AT = [0.14, 0.3, 0.52, 0.7];
// each step's own script, in ms from when it starts
const CHAR = 17;
const P = { read: 900, plan: 900, planEnd: 900 + PLAN.length * CHAR };
const P2 = { change: P.planEnd + 200, ask: P.planEnd + 200 + 4 * 220 + 250 };
const D = { work: 0, tick: (i: number) => 420 * (i + 1), text: 2000, textEnd: 2000 + DONE.length * CHAR };
const LEN = [500, P2.ask + 500, 500, D.textEnd + 400];

/** Text typed out a character at a time, with a caret while it is still going. */
function Typed({ text, ms }: { text: string; ms: number }) {
  const n = Math.max(0, Math.min(text.length, Math.floor(ms / CHAR)));
  return <>{text.slice(0, n)}{n < text.length && <i className="ml-px inline-block h-[15px] w-[1.5px] translate-y-[2px] animate-caret bg-[#1c1d1f]" />}</>;
}
function Status({ children }: { children: ReactNode }) {
  return (
    <div className="flex animate-hero-in items-center gap-2 text-[13px]">
      <span className="size-3 animate-spin rounded-full border-[1.5px] border-(--faint) border-t-transparent" />
      <span className="animate-[text-shimmer_1.6s_linear_infinite] bg-[linear-gradient(90deg,#9aa0a8_0%,#9aa0a8_40%,#1c1d1f_50%,#9aa0a8_60%,#9aa0a8_100%)] bg-[length:250%_100%] bg-clip-text text-transparent">{children}</span>
    </div>
  );
}
function Mark({ state }: { state: "new" | "work" | "done" }) {
  if (state === "work") return <span className="grid size-4 place-items-center"><span className="size-3 animate-spin rounded-full border-[1.5px] border-[#2c8a54]/40 border-t-transparent" /></span>;
  if (state === "done") return <span className="grid size-4 animate-[word-in_.3s_ease-out_both] place-items-center rounded-full bg-[#2c8a54] text-[9px] text-[#ffffff]">✓</span>;
  return <span className={`${mono} grid size-4 place-items-center text-[12px] text-[#2c8a54]`}>+</span>;
}
function Mine({ children }: { children: ReactNode }) {
  return <div className="ml-auto max-w-[460px] origin-bottom-right animate-[bubble-in_.55s_cubic-bezier(.22,1,.36,1)_both] rounded-[14px] rounded-br-[4px] bg-(--panel-2) px-4 py-2.5 text-[14.5px] leading-[1.45]" style={{ color: INK }}>{children}</div>;
}
function Pawa({ children }: { children: ReactNode }) {
  return (
    <div className="flex max-w-[560px] animate-hero-in gap-3">
      <img src="/brand/mark-black.svg" alt="" width={22} height={22} className="mt-0.5 size-[22px] shrink-0" />
      <div className="min-w-0 flex-1 text-[14.5px] leading-[1.55]" style={{ color: INK }}>{children}</div>
    </div>
  );
}

/**
 * The ground: a halftone of fine blue dots, largest at the edges and clear around the chat. Each step sends a wave of swelling dots
 * out from the chat (green for the changes going in and the finish), and dots swell near the pointer.
 */
type Wave = [number, string];
function Halftone({ waves, on }: { waves: React.RefObject<Wave[]>; on: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, g = c?.getContext("2d");
    if (!c || !g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, raf = 0;
    let dots: { x: number; y: number; k: number; d: number }[] = [];
    const ptr = { x: -9999, y: -9999, k: 0, on: false };
    const layout = () => {
      const r = c.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      const STEP = 13, rx = Math.min(560, W * 0.42), ry = H * 0.46, cx = W / 2, cy = H * 0.52;
      dots = [];
      for (let y = STEP / 2; y < H; y += STEP) for (let x = STEP / 2 + ((Math.round(y / STEP) % 2) * STEP) / 2; x < W; x += STEP) {
        const e = Math.hypot((x - cx) / rx, (y - cy) / ry);
        dots.push({ x, y, k: Math.min(1, Math.max(0, (e - 0.85) / 0.9)), d: Math.hypot(x - cx, y - cy) });
      }
    };
    const draw = () => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      const now = performance.now();
      const live = still ? [] : (waves.current ?? []).map(([at, col]) => [now - at, col] as const).filter(([age]) => age >= 0 && age < 2400);
      ptr.k += ((ptr.on ? 1 : 0) - ptr.k) * 0.1;
      for (const p of dots) {
        let r = p.k > 0.02 ? 0.45 + p.k * p.k * 1.5 : 0, a = p.k > 0.02 ? 0.06 + p.k * 0.16 : 0, col = "59,91,200";
        for (const [age, wc] of live) {
          const hit = Math.exp(-(((p.d - age * 0.62) / 40) ** 2)) * (1 - age / 2400) * Math.min(1, p.k * 3 + 0.15);
          if (hit > 0.02) { r += hit * 0.9; a = Math.max(a, hit * 0.26); if (hit > 0.2) col = wc; }
        }
        if (ptr.k > 0.01) {
          const pd = Math.hypot(p.x - ptr.x, p.y - ptr.y);
          if (pd < 120) { const h = (1 - pd / 120) ** 2 * ptr.k; r += h * 0.9; a = Math.max(a, h * 0.25); }
        }
        if (r < 0.3 || a < 0.03) continue;
        g.fillStyle = `rgba(${col},${a})`;
        g.beginPath(); g.arc(p.x, p.y, r, 0, Math.PI * 2); g.fill();
      }
    };
    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top;
      ptr.on = !still && ptr.x >= 0 && ptr.y >= 0 && ptr.x <= r.width && ptr.y <= r.height;
    };
    layout(); draw();
    const ro = new ResizeObserver(() => { layout(); draw(); }); ro.observe(c);
    if (on && !still) raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    return () => { ro.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, [on, waves]);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full mask-y-from-85% mask-y-to-100%" />;
}

export function PawaSection() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);          // how many steps the scroll has reached
  const [on, setOn] = useState(false);          // pinned part on screen
  const [now, setNow] = useState(0);
  const reached = useRef<number[]>([]);         // when each step was reached
  const still = useRef(false);

  // scroll position → step
  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const read = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - window.innerHeight)));
      setOn(r.top < window.innerHeight && r.bottom > 0);
      setStep(AT.filter((a) => p >= a).length);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => { window.removeEventListener("scroll", read); window.removeEventListener("resize", read); };
  }, []);

  // note when steps are reached; forget the ones scrolled back past
  const t = performance.now();
  reached.current = reached.current.slice(0, step);
  while (reached.current.length < step) reached.current.push(t);

  // a clock while anything is on screen
  useEffect(() => {
    if (!on) return;
    let raf = 0;
    const tick = () => { setNow(performance.now()); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on]);

  // each step starts when reached, but never before the one before it has finished
  const start: number[] = [];
  reached.current.forEach((r, i) => { start.push(i === 0 ? r : Math.max(r, start[i - 1] + LEN[i - 1])); });
  const clock = now || t;
  const local = (i: number) => (i >= start.length ? -1 : still.current ? 1e9 : clock - start[i]);
  const s1 = local(0), s2 = local(1), s3 = local(2), s4 = local(3);

  const waves = useRef<Wave[]>([]);
  waves.current = [
    ...(start[0] ? [[start[0], "59,91,200"] as Wave] : []),
    ...(start[1] ? [[start[1] + P.plan, "59,91,200"] as Wave] : []),
    ...(start[3] ? [...CHANGES.map((_, i) => [start[3] + D.tick(i), "44,138,84"] as Wave), [start[3] + D.text, "44,138,84"] as Wave] : []),
  ];

  // the conversation's height follows its content, so the chat box glides down from the middle
  const inner = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useEffect(() => {
    const el = inner.current; if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight)); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const MAX = 430;

  const busy = (s2 >= 0 && s2 < P2.ask) || (s4 >= 0 && s4 < D.textEnd);
  const sent = (s1 >= 0 && s1 < 300) || (s3 >= 0 && s3 < 300);

  return (
    <section ref={ref} className="relative z-[1] h-[320vh] border-b border-(--line) bg-(--page)">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <Halftone waves={waves} on={on} />
        <p className="relative m-0 mx-auto mt-24 max-w-[calc(100%-32px)] text-center text-[22px] font-medium leading-[1.35] tracking-[-0.015em] max-lg:mt-16" style={{ color: "var(--ink)" }}>
          Describe what you need. <span style={{ color: "var(--soft)" }}>Pawa builds it in Studio, and you approve every change.</span>
        </p>

        <div className="relative mx-auto flex w-[720px] max-w-[calc(100%-32px)] flex-1 flex-col justify-center pb-16">
          {/* the conversation */}
          <div
            className={`flex flex-col justify-end overflow-hidden transition-[height] duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] ${h > MAX ? "mask-t-from-75% mask-t-to-100%" : ""}`}
            style={{ height: Math.min(h, MAX) }}
          >
            <div ref={inner} className="flex flex-col gap-5 pb-6">
              {s1 >= 0 && <Mine>{ASK}</Mine>}
              {s2 >= 0 && s2 < P.plan && <Status>Reading your tables…</Status>}
              {s2 >= P.plan && (
                <Pawa>
                  <p className="m-0"><Typed text={PLAN} ms={s2 - P.plan} /></p>
                  {s2 >= P2.change && (
                    <div className="mt-3 overflow-hidden rounded-[10px] border border-(--tone)/[0.07]">
                      {CHANGES.map(([Ic, kind, what], i) => s2 >= P2.change + i * 220 && (
                        <div key={kind} className="flex animate-hero-in items-center gap-2.5 border-b border-(--tone)/[0.05] bg-[rgb(44_138_84/0.07)] px-3 py-2 last:border-b-0">
                          <Mark state={s4 < 0 ? "new" : s4 >= D.tick(i) ? "done" : s4 >= D.tick(i) - 420 ? "work" : "new"} />
                          <Ic size={15} color={GREEN} variant="TwoTone" />
                          <span className={`${mono} w-[52px] text-[11.5px] text-[#2c8a54]`}>{kind}</span>
                          <span className={`${mono} truncate text-[12px]`} style={{ color: INK }}>{what}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {s2 >= P2.ask && <p className="m-0 mt-3"><Typed text="Apply these 4 changes?" ms={s2 - P2.ask} /></p>}
                </Pawa>
              )}
              {s3 >= 0 && <Mine>{YES}</Mine>}
              {s4 >= 0 && s4 < D.text && <Status>{s4 < 900 ? "Creating table reviews…" : "Adding the policy and the flow…"}</Status>}
              {s4 >= D.text && (
                <Pawa>
                  <p className="m-0"><Typed text={DONE} ms={s4 - D.text} /></p>
                  {s4 >= D.textEnd + 150 && (
                    <div className="mt-2.5 flex animate-hero-in items-center gap-4 text-[13px]">
                      <span className="underline underline-offset-2" style={{ color: INK }}>View in Studio</span>
                      <span className="flex items-center gap-1.5" style={{ color: SOFT }}><ArrowRotateLeft size={14} color={SOFT} />Undo</span>
                    </div>
                  )}
                </Pawa>
              )}
            </div>
          </div>

          {/* the chat box */}
          <div className="rounded-[16px] border border-(--tone)/[0.09] bg-(--panel) p-3 shadow-[0_1px_2px_rgba(0,22,62,0.04),0_10px_30px_-14px_rgba(0,22,62,0.12)]">
            <div className="min-h-[48px] px-1.5 pt-1 text-[15px] leading-[1.5]" style={{ color: FAINT }}>Ask Pawa to build, change or explain something</div>
            <div className="mt-2 flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-[8px] border border-(--tone)/[0.08] px-2.5 py-1 text-[12.5px]" style={{ color: SOFT }}>
                <img src="/brand/mark-black.svg" alt="" width={13} height={13} className="size-[13px]" />Sell4me · development
              </span>
              <span className="flex rounded-[8px] bg-(--panel-2) p-0.5 text-[12px]">
                {["Ask", "Auto", "Plan"].map((m) => <span key={m} className={`rounded-[6px] px-2 py-0.5 ${m === "Plan" ? "bg-(--panel) shadow-[0_1px_2px_rgb(0_0_0/0.06)]" : ""}`} style={{ color: m === "Plan" ? INK : SOFT }}>{m}</span>)}
              </span>
              <span className={`ml-auto grid size-8 place-items-center rounded-[9px] transition-colors ${sent ? "animate-[press_.3s_ease-out]" : ""} ${busy || sent ? "bg-[#1c1d1f]" : "bg-(--cell)"}`}>
                {busy ? <span className="size-2.5 rounded-[2px] bg-(--panel)" /> : <ArrowUp2 size={16} color={sent ? "#ffffff" : "#9aa0a8"} />}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
