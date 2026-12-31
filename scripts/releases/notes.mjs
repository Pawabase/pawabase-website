/**
 * Release notes, from start to GitHub. See content/releases/README.md.
 *
 *   npm run release -- new 2.7.0       start its file from the CHANGELOG in ../pawabase
 *   npm run release -- draw 2.7.0      draw its pictures (all: every release that has none yet)
 *   npm run release -- check [2.7.0]   find what is wrong: missing words or pictures, links that go nowhere
 *   npm run release -- preview 2.7.0   print what GitHub will show
 *   npm run release -- publish 2.7.0   put it on GitHub, once the pictures are on the site (all: every release)
 *   npm run release -- sheet           every picture there is, on one sheet
 *
 * Needs Google Chrome to draw and the gh command to publish.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

import { absolute } from "../../src/seo/site.ts";
import { ROOT } from "../seo/lib.mjs";
import { CONTENT, readReleases, writeReleases } from "./collect.mjs";
import { coverFile, featureFile, githubNotes, releaseName, REPO, tagBefore } from "./github.mjs";
import { withImages } from "./images.mjs";

const [command, which, ...flags] = process.argv.slice(2);
const stop = (why) => { console.error(why); process.exit(1); };
const index = () => {
  const all = readReleases();
  if (all.problems.length) stop(all.problems.map((p) => `  ${p}`).join("\n"));
  return all;
};
const pick = (all, name) => {
  const list = [...all.releases, ...all.parts];
  if (!name || name === "all") return list;
  const one = list.filter((r) => r.tag === name || r.version === name && !r.part);
  return one.length ? one : stop(`There are no notes for ${name}. Start them with: npm run release -- new ${name}`);
};
const picturesOf = (r) => [coverFile(r), ...(r.sections ?? []).filter((s) => s.picture).map((s) => featureFile(r, s))];

/** Answers for many addresses, a few at a time. */
async function each(list, work, atOnce = 8) {
  const left = [...list];
  await Promise.all(Array.from({ length: atOnce }, async () => { while (left.length) await work(left.shift()); }));
}
const answers = async (url, type) => {
  try {
    const r = await fetch(url, { headers: { "user-agent": "release-notes-check" } });
    return r.ok && (!type || (r.headers.get("content-type") ?? "").startsWith(type));
  } catch { return false; }
};

function start(version) {
  if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) stop("Give the version: npm run release -- new 2.7.0");
  const file = join(CONTENT, `${version}.md`), log = join(process.env.PAWABASE || join(ROOT, "../pawabase"), "CHANGELOG.md");
  if (existsSync(file)) stop(`${file} is already there.`);
  const lines = existsSync(log) ? readFileSync(log, "utf8").split("\n") : [];
  const from = lines.findIndex((l) => l.startsWith("## ") && l.slice(3).split(" ")[0] === version);
  const to = lines.findIndex((l, i) => i > from && l.startsWith("## "));
  const found = from < 0 ? "" : lines.slice(from + 1, to < 0 ? undefined : to).join("\n").trim();
  if (!found) console.warn(`The CHANGELOG has nothing on ${version} yet.`);
  const items = found.split("\n").filter((l) => /^- /.test(l)).join("\n");
  writeFileSync(file, `---
version: ${version}
date: ${new Date().toISOString().slice(0, 10)}
title: TODO what this release is about, in a few words
summary: TODO one sentence on what people can do now.
art: version
${/^### Security/m.test(found) ? "security: true\n" : ""}${/^### Breaking/m.test(found) ? "breaking: true\n" : ""}---

TODO two or three sentences: what is new and why it helps.

## TODO the first feature

![TODO what the picture shows](art:studio)

TODO what it does for people, then a link: [Read more →](https://docs.pawabase.com/start/studio)

## Also in this release

${items || "- TODO"}
`);
  console.log(`Write the notes in ${file.slice(ROOT.length + 1)}, then: npm run release -- draw ${version}\nPictures to pick from: npm run release -- sheet`);
}

async function draw(name) {
  const list = pick(index(), name).filter((r) => name !== "all" || flags.includes("--again") || picturesOf(r).some((f) => !existsSync(join(ROOT, "public", f))));
  await withImages(async (cards, shot) => {
    const work = mkdtempSync(join(tmpdir(), "pb-draw-")), raw = join(work, "raw.png");
    const save = async (html, size, file) => {
      shot(html, size, raw);
      const out = join(ROOT, "public", file);
      const image = await sharp(raw).webp({ quality: 86, effort: 6 }).toBuffer();
      execFileSync("mkdir", ["-p", join(out, "..")]);
      writeFileSync(out, image);
      return out;
    };
    for (const r of list) {
      const name = r.part ? `${r.name} ${r.version}` : `Pawabase ${r.version}`;
      await save(cards.cover({ title: r.title, name, art: r.art, given: r.given }, ROOT), cards.COVER, coverFile(r));
      // the picture of a shared link: the same cover, as the file type every app understands
      if (!r.part) writeFileSync(join(ROOT, "public", `releases/${r.tag}/share.jpg`), await sharp(raw).resize(1200).jpeg({ quality: 84, mozjpeg: true }).toBuffer());
      for (const s of r.sections ?? []) if (s.picture) await save(cards.feature({ art: s.picture.art, given: s.picture.given }, ROOT), cards.FEATURE, featureFile(r, s));
      console.log(r.tag, picturesOf(r).map((f) => `${Math.round(statSync(join(ROOT, "public", f)).size / 1024)} KB`).join(", "));
    }
    rmSync(work, { recursive: true, force: true });
  });
}

async function check(name) {
  const all = index(), list = pick(all, name), wrong = [], links = new Map();
  for (const r of list) {
    for (const f of picturesOf(r)) if (!existsSync(join(ROOT, "public", f))) wrong.push(`${r.tag}: ${f} is not drawn yet`);
    const notes = githubNotes(r, tagBefore(r, all));
    for (const [, url] of notes.matchAll(/\]\((https:[^)]+)\)/g)) if (!url.startsWith(absolute("/")) && !url.includes("/compare/")) links.set(url, r.tag);
  }
  await each(links, async ([url, tag]) => { if (!(await answers(url))) wrong.push(`${tag}: ${url} does not answer`); });
  if (wrong.length) stop(wrong.join("\n"));
  console.log(`${list.length} release(s) and ${links.size} link(s): nothing wrong.`);
}

async function publish(name) {
  if (!name) stop("Give the version, or all.");
  const all = index(), list = pick(all, name), missing = [];
  await each(list.flatMap(picturesOf), async (f) => { if (!(await answers(absolute(`/${f}`), "image/"))) missing.push(f); });
  if (missing.length) stop(`Not on ${absolute("/")} yet, so nothing was published:\n${missing.map((f) => `  ${f}`).join("\n")}`);
  // Pawabase Cloud starts new projects on the release GitHub calls the latest, so an edit must never move that mark
  const latest = execFileSync("gh", ["api", `repos/${REPO}/releases/latest`, "-q", ".tag_name"], { encoding: "utf8" }).trim();
  const work = mkdtempSync(join(tmpdir(), "pb-notes-")), file = join(work, "notes.md");
  try {
    for (const r of list) {
      writeFileSync(file, githubNotes(r, tagBefore(r, all)));
      execFileSync("gh", ["release", "edit", r.tag, "-R", REPO, "--title", releaseName(r), "--notes-file", file, ...(r.tag === latest ? [] : ["--latest=false"])], { stdio: ["ignore", "ignore", "inherit"] });
      console.log(`${r.tag}  ${releaseName(r)}`);
    }
  } finally { rmSync(work, { recursive: true, force: true }); }
}

const commands = {
  new: () => start(which), draw: () => draw(which), check: () => check(which), publish: () => publish(which),
  preview: () => { const all = index(); for (const r of pick(all, which)) console.log(`# ${releaseName(r)}\n\n${githubNotes(r, tagBefore(r, all))}`); },
  sheet: () => withImages((cards, shot) => { const s = cards.sheet(ROOT), out = join(tmpdir(), "pawabase-release-pictures.png"); shot(s.html, s.size, out, 1); console.log(out); }),
  index: () => { const wrong = writeReleases(); if (wrong.length) stop(wrong.join("\n")); },
};
if (!commands[command]) stop(readFileSync(new URL(import.meta.url), "utf8").split("*/")[0].replace(/^\/\*\*\n| \* ?/gm, ""));
await commands[command]();
