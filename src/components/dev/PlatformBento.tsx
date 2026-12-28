import { useRef, type ReactNode } from "react";
import { ArrowRight2 } from "iconsax-react";

import { ArtData, ArtFiles, ArtLive, ArtWork, Grain } from "./BentoArt";
import { point, useRest } from "./pictureMotion";
import { SignInPhone } from "./SignInPhone";

/*
 * Under the hero: what Pawabase does, as five cards in one frame. A side that faces out sits on the frame; between the cards there is
 * space, and they never touch. The seam of the second row is off the first one's, and a tall phone closes the right side. A corner on
 * the frame is square; only the ones between cards are round. The words say what you get, in a strip of their own under the picture.
 */

type Card = { title: string; line: string; href: string; art: ReactNode; ground: string };
const CARDS: Card[] = [
  { title: "Tables that come with an API", line: "Make a table and call it from your app. Read, filter, search and save, with no endpoints to write.", href: "/products/database", art: <ArtData />, ground: "var(--g-1)" },
  { title: "Uploads in every size", line: "Ask for the size you need. Keep files private, or share a link that expires.", href: "/products/storage", art: <ArtFiles />, ground: "var(--g-2)" },
  { title: "Functions", line: "Your own code, run on a request, an event or a schedule. Failed jobs are tried again.", href: "/products/functions", art: <ArtWork />, ground: "var(--g-3)" },
  { title: "Realtime", line: "A row changes, and every open screen shows it, but only to people allowed to see that row.", href: "/products/realtime", art: <ArtLive />, ground: "var(--g-4)" },
];
const PLACE = ["lg:col-span-5 lg:rounded-br-[16px]", "lg:col-span-3 lg:rounded-b-[16px]", "lg:col-span-3 lg:rounded-tr-[16px]", "lg:col-span-5 lg:rounded-t-[16px]"];
const card = "bn-card group flex flex-col overflow-hidden no-underline";

export function Words({ title, line }: { title: string; line: string }) {
  return (
    <div className="relative z-[1] px-6 pb-5 pt-[18px]">
      <h3 className="m-0 flex items-center justify-between gap-4 text-[16px] font-normal leading-[1.3] tracking-[-0.015em] text-(--ink)">
        {title}<ArrowRight2 size={14} color="currentColor" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      </h3>
      <p className="m-0 mt-1.5 max-w-[350px] text-[13.5px] leading-[20px] text-(--soft)">{line}</p>
    </div>
  );
}

export function PlatformBento() {
  const grid = useRef<HTMLDivElement>(null);
  useRest(grid);
  return (
    <section id="platform" className="relative z-[1] border-b border-(--line)">
      <div className="mx-auto w-[1320px] max-w-[calc(100%-32px)] border-x border-(--line)">
        <h2 className="m-0 px-10 pb-10 pt-16 text-[28px] font-[350] leading-[1.2] tracking-[-0.025em] text-(--ink) max-lg:px-6 max-lg:pb-8 max-lg:pt-12 max-lg:text-[24px]">
          Everything behind your app.<br /><span className="text-(--soft)">Tables, uploads, functions, realtime and security, already working together.</span>
        </h2>
        <div ref={grid} className="grid grid-cols-1 gap-3 border-t border-(--line) lg:grid-cols-12 lg:grid-rows-[364px_364px]">
          <a href="/products/authentication" {...point} className={`${card} bg-(--card) max-lg:h-[590px] lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1`}>
            <div className="relative min-h-0 flex-1 overflow-hidden bg-(--g-5)">
              <div className="absolute left-1/2 top-[60px] origin-top -translate-x-1/2 scale-[1.12] saturate-(--sat) max-lg:top-10 max-lg:scale-[0.98]"><SignInPhone /></div>
              <Grain strong />
            </div>
            <Words title="Sign-in and security" line="Google, GitHub or a passkey. Your rules decide who sees each row, and every request is checked." />
          </a>
          {CARDS.map((c, i) => (
            <a key={c.title} href={c.href} {...point} className={`${card} bg-(--card) max-lg:h-[370px] ${PLACE[i]}`}>
              <div className="relative min-h-0 flex-1 overflow-hidden" style={{ background: c.ground }}><div className="size-full saturate-(--sat)">{c.art}</div><Grain strong={i !== 2} /></div>
              <Words title={c.title} line={c.line} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
