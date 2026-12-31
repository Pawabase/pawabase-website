/**
 * Release notes, from the first word to GitHub, where they live. pawabase.com/changelog reads them from there. See scripts/releases/README.md.
 *
 *   npm run release -- new 2.9.0       start a draft from the CHANGELOG in ../pawabase
 *   npm run release -- draw 2.9.0      draw its pictures
 *   npm run release -- check 2.9.0     find what is wrong: missing words or pictures, links that go nowhere
 *   npm run release -- preview 2.9.0   print what GitHub will show
 *   npm run release -- publish 2.9.0   put its words and pictures on its release on GitHub
 *   npm run release -- sheet           every picture there is, on one sheet
 *   npm run release -- pictures        find releases on GitHub without a picture that loads
 *   npm run release -- plain 2.9.0 CHANGELOG.md out/   notes and a cover without a draft: Pawabase's release workflow uses this
 *
 * Needs Google Chrome to draw and the gh command to publish.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

import { ROOT } from "../seo/lib.mjs";
import { askGithub } from "./collect.mjs";
import { DRAFTS, readDraft } from "./drafts.mjs";
import { COVER, featureFile, githubNotes, picturesOf, plainNotes, releaseName, REPO, SHARE } from "./github.mjs";
import { withImages } from "./images.mjs";

const [command, version, ...more] = process.argv.slice(2);
const stop = (why) => { console.error(why); process.exit(1); };
const gh = (...args) => execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
const draftFile = (v) => join(DRAFTS, `${v}.md`), pictureFile = (v, name) => join(DRAFTS, v, name);

function draft() {
  if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) stop(`Give the version: npm run release -- ${command} 2.9.0`);
  if (!existsSync(draftFile(version))) stop(`There is no draft for ${version}. Start it with: npm run release -- new ${version}`);
  const { release, problems } = readDraft(draftFile(version));
  if (release && release.version !== version) problems.push(`the version inside it is ${release.version}`);
  return problems.length ? stop(problems.map((p) => `drafts/${version}.md: ${p}`).join("\n")) : release;
}

/** What CHANGELOG.md says about a version. */
function changesIn(file, v) {
  const lines = existsSync(file) ? readFileSync(file, "utf8").split("\n") : [];
  const from = lines.findIndex((l) => l.startsWith("## ") && l.slice(3).split(" ")[0] === v), to = lines.findIndex((l, i) => i > from && l.startsWith("## "));
  return from < 0 ? "" : lines.slice(from + 1, to < 0 ? undefined : to).join("\n").trim();
}

/** The tag before a version, for the link to every change. */
const before = (v) => gh("api", "--paginate", `repos/${REPO}/releases?per_page=100`, "-q", ".[].tag_name").split("\n")
  .filter((t) => /^\d+\.\d+\.\d+$/.test(t) && t.localeCompare(v, "en", { numeric: true }) < 0).sort((a, b) => b.localeCompare(a, "en", { numeric: true }))[0];

function start() {
  if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) stop("Give the version: npm run release -- new 2.9.0");
  if (existsSync(draftFile(version))) stop(`drafts/${version}.md is already there.`);
  const found = changesIn(join(process.env.PAWABASE || join(ROOT, "../pawabase"), "CHANGELOG.md"), version);
  if (!found) console.warn(`The CHANGELOG has nothing on ${version} yet.`);
  mkdirSync(DRAFTS, { recursive: true });
  writeFileSync(draftFile(version), `---
version: ${version}
title: TODO what this release is about, in a few words
summary: TODO one sentence on what people can do now.
art: version
${/^### Security/m.test(found) ? "security: true\n" : ""}${/^### Breaking/m.test(found) ? "breaking: true\n" : ""}---

TODO two or three sentences: what is new and why it helps.

## TODO the first feature

![TODO what the picture shows](art:studio)

TODO what it does for people, then a link: [Read more →](https://docs.pawabase.com/start/studio)

## Also in this release

${found.split("\n").filter((l) => /^- /.test(l)).join("\n") || "- TODO"}
`);
  console.log(`Write the notes in drafts/${version}.md, then: npm run release -- draw ${version}\nPictures to pick from: npm run release -- sheet`);
}

/** Draws a release's pictures into a folder. */
export async function drawInto(folder, releases) {
  await withImages(async (cards, shot) => {
    const work = mkdtempSync(join(tmpdir(), "pb-draw-")), raw = join(work, "raw.png");
    const save = async (html, size, out) => { shot(html, size, raw); await sharp(raw).webp({ quality: 86, effort: 6 }).toFile(out); };
    for (const r of releases) {
      const to = join(folder, r.tag);
      mkdirSync(to, { recursive: true });
      await save(cards.cover({ title: r.title, name: r.name ?? `Pawabase ${r.version}`, art: r.art, given: r.given }, ROOT), cards.COVER, join(to, COVER));
      // the picture of a shared link: the same cover, as the file type every app understands
      await sharp(raw).resize(1200).jpeg({ quality: 84, mozjpeg: true }).toFile(join(to, SHARE));
      for (const s of r.sections ?? []) if (s.picture) await save(cards.feature({ art: s.picture.art, given: s.picture.given }, ROOT), cards.FEATURE, join(to, featureFile(s)));
    }
    rmSync(work, { recursive: true, force: true });
  });
}

/** Asks for many addresses, a few at a time, and returns the ones that do not answer. */
async function silent(urls, type) {
  const left = [...new Set(urls)], bad = [];
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (left.length) {
      const url = left.shift();
      try {
        const r = await fetch(url, { headers: { "user-agent": "release-notes-check" } }), kind = r.headers.get("content-type") ?? "";
        // GitHub hands every file of a release out as bytes, so a picture is known by what is in it
        const fine = r.ok && (!type || kind.startsWith(type) || !!(await sharp(Buffer.from(await r.arrayBuffer())).metadata()).width);
        if (!fine) bad.push(url);
      } catch { bad.push(url); }
    }
  }));
  return bad;
}

async function check(r = draft()) {
  const wrong = picturesOf(r).filter((f) => !existsSync(pictureFile(r.tag, f))).map((f) => `${f} is not drawn yet: npm run release -- draw ${r.tag}`);
  const links = [...JSON.stringify(r.sections).matchAll(/\]\((https:[^)]+)\)/g)].map((m) => m[1]);
  wrong.push(...(await silent(links)).map((url) => `${url} does not answer`));
  if (wrong.length) stop(wrong.join("\n"));
  console.log(`${r.tag}: ${picturesOf(r).length} pictures and ${links.length} links, nothing wrong.`);
  return r;
}

async function publish() {
  const r = await check(), file = pictureFile(r.tag, "notes.md");
  // Pawabase Cloud starts new projects on the release GitHub calls the latest, so an edit must never move that mark
  const latest = gh("api", `repos/${REPO}/releases/latest`, "-q", ".tag_name");
  writeFileSync(file, githubNotes(r, before(r.version)));
  gh("release", "upload", r.tag, "-R", REPO, "--clobber", ...picturesOf(r).map((f) => pictureFile(r.tag, f)));
  gh("release", "edit", r.tag, "-R", REPO, "--title", releaseName(r), "--notes-file", file, ...(r.tag === latest ? [] : ["--latest=false"]));
  console.log(`https://github.com/${REPO}/releases/tag/${r.tag}`);
}

/** Notes and a cover for a version nobody wrote notes for: out/notes.md, out/title and out/<pictures>. */
async function plain() {
  const [changelog, out] = more;
  if (!version || !changelog || !out) stop("npm run release -- plain 2.9.0 CHANGELOG.md out/");
  mkdirSync(out, { recursive: true });
  const work = mkdtempSync(join(tmpdir(), "pb-plain-"));
  await drawInto(work, [{ tag: version, version, title: "What's new", art: "version", given: { to: version } }]);
  for (const f of [COVER, SHARE]) writeFileSync(join(out, f), readFileSync(join(work, version, f)));
  rmSync(work, { recursive: true, force: true });
  writeFileSync(join(out, "notes.md"), plainNotes(version, changesIn(changelog, version)));
}

/** Every release on GitHub must show a picture. */
async function pictures() {
  const all = (await askGithub()).filter((r) => !r.draft), wrong = [], where = new Map();
  for (const r of all) {
    const found = [...(r.body ?? "").matchAll(/<img [^>]*src="([^"]+)"|!\[[^\]]*\]\((\S+?)\)/g)].map((m) => m[1] ?? m[2]);
    if (!found.length) wrong.push(`${r.tag_name}: no picture`);
    for (const url of found) where.set(url, r.tag_name);
  }
  for (const url of await silent(where.keys(), "image/")) wrong.push(`${where.get(url)}: ${url} does not load`);
  if (wrong.length) stop(wrong.join("\n"));
  console.log(`${all.length} releases, ${where.size} pictures: every release has one, and all of them load.`);
}

const commands = {
  new: start, check: () => check(), publish, plain, pictures,
  draw: async () => { await drawInto(DRAFTS, [draft()]); console.log(`Drawn in drafts/${version}/`); },
  preview: () => { const r = draft(); console.log(`# ${releaseName(r)}\n\n${githubNotes(r, before(r.version))}`); },
  sheet: () => withImages((cards, shot) => { const s = cards.sheet(ROOT), out = join(tmpdir(), "pawabase-release-pictures.png"); shot(s.html, s.size, out, 1); console.log(out); }),
};
if (!commands[command]) stop(readFileSync(new URL(import.meta.url), "utf8").split("*/")[0].replace(/^\/\*\*\n| \* ?/gm, ""));
await commands[command]();
