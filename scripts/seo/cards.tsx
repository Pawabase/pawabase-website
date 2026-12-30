/**
 * The share images as React: the headline in the middle over the site's dot field, with pieces of Pawabase rising from the
 * bottom edge. Rendered by og.mjs. Numbers and names are example data.
 */
import { renderToStaticMarkup } from "react-dom/server";

/** The panels a card can show: a name and up to three lines. */
const PANELS: Record<string, [string, [string, string][]]> = {
  database: ["Database", [["Ada Okafor", "₦42,500"], ["Tunde Bello", "₦18,000"], ["Zainab Musa", "₦7,200"]]],
  signin: ["Sign-in", [["Google", "On"], ["GitHub", "On"], ["Passkeys", "On"]]],
  storage: ["Storage", [["menu.pdf", "1.4 MB"], ["cake.jpg", "212 KB"], ["receipt.pdf", "48 KB"]]],
  realtime: ["Realtime", [["Presence", "3 online"], ["Channels", "kitchen"], ["Order added", "now"]]],
  functions: ["Functions", [["send_receipt", "POST"], ["on a new row", "orders"], ["every Monday", "9:00"]]],
  policies: ["Access policies", [["Read orders", "Owner"], ["Refund", "Admins"], ["Delete", "Nobody"]]],
  api: ["Data API", [["GET /rest/v1/orders", "200"], ["POST /rest/v1/orders", "201"], ["PATCH /rest/v1/orders", "200"]]],
  keys: ["API keys", [["Publishable", "Web and mobile"], ["Secret", "Server only"], ["Rate limit", "Per minute"]]],
  mail: ["Mail", [["Confirm your email", "Sent"], ["Reset password", "Sent"], ["Your receipt", "Sent"]]],
  queues: ["Queues", [["send_receipt", "Done"], ["resize_photo", "Running"], ["nightly_report", "Waiting"]]],
  webhooks: ["Webhooks", [["payment.success", "In"], ["order.created", "Out"], ["user.signed_up", "Out"]]],
  logs: ["Logs", [["/rest/v1/orders", "200"], ["/functions/v1/checkout", "500"], ["/auth/v1/token", "200"]]],
};

type Card = [title: string, quiet: string, panels: string];

/** Keyed by file name: public/og/<key>.png. "home" is also written to public/og.png, which every page without its own uses. */
export const CARDS: Record<string, Card> = {
  home: ["Build on a backend", "that is already complete", "storage database signin realtime"],
  pricing: ["Run it yourself for free.", "Or let us run it.", "storage database functions realtime"],
  database: ["A database with its", "API attached.", "policies database api storage"],
  "data-api": ["The API for your tables", "is already written.", "database api keys realtime"],
  storage: ["Files, from upload", "to thumbnail.", "database storage policies mail"],
  realtime: ["Live, without", "the hard part.", "database realtime policies signin"],
  authentication: ["Sign-in that is", "already finished.", "mail signin keys database"],
  policies: ["Rules you", "say once.", "database policies signin storage"],
  "api-security": ["Keys that only", "do their job.", "signin keys policies logs"],
  functions: ["Your own code,", "on your terms.", "database functions queues webhooks"],
  queues: ["Work that happens", "after the request.", "functions queues webhooks logs"],
  mail: ["Email people", "want to open.", "signin mail functions queues"],
  webhooks: ["On speaking terms", "with everything else.", "functions webhooks queues logs"],
  observability: ["Every request, in", "one calm place.", "database logs keys functions"],
  "open-source": ["Free to run,", "free to change.", "storage database functions signin"],
  company: ["We build the part", "nobody sees.", "signin database functions storage"],
  blog: ["Product updates and", "engineering notes.", "storage database functions realtime"],
};

/** Covers for the blog's posts, keyed by the post's folder. */
export const COVERS: Record<string, Card> = {
  "11-09-build-a-saas-backend-in-an-afternoon": ["A SaaS backend", "in one afternoon.", "storage database signin functions"],
  "11-11-pawabase-vs-supabase": ["Pawabase", "vs Supabase.", "storage database policies realtime"],
  "11-13-best-backend-as-a-service-platforms-2026": ["The 10 best backend", "platforms of 2026.", "storage database signin realtime"],
  "11-15-introducing-pawabase": ["Introducing", "Pawabase.", "storage database signin functions"],
  "11-16-call-ai-models-without-exposing-your-keys": ["Call any AI model.", "Keep your keys.", "database keys functions logs"],
  "11-24-what-is-a-baas": ["What is a BaaS?", "Backend as a service.", "signin database api storage"],
};

const CSS = (root: string) => `
@font-face { font-family: "Timeless Sans"; src: url("file://${root}/public/brand/fonts/TimelessSans.woff2"); font-weight: 300 800; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; background: #08090a; font-family: "Timeless Sans", system-ui, sans-serif; }
.card { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #08090a; color: #ededef; text-align: center; }
.dots { position: absolute; inset: 0; background: radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1.5px) 0 0 / 24px 24px; -webkit-mask: linear-gradient(#000 20%, transparent 75%); }
.logo { position: absolute; left: 50%; top: 56px; translate: -50%; height: 38px; }
h1 { position: absolute; top: 146px; width: 100%; font-size: 76px; font-weight: 450; line-height: 1.08; letter-spacing: -0.045em; }
h1 span { display: block; }
.panel { position: absolute; width: 340px; border: 1px solid #252a39; border-radius: 14px; background: #0e1119; text-align: left; }
.head { height: 44px; line-height: 44px; padding: 0 18px; font-size: 14px; border-bottom: 1px solid #202225; color: #8e939b; }
.row { display: flex; align-items: center; gap: 12px; height: 46px; padding: 0 18px; border-bottom: 1px solid #202225; font-size: 15px; }
.row i { width: 9px; height: 9px; border-radius: 3px; background: #8fa8e6; }
.row b { flex: 1; font-weight: 500; white-space: nowrap; }
.row em { font-style: normal; font-size: 13px; color: #8e939b; }
.fade { position: absolute; left: 0; right: 0; bottom: 0; height: 120px; background: linear-gradient(transparent, #08090a); }`;

/** Where the four stand: the two in the middle in front, the outer two lower, faint and running off the sides. */
const PLACES = [{ left: -90, top: 478, opacity: 0.45 }, { left: 232, top: 440 }, { left: 628, top: 440 }, { left: 950, top: 478, opacity: 0.45 }];

export function html([title, quiet, panels]: Card, root: string) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(root)}</style></head><body>${renderToStaticMarkup(
    <div className="card">
      <div className="dots" />
      <img className="logo" src={`file://${root}/public/brand/horizontal-white.svg`} alt="" />
      <h1>{title}<span>{quiet}</span></h1>
      {panels.split(" ").map((key, i) => (
        <div key={key} className="panel" style={PLACES[i]}>
          <div className="head">{PANELS[key][0]}</div>
          {PANELS[key][1].map(([name, note]) => <div key={name} className="row"><i /><b>{name}</b><em>{note}</em></div>)}
        </div>
      ))}
      <div className="fade" />
    </div>,
  )}</body></html>`;
}
