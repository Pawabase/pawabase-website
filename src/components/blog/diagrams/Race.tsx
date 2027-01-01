import { useRef, useState } from "react";

import { Stage, clamp, shape, stroke, write, type Frame, type Point } from "./stage";

/*
 * Time runs to the right, distance runs away from you. A phone in Lagos opens a secure connection and asks one question: three trips.
 * Against Dublin each trip crosses the whole floor; against Lagos the three are over before the clock has moved.
 */

const LEG = 26.3, END = LEG * 6, SPAN = 172, SWEEP = 5.2, REST = 1.8;
const TRIPS = ["Connect", "Agree on keys", "Ask"];

function drawRace({ ctx, w, h, paint, small }: Frame, now: number) {
  const left = small ? 14 : 20, deepX = small ? 40 : 96, right = w - deepX - (small ? 46 : 92), base = h - 92, deep = small ? 120 : 150, high = small ? 84 : 110;
  const at = (ms: number, d: number, z = 0): Point => [left + (ms / SPAN) * (right - left) + d * deepX, base - d * deep - z];
  const size = small ? 11 : 12.5;
  // the floor: a line every 10 ms, and the two shores
  shape(ctx, [at(0, 0), at(SPAN, 0), at(SPAN, 1), at(0, 1)], paint.line(0.05), paint.line(0.22));
  for (let ms = 10; ms < SPAN; ms += 10) stroke(ctx, [at(ms, 0), at(ms, 1)], paint.line(ms % 50 ? 0.07 : 0.24), 1);
  for (let d = 0.25; d < 1; d += 0.25) stroke(ctx, [at(0, d), at(SPAN, d)], paint.line(0.07), 1);
  // the clock: a sheet of glass moving along
  const glass = [at(now, 0), at(now, 1), at(now, 1, high + 26), at(now, 0, high + 26)];
  const legs = Math.min(6, now / LEG);
  // each trip: out as a tall arc, back as another, with the wall under it
  for (let i = 0; i < 6; i++) {
    const part = clamp(legs - i); if (!part) break;
    const line: Point[] = [], foot: Point[] = [], out = i % 2 === 0;
    for (let s = 0; s <= 40; s++) { const k = (s / 40) * part, d = out ? k : 1 - k, ms = (i + k) * LEG; line.push(at(ms, d, Math.sin(k * Math.PI) * high)); foot.push(at(ms, d)); }
    const f = out ? paint.blue : paint.lit;
    ctx.globalAlpha = 0.72; shape(ctx, [...line, ...foot.slice().reverse()], out ? f.top : f.left); ctx.globalAlpha = 1;
    stroke(ctx, foot, paint.line(0.4), 1, [2, 4]); stroke(ctx, line, out ? paint.accent : paint.text, 2);
    if (part < 1) { const [x, y] = line[40]; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.fillStyle = paint.text; ctx.fill(); }
  }
  // servers on the far shore, the phone on the near one
  ctx.globalAlpha = 0.16; shape(ctx, glass, paint.accent); ctx.globalAlpha = 1; stroke(ctx, [glass[3], glass[0], glass[1], glass[2], glass[3]], paint.line(0.6), 1);
  const [ex, ey] = at(SPAN, 1), [px, py] = at(SPAN, 0);
  write(ctx, "Dublin", ex + 10, ey, { colour: paint.text, size }); if (!small) write(ctx, "5,280 km away", ex + 10, ey + 17, { colour: paint.faint, size: 11 });
  write(ctx, "Phone", px + 10, py, { colour: paint.text, size }); if (!small) write(ctx, "in Lagos", px + 10, py + 17, { colour: paint.faint, size: 11 });
  // the trips' names, under the near shore
  for (let i = 0; i < 3; i++) {
    const a = at(i * 2 * LEG + 1, 0), b = at((i + 1) * 2 * LEG - 1, 0), on = legs > i * 2, y = a[1] + 12;
    stroke(ctx, [[a[0], y - 4], [a[0], y], [b[0], y], [b[0], y - 4]], on ? paint.accent : paint.line(0.25), 1);
    write(ctx, TRIPS[i], (a[0] + b[0]) / 2, y + 13, { colour: on ? paint.text : paint.faint, size: small ? 10.5 : 12, align: "center" });
  }
  // the same three trips to a server in the same city: a sliver at the very start
  const y = base + 62, x0 = left, x1 = left + Math.max(3, (1 / SPAN) * (right - left));
  stroke(ctx, [[left, y], [right, y]], paint.line(0.22), 1);
  if (now > 0.4) { shape(ctx, [[x0, y - 9], [x1, y - 9], [x1, y + 9], [x0, y + 9]], paint.white.top); write(ctx, small ? "Lagos 1: all three, under 1 ms" : "The same three trips to Lagos 1: under 1 ms of distance", x1 + 10, y - 11, { colour: paint.text, size }); }
  stroke(ctx, [[left + (now / SPAN) * (right - left), y - 6], [left + (now / SPAN) * (right - left), y + 6]], paint.text, 1.5);
}

export function Race() {
  const [held, setHeld] = useState<number | null>(null), slider = useRef<HTMLInputElement>(null), clock = useRef<HTMLOutputElement>(null);
  return (
    <Stage height={440} tall={390} still={4.4}
      label="Three trips between a phone in Lagos and a server in Dublin, drawn over time. Each crosses the whole distance twice, and together they need at least 158 milliseconds. The same trips to a server in Lagos need under one."
      draw={(f) => {
        const s = f.t % (SWEEP + REST), now = held ?? clamp(s / SWEEP) * END;
        drawRace(f, now);
        if (slider.current && held === null) slider.current.value = String(now);
        if (clock.current) clock.current.textContent = `${Math.round(now)} ms`;
      }}
      readout={<div className="dg-scrub"><label><span>Move the clock</span><input ref={slider} type="range" min={0} max={END} step={0.5} defaultValue={0} onChange={(e) => setHeld(+e.target.value)} /></label><output ref={clock}>0 ms</output>{held !== null && <button type="button" onClick={() => setHeld(null)}>Play on</button>}</div>}
      caption="A new secure connection (TCP, then TLS 1.3) and one request. Distance only, at the speed of light in fibre. Your server's own work comes on top in both." />
  );
}
