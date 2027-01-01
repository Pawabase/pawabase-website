import { useEffect, useState } from "react";

import built from "@/content/releases.json";
import { SOURCE } from "@/lib/links";
import { readGithub, REPO, type OnGithub, type Release, type Releases, type Section } from "@/lib/release-notes";

export type { Block, Given, PartRelease, Release, Section, Shown } from "@/lib/release-notes";

/*
 * The releases, from GitHub. The build puts what was out then in the page (scripts/releases/collect.mjs), so it is there at once and for
 * anything that runs no scripts. The browser then asks GitHub what is out now.
 */

const BUILT = built as Releases;
const FRESH = 5 * 60_000, KEPT = "pawabase.releases";
let asked: Promise<Releases> | undefined;

/** The newest thirty as they are now, over the ones the build knew. GitHub answers sixty questions an hour, so an answer is kept a while. */
export function liveReleases(): Promise<Releases> {
  asked ??= (async () => {
    let now: OnGithub[] | undefined;
    try { const kept = JSON.parse(sessionStorage.getItem(KEPT) ?? "null"); if (kept && Date.now() - kept.at < FRESH) now = kept.all; } catch { /* no storage here */ }
    if (!now) {
      const answer = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, { headers: { accept: "application/vnd.github+json" } });
      if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
      now = ((await answer.json()) as OnGithub[]).map(({ tag_name, name, body, published_at, draft, assets }) => ({ tag_name, name, body, published_at, draft, assets: assets.map((a) => ({ name: a.name, browser_download_url: a.browser_download_url })) }));
      try { sessionStorage.setItem(KEPT, JSON.stringify({ at: Date.now(), all: now })); } catch { /* no storage here */ }
    }
    const live = readGithub(now), known = new Set(live.releases.map((r) => r.version));
    const releases = [...live.releases, ...BUILT.releases.filter((r) => !known.has(r.version))].sort((a, b) => b.version.localeCompare(a.version, "en", { numeric: true }));
    return { releases, parts: BUILT.parts };
  })();
  return asked;
}

export function useReleases(): Releases {
  const [all, setAll] = useState(BUILT);
  useEffect(() => { let here = true; liveReleases().then((now) => { if (here) setAll(now); }, () => { /* the built ones stay */ }); return () => { here = false; }; }, []);
  return all;
}

/** One release. It asks GitHub first only when the build did not know it, and throws when GitHub does not say. */
export const releaseNamed = async (version: string): Promise<Release | undefined> =>
  BUILT.releases.find((r) => r.version === version) ?? (typeof window === "undefined" || !/^\d+\.\d+\.\d+$/.test(version) ? undefined : (await liveReleases()).releases.find((r) => r.version === version));

/** What a release opens with, its features (they have a picture) and the rest. */
export const introOf = (r: Release) => r.sections.find((s) => !s.heading)?.blocks ?? [];
export const featuresOf = (r: Release): Section[] => r.sections.filter((s) => s.heading && s.picture);
export const restOf = (r: Release) => r.sections.filter((s) => s.heading && !s.picture);
/** A release made to try something, or with a line or two in it: a low block in the changelog's picture. */
export const isSmall = (r: Release) => r.cover.art === "version" && r.sections.filter((s) => s.heading).length < 2;

export const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const longDay = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const onGithub = (tag: string) => `${SOURCE}/releases/tag/${tag}`;
