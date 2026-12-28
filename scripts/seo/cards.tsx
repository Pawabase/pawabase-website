/** The share images as React: each page's headline beside its own picture, in the site's dark look. Rendered by og.mjs. */
import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { ArtCore, ArtMany, ArtTwo } from "../../src/components/dev/Art";
import { ArtData, ArtFiles, ArtLive, ArtWork } from "../../src/components/dev/BentoArt";
import { ArtFound, ArtLayers, ArtTries, ArtVersions } from "../../src/components/dev/OutcomeArt";
import { ArtHooks, ArtKeys, ArtPost, ArtRules, ArtSignIn } from "../../src/components/dev/SeoArt";
import { DARK } from "../../src/components/dev/theme";

type Card = [label: string, title: string, quiet: string, art: ComponentType];

/** Keyed by file name: public/og/<key>.png. "home" is also written to public/og.png, which every page without its own uses. */
export const CARDS: Record<string, Card> = {
  home: ["Open source backend", "Your entire application stack,", "ready to ship.", ArtLayers],
  pricing: ["Pricing", "Run it yourself for free.", "Or let us run it.", ArtMany],
  database: ["Database", "A database with its", "API attached.", ArtData],
  "data-api": ["Data API", "The API for your tables", "is already written.", ArtData],
  storage: ["Storage", "Files, from upload", "to thumbnail.", ArtFiles],
  realtime: ["Realtime", "Live, without", "the hard part.", ArtLive],
  authentication: ["Authentication", "Sign-in that is", "already finished.", ArtSignIn],
  policies: ["Access policies", "Rules you", "say once.", ArtRules],
  "api-security": ["API security", "Keys that only", "do their job.", ArtKeys],
  functions: ["Functions", "Your own code,", "on your terms.", ArtWork],
  queues: ["Queues", "Work that happens", "after the request.", ArtTries],
  mail: ["Mail", "Email people", "want to open.", ArtPost],
  webhooks: ["Webhooks", "On speaking terms", "with everything else.", ArtHooks],
  observability: ["Observability", "Every request, in", "one calm place.", ArtFound],
  "open-source": ["Open source", "Free to run,", "free to change.", ArtTwo],
  company: ["About", "We build the part", "nobody sees.", ArtCore],
  blog: ["Blog", "Product updates and", "engineering notes.", ArtVersions],
};

/** Covers for the blog's posts, keyed by the post's folder. */
export const COVERS: Record<string, Card> = {
  "11-09-build-a-saas-backend-in-an-afternoon": ["Guide", "A SaaS backend", "in one afternoon.", ArtLayers],
  "11-11-pawabase-vs-supabase": ["Comparison", "Pawabase", "vs Supabase.", ArtRules],
  "11-13-best-backend-as-a-service-platforms-2026": ["Comparison", "The 10 best backend", "platforms of 2026.", ArtMany],
  "11-15-introducing-pawabase": ["Announcement", "Introducing", "Pawabase.", ArtTwo],
  "11-16-call-ai-models-without-exposing-your-keys": ["AI", "Call any AI model.", "Keep your keys.", ArtKeys],
  "11-24-what-is-a-baas": ["Guide", "What is a BaaS?", "Backend as a service.", ArtData],
};

const CSS = (root: string) => `
@font-face { font-family: "Timeless Sans"; src: url("file://${root}/public/brand/fonts/TimelessSans.woff2"); font-weight: 300 800; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; background: #08090a; font-family: "Timeless Sans", system-ui, sans-serif; }
.card { position: relative; width: 1200px; height: 630px; background: #08090a; color: #ededef; }
.rail { position: absolute; background: #202225; }
.copy { position: absolute; left: 80px; top: 64px; bottom: 64px; width: 530px; display: flex; flex-direction: column; justify-content: space-between; }
.copy img { width: 190px; height: auto; align-self: flex-start; }
.label { font-size: 21px; color: #8fb2ff; margin-bottom: 20px; }
h1 { font-size: 43px; line-height: 1.12; font-weight: 400; letter-spacing: -0.03em; }
h1 span { display: block; color: #8e939b; }
.url { font: 17px ui-monospace, Menlo, monospace; color: #6a6f77; }
.stage { position: absolute; left: 620px; top: 48px; right: 48px; bottom: 48px; overflow: hidden; border: 1px solid #252a39; border-radius: 16px; background: var(--art); }
.stage > svg { display: block; width: 100%; height: 100%; }
/* a picture that slices to fill already brings its own ground */
.pad { padding: 24px; }`;

export function html([label, title, quiet, Art]: Card, root: string) {
  const fill = Art === ArtMany || Art === ArtTwo || Art === ArtCore;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(root)}</style></head><body>${renderToStaticMarkup(
    <div className="card" style={DARK}>
      <i className="rail" style={{ left: 32, top: 0, bottom: 0, width: 1 }} />
      <div className="copy">
        <img src={`file://${root}/public/brand/horizontal-white.svg`} alt="" />
        <div><p className="label">{label}</p><h1>{title}<span>{quiet}</span></h1></div>
        <p className="url">pawabase.com</p>
      </div>
      <div className={`stage ${fill ? "" : "pad"}`}><Art /></div>
    </div>,
  )}</body></html>`;
}
