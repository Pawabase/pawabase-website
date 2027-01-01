import type { ReactNode } from "react";
import { Activity, ArrowRight2, Code1, Data, FolderOpen, Hierarchy, Profile2User, Routing2, ShieldTick, Sms } from "iconsax-react";

import { GithubMark, useStars } from "@/components/dev/GithubStars";
import { Shell } from "@/components/dev/Shell";
import { Terminal } from "@/components/dev/Terminal";
import { HeroGround } from "@/components/site/HeroFloor";
import { SOURCE } from "@/lib/links";

/*
 * Open source: how to run Pawabase yourself, what is running when you do, what it carries on a small server, and how to join in.
 * The numbers are those of the README's own test.
 */

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";

function Band({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className="relative z-[1] border-b border-(--line)">
      <div className={`mx-auto w-[1320px] max-w-[calc(100%-32px)] ${className}`}>{children}</div>
    </section>
  );
}
const Heading = ({ title, line }: { title: string; line: string }) => (
  <>
    <h2 className="m-0 text-[18px] font-[350] leading-[1.3] tracking-[-0.025em] text-(--ink) max-lg:text-[21px]">{title}</h2>
    <p className="m-0 mt-3 max-w-[420px] text-[14px] leading-[1.55] text-(--soft)">{line}</p>
  </>
);

const PARTS: [typeof Data, string][] = [
  [Data, "Data API"], [Profile2User, "Sign-in"], [ShieldTick, "Policies"], [Code1, "Functions"], [Routing2, "Realtime"],
  [FolderOpen, "Files"], [Sms, "Mail"], [Hierarchy, "Webhooks"], [Activity, "Studio"],
];

/** What runs: one program with every part inside it, and Postgres under it. */
function Whole() {
  return (
    <div className="w-full max-w-[520px]">
      <div className="rounded-[8px] border border-(--tone)/[0.09] bg-(--panel) shadow-(--frame) p-6">
        <div className="flex items-baseline justify-between">
          <span className="flex items-center gap-2.5 text-[13px] text-(--ink)">
            <img src="/brand/mark-white.svg" alt="" width={18} height={18} className="in-data-[theme=light]:invert size-[18px]" />
            Pawabase
          </span>
          <span className={`${mono} text-[11.5px] text-(--faint)`}>one program, in Rust</span>
        </div>
        <ul className="m-0 mt-6 grid list-none grid-cols-3 gap-y-4 p-0">
          {PARTS.map(([Ic, name]) => <li key={name} className="flex items-center gap-2 text-[12.5px] text-(--soft)"><Ic size={16} color="var(--soft)" variant="TwoTone" />{name}</li>)}
        </ul>
      </div>
      <span className="mx-auto block h-7 w-px bg-(--faint)" />
      <div className="flex items-baseline justify-between rounded-[8px] border border-(--tone)/[0.09] bg-(--panel) shadow-(--frame) px-6 py-5">
        <span className="flex items-center gap-2.5 text-[13px] text-(--ink)"><Data size={18} color="var(--soft)" variant="TwoTone" />Postgres</span>
        <span className={`${mono} text-[11.5px] text-(--faint)`}>your data, in plain tables</span>
      </div>
    </div>
  );
}

const JOIN: [string, string, string][] = [
  ["Report a problem", "Something broken or missing? Open an issue.", `${SOURCE}/issues/new/choose`],
  ["Work on the code", "Start with how it is built, then pick a corner.", `${SOURCE}/blob/main/docs/ARCHITECTURE.md`],
  ["Use the pieces", "The Rust packages underneath, called AX1S, stand on their own.", `${SOURCE}/tree/main/crates/ax1s`],
];

export default function OpenSourcePage() {
  const stars = useStars();
  return (
    <Shell title="Open Source Backend You Can Host Yourself | Pawabase" description="Pawabase is open source under the MIT license. Every feature is in the free version, and it runs as one program and one Postgres on your own server.">
      <HeroGround name="Open source">
        <div className="mx-auto w-[1320px] max-w-[calc(100%-32px)] px-10 pb-20 pt-28 max-lg:px-6 max-lg:pt-16">
        <span className="text-[13px] text-(--ink)">Open source</span>
        <h1 id="page-title" className="m-0 mt-5 max-w-[900px] text-[30px] font-[350] leading-[1.18] tracking-[-0.035em] text-(--ink) max-lg:text-[24px]">
          Free to run, free to change.<br /><span className="text-(--soft)">All of Pawabase, MIT licensed.</span>
        </h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={SOURCE} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-[6px] bg-(--key) px-4 text-[13px] text-(--key-ink) no-underline"><GithubMark className="size-4" />Star on GitHub{stars && <span className="tabular-nums opacity-60">{stars}</span>}</a>
          <a href={`${SOURCE}/blob/main/LICENSE`} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-[6px] border border-(--line) px-4 text-[13px] text-(--ink) no-underline">Read the license</a>
        </div>
        </div>
      </HeroGround>

      <Band className="grid grid-cols-[1fr_1.35fr] items-center gap-14 px-10 py-20 max-lg:grid-cols-1 max-lg:gap-8 max-lg:!px-6 max-lg:py-14">
        <div><Heading title="Yours in five minutes." line="You only need Docker. Three commands, and Studio is waiting for you to sign in." /></div>
        <div className="min-w-0"><Terminal /></div>
      </Band>

      <Band className="grid grid-cols-[1.35fr_1fr] items-center gap-14 px-10 py-20 max-lg:grid-cols-1 max-lg:gap-8 max-lg:!px-6 max-lg:py-14">
        <div className="max-lg:order-2"><Whole /></div>
        <div><Heading title="Two things to run. That's it." line="Sign-in, files, live updates, functions and Studio are one program. Nothing is held back for a paid version." /></div>
      </Band>

      <Band>
        <div className="grid grid-cols-[1fr_1.35fr] max-lg:grid-cols-1">
          <div className="border-r border-(--line) px-10 py-20 max-lg:border-b max-lg:border-r-0 max-lg:px-6 max-lg:py-14"><Heading title="Happy on a small server." line="We ran a busy shop on one processor core and 512 MB of memory for five minutes." /></div>
          <div className="flex items-center gap-16 px-10 py-14 max-lg:px-6 max-md:gap-8">
            {[["111,346", "requests answered"], ["0", "failed"]].map(([n, what]) => (
              <div key={what}>
                <p className="m-0 text-[34px] font-normal leading-none tracking-[-0.04em] text-(--ink) max-md:text-[30px]">{n}</p>
                <p className="m-0 mt-3 text-[13px] text-(--soft)">{what}</p>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <Band>
        <div className="px-10 pb-12 pt-20 max-lg:px-6 max-lg:pt-14"><Heading title="Come and build it with us." line="Pawabase is young and there is plenty left to make. Everyone is welcome." /></div>
        <div className="grid grid-cols-3 border-t border-(--line) max-md:grid-cols-1">
          {JOIN.map(([t, p, href], i) => (
            <a key={t} href={href} target="_blank" rel="noreferrer" className={`px-10 py-10 no-underline transition-colors hover:bg-(--tone)/[0.02] max-lg:px-6 ${i < 2 ? "border-r border-(--line) max-md:border-b max-md:border-r-0" : ""}`}>
              <span className="flex items-center gap-1.5 text-[14px] text-(--ink)">{t} <ArrowRight2 size={13} color="currentColor" /></span>
              <span className="mt-1.5 block text-[13px] leading-[1.5] text-(--soft)">{p}</span>
            </a>
          ))}
        </div>
      </Band>

      <Band className="flex items-center justify-between gap-8 px-10 py-14 max-lg:!px-6 max-md:flex-col max-md:items-start">
        <p className="m-0 text-[17px] leading-[1.4] tracking-[-0.01em] text-(--ink)">Rather not run a server? <span className="text-(--soft)">Pawabase Cloud runs it for you.</span></p>
        <a href="/pricing" className="inline-flex h-10 shrink-0 items-center rounded-[6px] border border-(--line) px-4 text-[13px] text-(--ink) no-underline">See Cloud pricing</a>
      </Band>
    </Shell>
  );
}
