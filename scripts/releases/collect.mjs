/**
 * Reads the releases from GitHub and puts them where the pages find them. Runs before a build and before development.
 *
 * Writes src/content/releases.json and src/content/release-names.json (only names and dates, for the page registry every page loads). They
 * are not in git: GitHub is where release notes live. When GitHub does not answer, the last copy is used: the one on this computer, or the
 * one the site itself serves at /releases.json.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

import { readGithub, REPO } from "../../src/lib/release-notes.ts";
import { absolute } from "../../src/seo/site.ts";
import { ROOT } from "../seo/lib.mjs";

export const OUTPUT = join(ROOT, "src/content/releases.json");
const NAMES = join(ROOT, "src/content/release-names.json");
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

/** Every release as GitHub has it. */
export async function askGithub() {
  const all = [];
  for (let page = 1; ; page++) {
    const answer = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100&page=${page}`, { headers: { accept: "application/vnd.github+json", "user-agent": "pawabase-website", ...(token && { authorization: `Bearer ${token}` }) }, signal: AbortSignal.timeout(20_000) });
    if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
    const some = await answer.json();
    all.push(...some);
    if (some.length < 100) return all;
  }
}

async function lastCopy(why) {
  if (existsSync(OUTPUT)) { console.warn(`releases: ${why}; using the copy from before`); return JSON.parse(readFileSync(OUTPUT, "utf8")); }
  const answer = await fetch(absolute("/releases.json"), { signal: AbortSignal.timeout(20_000) });
  if (!answer.ok) throw new Error(`releases: ${why}, and ${absolute("/releases.json")} answered ${answer.status}`);
  console.warn(`releases: ${why}; using the copy on ${absolute("/")}`);
  return answer.json();
}

export async function writeReleases() {
  let found;
  for (let again = 0; again < 3 && !found; again++) {
    try { found = readGithub(await askGithub()); } catch (error) {
      if (again === 2) found = await lastCopy(error.message);
      else await new Promise((done) => setTimeout(done, 1500));
    }
  }
  if (!found.releases.length) throw new Error("releases: GitHub has none");
  const names = { releases: found.releases.map(({ version, tag, date, title, summary, share }) => ({ version, tag, date, title, summary, share: share ?? null })) };
  for (const [file, data] of [[OUTPUT, found], [NAMES, names]]) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`);
  }
  return found;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { releases, parts } = await writeReleases();
  console.log(`releases: ${releases.length} of Pawabase, ${parts.length} of its parts before 2.0; the newest is ${releases[0].version}`);
}
