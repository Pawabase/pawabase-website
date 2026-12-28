/**
 * The blog's diagrams, drawn as SVG in the site's language (blue on near-black, dashed rails, Plus Jakarta Sans) and rendered to PNG with the real font so the image pipeline can optimise them. Each picture is written
 * as <name>.svg (to edit) and <name>.png (what the post uses) into the post's own assets folder.
 *
 *   node scripts/blog/art.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { C, FAMILY, esc, measure, png } from "../seo/lib.mjs";
import { CONTENT } from "./collect.mjs";

const ORANGE = "#8fb2ff";
const SUN = "#c9d8ff";
const INK = "#08090a";
const IVORY = "#fcf8f5";
const MUTED = "rgba(252,248,245,0.6)";
const FAINT = "rgba(252,248,245,0.38)";
const LINE = "rgba(252,248,245,0.1)";

/** A tiny seeded generator, so every picture comes out the same each run. */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const t = (x, y, value, { size = 20, weight = 500, fill = IVORY, anchor = "start", spacing = 0, mono = false, op } = {}) =>
  `<text x="${x}" y="${y}" font-family="${mono ? "JetBrains Mono, Menlo, monospace" : FAMILY}" font-weight="${weight}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${spacing}"${op ? ` opacity="${op}"` : ""}>${esc(value)}</text>`;

const frame = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#fff" fill-opacity=".05"/></pattern>
    <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset=".08" stop-color="#ffffff"/><stop offset=".6" stop-color="#d8d6d3"/><stop offset="1" stop-color="#8e8b87"/></linearGradient>
    <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SUN}"/><stop offset=".45" stop-color="#a5c0ff"/><stop offset="1" stop-color="${ORANGE}"/></linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="${INK}"/>
  <rect width="${w}" height="${h}" fill="url(#dots)"/>
  ${inner}
</svg>`;

// ── brand marks ───────────────────────────────────────────────────────────

/**
 * A brand's mark from Simple Icons (CC0, the package the site already uses for brand logos), drawn at ``size`` px with its top-left
 * at (x, y). Returns its 24x24 path, scaled, in ``color`` (the brand's own colour by default).
 */
const ICONS = new URL("../../node_modules/@icons-pack/react-simple-icons/icons/", import.meta.url);
function mark(name, x, y, size, color) {
  const src = readFileSync(new URL(`Si${name}.mjs`, ICONS), "utf8");
  const d = src.match(/\bd: "([^"]+)"/)[1];
  const brand = src.match(/defaultColor = "([^"]+)"/)[1];
  // a brand whose own colour is near-black (Anthropic, X…) would vanish on the dark ground: draw it in ivory
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(brand.slice(i, i + 2), 16) / 255);
  const dark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.25;
  return `<path transform="translate(${x} ${y}) scale(${size / 24})" d="${d}" fill="${color ?? (dark ? IVORY : brand)}"/>`;
}

/** Pawabase's own mark (public/brand/mark.svg), at ``size`` px. Its gradients get an id of their own each time. */
let markCount = 0;
function pawabaseMark(x, y, size) {
  const n = markCount++;
  const inner = readFileSync(new URL("../../public/brand/mark.svg", import.meta.url), "utf8")
    .replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title>.*?<\/title>/, "")
    .replace(/pb-(upper|lower|vivid)/g, `pb-$1-${n}`);
  return `<g transform="translate(${x} ${y}) scale(${size / 256})">${inner}</g>`;
}

/** A platform's logo inside a rounded tile; a name tile when there's no mark to draw. */
function logoTile(x, y, w, h, [name, icon], { hot = false, label = true } = {}) {
  const box = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.round(w * 0.16)}" fill="${hot ? "rgba(143,178,255,.1)" : "#121214"}" stroke="${hot ? "rgba(143,178,255,.6)" : "rgba(252,248,245,.12)"}"/>`;
  const size = Math.round(Math.min(w, h) * (label ? 0.42 : 0.5));
  const cx = x + w / 2;
  const top = y + (label ? h * 0.2 : (h - size) / 2);
  let art;
  if (icon === "pawabase") art = pawabaseMark(cx - size / 2, top, size);
  else if (icon) art = mark(icon, cx - size / 2, top, size);
  else art = t(cx, y + h * (label ? 0.48 : 0.56), name.split(" ")[0], { size: Math.round(w * 0.16), weight: 700, fill: IVORY, anchor: "middle" });
  const caption = label && icon ? t(cx, y + h - h * 0.13, name, { size: Math.round(w * 0.105), weight: 600, fill: MUTED, anchor: "middle" }) : label && !icon ? t(cx, y + h - h * 0.13, name.includes(" ") ? name.split(" ").slice(1).join(" ") : "", { size: Math.round(w * 0.105), weight: 600, fill: MUTED, anchor: "middle" }) : "";
  return box + art + caption;
}

// ── the pictures ──────────────────────────────────────────────────────────

/** The frameworks Pawabase has setup guides for, as a strip of their marks. */
function frameworks() {
  const W = 1600;
  const H = 520;
  const list = [["React", "React"], ["Next.js", "Nextdotjs"], ["Vue", "Vuedotjs"], ["Svelte", "Svelte"], ["Angular", "Angular"], ["Astro", "Astro"], ["Flutter", "Flutter"], ["Swift", "Swift"], ["Android", "Android"], ["Python", "Python"], ["FastAPI", "Fastapi"], ["Node.js", "Nodedotjs"]];
  const tiles = list.map(([label, icon], i) => {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const x = 130 + col * 230;
    const y = 160 + row * 170;
    let art;
    try {
      art = mark(icon, x + 70, y + 22, 58, IVORY);
    } catch {
      art = t(x + 99, y + 64, label[0], { size: 40, weight: 700, anchor: "middle" });
    }
    return `<rect x="${x}" y="${y}" width="198" height="146" rx="22" fill="#121214" stroke="rgba(252,248,245,.12)"/>${art}${t(x + 99, y + 118, label, { size: 19, weight: 600, fill: MUTED, anchor: "middle" })}`;
  }).join("");
  return frame(W, H, `${t(130, 92, "WORKS WITH YOUR STACK", { size: 16, weight: 700, fill: ORANGE, spacing: 3 })}
  ${t(130, 128, "Typed SDKs for TypeScript and Python, and setup guides for the frameworks you already use.", { size: 23, fill: MUTED })}
  ${tiles}`);
}

/** A labelled node: a rounded tile with a mono label and a line. */
const tile = (x, y, w, h, label, sub, { hot = false } = {}) => `<g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${hot ? "rgba(143,178,255,.1)" : "#121214"}" stroke="${hot ? "rgba(143,178,255,.55)" : "rgba(252,248,245,.12)"}"/>
  ${t(x + 22, y + 38, label, { size: 21, weight: 600, fill: IVORY })}
  ${sub ? t(x + 22, y + 66, sub, { size: 15, fill: MUTED }) : ""}
</g>`;

function oneSystem() {
  const W = 1600;
  const H = 1000;
  const cx = 800;
  const cy = 520;
  const parts = [
    ["Data API", "REST for every table"], ["Auth", "Passkeys, SSO, MFA, orgs"], ["Policies", "One rule, everywhere"],
    ["Storage", "Files, links, transforms"], ["Realtime", "Channels, presence, live"], ["Flows", "Visual workflows"],
    ["AI & agents", "Gateway, agents, vectors"], ["Mail", "Templates and delivery"], ["Observability", "Requests, traces, alarms"],
    ["MCP", "Your backend, for AI tools"],
  ];
  const R = 360;
  const tw = 250;
  const th = 86;
  const nodes = parts.map(([label, sub], i) => {
    const a = -Math.PI / 2 + (i / parts.length) * Math.PI * 2;
    const x = cx + Math.cos(a) * (R + 120) - tw / 2;
    const y = cy + Math.sin(a) * R - th / 2;
    const lx = cx + Math.cos(a) * 170;
    const ly = cy + Math.sin(a) * 170;
    return `<line x1="${lx.toFixed(0)}" y1="${ly.toFixed(0)}" x2="${(x + tw / 2).toFixed(0)}" y2="${(y + th / 2).toFixed(0)}" stroke="rgba(143,178,255,.35)" stroke-dasharray="4 6"/>${tile(x, y, tw, th, label, sub)}`;
  });
  return frame(W, H, `${t(80, 70, "ONE SYSTEM", { size: 16, weight: 700, fill: ORANGE, spacing: 3 })}
  ${t(80, 108, "Every part shares one database, one set of users and one set of rules.", { size: 24, fill: MUTED })}
  ${nodes.join("\n  ")}
  <rect x="${cx - 128}" y="${cy - 34}" width="256" height="68" rx="34" fill="#121214" stroke="rgba(143,178,255,.6)"/>
  ${t(cx, cy + 9, "Postgres + your data", { size: 22, weight: 700, anchor: "middle" })}`);
}

function stitchedVsOne() {
  const W = 1600;
  const H = 820;
  const left = [["Database", "hosted Postgres"], ["Auth", "another vendor"], ["File storage", "a bucket + glue"], ["Email", "an ESP + templates"], ["Jobs & cron", "a queue service"], ["Workflows", "an automation tool"], ["AI calls", "keys in your code"], ["Logs", "a log vendor"]];
  const tiles = left.map(([a, b], i) => tile(80 + (i % 2) * 330, 170 + Math.floor(i / 2) * 140, 310, 112, a, b)).join("");
  const wires = Array.from({ length: 14 }, (_, i) => {
    const r = seeded(i + 5);
    const x1 = 100 + r() * 620;
    const y1 = 180 + r() * 520;
    const x2 = 100 + r() * 620;
    const y2 = 180 + r() * 520;
    return `<path d="M${x1.toFixed(0)} ${y1.toFixed(0)} C ${(x1 + 140).toFixed(0)} ${y1.toFixed(0)}, ${(x2 - 140).toFixed(0)} ${y2.toFixed(0)}, ${x2.toFixed(0)} ${y2.toFixed(0)}" fill="none" stroke="rgba(252,248,245,.12)" stroke-dasharray="3 6"/>`;
  }).join("");
  return frame(W, H, `${t(80, 80, "STITCHED", { size: 16, weight: 700, fill: FAINT, spacing: 3 })}
  ${t(80, 118, "Eight services, eight bills, eight sets of users and keys.", { size: 22, fill: MUTED })}
  ${wires}${tiles}
  <line x1="800" y1="60" x2="800" y2="${H - 60}" stroke="${LINE}" stroke-dasharray="3 8"/>
  ${t(870, 80, "ONE SYSTEM", { size: 16, weight: 700, fill: ORANGE, spacing: 3 })}
  ${t(870, 118, "One project, one bill, one set of users and rules.", { size: 22, fill: MUTED })}
  <rect x="1035" y="436" width="300" height="70" rx="35" fill="#121214" stroke="rgba(143,178,255,.6)"/>
  ${t(1185, 480, "Pawabase", { size: 30, weight: 700, anchor: "middle" })}`);
}

/** Where the work lives: built in, or code you write and run. */
function whereTheWorkLives() {
  const W = 1600;
  const H = 1060;
  const rows = [
    ["Tables and a REST API", "built", "built"],
    ["Access rules", "built", "sql"],
    ["Organizations for your users", "built", "code"],
    ["Visual workflows", "built", "code"],
    ["Transactional email templates", "built", "code"],
    ["AI model gateway and agents", "built", "code"],
    ["Request logs and traces in one place", "built", "built"],
    ["Environments with a reviewed promote", "built", "built"],
  ];
  const label = { built: "Built in", sql: "SQL per table", code: "Your code" };
  const col = (x, kind) => {
    const hot = kind === "built";
    return `<rect x="${x}" y="-26" width="330" height="44" rx="22" fill="${hot ? "rgba(143,178,255,.12)" : "rgba(252,248,245,.04)"}" stroke="${hot ? "rgba(143,178,255,.5)" : "rgba(252,248,245,.12)"}"/>
      ${t(x + 165, 4, label[kind], { size: 19, weight: 600, fill: hot ? "#ffb27a" : MUTED, anchor: "middle" })}`;
  };
  const body = rows.map(([name, a, b], i) => `<g transform="translate(0 ${250 + i * 92})">
    <line x1="100" y1="-50" x2="${W - 100}" y2="-50" stroke="${LINE}"/>
    ${t(110, 8, name, { size: 25, weight: 500 })}
    ${col(780, a)}${col(1160, b)}
  </g>`).join("\n  ");
  return frame(W, H, `${t(110, 90, "WHERE THE WORK LIVES", { size: 16, weight: 700, fill: ORANGE, spacing: 3 })}
  ${t(110, 132, "What a typical SaaS needs, and who carries it.", { size: 24, fill: MUTED })}
  ${pawabaseMark(862, 154, 34)}${t(960, 180, "Pawabase", { size: 26, weight: 700, anchor: "middle" })}
  ${mark("Supabase", 1240, 156, 30)}${t(1340, 180, "Supabase", { size: 26, weight: 700, fill: MUTED, anchor: "middle" })}
  ${body}`);
}

/** An afternoon's plan: five steps on a timeline. */
function afternoon() {
  const W = 1600;
  const H = 640;
  const steps = [["1:00", "Tables", "Model the data"], ["1:40", "Policies", "Who may do what"], ["2:20", "Auth", "Sign-in and orgs"], ["3:10", "Flows", "Invites, email, jobs"], ["4:00", "Ship", "Promote to production"]];
  const x0 = 160;
  const gap = (W - 320) / (steps.length - 1);
  const body = steps.map(([time, name, sub], i) => {
    const x = x0 + i * gap;
    return `<circle cx="${x}" cy="330" r="${i === steps.length - 1 ? 18 : 12}" fill="${i === steps.length - 1 ? ORANGE : "#121214"}" stroke="${ORANGE}" stroke-width="2"/>
    ${t(x, 270, time, { size: 20, weight: 700, fill: ORANGE, anchor: "middle", mono: true })}
    ${t(x, 400, name, { size: 30, weight: 700, anchor: "middle" })}
    ${t(x, 438, sub, { size: 20, fill: MUTED, anchor: "middle" })}`;
  }).join("\n  ");
  return frame(W, H, `${t(160, 110, "ONE AFTERNOON", { size: 16, weight: 700, fill: ORANGE, spacing: 3 })}
  ${t(160, 150, "From an empty project to a backend in production.", { size: 24, fill: MUTED })}
  <line x1="${x0}" y1="330" x2="${W - 160}" y2="330" stroke="rgba(143,178,255,.45)" stroke-dasharray="4 8" stroke-width="2"/>
  ${body}`);
}

/** A policy written once, used by tables, files, channels, flows and routes. */
function oneRule() {
  const W = 1600;
  const H = 760;
  const uses = ["Tables", "Files", "Channels", "Flows", "Routes"];
  const body = uses.map((u, i) => {
    const y = 140 + i * 110;
    return `<path d="M 700 380 C 860 380, 900 ${y + 40}, 1060 ${y + 40}" fill="none" stroke="rgba(143,178,255,.45)" stroke-dasharray="4 6" stroke-width="2"/>
    ${tile(1060, y, 380, 80, u, i === 0 ? "read, write, delete" : i === 1 ? "download, upload" : i === 2 ? "subscribe, publish" : i === 3 ? "who may run it" : "who may call it")}`;
  }).join("\n  ");
  return frame(W, H, `${t(120, 100, "ONE RULE", { size: 16, weight: 700, fill: ORANGE, spacing: 3 })}
  ${t(120, 140, "Write a policy once. Every part that accepts one enforces it.", { size: 24, fill: MUTED })}
  <rect x="120" y="270" width="580" height="220" rx="20" fill="#121214" stroke="rgba(143,178,255,.55)"/>
  ${t(150, 318, "team_member", { size: 24, weight: 700, fill: "#ffb27a", mono: true })}
  ${t(150, 368, "Signed in, and a member of the", { size: 24, fill: IVORY })}
  ${t(150, 404, "organization the row belongs to,", { size: 24, fill: IVORY })}
  ${t(150, 440, "as an owner, admin or member.", { size: 24, fill: IVORY })}
  ${body}`);
}

/** The AI providers a Pawabase environment can connect, for the gateway post. */
const PROVIDERS = [["OpenAI", null], ["Anthropic", "Anthropic"], ["Gemini", "Googlegemini"], ["Mistral", "Mistralai"], ["Groq", null], ["xAI", null]];

/** Keys in the browser, or keys behind the gateway. */
function keysDiagram() {
  const W = 1600;
  const H = 860;
  const box = (x, y, w, h, title, sub, hot = false) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${hot ? "rgba(143,178,255,.1)" : "#121214"}" stroke="${hot ? "rgba(143,178,255,.6)" : "rgba(252,248,245,.14)"}"/>
    ${t(x + 24, y + 42, title, { size: 23, weight: 700 })}${sub ? t(x + 24, y + 74, sub, { size: 17, fill: MUTED }) : ""}`;
  const arrow = (x1, x2, y, label) => `<line x1="${x1}" y1="${y}" x2="${x2 - 10}" y2="${y}" stroke="rgba(252,248,245,.35)" stroke-width="2" stroke-dasharray="5 7"/><path d="M ${x2 - 12} ${y - 7} L ${x2} ${y} L ${x2 - 12} ${y + 7}" fill="none" stroke="rgba(252,248,245,.5)" stroke-width="2"/>${label ? t((x1 + x2) / 2, y - 16, label, { size: 16, fill: FAINT, anchor: "middle", mono: true }) : ""}`;
  return frame(W, H, `${t(100, 92, "WITHOUT A GATEWAY", { size: 16, weight: 700, fill: FAINT, spacing: 3 })}
  ${t(100, 130, "The provider's key ships inside your app, to every visitor.", { size: 23, fill: MUTED })}
  ${box(100, 180, 360, 110, "Your app", "in the browser or on a phone")}
  ${arrow(460, 1120, 235, "sk-…  (your key, readable by anyone)")}
  ${box(1120, 180, 380, 110, "AI provider", "bills you for every call")}
  <line x1="100" y1="370" x2="1500" y2="370" stroke="${LINE}"/>
  ${t(100, 440, "WITH THE PAWABASE AI GATEWAY", { size: 16, weight: 700, fill: ORANGE, spacing: 3 })}
  ${t(100, 478, "Your app holds a publishable key. The provider's key never leaves the server.", { size: 23, fill: MUTED })}
  ${box(100, 540, 300, 110, "Your app", "publishable key only")}
  ${arrow(400, 560, 595, "")}
  <rect x="560" y="520" width="480" height="270" rx="22" fill="rgba(143,178,255,.08)" stroke="rgba(143,178,255,.6)"/>
  ${pawabaseMark(588, 548, 44)}${t(646, 580, "AI gateway", { size: 26, weight: 700 })}
  ${t(590, 640, "●  Provider keys stay here", { size: 19, fill: IVORY })}
  ${t(590, 682, "●  Your policy decides who may call", { size: 19, fill: IVORY })}
  ${t(590, 724, "●  Every call is recorded", { size: 19, fill: IVORY })}
  ${t(590, 766, "●  Swap providers without a deploy", { size: 19, fill: IVORY })}
  ${arrow(1040, 1180, 655, "")}
  ${PROVIDERS.map((p, i) => logoTile(1190 + (i % 3) * 104, 560 + Math.floor(i / 3) * 104, 90, 90, p, { label: false })).join("")}`);
}

// ── the posts' pictures ───────────────────────────────────────────────────

/** What a BaaS is: your apps on top, the building blocks you call in the middle, what is run for you underneath. */
function baasStack() {
  const W = 1600;
  const H = 860;
  const apps = [["Web app", "React, Vue, Next.js…"], ["Mobile app", "iOS, Android, Flutter"], ["AI agent", "tools over MCP or HTTP"], ["Your server", "any language"]];
  const blocks = [
    ["Database + API", "REST for every table"], ["Sign-in & users", "accounts, orgs, MFA"], ["Access rules", "who may do what"], ["File storage", "uploads, links"],
    ["Realtime", "live updates"], ["Logic & jobs", "flows, schedules"], ["Email", "templates, delivery"], ["Webhooks & events", "in and out"],
  ];
  const appTiles = apps.map(([a, b], i) => tile(120 + i * 345, 150, 325, 96, a, b)).join("");
  const blockTiles = blocks.map(([a, b], i) => tile(150 + (i % 4) * 335, 395 + Math.floor(i / 4) * 120, 315, 100, a, b, { hot: i === 2 })).join("");
  const arrows = apps.map((_, i) => `<line x1="${282 + i * 345}" y1="252" x2="${282 + i * 345}" y2="322" stroke="rgba(143,178,255,.45)" stroke-dasharray="4 6" stroke-width="2"/>`).join("");
  return frame(W, H, `${t(120, 92, "YOUR APPS", { size: 16, weight: 700, fill: FAINT, spacing: 3 })}
  ${appTiles}${arrows}
  <rect x="100" y="330" width="1400" height="320" rx="24" fill="none" stroke="rgba(143,178,255,.5)"/>
  ${t(130, 372, "THE BACKEND AS A SERVICE: YOU CALL IT", { size: 16, weight: 700, fill: ORANGE, spacing: 3 })}
  ${blockTiles}
  <rect x="100" y="690" width="1400" height="120" rx="24" fill="#121214" stroke="rgba(252,248,245,.12)"/>
  ${t(130, 736, "RUN FOR YOU", { size: 16, weight: 700, fill: FAINT, spacing: 3 })}
  ${t(130, 778, "Servers, scaling, backups, security patches, monitoring and uptime: the provider's job, not yours.", { size: 24, fill: MUTED })}`);
}

const POSTS = {
  "2026/11-24-what-is-a-baas": {
    "baas-stack": baasStack(),
  },
  "2026/11-16-call-ai-models-without-exposing-your-keys": {
    keys: keysDiagram(),
  },
  "2026/11-15-introducing-pawabase": {
    "one-system": oneSystem(),
    frameworks: frameworks(),
    "stitched-vs-one": stitchedVsOne(),
  },
  "2026/11-13-best-backend-as-a-service-platforms-2026": {
  },
  "2026/11-11-pawabase-vs-supabase": {
    "where-the-work-lives": whereTheWorkLives(),
    "one-rule": oneRule(),
  },
  "2026/11-09-build-a-saas-backend-in-an-afternoon": {
    afternoon: afternoon(),
  },
};

for (const [folder, pictures] of Object.entries(POSTS)) {
  const dir = join(CONTENT, folder, "assets");
  mkdirSync(dir, { recursive: true });
  for (const [name, svg] of Object.entries(pictures)) {
    writeFileSync(join(dir, `${name}.svg`), svg);
    writeFileSync(join(dir, `${name}.png`), png(svg));
  }
  console.log(`${folder}: ${Object.keys(pictures).join(", ")}`);
}
void measure;
