import { Blocks, Command, Picture } from "@/components/releases/parts";
import { SitePage } from "@/components/site/SitePage";
import { anchor, introOf, longDay, onGithub, useReleases, type Release } from "@/lib/releases";

/*
 * One release, whole: its picture, every feature with its own, and how to get it. The sections are listed beside the text, and the
 * releases around it are at the end.
 */

const WRAP = "relative mx-auto w-[1320px] max-w-[calc(100%-32px)] px-[56px] max-lg:px-5";
const H2 = "m-0 scroll-mt-24 text-[25px] font-medium leading-[1.2] tracking-[-0.022em] text-(--ink) max-lg:text-[21px]";

export function ReleasePage({ release }: { release: Release }) {
  const { releases } = useReleases(), i = releases.findIndex((x) => x.version === release.version);
  // the notes as they are on GitHub now, once it has answered
  const r = releases[i] ?? release, newer = releases[i - 1], older = releases[i + 1];
  const sections = r.sections.filter((s) => s.heading), [major, minor] = r.version.split(".").map(Number);
  const core = major > 2 || (major === 2 && minor >= 2);
  const listed = [...sections.map((s) => s.heading!), "Get it"];
  return (
    <SitePage title={`Pawabase ${r.version}`} description={r.summary} rails={false}>
      <div className={`${WRAP} grid grid-cols-[200px_minmax(0,1fr)] gap-x-14 pb-24 pt-20 max-lg:grid-cols-1 max-lg:pt-12`}>
        <aside className="max-lg:hidden">
          <nav className="sticky top-24" aria-label="On this page">
            <a href="/changelog" className="text-[13.5px] text-(--ink) no-underline hover:underline hover:underline-offset-4">All releases</a>
            <ul className="m-0 mt-6 grid list-none gap-3 p-0">
              {listed.map((h) => <li key={h}><a href={`#${anchor(h)}`} className="block text-[13.5px] leading-[1.4] text-(--soft) no-underline transition-colors hover:text-(--ink)">{h}</a></li>)}
            </ul>
          </nav>
        </aside>

        <article className="min-w-0">
          <p className="m-0 text-[15px] text-(--soft)"><a href="/changelog" className="text-(--soft) lg:hidden">Changelog</a><span className="lg:hidden"> / </span>Pawabase {r.version}, <time dateTime={r.date}>{longDay(r.date)}</time></p>
          <h1 className="m-0 mt-4 max-w-[820px] text-[46px] font-medium leading-[1.06] tracking-[-0.032em] text-(--ink) max-lg:text-[30px]">{r.title}</h1>
          <Picture shown={r.cover} className="mt-10 aspect-[2/1] max-lg:mt-7 max-lg:aspect-[3/2]" />
          <div className="mt-10 max-w-[720px]"><Blocks blocks={introOf(r)} /></div>

          {sections.map((s) => (
            <section key={s.heading} className="mt-16 max-lg:mt-12" aria-labelledby={anchor(s.heading!)}>
              <h2 id={anchor(s.heading!)} className={H2}>{s.heading}</h2>
              {s.picture && <Picture shown={s.picture} className="mt-6 aspect-[2/1] max-lg:aspect-[3/2]" />}
              <div className="mt-5 max-w-[720px]"><Blocks blocks={s.blocks} /></div>
            </section>
          ))}

          <section className="mt-16 max-w-[720px] max-lg:mt-12" aria-labelledby="get-it">
            <h2 id="get-it" className={H2}>Get it</h2>
            <div className="mt-5 grid gap-4">
              <Command>{`docker pull pawabase/pawabase:${r.version}`}</Command>
              <Blocks blocks={[...(core ? [{ text: `With a Postgres of your own, use \`pawabase/core:${r.version}\`.` }] : []), { text: `[See this release on GitHub](${onGithub(r.tag)})` }]} />
            </div>
          </section>

          <nav className="mt-20 grid grid-cols-2 gap-6 border-t border-(--line) pt-7 max-lg:mt-14" aria-label="Other releases">
            {[[older, "Before this"], [newer, "After this"]].map(([o, t], k) => {
              const other = o as Release | undefined;
              return other ? <a key={k} href={`/changelog/${other.version}`} className={`block no-underline ${k ? "text-right" : ""}`}><span className="block text-[13.5px] text-(--soft)">{t as string}, {other.version}</span><span className="mt-1.5 block text-[16px] text-(--ink)">{other.title}</span></a> : <span key={k} />;
            })}
          </nav>
        </article>
      </div>
    </SitePage>
  );
}
