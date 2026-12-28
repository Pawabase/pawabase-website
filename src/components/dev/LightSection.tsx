import type { ReactNode } from "react";
import { ArrowRight2 } from "iconsax-react";

import { SOURCE } from "@/lib/links";

import { ArtMany, ArtRest, ArtSmall, ArtStart } from "./Art";

/*
 * How fast and how light Pawabase is, and nothing else: four columns of uneven pictures, each with one number and one line. Where the
 * numbers come from; check them again when a new version comes out:
 *   requests   the README's own test: a busy shop, five minutes, one core and 512 MB for everything
 *   memory     the program's whole resident memory ten seconds after it started, 2.1.1's code, swap off (36 MB; 44 MB after use)
 *   start      from the container starting to "Pawabase is ready", three restarts on one core of a laptop (1.5 to 1.7 s)
 *   download   the compressed size of pawabase/pawabase:2.1.1 on Docker Hub, for Intel servers (72 MB for Arm)
 */

type Card = { art: ReactNode; tall: string; big: string; title: string; line: string; cta: string; href: string };
const CARDS: Card[] = [
  { art: <ArtMany />, tall: "h-[330px]", big: "111,346", title: "requests, and none failed", line: "A busy shop for five minutes, on one core and 512 MB. That is about 371 every second.", cta: "See how it's built", href: `${SOURCE}/blob/main/docs/ARCHITECTURE.md` },
  { art: <ArtRest />, tall: "h-[410px]", big: "36 MB", title: "of memory at rest", line: "The whole backend, running and ready. The rest of your server stays free.", cta: "Run it yourself", href: "/products/open-source" },
  { art: <ArtStart />, tall: "h-[260px]", big: "Under 2 seconds", title: "to start", line: "Turn it on and it's answering. Updates and restarts are over quickly too.", cta: "Read the code", href: SOURCE },
  { art: <ArtSmall />, tall: "h-[370px]", big: "74 MB", title: "to download", line: "Sign-in, the API, files, live updates, functions and Studio, all in there.", cta: "Get it from Docker Hub", href: "https://hub.docker.com/r/pawabase/pawabase" },
];

export function LightSection() {
  return (
    <section className="relative z-[1] border-b border-(--line)">
      <div className="mx-auto w-[1320px] max-w-[calc(100%-32px)]">
        <div className="px-10 pb-16 pt-24 max-lg:px-6 max-lg:pb-10 max-lg:pt-16">
          <h2 className="m-0 max-w-[820px] text-[28px] font-[350] leading-[1.2] tracking-[-0.025em] text-(--ink) max-lg:text-[24px]">
            Big enough for launch day.<br /><span className="text-(--soft)">Small enough for a side project.</span>
          </h2>
          <p className="m-0 mt-5 max-w-[520px] text-[14px] leading-[24px] text-(--soft)">Pawabase is written in Rust, so it starts small and stays small. You don't need a big server to look like a big company.</p>
        </div>
        <div className="grid grid-cols-4 border-t border-(--line) max-lg:grid-cols-2 max-sm:grid-cols-1">
          {CARDS.map((c, i) => (
            <a key={c.big} href={c.href} className={`group flex flex-col border-(--line) no-underline ${i ? "border-l max-sm:border-l-0" : ""} ${i === 2 ? "max-lg:border-l-0" : ""} max-lg:border-b`}>
              <div className={`${c.tall} overflow-hidden max-lg:h-[280px]`}>{c.art}</div>
              <div className="flex flex-1 flex-col px-8 pb-9 pt-8 max-lg:px-6">
                <p className="m-0 text-[30px] font-[350] leading-none tracking-[-0.035em] text-(--ink)">{c.big}</p>
                <p className="m-0 mt-2.5 text-[14px] text-(--ink)">{c.title}</p>
                <p className="m-0 mt-2 max-w-[260px] text-[13px] leading-[1.6] text-(--soft)">{c.line}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-10 text-[13px] text-(--ink)">{c.cta} <ArrowRight2 size={12} color="currentColor" className="transition-transform duration-300 group-hover:translate-x-1" /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
