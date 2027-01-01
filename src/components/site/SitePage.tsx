import type { ReactNode } from "react";

import { Shell } from "@/components/dev/Shell";
import { HeroGround } from "./HeroFloor";

/*
 * The frame for every page that isn't the home page or a product page: the shared shell (theme, rails, nav, footer), a headline
 * block in the same manner as the product pages, and bands of content with a line across the window under each. Flat: no shadows.
 */

export function SitePage({ title, description, closing = true, rails = true, children }: { title: string; description: string; closing?: boolean; rails?: boolean; children: ReactNode }) {
  return <Shell title={`${title} | Pawabase`} description={description} cta={closing} rails={rails}>{children}</Shell>;
}

/** A page's opening: a two-part headline (the second part quiet), a line, actions, and an optional picture under them. */
export function PageHero({ title, quiet, line, note, label, compact = false, picture, children }: { title: string; quiet?: string; line?: string; note?: string; label?: string; compact?: boolean; picture?: ReactNode; children?: ReactNode }) {
  return (
    <HeroGround name={title}>
      <div className={`relative mx-auto w-[1320px] max-w-[calc(100%-32px)] px-[56px] max-lg:px-6 ${compact ? "pb-16 pt-24" : "pb-20 pt-28"} max-lg:pt-16`}>
        {label && <span className="text-[13px] text-(--ink)">{label}</span>}
        <h1 id="page-title" className={`m-0 ${label ? "mt-5" : ""} max-w-[900px] text-[42px] font-medium leading-[1.06] tracking-[-0.025em] text-(--ink) max-lg:text-[28px]`}>
          {title}{quiet && <><br /><span className="text-(--soft)">{quiet}</span></>}
        </h1>
        {line && <p className="m-0 mt-6 max-w-[620px] text-[15px] leading-[1.55] text-(--soft)">{line}</p>}
        {note && <p className="m-0 mt-3 text-[12.5px] text-(--faint)">{note}</p>}
        {children && <div className="mt-10 flex flex-wrap items-center gap-3">{children}</div>}
        {picture && <div className="mt-14">{picture}</div>}
      </div>
    </HeroGround>
  );
}

/** A band of content between the rails. ``panel`` gives it the sunk ground. */
export function Band({ labelledBy, label, panel = false, flush = false, children }: { labelledBy?: string; label?: string; panel?: boolean; flush?: boolean; children: ReactNode }) {
  return (
    <section className={`relative z-[1] border-b border-(--line) ${panel ? "bg-(--sunk)" : ""}`} aria-labelledby={labelledBy} aria-label={label}>
      <div className={`relative mx-auto w-[1320px] max-w-[calc(100%-32px)] ${flush ? "" : "px-[56px] py-24 max-lg:px-6 max-lg:py-16"}`}>{children}</div>
    </section>
  );
}
