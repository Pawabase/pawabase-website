import type { CSSProperties } from "react";

import { ART_DARK, ART_LIGHT } from "./artColours";

/*
 * The site's colours. Dark is the site as it is first seen: one near-black ground under everything, hairlines and white type. Light is
 * the same page on white, picked with the switch in the footer. The block pictures have their
 * own shades for each, in artColours.ts.
 */

export const U = 48.333;
const GROUND = "#08090a", LINE = "#202225";

export type Theme = "dark" | "light";

export const DARK = {
  ...ART_DARK, "--grain": "1", "--sat": "0.5",
  "--u": `${U}px`, "--page": GROUND, "--sunk": GROUND, "--tab": GROUND, "--tab-on": "#0f1116",
  /* the pictures' own grounds: the stage behind, the windows on it, and the hero's panels */
  /* light falling into a deep ground: blue from above, a breath of violet from below */
  "--stage": "radial-gradient(90% 80% at 72% -8%, rgb(92 124 232 / 0.42), transparent 68%), radial-gradient(70% 70% at 8% 108%, rgb(122 96 214 / 0.24), transparent 70%), #0a0c13",
  "--art": "radial-gradient(90% 80% at 72% -8%, rgb(92 124 232 / 0.42), transparent 68%), radial-gradient(70% 70% at 8% 108%, rgb(122 96 214 / 0.24), transparent 70%), #0a0c13",
  /* the cards and small screens, and the few colours that carry a meaning */
  "--card": "#10131c", "--screen": "#0e1119", "--blue": "#8fa8e6", "--off": "#2a2e39",
  "--t-ok": "#7fcea1", "--t-stop": "#f09a9a", "--t-wait": "#dfb878", "--t-info": "#a5c0ff", "--t-violet": "#c4b0ff",
  /* the thin outer frame round every window: a hairline set a little way off the edge. A ring, not a shadow */
  "--frame": "0 0 0 4px #0b0d14, 0 0 0 5px #252a39",
  "--hero-c": "#0c0e14", "--panel": "#0f1117", "--panel-2": "#141720",
  "--ink": "#ededef", "--text": "#ededef", "--soft": "#8e939b", "--faint": "#6a6f77",
  "--line": LINE, "--line-soft": "#141618", "--dash": LINE, "--edge": LINE, "--cell": "#1c1f28", "--joint": "#5d626a",
  "--key": "#ededef", "--key-ink": GROUND, "--key-edge": "#ededef", "--accent": "#ededef",
  "--c-text": "#e6e6e8", "--c-cm": "#6b7079", "--c-str": "#8fd4a8", "--c-var": "#f0b37a", "--c-kw": "#c4a1ff", "--c-fn": "#8fb2ff", "--c-type": "#6fd3e0", "--c-punct": "#80858d", "--c-ln": "#4a4e55",
  "--ix-text": "var(--ink)", "--ix-muted": "var(--soft)", "--ix-faint": "var(--faint)", "--ix-line": LINE, "--ix-line-2": LINE, "--ix-dash": LINE,
  "--ix-orange": "#8fb2ff", "--ix-mono": "'JetBrains Mono', ui-monospace, monospace", "--ix-gutter": "24px", "--ix-raised": GROUND, "--ix-card": GROUND, "--ix-page": GROUND, "--ix-deep": GROUND,
  "--tone": "#ffffff", "--tone-rgb": "255 255 255", "--dotc": "#2a2d33", "--drop": "transparent",
} as CSSProperties;

const WHITE = "#ffffff", HAIR = "#e3e5ea";

export const LIGHT = {
  ...DARK, ...ART_LIGHT, "--grain": "0.25", "--sat": "0.85",
  "--art": "radial-gradient(90% 80% at 72% -8%, rgb(92 124 232 / 0.2), transparent 68%), radial-gradient(70% 70% at 8% 108%, rgb(122 96 214 / 0.12), transparent 70%), #eff2fa",
  "--page": WHITE, "--sunk": WHITE, "--tab": WHITE, "--tab-on": "#f6f7f9",
  "--stage": "radial-gradient(90% 80% at 72% -8%, rgb(92 124 232 / 0.16), transparent 68%), radial-gradient(70% 70% at 8% 108%, rgb(122 96 214 / 0.1), transparent 70%), #f1f3f9",
  "--card": "#f6f7f9", "--screen": WHITE, "--blue": "#3f5bb5", "--off": "#cfd3db",
  "--t-ok": "#1c7a48", "--t-stop": "#c03a3a", "--t-wait": "#96610c", "--t-info": "#3555b8", "--t-violet": "#6a48c9",
  "--frame": "0 0 0 4px #ffffff, 0 0 0 5px #dfe3ec",
  "--hero-c": "#f6f7f9", "--panel": WHITE, "--panel-2": "#f4f5f8",
  "--ink": "#16181d", "--text": "#16181d", "--soft": "#626873", "--faint": "#7f858f",
  "--line": HAIR, "--line-soft": "#eef0f3", "--dash": HAIR, "--edge": HAIR, "--cell": "#eceef3", "--joint": "#a3a8b2",
  "--key": "#16181d", "--key-ink": WHITE, "--key-edge": "#16181d", "--accent": "#16181d",
  "--c-text": "#1c1d1f", "--c-cm": "#7f858f", "--c-str": "#0f7b4f", "--c-var": "#b5591c", "--c-kw": "#7c3aed", "--c-fn": "#2453c7", "--c-type": "#0e7490", "--c-punct": "#7f858f", "--c-ln": "#a9afb9",
  "--ix-line": HAIR, "--ix-line-2": HAIR, "--ix-dash": HAIR, "--ix-orange": "#3f5bb5", "--ix-raised": WHITE, "--ix-card": WHITE, "--ix-page": WHITE, "--ix-deep": WHITE,
  "--tone": "#16181d", "--tone-rgb": "22 24 29", "--dotc": "#d5d9e0",
} as CSSProperties;
