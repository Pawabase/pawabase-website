/*
 * The dotted globe of the blog's pictures: which dots of an even spread over the sphere are land, and the outlines of two countries.
 * Made from Studio's world map (Natural Earth 50m, public domain, Equal Earth projection).
 *   node scripts/blog/globe.mjs <worldMap.json>
 */
import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const map = JSON.parse(readFileSync(process.argv[2], "utf8"));
const COUNT = 16000, ZOOM = 4, R = Math.PI / 180, M = Math.sqrt(3) / 2, [A1, A2, A3, A4] = [1.340264, -0.081106, 0.000893, 0.003796];
const flat = (lon, lat) => {
  const t = Math.asin(M * Math.sin(lat * R)), t2 = t * t, t6 = t2 ** 3;
  return [(lon * R * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2))), t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))];
};
const rings = (code) => map.shapes.find((s) => s.code === code).d.split("M").filter(Boolean).map((r) => r.replace("Z", "").split("L").map((p) => p.trim().split(" ").map(Number)));
const bounds = (code) => { const p = rings(code).flat(); return [Math.min(...p.map((a) => a[1])), Math.max(...p.map((a) => a[1])), Math.min(...p.map((a) => a[0])), Math.max(...p.map((a) => a[0]))]; };
// the map's scale and middle, from places whose edges are known: Nigeria's and Chile's north and south, and the widest line
const [ngTop, ngLow] = bounds("NG"), [, clLow] = bounds("CL");
const scale = (clLow - ngTop) / (flat(0, 13.87)[1] - flat(0, -55.9)[1]), midY = ngTop + scale * flat(0, 13.87)[1], midX = 500;
console.log({ scale, midY, nigeriaSouth: -(ngLow - midY) / scale, should: flat(0, 4.28)[1] });

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500"><rect width="1000" height="500" fill="#000"/>${map.shapes.map((s) => `<path d="${s.d}" fill="#fff"/>`).join("")}</svg>`;
const img = new Resvg(svg, { fitTo: { mode: "width", value: 1000 * ZOOM } }).render(), px = img.pixels;
let bits = "", land = 0;
for (let i = 0; i < COUNT; i += 4) {
  let n = 0;
  for (let k = 0; k < 4; k++) {
    const z = 1 - (2 * (i + k) + 1) / COUNT, lat = Math.asin(z) / R, lon = ((((i + k) * 180 * (3 - Math.sqrt(5))) % 360) + 540) % 360 - 180;
    const [x, y] = flat(lon, lat), u = Math.round((midX + x * scale) * ZOOM), v = Math.round((midY - y * scale) * ZOOM);
    const on = lat < -72 || (u >= 0 && v >= 0 && u < img.width && v < img.height && px[(v * img.width + u) * 4] > 127);
    if (on) { n |= 8 >> k; land++; }
  }
  bits += n.toString(16);
}
const back = ([x, y]) => {
  const want = (midY - y) / scale; let lo = -89, hi = 89;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; flat(0, m)[1] < want ? (lo = m) : (hi = m); }
  return [Math.round(((x - midX) / scale / flat(1, lo)[0]) * 100) / 100, Math.round(lo * 100) / 100];
};
const outline = (code) => back && rings(code).sort((a, b) => b.length - a.length)[0].map(back);
writeFileSync("src/components/blog/diagrams/globe.json", JSON.stringify({ count: COUNT, land: bits, nigeria: outline("NG"), ireland: outline("IE") }));
console.log(`${land} dots of ${COUNT} are land`, outline("IE").slice(0, 3));
