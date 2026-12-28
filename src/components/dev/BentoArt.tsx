import { useId, type ReactNode } from "react";

import { at, Box, Seg, Shade } from "./Art";

/*
 * Four pictures of the bento, in the same block world as Art.tsx: solid pieces at one angle, quiet blue, violet and white, a fine
 * grain and no shadows. Each one tells a small story: a row reaching the app, one photo becoming three, jobs going through your
 * code, a change reaching every screen. They move a little by themselves and tell the story properly when the card is pointed at;
 * the movements are the bn- classes in styles.css, and PlatformBento.tsx rests them while they are off the screen.
 */

const C = Math.cos(Math.PI / 6), S = 0.5;
const INK = "var(--a-ededef)", BLUE = "var(--a-a5c0ff)";
const mono = "'JetBrains Mono', ui-monospace, monospace";
export const DARK = { top: "var(--a-1a2140)", left: "var(--a-111732)", right: "var(--a-0b0f22)" };
export const CELL = { top: "var(--a-2c396b)", left: "var(--a-1a2347)", right: "var(--a-121835)" };
export const PALE = { top: "#ffffff", left: "#b9c8f2", right: "#7387c4" };

type Spot = [number, number, number];
/** Lay flat drawing on the top of something, or stand it on its front-left or front-right side. */
export const Top = ({ p, children }: { p: Spot; children: ReactNode }) => { const [x, y] = at(...p); return <g transform={`matrix(${C} ${S} ${-C} ${S} ${x} ${y})`}>{children}</g>; };
export const Left = ({ p, children }: { p: Spot; children: ReactNode }) => { const [x, y] = at(...p); return <g transform={`matrix(${C} ${S} 0 1 ${x} ${y})`}>{children}</g>; };
export const T = ({ x, y, size = 11, fill = INK, children, anchor, code }: { x: number; y: number; size?: number; fill?: string; children: ReactNode; anchor?: "middle" | "end"; code?: boolean }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontFamily={code ? mono : "inherit"} letterSpacing={code ? 0 : -0.1}>{children}</text>
);
export const Path = ({ d, stroke = BLUE, dash, w = 1.25 }: { d: Spot[]; stroke?: string; dash?: string; w?: number }) => (
  <polyline points={d.map((p) => at(...p).map((n) => n.toFixed(1)).join(",")).join(" ")} fill="none" stroke={stroke} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" />
);
const Dot = ({ p, r = 3, fill = BLUE }: { p: Spot; r?: number; fill?: string }) => { const [x, y] = at(...p); return <circle cx={x} cy={y} r={r} fill={fill} />; };

/** The floor: lines in both directions, so a piece stands on something. */
export const Floor = ({ z = 0, step = 46, n = 14, stroke = "rgb(var(--art-line)/0.07)" }: { z?: number; step?: number; n?: number; stroke?: string }) => (
  <g>{Array.from({ length: n * 2 + 1 }, (_, i) => (i - n) * step).map((o) => (
    <g key={o}><Seg a={at(o, -n * step, z)} b={at(o, n * step, z)} stroke={stroke} /><Seg a={at(-n * step, o, z)} b={at(n * step, o, z)} stroke={stroke} /></g>
  ))}</g>
);

export function Pic({ box, label, children, className = "", whole }: { box: string; label: string; whole?: boolean; children: (id: string) => ReactNode; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return <svg viewBox={box} role="img" aria-label={label} preserveAspectRatio={`xMidYMid ${whole ? "meet" : "slice"}`} className={`block size-full ${whole ? "overflow-visible" : ""} ${className}`}>{children(id)}</svg>;
}

/** The grain over a whole card. */
export function Grain({ strong, soft }: { strong?: boolean; soft?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full `} style={{ opacity: `calc(${soft ? 0.07 : strong ? 0.2 : 0.18} * var(--grain))` }}>
      <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.02" /></filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

/** A table with one row lifted out, and the app in front of it, which already shows that row. */
export function ArtData() {
  const cols = [46, 96, 78, 60], rows = 6, rh = 28, gap = 5, W = cols.reduce((a, b) => a + b + gap, gap), D = rows * (rh + gap) + gap;
  const ox = -W / 2 - 70, oy = -D / 2 - 44, left = (i: number) => ox + gap + cols.slice(0, i).reduce((a, b) => a + b + gap, 0);
  const hot = 3, lift = 46, hy = oy + gap + hot * (rh + gap), px = ox + W + 29, py = -60, pw = 168, pd = 112, wire = py + 40;
  const cells = (r: number, z: number, c: typeof CELL, h = 7) => cols.map((w, i) => <g key={i} className={r === hot ? undefined : "bn-ripple"} style={{ animationDelay: `${(r + i) * 70}ms` }}><Box x={left(i)} y={oy + gap + r * (rh + gap)} z={z} w={w} d={rh} h={h} c={c} /></g>);
  return (
    <Pic box="-384 -222 820 392" label="A table with one row lifted out of it, joined to an app that shows the same row">
      {() => (
        <>
          <Floor />
          <Box x={ox} y={oy} w={W} d={D} h={18} c={{ top: "var(--a-0f1a52)", left: "var(--a-0b1340)", right: "var(--a-070c2a)" }} />
          {Array.from({ length: rows }, (_, r) => r === hot
            ? <Box key={r} x={ox + gap} y={hy} z={18} w={W - 2 * gap} d={rh} h={1} c={{ top: "var(--a-060b28)", left: "var(--a-060b28)", right: "var(--a-060b28)" }} />
            : <g key={r}>{cells(r, 18, r === 0 ? { top: "#8fb2ff", left: "#4467d8", right: "var(--a-2a429c)" } : { top: "var(--a-3a5be0)", left: "var(--a-223ba6)", right: "var(--a-162975)" })}</g>)}
          {([[ox + gap, hy + rh], [ox + W - gap, hy + rh], [ox + W - gap, hy]] as const).map(([x, y]) => <Path key={`${x}${y}`} d={[[x, y, 19], [x, y, 18 + lift]]} stroke="var(--a-dfe7ff)" dash="2 4" />)}
          <g className="bn-row"><g className="bn-breathe">{cells(hot, 18 + lift, PALE, 11)}
          {["1006", "Chi Eze", "₦61,000", "paid"].map((t, i) => <Top key={t} p={[left(i) + 8, hy + 19, 18 + lift + 11]}><T x={0} y={0} size={13.5} fill="#141a33">{t}</T></Top>)}</g></g>
          <Path d={[[ox + W, wire, 4], [px, wire, 4]]} stroke="var(--a-f8faff)" w={1.5} /><Dot p={[ox + W, wire, 4]} fill="var(--a-f8faff)" /><Dot p={[px, wire, 4]} fill="var(--a-f8faff)" /><g className="bn-wire"><Dot p={[ox + W, wire, 4]} r={4.5} fill="#8fb2ff" /></g>
          {/* the app */}
          <Box x={px} y={py} w={pw} d={pd} h={12} c={{ top: "#e3ebff", left: "#a9bdf5", right: "#6f8ae0" }} />
          <Box x={px + 6} y={py + 6} z={12} w={pw - 12} d={pd - 12} h={1} c={{ top: "var(--a-0b1030)", left: "var(--a-0b1030)", right: "var(--a-0b1030)" }} />
          {[1, 2].map((i) => <Box key={i} x={px + 14} y={py + 38 + i * 23} z={13} w={pw - 28} d={17} h={2} c={{ top: "var(--a-26357e)", left: "var(--a-18235a)", right: "var(--a-10183f)" }} />)}
          <Top p={[px + 15, py + 20, 13]}><T x={0} y={0} size={10.5} fill="var(--a-a5c0ff)">Orders</T></Top>
          <g className="bn-land"><Box x={px + 14} y={py + 38} z={13} w={pw - 28} d={17} h={8} c={PALE} />
          <Top p={[px + 21, py + 51, 21]}><T x={0} y={0} size={11.5} fill="#141a33">Chi Eze</T><T x={126} y={0} size={11.5} fill="#141a33" anchor="end">₦61,000</T></Top></g>
        </>
      )}
    </Pic>
  );
}

/** Jobs on a moving line: dark going in, through your code, finished coming out. */
export function ArtWork() {
  const y = -24, w = 48, pitch = 72;
  // where a finished job comes out: a window in the block's right side, and the way it leads
  const out = [at(62, y - 9, 56), at(400, y - 9, 56), at(400, y + w + 9, 8), at(62, y + w + 9, 8), at(62, y + w + 9, 56)].map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");
  const door = [at(62, y - 9, 56), at(62, y + w + 9, 56), at(62, y + w + 9, 0), at(62, y - 9, 0)].map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");
  return (
    <Pic box="-272 -186 544 300" label="Jobs on a line going into a block of code and coming out finished">
      {(id) => (
        <>
          <defs>
            <Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" />
            <clipPath id={`${id}c`}><polygon points={out} /></clipPath>
          </defs>
          <Floor />
          <Box x={-400} y={y - 14} w={800} d={76} h={12} c={DARK} edge="rgb(var(--art-line)/0.18)" />
          <g className="bn-belt">{[-408, -336, -264, -192, -120].map((x) => <Box key={x} x={x} y={y} z={12} w={w} d={w} h={30} c={CELL} />)}</g>
          <Box x={-62} y={y - 34} z={0} w={124} d={116} h={112} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <polygon points={door} fill="var(--a-150f33)" />
          <g className="bn-code"><Top p={[0, y + 32, 112]}><T x={0} y={0} size={30} anchor="middle" fill="#2c2160" code>{"{ }"}</T></Top></g>
          <Left p={[-50, y + 82, 78]}><T x={0} y={0} size={12.5} fill="#1d1546" code>your code</T></Left>
          <g clipPath={`url(#${id}c)`}><g className="bn-belt">
            {[-60, 12, 84, 156, 228, 300].map((x) => (
              <g key={x}><Box x={x} y={y} z={12} w={w} d={w} h={30} c={PALE} /><Top p={[x + 19, y + 33, 42]}><path d="M0 0h9v-18" fill="none" stroke="#3558c8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></Top></g>
            ))}
          </g></g>
          {["an event", "Monday, 9:00"].map((t, i) => <Left key={t} p={[-228 + i * pitch, y + 62, -8]}><T x={0} y={8} size={11} fill="var(--a-8fa2d4)">{t}</T></Left>)}
        </>
      )}
    </Pic>
  );
}

/** One photo standing at three sizes, and a file only its owner can open. */
export function ArtFiles() {
  const photo = (id: string, w: number, h: number) => (
    <g>
      <rect width={w} height={h} fill={`url(#${id}sky)`} />
      <circle className="bn-sun" cx={w * 0.7} cy={h * 0.32} r={h * 0.11} fill="#fff" />
      <path d={`M0 ${h * 0.78}L${w * 0.3} ${h * 0.42}L${w * 0.52} ${h * 0.7}L${w * 0.68} ${h * 0.54}L${w} ${h * 0.86}V${h}H0z`} fill="var(--a-22346f)" />
      <path d={`M0 ${h}V${h * 0.9}L${w * 0.36} ${h * 0.68}L${w} ${h * 0.95}V${h}z`} fill="var(--a-121a3c)" />
    </g>
  );
  const plates: [number, number, number, string][] = [[-210, -70, 164, "1600"], [-60, -40, 104, "800"], [70, 0, 60, "160"]];
  return (
    <Pic box="-364 -318 740 429" label="One photo standing at three sizes, beside a private file with a lock on it">
      {(id) => (
        <>
          <defs>
            <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f78dd" /><stop offset="0.55" stopColor="#8fb2ff" /><stop offset="1" stopColor="#e3ebff" /></linearGradient>
            <Shade id={`${id}e`} from="#ffffff" to="#a9bbf0" />
          </defs>
          <Floor />
          {plates.map(([x, y, s, t], i) => (
            <g key={t} className={`bn-size bn-size-${i}`}>
              <g className="bn-float" style={{ animationDelay: `${i * -1.4}s` }}>
                <Box x={x} y={y - 12} w={s} d={12} h={s} c={{ top: "#e0e8ff", left: "var(--a-24315f)", right: "var(--a-4a62ad)" }} />
                <Left p={[x + s * 0.04, y, s * 0.96]}>{photo(id, s * 0.92, s * 0.92)}</Left>
              </g>
              <Top p={[x + 2, y + 20, 0]}><T x={0} y={0} size={12} fill="var(--a-8f9bbd)" code>{t} px</T></Top>
            </g>
          ))}
          <Box x={-92} y={98} w={128} d={12} h={128} c={{ top: "#ffffff", left: "#c3d0f5", right: "#7387c4" }} />
          <Left p={[-92, 110, 128]}>
            <rect width="128" height="128" fill={`url(#${id}e)`} />
            {[60, 84, 72, 40].map((w, i) => <rect key={w} x="14" y={18 + i * 15} width={w} height="5" rx="2.5" fill="#8fa3dc" />)}
            <circle cx="98" cy="98" r="19" fill="#3f59b5" />
            <path className="bn-lock" d="M92 96v-5a6 6 0 0 1 12 0v5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /><rect x="88.5" y="95.5" width="19" height="13" rx="3" fill="#fff" />
          </Left>
        </>
      )}
    </Pic>
  );
}

/** One person changes a row; it goes to the middle and out to every open screen. */
export function ArtLive() {
  const w = 108, d = 78;
  const from: Spot = [-120, 110, 0];
  const others: { c: Spot; way: Spot[] }[] = [
    { c: [-122, -86, 0], way: [[0, 0, 0], [0, -86, 0], [-122, -86, 0]] },
    { c: [26, -168, 0], way: [[0, 0, 0], [0, -168, 0], [26, -168, 0]] },
    { c: [160, -60, 0], way: [[0, 0, 0], [160, 0, 0], [160, -60, 0]] },
    { c: [72, 126, 0], way: [[0, 0, 0], [0, 126, 0], [72, 126, 0]] },
  ];
  const start: Spot[] = [from, [-120, 0, 0], [0, 0, 0]];
  const line = (way: Spot[]) => way.map((p) => at(...p).map((n) => n.toFixed(1)).join(",")).join(" ");
  const Pulse = ({ way, go }: { way: Spot[]; go: string }) => <polyline className={go} points={line(way)} pathLength={100} fill="none" stroke="var(--a-c9d8ff)" strokeWidth="3" strokeLinecap="round" strokeDasharray="14 200" strokeDashoffset="15" />;
  const screen = ([x, y]: Spot, first?: boolean) => {
    const l = x - w / 2, t = y - d / 2;
    return (
      <g key={`${x}${y}`}>
        <Box x={l} y={t} w={w} d={d} h={10} c={first ? { top: "#e3ebff", left: "#a9bdf5", right: "#6f8ae0" } : { top: "var(--a-53648f)", left: "var(--a-36446e)", right: "var(--a-232e50)" }} />
        <Box x={l + 5} y={t + 5} z={10} w={w - 10} d={d - 10} h={1} c={{ top: "var(--a-0d1124)", left: "var(--a-0d1124)", right: "var(--a-0d1124)" }} />
        {[1, 2].map((i) => <Box key={i} x={l + 12} y={t + 12 + i * 19} z={11} w={w - 24} d={14} h={2} c={CELL} />)}
        <g className={first ? "bn-said" : "bn-heard"}>
          <Box x={l + 12} y={t + 12} z={11} w={w - 24} d={14} h={6} c={PALE} />
          <Top p={[l + 17, t + 22.5, 17]}><T x={0} y={0} size={9} fill="#141a33">Order 1011</T></Top>
        </g>
      </g>
    );
  };
  return (
    <Pic box="-346 -178 692 340" label="A change made on one screen travelling through the middle to four others">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <Floor />
          {[start, ...others.map((o) => o.way)].map((way, i) => <polyline key={i} points={line(way)} fill="none" stroke="rgb(var(--art-line)/0.28)" strokeWidth="1.5" />)}
          <Pulse way={start} go="bn-send" />{others.map((o, i) => <Pulse key={i} way={o.way} go="bn-reach" />)}
          {screen(others[0].c)}{screen(others[1].c)}
          <g className="bn-ring"><ellipse rx="62" ry="36" fill="none" stroke="var(--a-c3b3ff)" strokeWidth="1.5" /></g>
          <Box x={-27} y={-27} w={54} d={54} h={46} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Top p={[0, 0, 46]}><circle r="7" fill="#4a3694" /><circle r="14" fill="none" stroke="#4a3694" strokeWidth="2.5" /></Top>
          {screen(others[2].c)}{screen(from, true)}{screen(others[3].c)}
        </>
      )}
    </Pic>
  );
}
