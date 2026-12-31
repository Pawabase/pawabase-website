/**
 * Release notes while they are being written. A draft is drafts/<version>.md on your own computer (not in git) with its pictures in
 * drafts/<version>/; `npm run release -- publish` puts both on GitHub, and from then on GitHub has them.
 *
 * At the top: version, title, summary, art (a picture's name, see src/components/releases/art.tsx) and, for the pictures that show two
 * versions or addresses, from and to. In the text, `![what it shows](art:name)` right under a `##` heading is that feature's picture;
 * `art:updates?from=1&to=2` hands it its words.
 *
 * Say `security: true` when it fixes a security problem and `breaking: true` when it changes stored data in a way the version before cannot
 * read: Pawabase Cloud decides from these what it installs by itself.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { parse } from "yaml";

import { ROOT } from "../seo/lib.mjs";

export const DRAFTS = join(ROOT, "drafts");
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

/** One draft, and what is wrong with it. */
export function readDraft(file) {
  const [, head, body] = readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!head) return { problems: ["it has no details at the top"] };
  const { version, title, summary, art, from, to, security, breaking } = parse(head), v = String(version);
  const release = { version: v, tag: v, title, summary, art, ...(security && { security: true }), ...(breaking && { breaking: true }), given: { ...(from && { from: String(from) }), to: String(to ?? v) }, sections: sections(body) };
  const problems = ["title", "summary", "art"].filter((k) => !release[k]).map((k) => `no ${k}`);
  if (/TODO/.test(JSON.stringify(release))) problems.push("there is still a TODO in it");
  return { release, problems };
}
