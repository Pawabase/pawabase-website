/**
 * The pictures of the release notes on GitHub, as pages that images.mjs photographs: a cover for each release (1200 x 630, drawn at
 * twice the size) and one picture for each feature. They come from the same drawings as the changelog page.
 */
import { renderToStaticMarkup } from "react-dom/server";

import { Grain } from "../../src/components/dev/BentoArt";
import { ART_DARK } from "../../src/components/dev/artColours";
import { ART } from "../../src/components/releases/art";

export const COVER = [1200, 630], FEATURE = [1200, 600];
export type Given = { from?: string; to?: string };

const CSS = (root: string, [w, h]: number[]) => `
@font-face { font-family: "Timeless Sans"; src: url("file://${root}/public/brand/fonts/TimelessSans.woff2"); font-weight: 300 800; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: ${w}px; height: ${h}px; overflow: hidden; background: #08090a; font-family: "Timeless Sans", system-ui, sans-serif; color: #ededef; }
:root { ${Object.entries(ART_DARK).map(([k, v]) => `${k}: ${v}`).join("; ")}; --grain: 1; }
*, *::before { animation: none !important; }
.absolute { position: absolute; } .inset-0 { inset: 0; } .size-full { width: 100%; height: 100%; } .block { display: block; } .overflow-visible { overflow: visible; }
.card { position: relative; width: ${w}px; height: ${h}px; overflow: hidden; background: linear-gradient(180deg, #10131f, #0a0b10 70%, #08090a); }
.art { position: absolute; }
.cover .art { left: 470px; top: 44px; width: 750px; height: 542px; }
.art svg { overflow: visible; }
.veil { position: absolute; inset: 0 auto 0 0; width: 560px; background: linear-gradient(90deg, #0b0d14 55%, transparent); }
.feature .art { inset: 26px 90px; }
.logo { position: absolute; left: 60px; top: 60px; height: 32px; }
.words { position: absolute; left: 60px; bottom: 60px; width: 500px; }
.words b { display: block; font-size: 21px; font-weight: 450; color: #9aa1b2; letter-spacing: -0.01em; }
.words h1 { margin-top: 16px; font-weight: 450; line-height: 1.04; letter-spacing: -0.045em; text-wrap: balance; }`;

const page = (root: string, size: number[], body: string) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(root, size)}</style></head><body>${body}</body></html>`;

export function cover({ title, name, art, given }: { title: string; name: string; art: string; given: Given }, root: string) {
  const Art = ART[art];
  if (!Art) throw new Error(`There is no picture called "${art}". Pick one of: ${Object.keys(ART).join(", ")}`);
  return page(root, COVER, renderToStaticMarkup(
    <div className="card cover">
      <div className="art"><Art {...given} /></div>
      <div className="veil" />
      <Grain soft />
      <img className="logo" src={`file://${root}/public/brand/horizontal-white.svg`} alt="" />
      <div className="words"><b>{name}</b><h1 style={{ fontSize: title.length > 40 ? 50 : 60 }}>{title}</h1></div>
    </div>,
  ));
}

export function feature({ art, given }: { art: string; given: Given }, root: string) {
  const Art = ART[art];
  if (!Art) throw new Error(`There is no picture called "${art}". Pick one of: ${Object.keys(ART).join(", ")}`);
  return page(root, FEATURE, renderToStaticMarkup(<div className="card feature"><div className="art"><Art {...given} /></div><Grain soft /></div>));
}

/** Every picture on one sheet, to choose from and to check. */
export function sheet(root: string) {
  const all = Object.entries(ART), rows = Math.ceil(all.length / 4);
  return { size: [1600, rows * 300], html: page(root, [1600, rows * 300], renderToStaticMarkup(
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,400px)", gridAutoRows: 300 }}>
      {all.map(([k, Art]) => <div key={k} style={{ position: "relative", border: "1px solid #202225", padding: 14, overflow: "hidden" }}><Art from="2.5.0" to="2.6.0" /><span style={{ position: "absolute", left: 12, top: 8, fontSize: 14 }}>{k}</span></div>)}
    </div>,
  )) };
}
