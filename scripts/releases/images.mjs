/** Turns the pages of cards.tsx into PNG files, with the Google Chrome on this computer (set CHROME to use another). */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { createServer } from "vite";

import { ROOT } from "../seo/lib.mjs";

const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

/** Opens the drawing room, hands its tools to ``use`` and closes it again. */
export async function withImages(use) {
  const vite = await createServer({ root: ROOT, server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error" });
  const work = mkdtempSync(join(tmpdir(), "pb-releases-"));
  try {
    const cards = await vite.ssrLoadModule("/scripts/releases/cards.tsx");
    const shot = (html, [w, h], out, scale = 2) => {
      const page = join(work, "card.html");
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(page, html);
      execFileSync(CHROME, ["--headless=new", ...(process.env.CI ? ["--no-sandbox"] : []), "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", `--force-device-scale-factor=${scale}`, `--window-size=${w},${h}`, "--virtual-time-budget=2000", `--screenshot=${out}`, `file://${page}`], { stdio: "ignore", timeout: 60_000 });
    };
    return await use(cards, shot);
  } finally {
    await vite.close();
    rmSync(work, { recursive: true, force: true });
  }
}
