import { SOURCE } from "@/lib/links";
import { GithubMark, useStars } from "./GithubStars";
import { Terminal } from "./Terminal";

/* Open source, on the home page: what that means in a line, and a terminal standing on the line below, in which it has just been started. */

const FACTS: [string, string][] = [
  ["MIT licensed", "Use it, change it, sell what you build on it."],
  ["Nothing held back", "Sign-in, files, functions and Studio, all in there."],
  ["Your data, always", "It sits on your server, and you can take it anywhere."],
];

export function OpenSourceSection() {
  const stars = useStars();
  return (
    <section className="relative z-[1] border-b border-(--line)">
      <div className="mx-auto w-[1320px] max-w-[calc(100%-32px)]">
        <div className="grid grid-cols-[1fr_1.25fr] gap-16 px-10 max-lg:grid-cols-1 max-lg:gap-10 max-lg:px-6">
          <div className="self-center py-20 max-lg:pb-0 max-lg:pt-16">
            <h2 className="m-0 text-[24px] font-[350] leading-[1.2] tracking-[-0.03em] text-(--ink) max-lg:text-[21px]">Open source, all of it.</h2>
            <p className="m-0 mt-4 max-w-[440px] text-[14.5px] leading-[1.5] text-(--soft)">Every feature is in the free version. Run it on your own server, read the code, and make it better with us.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SOURCE} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-[6px] bg-(--key) px-4 text-[13px] text-(--key-ink) no-underline transition-opacity hover:opacity-90"><GithubMark className="size-4" />Star on GitHub{stars && <span className="tabular-nums opacity-60">{stars}</span>}</a>
              <a href="/products/open-source" className="inline-flex h-10 items-center rounded-[6px] border border-(--line) px-4 text-[13px] text-(--ink) no-underline transition-colors hover:bg-(--tone)/[0.1]">Run it yourself</a>
            </div>
          </div>
          <div className="min-w-0 pt-16 max-lg:pt-0"><Terminal flush /></div>
        </div>
        <div className="grid grid-cols-3 border-t border-(--line) max-md:grid-cols-1">
          {FACTS.map(([t, p], i) => (
            <div key={t} className={`px-10 py-9 max-lg:px-6 ${i < 2 ? "border-r border-(--line) max-md:border-b max-md:border-r-0" : ""}`}>
              <p className="m-0 text-[13px] text-(--ink)">{t}</p>
              <p className="m-0 mt-1 text-[13px] leading-[1.5] text-(--soft)">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
