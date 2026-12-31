/**
 * The release notes, read from content/releases. One source for the changelog page, the notes on GitHub and their pictures.
 *
 *   content/releases/<version>.md   a release of Pawabase: YAML at the top, then Markdown
 *   content/releases/1.x.yaml       the releases before 2.0, when every part had a version of its own
 *
 * At the top of a release: version, date, title, summary, art (a picture's name, see src/components/releases/art.tsx) and, for the
 * pictures that show two versions or addresses, from and to. In the text, `![what it shows](art:name)` right under a `##` heading is
 * that feature's picture; `art:updates?from=1&to=2` hands it its words.
 *
 * Say `security: true` when it fixes a security problem and `breaking: true` when it changes stored data in a way the version before cannot
 * read: Pawabase Cloud decides from these what it installs by itself.
 *
 * Writes src/content/releases.json, which the page imports.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { parse } from "yaml";

import { ROOT } from "../seo/lib.mjs";

export const CONTENT = join(ROOT, "content/releases");
export const OUTPUT = join(ROOT, "src/content/releases.json");
/** Only the names and dates, for the page registry that every page of the site loads. */
const NAMES = join(ROOT, "src/content/release-names.json");
/** The parts of 1.x by the first half of their tag. */
export const PARTS = { pawabase: "All-in-one", studio: "Studio", tablo: "Data API", idhub: "Sign-in", storage_api: "Files", realtime: "Realtime", functions: "Functions", flowrun: "Flows", mail: "Mail", logs: "Logs", gateway: "Gateway", control: "Control", deploy: "Servers" };

const PICTURE = /^!\[([^\]]*)\]\(art:([a-z-]+)(?:\?([^)]*))?\)$/;

/** Markdown as the few things a release note is made of: paragraphs, lists, code and a picture under a heading. */
function sections(body) {
  const out = [{ blocks: [] }];
  for (const block of body.trim().split(/\n{2,}(?![ \t])/)) {
    const now = out.at(-1), heading = block.match(/^## (.+)$/), picture = block.match(PICTURE), code = block.match(/^```\w*\n([\s\S]*?)\n```$/);
    if (heading) out.push({ heading: heading[1].trim(), blocks: [] });
    else if (picture) now.picture = { alt: picture[1], art: picture[2], given: Object.fromEntries(new URLSearchParams(picture[3] ?? "")) };
    else if (code) now.blocks.push({ code: code[1] });
    else if (/^- /.test(block)) now.blocks.push({ list: block.split(/\n(?=- )/).map((l) => l.slice(2).replace(/\n\s*/g, " ")) });
    else if (/^#/.test(block)) throw new Error(`only "## " headings are used: ${block.slice(0, 50)}`);
    else if (block.trim()) now.blocks.push({ text: block.replace(/\n/g, " ") });
  }
  return out;
}

const day = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? ""));
const newer = (a, b) => b.version.localeCompare(a.version, "en", { numeric: true });

/** Everything, newest first, and what is wrong with it. */
export function readReleases() {
  const problems = [], releases = [];
  const check = (name, r) => {
    for (const k of ["title", "summary", "art"]) if (!r[k]) problems.push(`${name}: no ${k}`);
    if (!/^\d{4}-\d\d-\d\d$/.test(r.date)) problems.push(`${name}: the date must look like 2026-12-31`);
    if (/TODO/.test(JSON.stringify(r))) problems.push(`${name}: there is still a TODO in it`);
  };
  for (const file of readdirSync(CONTENT).filter((f) => /^\d+\.\d+\.\d+\.md$/.test(f))) {
    const [, head, body] = readFileSync(join(CONTENT, file), "utf8").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
    if (!head) { problems.push(`${file}: it has no details at the top`); continue; }
    try {
      const { version, date, title, summary, art, from, to, security, breaking } = parse(head);
      const r = { version: String(version), tag: String(version), date: day(date), title, summary, art, ...(security && { security: true }), ...(breaking && { breaking: true }), given: { from: from && String(from), to: String(to ?? version) }, sections: sections(body) };
      if (`${r.version}.md` !== file) problems.push(`${file}: the version inside it is ${r.version}`);
      check(file, r);
      releases.push(r);
    } catch (error) { problems.push(`${file}: ${error.message}`); }
  }
  releases.sort(newer);
  const old = join(CONTENT, "1.x.yaml");
  const parts = (existsSync(old) ? parse(readFileSync(old, "utf8")) : []).map((r) => {
    const [part, version] = r.tag.split("-v");
    const all = { ...r, part, name: PARTS[part] ?? part, version, date: day(r.date), items: r.items ?? [], given: { to: version } };
    check(r.tag, all);
    return all;
  });
  return { releases, parts, problems };
}

/** Writes the index and returns what is wrong; with something wrong it writes nothing. */
export function writeReleases() {
  const { releases, parts, problems } = readReleases();
  if (problems.length) return problems;
  const names = releases.map(({ version, tag, date, title, summary }) => ({ version, tag, date, title, summary }));
  for (const [file, data] of [[OUTPUT, { releases, parts: parts.map(({ tag, date, title, name, version }) => ({ tag, date, title, name, version })) }], [NAMES, { releases: names }]]) {
    const text = `${JSON.stringify(data, null, 1)}\n`;
    if (existsSync(file) && readFileSync(file, "utf8") === text) continue;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text);
  }
  return [];
}
