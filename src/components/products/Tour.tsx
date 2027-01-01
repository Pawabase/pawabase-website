import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight2 } from "iconsax-react";

import { HeroGround } from "@/components/site/HeroFloor";
import { DOCS, SIGN_UP } from "@/lib/links";

/*
 * The product page layout, taken from the home page's Platform section: the product's name and headline on top, then a column
 * of chapter names that stays put on the left while the chapters scroll by on the right. Each chapter is a heading, a stage
 * (a large picture that starts where the words start and fades into the page, with a second window beside it) and two
 * tiles under it. A thin blue bar marks the chapter in view. Each page brings its own chapters and pictures.
 */

export const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";
export const INK = "var(--ink)", SOFT = "var(--soft)", FAINT = "var(--faint)";

export type Tone = "ok" | "stop" | "wait" | "info" | "dim" | "violet";
const TONES: Record<Tone, string> = {
  ok: "border-[rgb(108_195_146/0.28)] text-(--t-ok)",
  stop: "border-[rgb(240_138_138/0.28)] text-(--t-stop)",
  wait: "border-[rgb(223_176_106/0.28)] text-(--t-wait)",
  info: "border-[rgb(143_178_255/0.28)] text-(--t-info)",
  dim: "border-(--tone)/[0.12] text-(--soft)",
  violet: "border-[rgb(184_160_255/0.28)] text-(--t-violet)",
};
export function Tag({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`${mono} shrink-0 rounded-[4px] border px-1.5 py-px text-[10.5px] leading-[15px] ${TONES[tone]}`}>{children}</span>;
}

/** A window: a title bar and a body. */
export function Win({ title, meta, children, className = "", style }: { title: ReactNode; meta?: ReactNode; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`overflow-hidden rounded-[9px] border border-(--tone)/[0.09] bg-(--panel) shadow-(--frame) ${className}`} style={style}>
      <div className="flex h-11 items-center gap-2 border-b border-(--line) px-4 text-[12px]" style={{ color: INK }}>
        {title}{meta && <span className={`${mono} ml-auto text-[11px]`} style={{ color: FAINT }}>{meta}</span>}
      </div>
      {children}
    </div>
  );
}
/** The second window, laid over the first. */
export const LIFT = "xl:translate-x-11 !border-(--tone)/[0.09]";

export function Row({ name, note, tag, tone, lead, right }: { name: ReactNode; note?: ReactNode; tag?: string; tone?: Tone; lead?: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-(--line) px-4 py-[11px] last:border-b-0">
      {lead}
      <div className="min-w-0 flex-1">
        <div className="truncate text-[12.5px]" style={{ color: INK }}>{name}</div>
        {note && <div className="mt-0.5 truncate text-[11.5px]" style={{ color: SOFT }}>{note}</div>}
      </div>
      {right}
      {tag && tone && <Tag tone={tone}>{tag}</Tag>}
    </div>
  );
}
export const Btn = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <span className={`inline-flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-[12px] ${dark ? "border border-[rgb(143_178_255/0.3)] bg-[rgb(143_178_255/0.12)] text-(--t-info)" : "border border-(--line) text-(--soft)"}`}>{children}</span>
);
export const Avatar = ({ s, hue = "rgb(143 178 255/0.12)", ink = "#8fb2ff" }: { s: string; hue?: string; ink?: string }) => (
  <span className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-medium" style={{ background: hue, color: ink }}>{s}</span>
);
/** A switch, on or off. */
export const Switch = ({ on }: { on: boolean }) => (
  <i className={`relative h-[18px] w-8 shrink-0 rounded-full ${on ? "bg-(--t-info)" : "bg-(--tone)/15"}`}><i className={`absolute top-0.5 size-[14px] rounded-full bg-[#ffffff] ${on ? "right-0.5" : "left-0.5"}`} /></i>
);
/** A soft code block inside a window. */
export const Code = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <pre className={`${mono} m-0 whitespace-pre text-[11.5px] leading-[1.7] ${className}`} style={{ color: INK }}>{children}</pre>
);

export type Chapter = { nav: string; strong: string; rest: string; stage: () => ReactNode; tiles: [string, string, () => ReactNode][] };

function ChapterView({ c, i, setRef }: { c: Chapter; i: number; setRef: (i: number, el: HTMLElement | null) => void }) {
  return (
    <article ref={(el) => setRef(i, el)} data-i={i} className="scroll-mt-[120px] border-b border-(--line) last:border-b-0">
      <div className="px-10 pb-10 pt-20 max-lg:px-6 max-lg:pt-14">
        <h3 className="m-0 text-[18px] font-[350] leading-[1.3] tracking-[-0.025em]" style={{ color: INK }}>{c.strong}</h3>
        <p className="m-0 mt-2.5 max-w-[520px] text-[14px] leading-[24px] tracking-[-0.015em]" style={{ color: SOFT }}>{c.rest}</p>
      </div>
      {/* the stage has a ground of its own: a soft tint and fine dots, with the windows layered on it */}
      <div className="relative h-[520px] overflow-hidden border-t border-(--line) [background:var(--stage)] max-lg:h-[460px]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgb(var(--tone-rgb)/0.09)_1px,transparent_1.3px)] bg-[size:20px_20px] mask-radial-from-20% mask-radial-to-80%" />
        <div className="absolute bottom-0 left-1/2 top-14 w-[750px] max-w-[calc(100%-44px)] -translate-x-1/2">{c.stage()}</div>
      </div>
      <div className="grid grid-cols-2 border-t border-(--line) max-md:grid-cols-1">
        {c.tiles.map(([t, p, pic], k) => (
          <div key={t} className={`flex flex-col overflow-hidden ${k === 0 ? "border-r border-(--line) max-md:border-b max-md:border-r-0" : ""}`}>
            <div className="px-10 pt-10 text-[14px] leading-[24px] tracking-[-0.015em] max-lg:px-6">
              <h4 className="m-0 text-[14px] font-normal" style={{ color: INK }}>{t}</h4>
              <p className="m-0 max-w-[400px]" style={{ color: SOFT }}>{p}</p>
            </div>
            <div className="pb-11 pl-[45px] pr-10 pt-8 max-lg:pl-[29px] max-lg:pr-[29px]"><div className="w-full max-w-[400px]">{pic()}</div></div>
          </div>
        ))}
      </div>
    </article>
  );
}

/** A product page's body: the headline block, then the sidebar and chapters. */
export function Tour({ name, title, rest, docs, chapters }: { name: string; title: string; rest: string; docs: string; chapters: Chapter[] }) {
  const link = docs.startsWith("http") ? docs : `${DOCS}${docs}`;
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
    <>
      <HeroGround name={name}>
        <div className="mx-auto w-[1320px] max-w-[calc(100%-32px)] px-10 pb-20 pt-24 max-lg:px-6 max-lg:pt-16">
          <span className="text-[13px] font-normal" style={{ color: INK }}>{name}</span>
          <h1 id="page-title" className="m-0 mt-5 max-w-[960px] text-[30px] font-[350] leading-[1.18] tracking-[-0.035em] max-lg:text-[24px]" style={{ color: INK }}>
            {title}<br /><span style={{ color: SOFT }}>{rest}</span>
          </h1>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={SIGN_UP} className="inline-flex h-10 items-center gap-1.5 rounded-[6px] bg-(--key) px-4 text-[13px] text-(--key-ink) no-underline">Start building <ArrowRight2 size={13} color="currentColor" /></a>
            <a href={link} className="inline-flex h-10 items-center rounded-[6px] border border-(--line) px-4 text-[13px] text-(--ink) no-underline">Read the docs</a>
          </div>
        </div>
      </HeroGround>
      <section className="relative z-[1] border-b border-(--line)">
        <div className="relative mx-auto grid w-[1320px] max-w-[calc(100%-32px)] grid-cols-[240px_1fr] max-lg:grid-cols-1">
          <nav aria-label={name} className="sticky top-14 self-start border-x border-(--line) pt-16 max-lg:hidden" style={{ height: "calc(100vh - 56px)" }}>
            <ol className="relative m-0 list-none p-0">
              <span className="absolute -left-px w-px transition-[top] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ top: active * 32 + 4, height: 24, background: "var(--ink)" }} />
              {chapters.map((c, i) => (
                <li key={c.nav}>
                  <button type="button" onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="flex h-8 w-full cursor-pointer items-center border-0 bg-transparent pl-7 pr-4 text-left font-[inherit] text-[12.5px] font-normal leading-[1.2] transition-colors duration-300"
                    style={{ color: i === active ? "var(--ink)" : "var(--faint)" }}>
                    {c.nav}
                  </button>
                </li>
              ))}
            </ol>
            <a href={link} className="ml-7 mt-7 inline-flex h-8 items-center gap-1.5 rounded-[6px] bg-(--key) px-3 text-[12px] text-(--key-ink)">Read the docs <ArrowRight2 size={14} color="currentColor" /></a>
          </nav>
          <div>{chapters.map((c, i) => <ChapterView key={c.nav} c={c} i={i} setRef={setRef} />)}</div>
        </div>
      </section>
    </>
  );
}
