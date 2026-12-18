import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft2, ArrowRight, ArrowRight2, Data, Flash, FolderOpen, Notification, Profile2User, Sms, TickCircle, Timer1 } from "iconsax-react";
import { DOCS } from "@/lib/links";

/*
 * What changes for you, on black. A line of text with arrows above a row of tall cells that scrolls sideways past the edge of the
 * page; each cell is an outcome: a small picture over a title, a line and a button. No side rails on the row. The pictures draw
 * themselves in the first time the row comes into view. Numbers in them are example data, the way a screen shows it.
 */

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";
const LINE = "rgb(255 255 255/0.09)";

function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/* ── pictures ───────────────────────────────────────────────────────────────────────────────────────────────────────── */

function Glass({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`w-full rounded-[14px] bg-[#111215] shadow-[inset_0_1px_0_rgb(255_255_255/0.06),inset_0_0_0_1px_rgb(255_255_255/0.07)] ${className}`}>{children}</div>;
}

function OnePlace({ on }: { on: boolean }) {
  const parts: [typeof Data, string, string][] = [[Data, "Database", "#6b8cff"], [Profile2User, "Sign-in", "#c4a8ff"], [FolderOpen, "Storage", "#f0c27a"], [Flash, "Flows", "#4fd1b8"], [Sms, "Mail", "#ff8a65"]];
  return (
    <Glass className="p-5">
      <p className={`${mono} m-0 text-[11px] text-[#6f737a]`}>sell4me · one project</p>
      <div className="mt-3.5 flex flex-col gap-1.5">
        {parts.map(([Ic, n, c], i) => (
          <div key={n} className="flex items-center gap-3 rounded-[9px] bg-[rgb(255_255_255/0.035)] px-3 py-2 transition-all duration-700" style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(10px)", transitionDelay: `${i * 90}ms` }}>
            <Ic size={16} color={c} variant="TwoTone" />
            <span className="flex-1 text-[13.5px] text-[#e7e9ec]">{n}</span>
            <TickCircle size={15} color="#46c47e" variant="Bold" />
          </div>
        ))}
      </div>
    </Glass>
  );
}

function Watches() {
  return (
    <Glass className="p-5">
      <div className="flex items-center gap-2">
        <Timer1 size={15} color="#c4a8ff" variant="TwoTone" />
        <span className={`${mono} text-[11px] text-[#a3a8b0]`}>Pawa · every day at 09:00</span>
      </div>
      <p className="m-0 mt-2 text-[13.5px] text-[#8a8f97]">Check new issues and slow routes, and tell me what changed.</p>
      <div className="mt-4 flex gap-2.5 rounded-[11px] bg-[rgb(196_168_255/0.07)] p-3.5 shadow-[inset_0_0_0_1px_rgb(196_168_255/0.12)]">
        <img src="/brand/mark-white.svg" alt="" width={18} height={18} className="mt-0.5 size-[18px] shrink-0" />
        <p className="m-0 text-[13.5px] leading-[1.5] text-[#ece8f6]">
          2 new issues since yesterday. <span className="text-[#a99fc0]">POST /reviews fails when a seller has no email. I can add a check to the flow.</span>
        </p>
      </div>
      <div className="mt-3 flex gap-2">
        <span className="rounded-[7px] bg-[#ece8f6] px-2.5 py-1 text-[12px] font-medium text-[#1a1325]">Fix it</span>
        <span className="rounded-[7px] bg-[rgb(255_255_255/0.07)] px-2.5 py-1 text-[12px] text-[#ece8f6]">Show me</span>
      </div>
    </Glass>
  );
}

function Grows({ on }: { on: boolean }) {
  const pts = [8, 10, 9, 13, 15, 14, 19, 24, 23, 30, 36, 41, 48, 55];
  const d = pts.map((v, i) => `${i ? "L" : "M"}${(i * 380) / (pts.length - 1)} ${130 - v * 2}`).join(" ");
  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[14px] text-[#f2f3f5]">Requests per second</span>
        <span className="rounded-[6px] bg-[rgb(70_196_126/0.12)] px-2 py-0.5 text-[11.5px] text-[#7fd1a0]">Moved to dedicated</span>
      </div>
      <svg viewBox="0 0 380 150" className="w-full overflow-visible">
        {[0, 1, 2, 3].map((k) => <line key={k} x1="0" x2="380" y1={20 + k * 37} y2={20 + k * 37} stroke="rgb(255 255 255/0.08)" strokeDasharray="3 4" />)}
        <line x1="258" x2="258" y1="0" y2="134" stroke="rgb(127 209 160/0.45)" strokeDasharray="3 4" />
        <path d={`${d} L380 134 L0 134 Z`} fill="rgb(70 196 126/0.08)" style={{ opacity: on ? 1 : 0, transition: "opacity 1s .8s" }} />
        <path d={d} fill="none" stroke="#7fd1a0" strokeWidth="2" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: on ? 0 : 1, transition: "stroke-dashoffset 1.8s cubic-bezier(.22,1,.36,1)" }} />
        <text x="0" y="150" fontSize="11" fill="#6f737a" className={mono}>shared</text>
        <text x="266" y="150" fontSize="11" fill="#6f737a" className={mono}>dedicated</text>
      </svg>
    </div>
  );
}

function Ships() {
  const rows: [string, string, string][] = [["+", "table", "reviews"], ["~", "policy", "orders: owner edits"], ["+", "flow", "notify_seller"]];
  return (
    <Glass className="p-5">
      <div className="flex items-center gap-2 text-[12.5px]">
        <span className="rounded-[6px] bg-[rgb(255_255_255/0.07)] px-2 py-0.5 text-[#e7e9ec]">development</span>
        <ArrowRight size={13} color="#6f737a" />
        <span className="rounded-[6px] bg-[rgb(255_255_255/0.07)] px-2 py-0.5 text-[#e7e9ec]">production</span>
      </div>
      <div className={`${mono} mt-4 flex flex-col gap-1 text-[12px]`}>
        {rows.map(([s, k, w]) => (
          <div key={w} className="flex gap-3 rounded-[7px] bg-[rgb(255_255_255/0.035)] px-3 py-1.5">
            <span className={s === "+" ? "text-[#7fd1a0]" : "text-[#f0c27a]"}>{s}</span>
            <span className="w-12 text-[#6f737a]">{k}</span>
            <span className="text-[#e7e9ec]">{w}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[12px] text-[#8a8f97]">Old clients keep /rest/v1</span>
        <span className="rounded-[7px] bg-[#f2f3f5] px-3 py-1 text-[12px] font-medium text-[#111215]">Promote</span>
      </div>
    </Glass>
  );
}

function Alerts() {
  const rows: [string, string, number, string][] = [
    ["Error rate above 2% on POST /orders", "now", 1, "#ff8a8a"],
    ["Backup taken · production", "02:00", 0.6, "#7fd1a0"],
    ["41 sign-in attempts blocked", "yesterday", 0.35, "#f0c27a"],
  ];
  return (
    <div className="flex w-full flex-col gap-2">
      {rows.map(([t, w, o, c]) => (
        <Glass key={t} className="px-4 py-3.5">
          <div className="flex items-center gap-3" style={{ opacity: o }}>
            <Notification size={16} color={c} variant="TwoTone" />
            <span className="flex-1 text-[13px] text-[#e7e9ec]">{t}</span>
            <span className={`${mono} text-[11px] text-[#6f737a]`}>{w}</span>
          </div>
        </Glass>
      ))}
    </div>
  );
}

/* ── the row ────────────────────────────────────────────────────────────────────────────────────────────────────────── */

type Cell = { art: (on: boolean) => ReactNode; title: string; line: string; cta: string; href: string };
const CELLS: Cell[] = [
  { art: (on) => <OnePlace on={on} />, title: "Build your entire backend in one place", line: "Data, sign-in, files, logic and mail in one project. Nothing to stitch together.", cta: "See the platform", href: `${DOCS}` },
  { art: () => <Watches />, title: "Let AI keep watch", line: "Give Pawa a daily check. It reads your issues and traffic and proposes the fix.", cta: "See Pawa", href: `${DOCS}/ai/overview` },
  { art: (on) => <Grows on={on} />, title: "Grow without moving", line: "Start on shared hardware and move to a dedicated project when traffic does.", cta: "See scaling", href: `${DOCS}/cloud/overview` },
  { art: () => <Ships />, title: "Ship changes without fear", line: "Review what changes, promote it, and keep old API versions answering.", cta: "See environments", href: `${DOCS}/environments/overview` },
  { art: () => <Alerts />, title: "Hear about problems first", line: "Alarms for errors, slow routes and sign-in attacks, before anyone writes in.", cta: "See alarms", href: `${DOCS}/activity/alarms` },
];

export function OutcomesSection() {
  const row = useRef<HTMLDivElement>(null);
  const [wrap, seen] = useSeen<HTMLDivElement>();
  const [edge, setEdge] = useState<[boolean, boolean]>([true, false]);
  const read = () => { const el = row.current; if (el) setEdge([el.scrollLeft < 8, el.scrollLeft + el.clientWidth > el.scrollWidth - 8]); };
  const go = (d: number) => { const el = row.current; if (el) el.scrollBy({ left: d * (el.firstElementChild as HTMLElement).offsetWidth, behavior: "smooth" }); };
  const arrow = "grid size-10 place-items-center rounded-[8px] border-0 transition-colors";

  return (
    <section className="relative z-[1] bg-[#08090a]">
      {/* the heading, between faint rails */}
      <div className="relative mx-auto w-[1320px] max-w-[calc(100%-32px)] border-x border-dashed py-16" style={{ borderColor: LINE }}>
        <div className="flex items-end justify-between gap-8 px-8 max-md:px-2">
          <p className="m-0 max-w-[560px] text-[24px] leading-[1.35] tracking-[-0.01em] text-[#d6d9de]">
            Build it once. <span className="text-[#7c818a]">Pawabase and Pawa keep it running, watched and ready to grow.</span>
          </p>
          <div className="flex shrink-0 gap-2 max-md:hidden">
            <button type="button" aria-label="Back" onClick={() => go(-1)} disabled={edge[0]} className={`${arrow} ${edge[0] ? "bg-transparent" : "cursor-pointer bg-[#1c1d21] hover:bg-[#26282d]"}`}><ArrowLeft2 size={16} color={edge[0] ? "#4a4d54" : "#f2f3f5"} /></button>
            <button type="button" aria-label="Next" onClick={() => go(1)} disabled={edge[1]} className={`${arrow} ${edge[1] ? "bg-transparent" : "cursor-pointer bg-[#1c1d21] hover:bg-[#26282d]"}`}><ArrowRight2 size={16} color={edge[1] ? "#4a4d54" : "#f2f3f5"} /></button>
          </div>
        </div>
      </div>

      {/* the cells, past the edges */}
      <div ref={wrap} className="border-y" style={{ borderColor: LINE }}>
        <div
          ref={row}
          onScroll={read}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ paddingLeft: "max(16px, calc(50vw - 660px))", scrollPaddingLeft: "max(16px, calc(50vw - 660px))" }}
        >
          {CELLS.map((c, i) => (
            <div key={c.title} className={`flex h-[600px] w-[480px] shrink-0 snap-start flex-col border-r px-8 pb-8 pt-14 max-md:h-[540px] max-md:w-[86vw] max-md:px-6 ${i === 0 ? "border-l" : ""}`} style={{ borderColor: LINE }}>
              <div className="flex min-h-0 flex-1 items-center">{c.art(seen)}</div>
              <p className="m-0 mt-8 text-[17px] font-medium text-[#f2f3f5]">{c.title}</p>
              <p className="m-0 mt-2 text-[15px] leading-[1.5] text-[#8a8f97]">{c.line}</p>
              <a href={c.href} className="mt-6 flex h-9 w-fit items-center rounded-[8px] bg-[#1f2024] px-3.5 text-[14px] text-[#f2f3f5] no-underline transition-colors hover:bg-[#2a2c31]">{c.cta}</a>
            </div>
          ))}
          <div className="w-[max(16px,calc(50vw-660px))] shrink-0" />
        </div>
      </div>

      <div className="mx-auto h-24 w-[1320px] max-w-[calc(100%-32px)] border-x border-dashed" style={{ borderColor: LINE }} />
    </section>
  );
}
