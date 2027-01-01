import { useRef, useState } from "react";

import { Number, Stage, box, iso, mix, stroke, wire, write, type Frame, type Iso } from "./stage";

/*
 * A paid month as thirty blocks, each as tall as the server's price. Change the size on any day: a bigger one is topped up by the
 * difference for the month that is paid, a smaller one costs less from the next month.
 */

const SIZES = [["Micro", 1, 2, 15000], ["Small", 2, 2, 19000], ["Standard", 2, 4, 30000], ["Plus", 2, 8, 49000], ["Pro", 4, 8, 60000], ["Max", 4, 16, 100000]] as const;
const naira = (n: number) => `₦${n.toLocaleString("en")}`;

function drawMonth({ ctx, w, h, dt, still, paint, small }: Frame, from: number, to: number, day: number, tall: number[]) {
  const s = Math.min(w / (small ? 11.2 : 13), h / 9), at: Iso = iso(w * 0.47, h * 0.37, s), a = SIZES[from][3], b = SIZES[to][3], up = (n: number) => (n / 100000) * 3.1;
  const cell = 1, gap = 0.16;
  for (let i = 0; i < 30; i++) {
    const x = i % 6, y = Math.floor(i / 6), after = i + 1 >= day, want = up(after ? b : a), had = tall[i] ?? 0, now = (tall[i] = still ? want : mix(had, want, Math.min(1, dt * (9 - i * 0.14))));
    const px = x * cell - 1, py = y * cell, side = cell - gap, f = i + 1 === day ? paint.white : after ? paint.lit : paint.blue;
    box(ctx, at, px, py, 0, side, side, Math.max(0.03, now), f, paint.line(0.45));
    // what is paid but not used: the smaller server's empty rest, or the top-up over the days before
    if (Math.max(up(a), up(b)) - now > 0.05 && a !== b) wire(ctx, at, px, py, now, side, side, Math.max(up(a), up(b)) - now, paint.line(after ? 0.5 : 0.32), [2, 3]);
    const [tx, ty] = at(px + side / 2, py + side / 2, Math.max(0.03, now)); if (!small || i % 6 === 0 || i + 1 === day) write(ctx, String(i + 1), tx, ty, { colour: i + 1 === day ? "#1b1036" : after ? paint.text : paint.muted, size: small ? 9 : 11, align: "center" });
  }
  const [lx, ly] = at(-1, 5, 0), [rx, ry] = at(5, 5, 0), size = small ? 11 : 12.5;
  stroke(ctx, [[lx, ly + 12], [rx, ry + 12]], paint.line(0.4), 1);
  write(ctx, "One paid month", rx, ry + 30, { colour: paint.muted, size, align: "center" });
}

function Pick({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return <label className="dg-pick"><span>{label}</span><select value={value} onChange={(e) => onChange(+e.target.value)}>{SIZES.map(([name, cpu, gb], i) => <option key={name} value={i}>{`${name}, ${cpu} vCPU, ${gb} GB`}</option>)}</select></label>;
}

export function Month() {
  const [from, setFrom] = useState(2), [to, setTo] = useState(4), [day, setDay] = useState(14), tall = useRef<number[]>([]);
  const a = SIZES[from], b = SIZES[to], more = b[3] - a[3];
  return (
    <Stage height={450} tall={360} still={1}
      label={`Thirty days of a server. It starts as ${a[0]} for ${naira(a[3])} a month and becomes ${b[0]} on day ${day}. ${more > 0 ? `That day costs ${naira(more)}.` : "That day costs nothing."} Each next month costs ${naira(b[3])}.`}
      draw={(f) => drawMonth(f, from, to, day, tall.current)}
      controls={<><Pick label="Start with" value={from} onChange={setFrom} /><Pick label="Change to" value={to} onChange={setTo} /><label className="dg-pick dg-day"><span>On day {day}</span><input type="range" min={2} max={30} value={day} onChange={(e) => setDay(+e.target.value)} /></label></>}
      readout={<dl aria-live="polite"><Number name="Day 1">{naira(a[3])}</Number><Number name={`Day ${day}`}>{more > 0 ? naira(more) : "₦0"}</Number><Number name="Every month after">{naira(b[3])}</Number></dl>}
      caption="Solid blocks are the server you have. Dashed lines are what is paid for beyond it. A smaller size gives no money back for the month already paid." />
  );
}
