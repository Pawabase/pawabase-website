import { useRef, useState } from "react";

import { Choice, Number, Stage, box, clamp, iso, mix, shape, stroke, wire, write, type Faces, type Frame, type Iso } from "./stage";

/*
 * Why connections opened and downloads hung. The first packets of a connection are small and fit through the network's opening; the
 * ones that carry the file are as wide as the sender believes is allowed, and at 1,500 bytes they are 42 too wide.
 */

const LIMIT = 1458, STEP = 0.42, CROSS = 3; // a packet every STEP seconds, CROSS seconds on the way
/** Bytes as a width. The last few are drawn much larger than they are, or nobody would see 42 bytes in 1,500. */
const wide = (bytes: number) => (bytes < 300 ? 0.7 : 2.5 + (bytes - LIMIT) / 75);

function drawPackets({ ctx, w, h, t, paint, small }: Frame, size: number, born: number) {
  const s = Math.min(w / (small ? 12.6 : 14), h / 9.6), at: Iso = iso(w * (small ? 0.3 : 0.29), h * 0.24, s), age = Math.max(0, t - born), words = small ? 11 : 12.5;
  const fits = size <= LIMIT, mid = 2, start = -3.2, wallAt = 4, end = 7.6, limit = wide(LIMIT);
  // the lane
  shape(ctx, [at(start, mid - 1.8), at(end, mid - 1.8), at(end, mid + 1.8), at(start, mid + 1.8)], paint.line(0.05), paint.line(0.22));
  for (let x = start + 1; x < end; x++) stroke(ctx, [at(x, mid - 1.8), at(x, mid + 1.8)], paint.line(0.07), 1);
  for (const q of [-1, 1]) stroke(ctx, [at(start, mid + (q * limit) / 2), at(end, mid + (q * limit) / 2)], paint.line(0.35), 1, [2, 4]);

  const bad: Faces = { top: paint.bad, left: paint.bad, right: paint.bad };
  const sent = Math.floor(age / STEP) + 1, behind: (() => void)[] = [], front: (() => void)[] = []; let arrived = 0, lost = 0;
  const first = Math.max(0, sent - 16);
  for (let i = 0; i < sent; i++) {
    const hello = i < 3, done = (age - i * STEP) / CROSS, ok = hello || fits; if (!hello && done >= (ok ? 1 : 0.62)) ok ? arrived++ : lost++;
    if (i < first) continue;
    const width = wide(hello ? 120 : size), deep = hello ? 0.5 : 0.95, high = hello ? 0.35 : 0.6, hit = (wallAt - deep - start) / (end - start - deep);
    if (ok) { if (done < 1) { const x = mix(start, end - deep, done); (x < wallAt ? behind : front).push(() => { ctx.globalAlpha = clamp(Math.min(done * 8, (1 - done) * 8)); box(ctx, at, x, mid - width / 2, 0, deep, width, high, hello ? paint.lit : paint.blue, paint.line(0.5)); ctx.globalAlpha = 1; }); } }
    else if (done < hit) behind.push(() => { ctx.globalAlpha = clamp(done * 8); box(ctx, at, mix(start, end - deep, done), mid - width / 2, 0, deep, width, high, paint.blue, paint.line(0.5)); ctx.globalAlpha = 1; });
    else if (done < hit + 0.24) { // it meets the wall and comes apart
      const q = (done - hit) / 0.24;
      behind.push(() => { ctx.globalAlpha = 1 - q; for (let c = 0; c < 8; c++) { const a = (c % 4) / 4, b = c >> 2; box(ctx, at, wallAt - deep + b * 0.45 - q * (0.5 + ((c * 37) % 10) / 12), mid - width / 2 + a * width + (a - 0.38) * q * 1.3, high * 0.3 + Math.sin(q * 3.1) * (0.3 + ((c * 53) % 10) / 14), 0.34, 0.5, 0.3, bad); } ctx.globalAlpha = 1; });
    }
  }
  behind.reverse().forEach((d) => d());
  // the wall with its opening: the far post, the near post and the beam over them
  const thick = 0.42, tall = 1.5, lo = mid - limit / 2, hi = mid + limit / 2;
  box(ctx, at, wallAt, mid - 2.3, 0, thick, lo - mid + 2.3, tall, paint.white);
  const inGate = front.length; front.reverse().slice(0, inGate).forEach((d) => d());
  box(ctx, at, wallAt, hi, 0, thick, mid + 2.3 - hi, tall, paint.white);
  box(ctx, at, wallAt, mid - 2.3, tall, thick, 4.6, 0.4, paint.white);

  // the download: a block of 27 pieces that fills, or does not
  const got = Math.min(27, arrived), pile = (x: number, y: number) => ({ x: 8.5 + x * 0.62, y: 1.1 + y * 0.62 });
  wire(ctx, at, 8.5, 1.1, 0, 1.86, 1.86, 1.86, paint.line(0.5));
  for (let i = 0; i < got; i++) { const p = pile(i % 3, Math.floor(i / 3) % 3); box(ctx, at, p.x, p.y, Math.floor(i / 9) * 0.62, 0.62, 0.62, 0.62, i % 2 ? paint.lit : paint.blue, paint.line(0.45)); }
  const [dx, dy] = at(10.36, 2.96, 0); write(ctx, got >= 27 ? "Done" : `${Math.round((got / 27) * 100)}%`, Math.min(w - 22, dx), dy + 22, { colour: fits ? paint.text : paint.bad, size: words + 2, align: "center" });
  const [gx, gy] = at(wallAt + 0.2, mid - 2.3, tall + 0.4); stroke(ctx, [[gx, gy], [gx, gy - 24]], paint.line(0.7), 1);
  write(ctx, "1,458 bytes fit", Math.min(gx, w - 52), gy - 35, { colour: paint.text, size: words, align: "center" });
  const sy = h - 62; write(ctx, "Small ones first,", 0, sy + 24, { colour: paint.muted, size: words }); write(ctx, `then ${size.toLocaleString("en")} bytes each`, 0, sy + 24 + words * 1.4, { colour: paint.muted, size: words });
  return { sent, arrived: Math.min(27, arrived), lost, over: fits && arrived >= 31 };
}

export function Packets() {
  const [size, setSize] = useState(1500), born = useRef(0), reset = useRef(true), a = useRef<HTMLSpanElement>(null), b = useRef<HTMLSpanElement>(null);
  return (
    <Stage height={430} tall={360} still={6.2}
      label={size > LIMIT ? "Small packets pass through the network's opening. Packets of 1,500 bytes are too wide for it and are lost, so the download stays at zero." : "Packets of 1,400 bytes fit through the network's opening, and the download fills up."}
      draw={(f) => {
        if (reset.current) { born.current = f.still ? f.t - 13 : f.t; reset.current = false; }
        const n = drawPackets(f, size, born.current);
        if (n.over) reset.current = true;
        if (a.current) a.current.textContent = String(n.arrived); if (b.current) b.current.textContent = String(n.lost);
      }}
      controls={<Choice label="Largest packet" value={size} onChange={(v) => { setSize(v); reset.current = true; }} options={[{ value: 1500, name: "1,500, Docker's guess" }, { value: 1400, name: "1,400, our setting" }]} />}
      readout={<dl><Number name="Pieces that arrived"><span ref={a}>0</span> of 27</Number><Number name="Pieces lost"><span ref={b}>0</span></Number><Number name="Still connected">Yes</Number></dl>}
      caption="Change the packet size. The connection looks healthy either way, which is what made this hard to find. The 42 bytes are drawn wider than they are." />
  );
}
