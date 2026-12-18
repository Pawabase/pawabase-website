import type { CSSProperties } from "react";

/* The site's two themes: every colour on the page is one of these variables. */

export const U = 48.333;

/** The page's colours (attio.com's light greys). `--tone` is the colour every faint fill and hairline is mixed from. */
export const LIGHT = {
  "--u": `${U}px`, "--page": "#ffffff", "--ink": "#1c1d1f", "--text": "#1c1d1f", "--soft": "#6f737a", "--faint": "#9aa0a8",
  "--line": "#e4e7ec", "--line-soft": "#eef0f3", "--dash": "#dde1e6",
  "--key": "#202124", "--key-ink": "#ffffff", "--key-edge": "#202124", "--panel": "#ffffff", "--panel-2": "#f7f8fa",
  "--edge": "#e4e7ec", "--cell": "#eff1f4", "--joint": "#9aa0a8", "--accent": "#202124",
  "--sunk": "#fafafb", "--hero-a": "#e9effd", "--hero-b": "#f4f6fb", "--hero-c": "#f4f4f5", "--stage-a": "#f5f6f8", "--stage-b": "#f0f1f4", "--tab": "#ffffff", "--tab-on": "#f7f8fa", "--dotc": "#d9dde3",
  "--c-text": "#1c1d1f", "--c-cm": "#8a9099", "--c-str": "#0f7b4f", "--c-var": "#b5591c", "--c-kw": "#7c3aed", "--c-fn": "#2453c7", "--c-type": "#0e7490", "--c-punct": "#8a9099", "--c-ln": "#b4bac4",
  "--ix-text": "var(--ink)", "--ix-muted": "var(--soft)", "--ix-faint": "var(--faint)", "--ix-line": "var(--line)", "--ix-line-2": "var(--line)", "--ix-dash": "var(--dash)",
  "--ix-orange": "#3b5bc8", "--ix-mono": "'JetBrains Mono', ui-monospace, monospace", "--ix-gutter": "24px", "--ix-raised": "var(--panel-2)", "--ix-card": "var(--panel)", "--ix-page": "var(--page)", "--ix-deep": "var(--sunk)",
  "--tone": "#1c1d1f", "--tone-rgb": "28 29 31", "--glow-1": "#eef1f8", "--glow-2": "#3a4f8f", "--glow-3": "#1f3270", "--drop": "rgb(16 24 40 / 0.1)", "--node-a": "#ffffff", "--node-b": "#f3f4f6",
} as CSSProperties;
/** Dark: near-black greys, the same shapes. */
export const DARK = {
  ...LIGHT,
  "--page": "#0b0c0e", "--ink": "#ededef", "--text": "#ededef", "--soft": "#8e939b", "--faint": "#5d626a",
  "--line": "#1f2226", "--line-soft": "#17191c", "--dash": "#24272b",
  "--key": "#ededef", "--key-ink": "#0b0c0e", "--key-edge": "#ededef", "--panel": "#121316", "--panel-2": "#15171a",
  "--edge": "#26292e", "--cell": "#16181b", "--joint": "#5d626a", "--accent": "#ededef",
  "--sunk": "#0e0f11", "--hero-a": "#131a2e", "--hero-b": "#0f1116", "--hero-c": "#121316", "--stage-a": "#111215", "--stage-b": "#0d0e10", "--tab": "#0b0c0e", "--tab-on": "#111215", "--dotc": "#2a2d33",
  "--c-text": "#e6e6e8", "--c-cm": "#6b7079", "--c-str": "#8fd4a8", "--c-var": "#f0b37a", "--c-kw": "#c4a1ff", "--c-fn": "#8fb2ff", "--c-type": "#6fd3e0", "--c-punct": "#80858d", "--c-ln": "#4a4e55",
  "--tone": "#ffffff", "--tone-rgb": "255 255 255", "--glow-1": "#0b0c0e", "--glow-2": "#1a2547", "--glow-3": "#24357a", "--drop": "rgb(0 0 0 / 0.6)", "--node-a": "#16181b", "--node-b": "#0f1012",
} as CSSProperties;
