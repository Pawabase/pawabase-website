/**
 * The share images, 1200 x 630 (what Facebook, LinkedIn, X, Slack, Discord, WhatsApp and iMessage use): one per page, with the
 * page's headline and its own picture (cards.tsx), and the blog posts' covers.
 *
 *   node scripts/seo/og.mjs
 *
 * Needs Google Chrome (set CHROME to use another). The images are committed, so a normal build never runs this.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "vite";

import { ROOT } from "./lib.mjs";

const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const vite = await createServer({ root: ROOT, server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error" });
const work = mkdtempSync(join(tmpdir(), "pb-og-"));

try {
  const { CARDS, COVERS, html } = await vite.ssrLoadModule("/scripts/seo/cards.tsx");
  const shot = (card, out) => {
    const page = join(work, "card.html");
    writeFileSync(page, html(card, ROOT));
    execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1200,630", "--virtual-time-budget=3000", `--screenshot=${out}`, `file://${page}`], { stdio: "ignore", timeout: 60_000 });
    console.log(out.slice(ROOT.length + 1));
  };
  mkdirSync(`${ROOT}/public/og`, { recursive: true });
  for (const [name, card] of Object.entries(CARDS)) shot(card, `${ROOT}/public/og/${name}.png`);
  copyFileSync(`${ROOT}/public/og/home.png`, `${ROOT}/public/og.png`);
  // a post's cover is also its share image; postbuild.mjs picks it up by the post's address
  for (const [folder, card] of Object.entries(COVERS)) {
    shot(card, `${ROOT}/content/blog/2026/${folder}/assets/cover.webp`);
    shot(card, `${ROOT}/public/og/post-${folder.replace(/^\d\d-\d\d-/, "")}.png`);
  }
} finally {
  await vite.close();
  rmSync(work, { recursive: true, force: true });
}
