import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";

import { Grain } from "./BentoArt";
import { ArtFound, ArtLayers, ArtSmall, ArtTries, ArtVersions } from "./OutcomeArt";
import { point, useRest } from "./pictureMotion";
import { Words } from "./PlatformBento";

/*
 * Straight under the bento: what changes for you, as a row of small joined cards with one line between them. While the page scrolls
 * past, everything on it stays where it is and the row goes sideways instead, up to its last card; then the page goes on. On a phone,
 * or when the window is too low to show the whole section, the row is swiped by hand.
 */

type Card = { title: string; line: string; href: string; art: ReactNode; ground: string };
const CARDS: Card[] = [
  { title: "Everything on day one", line: "One project gives you a database, sign-in, files, functions and mail. Nothing to connect.", href: "/products/database", art: <ArtLayers />, ground: "var(--g-1)" },
  { title: "Slow work, handled", line: "Receipts, reports and photos run in the background. When one fails, it is tried again.", href: "/products/queues", art: <ArtTries />, ground: "var(--g-3)" },
  // the README's own test: a busy shop for five minutes on one processor core and 512 MB
  { title: "Small enough for a side project", line: "111,346 requests in five minutes and none failed, on one core and 512 MB.", href: "/products/open-source", art: <ArtSmall />, ground: "var(--g-2)" },
  { title: "Changes you can take back", line: "Every version of a function is kept. Bring back the last good one with a click.", href: "/products/functions", art: <ArtVersions />, ground: "var(--g-4)" },
  { title: "Find out why it failed", line: "Every request is written down, with who made it and what went wrong.", href: "/products/observability", art: <ArtFound />, ground: "var(--g-1)" },
];
/** Where the page's frame starts, so the first card stands on it. */
const EDGE = "max(16px, calc(50vw - 660px))";
/** The height of the bar at the top of the page. */
const BAR = 56;

/** The page around the row. `before` and `after` are what stands above and below it, so they stay in view while it moves. */
export function OutcomesSection({ before, after }: { before: ReactNode; after: ReactNode }) {
  const room = useRef<HTMLDivElement>(null), page = useRef<HTMLDivElement>(null), section = useRef<HTMLElement>(null), row = useRef<HTMLDivElement>(null);
  /** Where the hold starts, in page pixels, and how far the row can go; far is 0 when the row is swiped by hand. */
  const hold = useRef({ start: 0, far: 0 });
  const [edge, setEdge] = useState<[boolean, boolean]>([true, false]);
  useRest(row);

  // The page is sticky inside a box that is taller by the row's travel: it sticks when the section is in the middle of the window,
  // and lets go when that extra height is used up. The browser does the holding, so nothing shakes; only the row is moved here.
  useEffect(() => {
    const box = room.current, all = page.current, own = section.current, el = row.current; if (!box || !all || !own || !el) return;
    const move = () => { const { start, far } = hold.current; if (far) el.scrollLeft = Math.min(far, Math.max(0, window.scrollY - start)); };
    const size = () => {
      const spare = window.innerHeight - BAR - own.offsetHeight, can = window.innerWidth >= 768 && spare >= 0;
      const far = can ? Math.max(0, el.scrollWidth - el.clientWidth) : 0;
      const above = own.getBoundingClientRect().top - all.getBoundingClientRect().top, rest = BAR + spare / 2;
      hold.current = { start: box.getBoundingClientRect().top + window.scrollY + above - rest, far };
      all.style.position = far ? "sticky" : ""; all.style.top = far ? `${rest - above}px` : "";
      box.style.height = far ? `${all.offsetHeight + far}px` : "";
      el.style.overflowX = far ? "hidden" : "";
      move();
    };
    size();
    // pictures and fonts above can still change where the section is
    const watch = new ResizeObserver(size); watch.observe(all);
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", size);
    return () => { watch.disconnect(); window.removeEventListener("scroll", move); window.removeEventListener("resize", size); };
  }, []);

  const read = () => { const el = row.current; if (el) setEdge([el.scrollLeft < 8, el.scrollLeft + el.clientWidth > el.scrollWidth - 8]); };
  /** Go to a place in the row: by the page while it is held, by the row otherwise. */
  const show = (left: number, behavior: ScrollBehavior) => {
    const { start, far } = hold.current, to = Math.max(0, left);
    if (far) window.scrollTo({ top: start + Math.min(to, far), behavior });
    else row.current?.scrollTo({ left: to, behavior });
  };
  const go = (d: number) => { const el = row.current; if (el) show(el.scrollLeft + d * (el.firstElementChild as HTMLElement).offsetWidth, "smooth"); };
  const arrow = "grid size-9 cursor-pointer place-items-center rounded-[8px] border border-solid border-(--line) bg-transparent text-(--ink) transition-colors hover:border-(--faint) disabled:cursor-default disabled:opacity-35 disabled:hover:border-(--line)";

  return (
    <div ref={room}>
      <div ref={page}>
        {before}
        <section ref={section} id="outcomes" className="relative z-[1] border-b border-(--line)">
          <div className="mx-auto flex w-[1320px] max-w-[calc(100%-32px)] items-end justify-between gap-8 border-x border-(--line) px-10 pb-9 pt-14 max-lg:px-6 max-lg:pb-8 max-lg:pt-12">
            <h2 className="m-0 text-[28px] font-[350] leading-[1.2] tracking-[-0.025em] text-(--ink) max-lg:text-[24px]">
              Nobody ever downloaded an app for its sign-in page.<br className="max-lg:hidden" /> <span className="text-(--soft)">So that part is done.</span>
            </h2>
            <div className="flex shrink-0 gap-2 max-md:hidden">
              <button type="button" aria-label="Back" onClick={() => go(-1)} disabled={edge[0]} className={arrow}><ArrowLeft2 size={15} color="currentColor" /></button>
              <button type="button" aria-label="Next" onClick={() => go(1)} disabled={edge[1]} className={arrow}><ArrowRight2 size={15} color="currentColor" /></button>
            </div>
          </div>

          <div ref={row} onScroll={read} className="flex overflow-x-auto border-t border-(--line) [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ paddingLeft: EDGE }}>
            {CARDS.map((c, i) => (
              <a key={c.title} href={c.href} {...point} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) show(i * e.currentTarget.offsetWidth, "instant"); }} className={`bn-card group flex h-[330px] w-[400px] shrink-0 flex-col overflow-hidden border-r border-(--line) bg-(--card) no-underline max-md:w-[80vw] ${i === 0 ? "border-l" : ""}`}>
                <div className="relative min-h-0 flex-1 overflow-hidden" style={{ background: `linear-gradient(to bottom, var(--card), ${c.ground} 45%, var(--card))` }}><div className="size-full saturate-(--sat)">{c.art}</div><Grain soft /></div>
                <Words title={c.title} line={c.line} />
              </a>
            ))}
            <div className="shrink-0" style={{ width: EDGE }} />
          </div>
        </section>
        {after}
      </div>
    </div>
  );
}
