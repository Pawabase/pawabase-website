import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight2 } from "iconsax-react";

import { DOCS, SIGN_UP } from "@/lib/links";

/*
 * The product page layout, taken from the home page's Platform section: the product's name and headline on top, then a column
 * of chapter names that stays put on the left while the chapters scroll by on the right. Each chapter is a heading, a stage
 * (a large picture whose main window rises from the bottom edge and fades into it, with a second window laid over it) and two
 * tiles under it. A thin blue bar marks the chapter in view. Each page brings its own chapters and pictures.
 */

export const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";
export const INK = "var(--ink)", SOFT = "var(--soft)", FAINT = "var(--faint)";

export type Tone = "ok" | "stop" | "wait" | "info" | "dim" | "violet";
const TONES: Record<Tone, string> = {
  ok: "bg-[rgb(44_138_84/0.1)] text-[#2c8a54]", stop: "bg-[rgb(207_65_65/0.1)] text-[#cf4141]", wait: "bg-[rgb(201_138_43/0.12)] text-[#b5781c]",
  info: "bg-[rgb(59_91_200/0.1)] text-[#3b5bc8]", dim: "bg-(--cell) text-[#80848a]", violet: "bg-[rgb(124_58_237/0.1)] text-[#7c3aed]",
};
export function Tag({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`${mono} shrink-0 rounded-[5px] px-1.5 py-[2px] text-[11px] leading-[16px] ${TONES[tone]}`}>{children}</span>;
}

/** A window: a title bar and a body. */
export function Win({ title, meta, children, className = "", style }: { title: ReactNode; meta?: ReactNode; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`overflow-hidden rounded-[12px] border border-(--tone)/[0.09] bg-(--panel) ${className}`} style={style}>
      <div className="flex h-11 items-center gap-2 border-b border-(--tone)/[0.06] px-4 text-[13px]" style={{ color: INK }}>
        {title}{meta && <span className={`${mono} ml-auto text-[11.5px]`} style={{ color: FAINT }}>{meta}</span>}
      </div>
      {children}
    </div>
  );
}
/** The shadow for a window laid over another. */
export const LIFT = "!border-(--tone)/[0.14]";

export function Row({ name, note, tag, tone, lead, right }: { name: ReactNode; note?: ReactNode; tag?: string; tone?: Tone; lead?: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-(--tone)/[0.05] px-4 py-[11px] last:border-b-0">
      {lead}
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13.5px]" style={{ color: INK }}>{name}</div>
        {note && <div className="mt-0.5 truncate text-[12px]" style={{ color: SOFT }}>{note}</div>}
      </div>
      {right}
      {tag && tone && <Tag tone={tone}>{tag}</Tag>}
    </div>
  );
}
export const Btn = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <span className={`inline-flex h-7 items-center gap-1.5 rounded-[7px] px-2.5 text-[12.5px] ${dark ? "bg-[#1c1d1f] text-[#ffffff]" : "border border-(--tone)/[0.08] text-(--soft)"}`}>{children}</span>
);
export const Avatar = ({ s, hue = "rgb(59 91 200/0.12)", ink = "#3b5bc8" }: { s: string; hue?: string; ink?: string }) => (
  <span className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold" style={{ background: hue, color: ink }}>{s}</span>
);
/** A switch, on or off. */
export const Switch = ({ on }: { on: boolean }) => (
  <i className={`relative h-[18px] w-8 shrink-0 rounded-full ${on ? "bg-[#3b5bc8]" : "bg-(--tone)/15"}`}><i className={`absolute top-0.5 size-[14px] rounded-full bg-[#ffffff] ${on ? "right-0.5" : "left-0.5"}`} /></i>
);
/** A soft code block inside a window. */
export const Code = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <pre className={`${mono} m-0 whitespace-pre text-[12px] leading-[1.7] ${className}`} style={{ color: INK }}>{children}</pre>
);

export type Chapter = { nav: string; strong: string; rest: string; stage: () => ReactNode; tiles: [string, string, () => ReactNode][] };

function ChapterView({ c, i, setRef }: { c: Chapter; i: number; setRef: (i: number, el: HTMLElement | null) => void }) {
  return (
    <article ref={(el) => setRef(i, el)} data-i={i} className="scroll-mt-[120px] border-b border-(--line) last:border-b-0">
      <div className="px-[56px] pb-[72px] pt-[104px] max-lg:px-6 max-lg:pt-16">
        <h3 className="m-0 max-w-[600px] text-[25px] font-medium leading-[1.2] tracking-[-0.015em]" style={{ color: INK }}>{c.strong} <span style={{ color: SOFT }}>{c.rest}</span></h3>
      </div>
      <div className="relative h-[560px] overflow-hidden border-t border-(--line) bg-[linear-gradient(180deg,var(--stage-a),var(--stage-b))] max-lg:h-[460px]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgb(var(--tone-rgb)/0.07)_1px,transparent_1.3px)] bg-[size:20px_20px] mask-radial-from-20% mask-radial-to-80%" />
        <div className="absolute bottom-0 left-1/2 top-16 w-[750px] max-w-[calc(100%-32px)] -translate-x-1/2 overflow-hidden mask-b-from-72% mask-b-to-100%">{c.stage()}</div>
      </div>
      <div className="grid grid-cols-2 border-t border-(--line) bg-(--sunk) max-md:grid-cols-1">
        {c.tiles.map(([t, p, pic], k) => (
          <div key={t} className={`flex h-[420px] flex-col overflow-hidden ${k === 0 ? "border-r border-(--line) max-md:border-b max-md:border-r-0" : ""}`}>
            <div className="px-8 pt-11">
              <h4 className="m-0 text-[18px] font-medium leading-[22px]" style={{ color: INK }}>{t}</h4>
              <p className="m-0 mt-1 max-w-[352px] text-[16px] leading-[22px]" style={{ color: FAINT }}>{p}</p>
            </div>
            <div className="flex flex-1 items-end justify-center px-8 pt-8">
              <div className="w-full max-w-[380px] translate-y-3 mask-b-from-65% mask-b-to-100%">{pic()}</div>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

/** A product page's body: the headline block, then the sidebar and chapters. */
export function Tour({ name, title, rest, docs, chapters }: { name: string; title: string; rest: string; docs: string; chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const setRef = (i: number, el: HTMLElement | null) => { refs.current[i] = el; };
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
    }, { rootMargin: "-45% 0px -54% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="relative z-[1] border-b border-(--line)">
      <div className="relative mx-auto w-[1320px] max-w-[calc(100%-32px)]">
        <div className="px-[56px] pb-20 pt-28 max-lg:px-6 max-lg:pt-16">
          <span className="text-[15px] font-medium" style={{ color: INK }}>{name}</span>
          <h1 className="m-0 mt-5 max-w-[960px] text-[52px] font-medium leading-[1.06] tracking-[-0.025em] max-lg:text-[36px]" style={{ color: INK }}>
            {title}<br /><span style={{ color: SOFT }}>{rest}</span>
          </h1>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={SIGN_UP} className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-(--key) px-4 text-[14.5px] text-(--key-ink) no-underline">Start building <ArrowRight2 size={13} color="currentColor" /></a>
            <a href={`${DOCS}${docs}`} className="inline-flex h-10 items-center rounded-[10px] bg-(--tone)/[0.06] px-4 text-[14.5px] text-(--ink) no-underline">Read the docs</a>
          </div>
        </div>
        <div className="grid grid-cols-[320px_1fr] border-t border-(--line) max-lg:grid-cols-1">
          <nav aria-label={name} className="sticky top-14 self-start border-r border-(--line) bg-(--sunk) pt-28 max-lg:hidden" style={{ height: "calc(100vh - 56px)" }}>
            <ol className="relative m-0 list-none p-0">
              <span className="absolute -left-px w-0.5 rounded-full transition-[top] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ top: active * 38, height: 30, background: "#709ff5" }} />
              {chapters.map((c, i) => (
                <li key={c.nav}>
                  <button type="button" onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="flex h-[38px] w-full cursor-pointer items-center border-0 bg-transparent pl-8 pr-5 text-left font-[inherit] text-[18px] font-medium leading-[1.2] transition-colors duration-300"
                    style={{ color: i === active ? "var(--ink)" : "var(--faint)" }}>
                    {c.nav}
                  </button>
                </li>
              ))}
            </ol>
            <a href={`${DOCS}${docs}`} className="ml-8 mt-10 inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-(--key) px-3.5 text-[13.5px] text-(--key-ink)">Read the docs <ArrowRight2 size={14} color="currentColor" /></a>
          </nav>
          <div>{chapters.map((c, i) => <ChapterView key={c.nav} c={c} i={i} setRef={setRef} />)}</div>
        </div>
      </div>
    </section>
  );
}
