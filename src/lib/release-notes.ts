/**
 * Release notes, read from GitHub. A release there is all there is: its name, its text and its pictures. The build reads them for the
 * pages, and the browser reads them again so a release that came out since is there too.
 *
 * Any release can be read. One made with `npm run release` also carries a hidden line, `<!-- pawabase {…} -->`, that says which drawing
 * its pictures are, so the page can draw them in its own colours, and its summary.
 */

export const REPO = "Pawabase/pawabase";

export type Block = { text?: string; list?: string[]; code?: string };
export type Given = { from?: string; to?: string };
/** `art` names a drawing (components/releases/art.tsx); without one, `src` is shown as it is on GitHub. */
export type Shown = { alt: string; art?: string; given: Given; src?: string };
export type Section = { heading?: string; picture?: Shown; blocks: Block[] };
export type Release = { version: string; tag: string; date: string; title: string; summary: string; cover: Shown; share?: string; security?: boolean; breaking?: boolean; sections: Section[] };
export type PartRelease = { tag: string; date: string; title: string; name: string; version: string };
export type Releases = { releases: Release[]; parts: PartRelease[] };
export type OnGithub = { tag_name: string; name: string | null; body: string | null; published_at: string | null; draft: boolean; assets: { name: string; browser_download_url: string }[] };
/** What the hidden line says. */
export type Hidden = { art?: string; from?: string; to?: string; summary?: string; pictures?: Record<string, Given> };

/** The parts of Pawabase 1 by the first half of their tag, when each had a version of its own. */
export const PARTS_OF_1: Record<string, string> = { pawabase: "All-in-one", studio: "Studio", tablo: "Data API", idhub: "Sign-in", storage_api: "Files", realtime: "Realtime", functions: "Functions", flowrun: "Flows", mail: "Mail", logs: "Logs", gateway: "Gateway", control: "Control", deploy: "Servers" };

const HIDDEN = /<!-- pawabase (\{.*?\}) -->/s;
const COMMENT = /<!--[\s\S]*?-->/g;
const words = (html: string) => html.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** A picture standing alone, written as HTML or as Markdown. */
function pictureIn(block: string): { alt: string; src: string } | undefined {
  const inside = block.trim().replace(/^<a [^>]*>\s*([\s\S]*?)\s*<\/a>$/, "$1");
  const markdown = inside.match(/^!\[([^\]]*)\]\((\S+?)\)$/);
  if (markdown) return { alt: markdown[1], src: markdown[2] };
  if (!/^<img [^>]*>$/.test(inside)) return;
  const src = inside.match(/ src="([^"]+)"/)?.[1];
  return src ? { alt: words(inside.match(/ alt="([^"]*)"/)?.[1] ?? ""), src } : undefined;
}

/** What GitHub needs and the page says itself: how to get the version, and links between the two. */
const ours = (b: string) => /^\[(Read it on pawabase\.com|Every change since [^\]]+)\]/.test(b) || /^\*{0,2}Full Changelog/.test(b) || /^With Postgres inside: /.test(b) || /^-{3,}$/.test(b);

/** Blank lines part blocks, but not the ones inside code. A heading is a block of its own, whatever follows it. */
function blocksOf(body: string): string[] {
  const out: string[] = [];
  let now: string[] = [], code = false;
  const end = () => { if (now.join("").trim()) out.push(now.join("\n").trim()); now = []; };
  for (const line of body.split("\n")) {
    if (line.startsWith("```")) { if (!code) end(); now.push(line); code = !code; if (!code) end(); }
    else if (code) now.push(line);
    else if (/^#{1,6} /.test(line)) { end(); out.push(line.trim()); }
    else if (!line.trim()) end();
    else { if (/^[-*] /.test(line) && now.length && !/^[-*] /.test(now[0])) end(); now.push(line); }
  }
  end();
  return out;
}

const version = (tag: string) => /^\d+\.\d+\.\d+$/.test(tag) ? tag : undefined;
/** Markdown as plain words. */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*|`/g, "").replace(/\s*→/g, "").trim();
/** At most so long, ending at a whole word. */
export const clip = (text: string, most: number) => text.length <= most ? text : `${text.slice(0, most - 1).replace(/[\s,;:.]+\S*$/, "")}…`;

function read(r: OnGithub, v: string): Release {
  const body = (r.body ?? "").replace(/\r\n/g, "\n");
  let hidden: Hidden = {};
  try { hidden = JSON.parse(body.match(HIDDEN)?.[1] ?? "{}") as Hidden; } catch { /* somebody edited it: the notes are still there */ }
  const sections: Section[] = [{ blocks: [] }];
  let cover: { alt: string; src: string } | undefined;
  for (const raw of blocksOf(body)) {
    // the line about security or stored data under its hidden word is for GitHub's page
    if (/^<!-- ### (Security|Breaking) -->/.test(raw)) continue;
    const block = raw.replace(COMMENT, "").trim();
    if (!block || ours(block)) continue;
    const now = sections.at(-1)!, heading = block.match(/^#{1,6} (.+)$/), picture = pictureIn(block), code = block.match(/^```\w*\n([\s\S]*?)\n?```$/);
    if (heading) sections.push({ heading: plain(heading[1]), blocks: [] });
    else if (picture && sections.length === 1 && !cover) cover = picture;
    else if (picture) {
      const art = picture.src.match(/\/([a-z-]+)\.webp$/)?.[1];
      now.picture ??= { ...picture, ...(art && { art }), given: { to: v, ...(art && hidden.pictures?.[art]) } };
    }
    else if (code) now.blocks.push({ code: code[1] });
    else if (/^[-*] /.test(block)) now.blocks.push({ list: block.split(/\n(?=[-*] )/).map((l) => l.slice(2).replace(/\n\s*/g, " ")) });
    else now.blocks.push({ text: block.replace(/\n/g, " ") });
  }
  const kept = sections.filter((s) => s.heading !== "Get it" && (!s.heading || s.picture || s.blocks.length));
  const first = kept.flatMap((s) => s.blocks).find((b) => b.text || b.list);
  const share = r.assets.find((a) => a.name === "share.jpg")?.browser_download_url;
  return {
    version: v, tag: r.tag_name, date: (r.published_at ?? "").slice(0, 10),
    title: r.name?.match(/^[^:]*\d: (.+)$/)?.[1] ?? `What's new in ${v}`,
    summary: hidden.summary ?? clip(plain(first?.text ?? first?.list?.[0] ?? `Pawabase ${v} is out.`), 160),
    cover: { alt: cover?.alt || `Pawabase ${v}`, ...(cover && { src: cover.src }), art: hidden.art ?? (cover ? undefined : "version"), given: { ...(hidden.from && { from: hidden.from }), to: hidden.to ?? v } },
    ...(share && { share }),
    ...(/^(<!-- )?### Security/m.test(body) && { security: true }), ...(/^(<!-- )?### Breaking/m.test(body) && { breaking: true }),
    sections: kept,
  };
}

/** Everything that is out, newest first. What is neither a version of Pawabase nor of a part of Pawabase 1, such as a test, is left out. */
export function readGithub(all: OnGithub[]): Releases {
  const releases: Release[] = [], parts: PartRelease[] = [];
  for (const r of all) {
    if (r.draft || !r.published_at) continue;
    const v = version(r.tag_name), [, part = "", of1 = ""] = r.tag_name.match(/^([a-z_]+)-v(\d+\.\d+\.\d+)$/) ?? [];
    if (v) releases.push(read(r, v));
    else if (PARTS_OF_1[part]) parts.push({ tag: r.tag_name, date: r.published_at.slice(0, 10), title: r.name?.match(/^[^:]*\d: (.+)$/)?.[1] ?? of1, name: PARTS_OF_1[part], version: of1 });
  }
  releases.sort((a, b) => b.version.localeCompare(a.version, "en", { numeric: true }));
  parts.sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name) || b.version.localeCompare(a.version, "en", { numeric: true }));
  return { releases, parts };
}
