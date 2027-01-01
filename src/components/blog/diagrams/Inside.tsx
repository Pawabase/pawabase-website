import { useRef, useState } from "react";

import { Choice, Stage, along, box, ease, iso, mix, shape, stroke, write, type Faces, type Frame, type Iso } from "./stage";

/*
 * What stands in Lagos, seen from above: the one machine with a public address, the private network behind it, and the project servers
 * on it. Choose a project: requests go to its server, which lifts its lid to show what runs inside.
 */

const PROJECTS = [
  { id: "acme-shop", x: 5.3, y: 0.7, h: 1 }, { id: "clinic", x: 7.9, y: 0.7, h: 0.7 }, { id: "rides", x: 5.3, y: 3.4, h: 1.5 }, { id: "school", x: 7.9, y: 3.4, h: 0.85 },
];
const LAYERS = ["Your project's API", "Your functions", "Postgres"];

function drawInside({ ctx, w, h, t, dt, still, paint, small }: Frame, chosen: string, lids: Record<string, number>, hits: Record<string, [number, number]>) {
  const s = Math.min(w / (small ? 13.4 : 14.6), h / 11.6), at: Iso = iso(w * (small ? 0.4 : 0.37), h * 0.3, s), size = small ? 11 : 12.5;
  // ground lines
  for (let i = -4; i <= 11; i++) { stroke(ctx, [at(i, -2), at(i, 7)], paint.line(0.06), 1); if (i < 8 && i > -3) stroke(ctx, [at(-4, i), at(11, i)], paint.line(0.06), 1); }
  // the private network: a raised floor with a low wall
  box(ctx, at, 4.3, -0.3, 0, 6.1, 6.1, 0.16, { top: paint.blue.right, left: paint.blue.left, right: paint.blue.right }, paint.line(0.5));
  const gate: [number, number, number] = [3, 2.75, 0.5], one = PROJECTS.find((p) => p.id === chosen)!;
  // the road every request takes
  const way = (p: typeof one): [number, number, number][] => [[-3.6, 2.75, 0.02], [1.2, 2.75, 0.02], [4.3, 2.75, 0.18], [4.75, 2.75, 0.18], [4.75, p.y + 2.2, 0.18], [p.x + 0.9, p.y + 2.2, 0.18], [p.x + 0.9, p.y + 1.8, 0.18]];
  for (const p of PROJECTS) stroke(ctx, way(p).slice(3).map((q) => at(...q)), paint.line(0.25), 1, [2, 4]);
  stroke(ctx, [at(-3.6, 2.75), at(4.3, 2.75)], paint.line(0.3), 1, [2, 4]);
  stroke(ctx, way(one).map((q) => at(...q)), paint.accent, 1.4);

  const packet = (k: number, back: boolean) => { const [x, y, z] = along(way(one), back ? 1 - k : k), f = back ? paint.white : paint.lit; box(ctx, at, x - 0.17, y - 0.17, z, 0.34, 0.34, 0.24, f); };
  const ks = [0, 1, 2, 3].map((i) => ({ k: (t * 0.2 + i / 4) % 1, back: i % 2 === 1 }));
  // those before the edge are drawn first, so that it stands in front of them or behind them rightly
  const edgeAt = 0.5;
  for (const p of ks) if ((p.back ? 1 - p.k : p.k) < edgeAt * 0.9) packet(p.k, p.back);

  // the edge: the only block with a public address
  box(ctx, at, 1.6, 1.75, 0, 1.3, 2, 2.1, paint.white);
  for (let i = 0; i < 4; i++) stroke(ctx, [at(2.9, 2.05, 0.5 + i * 0.36), at(2.9, 3.45, 0.5 + i * 0.36)], "rgb(20 10 50 / 0.45)", 1.4);

  const labels: (() => void)[] = [], order = [...PROJECTS].sort((a, b) => a.x + a.y - b.x - b.y);
  for (const p of order) {
    const on = p.id === chosen, was = lids[p.id] ?? 0, k = (lids[p.id] = still ? (on ? 1 : 0) : mix(was, on ? 1 : 0, Math.min(1, dt * 5))), up = ease(k) * 0.95, tall = p.h;
    hits[p.id] = at(p.x + 0.9, p.y + 0.9, tall);
    const faces: Faces[] = on || k > 0.03 ? [paint.blue, paint.lit, paint.white] : [paint.blue, paint.blue, paint.blue];
    const each = tall / 3;
    shape(ctx, [at(p.x - 0.12, p.y - 0.12, 0.16), at(p.x + 1.92, p.y - 0.12, 0.16), at(p.x + 1.92, p.y + 1.92, 0.16), at(p.x - 0.12, p.y + 1.92, 0.16)], null, on ? paint.accent : paint.line(0.2));
    for (let i = 0; i < 3; i++) {
      const z = 0.16 + i * (each + up);
      if (i && k > 0.05) for (const [a, b] of [[0, 1.8], [1.8, 1.8], [1.8, 0]]) stroke(ctx, [at(p.x + a, p.y + b, z - up), at(p.x + a, p.y + b, z)], paint.line(0.5 * k), 1, [2, 3]);
      box(ctx, at, p.x, p.y, z, 1.8, 1.8, each, faces[i], paint.line(0.35));
      if (i === 0 && on) for (const r of [0.36, 0.62]) ring(at, p.x + 0.9, p.y + 0.9, z + each + 0.005, r);
      if (i === 1 && k > 0.3) for (let c = 0; c < 9; c++) { const beat = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 3 + c * 1.7); box(ctx, at, p.x + 0.24 + (c % 3) * 0.5, p.y + 0.24 + Math.floor(c / 3) * 0.5, z + each, 0.32, 0.32, 0.06 + 0.16 * beat * k, paint.blue); }
      if (k > 0.55) labels.push(() => {
        const [x, y] = at(p.x + 1.8, p.y, z + each * 0.5); ctx.globalAlpha = (k - 0.55) / 0.45;
        const words = LAYERS[2 - i], ex = Math.min(x + (small ? 12 : 26), w - words.length * size * 0.53 - 10);
        stroke(ctx, [[x + 2, y], [ex - 5, y]], paint.line(0.7), 1); ctx.font = `400 ${size}px "Timeless Sans", system-ui, sans-serif`;
        const wide = ctx.measureText(words).width; ctx.fillStyle = paint.page; ctx.beginPath(); ctx.roundRect(ex - 5, y - size * 0.95, wide + 10, size * 1.9, 5); ctx.fill(); ctx.strokeStyle = paint.line(0.35); ctx.stroke();
        write(ctx, words, ex, y + 1, { colour: paint.text, size }); ctx.globalAlpha = 1;
      });
    }
  }
  function ring(a: Iso, x: number, y: number, z: number, r: number) { ctx.beginPath(); for (let i = 0; i <= 30; i++) { const q = (i / 30) * Math.PI * 2, [u, v] = a(x + Math.cos(q) * r, y + Math.sin(q) * r, z); i ? ctx.lineTo(u, v) : ctx.moveTo(u, v); } ctx.strokeStyle = paint.line(0.6); ctx.lineWidth = 1; ctx.stroke(); }
  for (const p of ks) if ((p.back ? 1 - p.k : p.k) >= edgeAt * 0.9) packet(p.k, p.back);

  // names
  labels.forEach((d) => d());
  const [gx, gy] = at(gate[0] - 0.75, gate[1], 2.1);
  stroke(ctx, [[gx, gy], [gx, gy - 34]], paint.line(0.7), 1);
  write(ctx, "The edge", gx, gy - 58, { colour: paint.text, size, align: "center" }); write(ctx, small ? "one public address" : "the only public address", gx, gy - 43, { colour: paint.faint, size: small ? 10 : 11, align: "center" });
  const [nx, ny] = at(7.3, 5.8, 0); write(ctx, "Private network", nx - (small ? 40 : 0), ny + 30, { colour: paint.muted, size, align: "center" });
  const [ix, iy] = at(-3.6, 2.75); write(ctx, "Internet", Math.max(30, ix), iy + 22, { colour: paint.muted, size, align: "center" });
}

export function Inside() {
  const [id, setId] = useState("acme-shop"), lids = useRef<Record<string, number>>({}), hits = useRef<Record<string, [number, number]>>({});
  return (
    <Stage height={520} tall={400} still={1.3}
      label="Requests from the internet reach one machine, the edge, which has the only public address. It passes them over a private network to the project's own server, where the API, the functions and Postgres run."
      draw={(f) => drawInside(f, id, lids.current, hits.current)}
      onPick={(x, y) => { const [near] = Object.entries(hits.current).sort((a, b) => Math.hypot(a[1][0] - x, a[1][1] - y) - Math.hypot(b[1][0] - x, b[1][1] - y)); if (near && Math.hypot(near[1][0] - x, near[1][1] - y) < 90) setId(near[0]); }}
      controls={<Choice label="Open the server of" value={id} onChange={setId} options={PROJECTS.map((p) => ({ value: p.id, name: p.id }))} />}
      readout={<p className="dg-address"><span>https://</span>{id}<span>.ng-lagos-1.pawabase.cloud</span></p>}
      caption="Choose a project to see its requests find their way, and what runs on its server. The names are examples." />
  );
}
