import { useRef, useState } from "react";

import data from "./globe.json";
import { Choice, Number, Stage, clamp, shape, stroke, write, type Frame, type Point } from "./stage";

/*
 * The world from above the Sahara: every land dot is in its real place. A customer in one Nigerian city asks two servers at once, one
 * in Dublin and one in Lagos, and the request flies there and back along the shortest way. Drag to turn it.
 */

const RAD = Math.PI / 180, EARTH = 6371, FIBRE = 200; // km of fibre light covers in a millisecond
type Place = { name: string; lat: number; lon: number };
const DUBLIN: Place = { name: "Dublin", lat: 53.35, lon: -6.26 }, LAGOS: Place = { name: "Lagos 1", lat: 6.45, lon: 3.39 };
const CITIES: Place[] = [{ name: "Lagos", lat: 6.52, lon: 3.38 }, { name: "Abuja", lat: 9.06, lon: 7.49 }, { name: "Kano", lat: 12, lon: 8.52 }, { name: "Port Harcourt", lat: 4.82, lon: 7.05 }];

type V = [number, number, number];
const vec = (lat: number, lon: number): V => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const angle = (a: V, b: V) => Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1));
const between = (a: V, b: V, k: number): V => { const o = angle(a, b) || 1e-6, s = Math.sin(o), p = Math.sin((1 - k) * o) / s, q = Math.sin(k * o) / s; return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q]; };
const of = (p: Place) => vec(p.lat, p.lon), km = (a: Place, b: Place) => angle(of(a), of(b)) * EARTH;
const ring = (points: number[][]) => points.map(([lon, lat]) => vec(lat, lon));

const DOTS: V[] = [];
for (let i = 0; i < data.count; i++) if (parseInt(data.land[i >> 2], 16) & (8 >> (i & 3))) { const z = 1 - (2 * i + 1) / data.count; DOTS.push(vec(Math.asin(z) / RAD, (i * 180 * (3 - Math.sqrt(5))) % 360)); }
const NIGERIA = ring(data.nigeria), IRELAND = ring(data.ireland);

/** Also draws the post's cover, where the words are beside it. */
export function drawGlobe({ ctx, w, h, t, paint, small }: Frame, turn: { lon: number; lat: number }, city: Place, cover = false) {
  const R = cover ? h * 0.66 : Math.min(w * 0.47, h * 0.66), cx = cover ? w * 0.56 : w * 0.5, cy = h * (cover ? 0.57 : 0.54), la = turn.lat * RAD, lo = turn.lon * RAD;
  const see = ([x, y, z]: V, up = 0): [number, number, number] => {
    const a = x * Math.cos(lo) - z * Math.sin(lo), b = x * Math.sin(lo) + z * Math.cos(lo), c = y * Math.cos(la) - b * Math.sin(la), d = y * Math.sin(la) + b * Math.cos(la), r = R * (1 + up);
    return [cx + a * r, cy - c * r, d];
  };
  // the ball and its lines
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fillStyle = paint.line(0.045); ctx.fill(); ctx.strokeStyle = paint.line(0.3); ctx.lineWidth = 1; ctx.stroke();
  for (let k = -60; k <= 60; k += 20) grid((s) => vec(k, s * 360));
  for (let k = 0; k < 360; k += 20) grid((s) => vec(s * 160 - 80, k));
  function grid(f: (s: number) => V) {
    ctx.beginPath(); let pen = false;
    for (let i = 0; i <= 60; i++) { const [x, y, d] = see(f(i / 60)); if (d > 0) { pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; } else pen = false; }
    ctx.strokeStyle = paint.line(0.09); ctx.lineWidth = 1; ctx.stroke();
  }
  // land, the far side showing faintly through
  const dot = clamp(R / 210, 0.8, 2.6);
  ctx.fillStyle = paint.accent;
  for (const p of DOTS) { const [x, y, d] = see(p); if (x < -4 || y < -4 || x > w + 4 || y > h + 4) continue; ctx.globalAlpha = d < 0 ? 0.05 : 0.16 + d * 0.42; const r = d < 0 ? dot * 0.7 : dot * (0.55 + d * 0.5); ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  ctx.globalAlpha = 1;
  // two countries, lifted off the ground
  const raise = (points: V[], f: { top: string; left: string; right: string }, up: number) => {
    if (see(points[0])[2] < 0.05) return;
    const low = points.map((p) => see(p).slice(0, 2) as Point), high = points.map((p) => see(p, up).slice(0, 2) as Point);
    for (let i = 0; i < low.length; i++) { const j = (i + 1) % low.length; shape(ctx, [low[i], low[j], [high[j][0], high[j][1]], high[i]], low[j][0] < low[i][0] ? f.left : f.right, low[j][0] < low[i][0] ? f.left : f.right, 0.5); }
    shape(ctx, high, f.top, paint.line(0.5), 0.8);
  };
  const up = 0.022;
  raise(IRELAND, paint.lit, up); raise(NIGERIA, paint.white, up);

  // a request there and back
  const from = of(city), cycle = 3.4, k = (t % cycle) / cycle;
  const fly = (to: Place, lift: number, speed: number, colour: string, width: number) => {
    const b = of(to), path: [number, number, number][] = [];
    for (let i = 0; i <= 64; i++) path.push(see(between(from, b, i / 64), up + Math.sin((i / 64) * Math.PI) * lift));
    const seen = path.filter((p) => p[2] > -0.1); if (seen.length < 2) return;
    stroke(ctx, seen.map((p) => [p[0], p[1]]), paint.line(0.42), 1.2, [2, 5]);
    const trip = (k * speed) % 1, out = trip < 0.5, head = out ? trip * 2 : 2 - trip * 2, tail = out ? Math.max(0, head - 0.16) : Math.min(1, head + 0.16);
    const part = path.slice(Math.floor(Math.min(head, tail) * 64), Math.ceil(Math.max(head, tail) * 64) + 1);
    if (part.length > 1) stroke(ctx, part.map((p) => [p[0], p[1]]), colour, width);
    const tip = path[Math.round(head * 64)]; ctx.beginPath(); ctx.arc(tip[0], tip[1], width * 1.25, 0, 7); ctx.fillStyle = colour; ctx.fill();
  };
  const near = km(city, LAGOS) > 60;
  fly(DUBLIN, 0.2, 1, paint.text, cover ? 4 : 2.6);
  if (near) fly(LAGOS, 0.05, 8, paint.accent, 2.2);

  const pin = (p: Place, words: string, dx: number, dy: number, solid: boolean, right = false) => {
    const [x, y, d] = see(of(p), up); if (d < 0.05) return;
    const size = cover ? 24 : small ? 12 : 13;
    ctx.beginPath(); ctx.arc(x, y, cover ? 7 : 4, 0, 7); ctx.fillStyle = solid ? "#1b1036" : paint.page; ctx.fill(); ctx.strokeStyle = solid ? "#1b1036" : paint.text; ctx.lineWidth = 1.5; ctx.stroke();
    stroke(ctx, [[x, y], [x + dx, y + dy]], paint.line(0.7), 1);
    ctx.font = `400 ${size}px "Timeless Sans", system-ui, sans-serif`;
    const wide = ctx.measureText(words).width + 16, lx = right ? x + dx - wide : x + dx, ly = y + dy;
    ctx.fillStyle = paint.page; ctx.strokeStyle = paint.line(0.35); ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(lx, ly - size, wide, size * 2, 6); ctx.fill(); ctx.stroke();
    write(ctx, words, lx + 8, ly + 1, { colour: paint.text, size });
  };
  const q = cover ? 1.9 : small ? 0.62 : 1;
  pin(DUBLIN, "Ireland", -46 * q, -34 * q, false, true);
  pin(LAGOS, "Lagos 1", -62 * q, 46 * q, true, true);
  if (near && !cover) pin(city, `Customer in ${city.name}`, 40 * q, 44 * q + (small ? 24 : 0), true);
}

const ms = (d: number) => { const n = (d * 2) / FIBRE; return n < 1 ? "under 1 ms" : `${Math.round(n)} ms`; };
const far = (d: number) => (d < 60 ? "same city" : `${(Math.round(d / 10) * 10).toLocaleString("en")} km`);

export function Globe() {
  const [name, setName] = useState("Abuja"), turn = useRef({ lon: 2, lat: 27, push: 0 }), city = CITIES.find((c) => c.name === name) ?? CITIES[1];
  return (
    <Stage height={500} tall={380} still={0.9}
      label={`A globe seen from above the Sahara. A request from ${city.name} travels ${far(km(city, DUBLIN))} to Dublin in Ireland, and ${far(km(city, LAGOS))} to our servers in Lagos.`}
      draw={(f) => { const u = turn.current; u.lon -= u.push * f.dt * 12; u.push *= 0.95; drawGlobe(f, { lon: u.lon + (f.still ? 0 : Math.sin(f.t * 0.22) * 5), lat: u.lat }, city); }}
      onDrag={(dx, dy) => { const u = turn.current; u.lon -= dx * 0.22; u.push = clamp(dx, -12, 12) * 0.25; u.lat = clamp(u.lat + dy * 0.22, -60, 70); }}
      controls={<Choice label="A customer in" value={name} onChange={setName} options={CITIES.map((c) => ({ value: c.name, name: c.name }))} />}
      readout={<dl><Number name="To Ireland">{far(km(city, DUBLIN))}</Number><Number name="There and back, at best">{ms(km(city, DUBLIN))}</Number><Number name="To Lagos 1">{far(km(city, LAGOS))}</Number><Number name="There and back, at best">{ms(km(city, LAGOS))}</Number></dl>}
      caption="Drag to turn the globe. The times are what light in a straight fibre would need: the floor, not a measurement. Real cables are longer." />
  );
}
