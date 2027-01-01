import { useState } from "react";

import { Blocks, Command, Line, Picture } from "@/components/releases/parts";
import { Skyline } from "@/components/releases/Skyline";
import { SitePage } from "@/components/site/SitePage";
import { SOURCE } from "@/lib/links";
import { anchor, featuresOf, introOf, isSmall, longDay, onGithub, restOf, useReleases, type PartRelease, type Release } from "@/lib/releases";

/*
 * Every release, newest first. The version stays beside its notes while they are read; a release's features are cards that lead to its own
 * page, which has the whole text. Releases with nothing to show are a line. Pawabase 1, when each part had a version, is a list at the end.
 */

const WRAP = "relative mx-auto w-[1320px] max-w-[calc(100%-32px)] px-[56px] max-lg:px-5";
const LINK = "text-[14px] text-(--ink) underline decoration-(--faint) underline-offset-4 transition-colors hover:decoration-(--ink)";

function Entry({ release: r, newest }: { release: Release; newest: boolean }) {
  const small = isSmall(r), features = featuresOf(r), also = restOf(r).find((s) => s.heading === "Also in this release"), page = `/changelog/${r.version}`;
  const more = restOf(r).some((s) => s !== also);
  return (
    <article id={`v${r.version}`} className="scroll-mt-20 border-b border-(--line)" aria-labelledby={`t${r.version}`}>
      <div className={`${WRAP} grid grid-cols-[200px_minmax(0,1fr)] gap-x-14 max-lg:grid-cols-1 max-lg:gap-y-6 ${small ? "py-9" : "py-20 max-lg:py-12"}`}>
        <div>
          <div className="sticky top-24 max-lg:static max-lg:flex max-lg:items-baseline max-lg:gap-3">
            <a href={page} className={`block tracking-[-0.03em] text-(--ink) no-underline ${small ? "text-[17px]" : "text-[30px] leading-none max-lg:text-[24px]"}`}>{r.version}</a>
            <time dateTime={r.date} className={`block text-[13.5px] text-(--soft) ${small ? "mt-1" : "mt-3"} max-lg:mt-0`}>{longDay(r.date)}</time>
          </div>
        </div>
        {small ? (
          <div>
            <h2 id={`t${r.version}`} className="m-0 text-[17px] font-medium tracking-[-0.015em]"><a href={page} className="text-(--ink) no-underline hover:underline">{r.title}</a></h2>
            <p className="m-0 mt-1.5 text-[15px] text-(--soft)">{r.summary}</p>
          </div>
        ) : (
          <div className="min-w-0">
            <a href={page} tabIndex={-1} aria-hidden="true"><Picture shown={r.cover} className="aspect-[2/1] max-lg:aspect-[3/2]" /></a>
            <h2 id={`t${r.version}`} className="m-0 mt-8 text-[30px] font-medium leading-[1.12] tracking-[-0.028em] max-lg:text-[23px]"><a href={page} className="text-(--ink) no-underline">{r.title}</a></h2>
            <div className="mt-4 max-w-[680px]"><Blocks blocks={introOf(r)} /></div>

            {features.length > 0 && (
              <ul className="m-0 mt-10 grid list-none grid-cols-2 gap-x-6 gap-y-10 p-0 max-lg:grid-cols-1">
                {features.map((f) => (
                  <li key={f.heading} className="group/card odd:last:col-span-2 max-lg:odd:last:col-span-1">
                    <a href={`${page}#${anchor(f.heading!)}`} className="group block text-inherit no-underline">
                      <Picture shown={f.picture!} className="aspect-[16/10] group-odd/card:group-last/card:aspect-[5/2] max-lg:group-odd/card:group-last/card:aspect-[16/10]" />
                      <h3 className="m-0 mt-4 text-[17px] font-medium tracking-[-0.015em] text-(--ink) group-hover:underline group-hover:underline-offset-4">{f.heading}</h3>
                    </a>
                    <p className="m-0 mt-1.5 text-[14.5px] leading-[1.55] text-(--soft)"><Line>{f.blocks[0]?.text ?? ""}</Line></p>
                  </li>
                ))}
              </ul>
            )}

            {also && (
              <div className="mt-10 max-w-[680px]">
                <h3 className="m-0 mb-3.5 text-[15px] font-medium text-(--ink)">{also.heading}</h3>
                <Blocks blocks={also.blocks} />
              </div>
            )}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              {newest && <div className="w-[430px] max-w-full"><Command>{`docker pull pawabase/pawabase:${r.version}`}</Command></div>}
              {(features.length > 0 || more) && <a href={page} className={LINK}>Read all of {r.version}</a>}
              <a href={onGithub(r.tag)} className={LINK}>See it on GitHub</a>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

/** The releases before 2.0: a day, and what came out on it. */
function First({ parts }: { parts: PartRelease[] }) {
  const [all, setAll] = useState(false);
  const days = [...new Set(parts.map((p) => p.date))];
  const shown = all ? days : days.slice(0, 1);
  return (
    <section className="relative" aria-labelledby="first-title">
      <div className={`${WRAP} py-20 max-lg:py-12`}>
        <h2 id="first-title" className="m-0 text-[30px] font-medium leading-[1.12] tracking-[-0.028em] text-(--ink) max-lg:text-[23px]">Pawabase 1</h2>
        <p className="m-0 mt-4 max-w-[620px] text-[15px] leading-[1.6] text-(--soft)">Before 2.0, every part of Pawabase had a version of its own. These are all {parts.length} of those releases.</p>
        {shown.map((day) => (
          <div key={day} className="mt-10 grid grid-cols-[200px_minmax(0,1fr)] gap-x-14 gap-y-3 max-lg:grid-cols-1">
            <time dateTime={day} className="pt-3 text-[13.5px] text-(--soft)">{longDay(day)}</time>
            <ul className="m-0 list-none p-0">
              {parts.filter((p) => p.date === day).map((p) => (
                <li key={p.tag} className="border-b border-(--line)">
                  <a href={onGithub(p.tag)} className="group grid grid-cols-[180px_minmax(0,1fr)] gap-4 py-3 text-[14.5px] text-(--soft) no-underline max-lg:grid-cols-1 max-lg:gap-0.5">
                    <span className="text-(--ink)">{p.name} {p.version}</span><span className="group-hover:text-(--ink)">{p.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {!all && <button type="button" onClick={() => setAll(true)} className="mt-8 h-11 cursor-pointer rounded-[6px] border border-(--line) bg-transparent px-5 font-[inherit] text-[13.5px] text-(--ink) transition-colors hover:bg-(--tone)/[0.08]">Show the other {parts.filter((p) => p.date !== days[0]).length}</button>}
      </div>
    </section>
  );
}

export function Changelog() {
  const { releases, parts } = useReleases();
  return (
    <SitePage title="Changelog" description="Every release of Pawabase, newest first.">
      <section className="relative z-[1] overflow-hidden border-b border-(--line) bg-(--page)" aria-labelledby="page-title">
        <div className={`${WRAP} grid min-h-[520px] grid-cols-[380px_minmax(0,1fr)] items-center max-lg:min-h-0 max-lg:grid-cols-1 max-lg:py-12`}>
          <div className="relative z-[1]">
            <h1 id="page-title" className="m-0 text-[46px] font-medium leading-[1.05] tracking-[-0.032em] text-(--ink) max-lg:text-[32px]">What's new in Pawabase</h1>
            <p className="m-0 mt-5 text-[15.5px] leading-[1.6] text-(--soft)">Every release, newest first. The taller the block, the more is new in it.</p>
            <a href={`${SOURCE}/releases.atom`} className={`${LINK} mt-7 inline-block`}>Follow releases by RSS</a>
          </div>
          <div className="-mr-[56px] h-[520px] max-lg:m-0 max-lg:mt-4 max-lg:h-[260px]"><Skyline releases={releases} /></div>
        </div>
      </section>
      <div className="relative">{releases.map((r, i) => <Entry key={r.version} release={r} newest={i === 0} />)}</div>
      <First parts={parts} />
    </SitePage>
  );
}
