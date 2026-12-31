import type { ReactElement } from "react";

import { at, Box, Shade } from "@/components/dev/Art";
import { ArtData, ArtFiles, ArtLive, ArtWork, CELL, DARK, Floor, Left, PALE, Path, Pic, T, Top } from "@/components/dev/BentoArt";
import { ArtFound, ArtLayers, ArtVersions } from "@/components/dev/OutcomeArt";
import { ArtHooks, ArtRules, ArtSignIn } from "@/components/dev/SeoArt";

/*
 * The pictures of the release notes, in the block world of Art.tsx and BentoArt.tsx. A release names one by its key in ART, below:
 * the changelog page draws it live, and scripts/releases turns it into the image on GitHub.
 */

const VIOLET = { top: "#ece5ff", left: "#a994ee", right: "#5b46ac" };
const RED = { top: "#ff9d9d", left: "#e06a72", right: "#9c3b4c" };
const MID = { top: "var(--a-53648f)", left: "var(--a-36446e)", right: "var(--a-232e50)" };
const WIRE = "rgb(var(--art-line)/0.4)", FAINT = "rgb(var(--art-line)/0.18)";
const LIGHT = "var(--a-dfe7ff)", QUIET = "var(--a-8f9bbd)", DEEP = "#1d1546", INK = "#141a33", BLUE = "#3558c8";
type Faces = typeof PALE;
type Spot = [number, number, number];

const Tick = ({ p, s = 1, stroke = BLUE }: { p: Spot; s?: number; stroke?: string }) => (
  <Top p={p}><path transform={`rotate(-45) scale(${s})`} d="M-13 1l9 9L14 -10" fill="none" stroke={stroke} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></Top>
);

/** A round drum standing at a spot. */
function Drum({ p, r, h, c }: { p: Spot; r: number; h: number; c: { side: string; top: string } }) {
  const [x, y] = at(...p), rx = r * 1.2247, ry = r * 0.7071;
  return (
    <g>
      <path d={`M${x - rx} ${y - h}V${y}A${rx} ${ry} 0 0 0 ${x + rx} ${y}V${y - h}`} fill={c.side} />
      <ellipse cx={x} cy={y - h} rx={rx} ry={ry} fill={c.top} />
    </g>
  );
}
const DrumShade = ({ id, a, b, c }: { id: string; a: string; b: string; c: string }) => (
  <linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor={a} /><stop offset="0.42" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
);

/** The edges of a box and nothing else: where something was, or what holds the rest. Back edges first, front edges after the content. */
function Cage({ x, y, z = 0, w, d, h, part, stroke = WIRE }: { x: number; y: number; z?: number; w: number; d: number; h: number; part: "back" | "front"; stroke?: string }) {
  const X = x + w, Y = y + d, Z = z + h;
  const back: Spot[][] = [[[x, Y, z], [x, y, z], [X, y, z]], [[x, y, z], [x, y, Z]]];
  const front: Spot[][] = [[[x, Y, z], [X, Y, z], [X, y, z]], [[X, Y, z], [X, Y, Z]], [[x, Y, z], [x, Y, Z]], [[X, y, z], [X, y, Z]], [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z], [x, y, Z]]];
  return <g>{(part === "back" ? back : front).map((d2, i) => <Path key={i} d={d2} stroke={part === "back" ? FAINT : stroke} dash={part === "back" ? "3 4" : undefined} />)}</g>;
}

/** Two versions side by side: requests already go to the new one while the old one is still there. */
export function ArtUpdates({ from = "old", to = "new" }: { from?: string; to?: string }) {
  return (
    <Pic whole box="-325 -222 680 410" label="Requests moving from the version that is running to the new one beside it">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <Floor />
          <Box x={10} y={-230} w={130} d={130} h={10} c={DARK} edge={FAINT} />
          <Box x={20} y={-220} z={10} w={110} d={110} h={78} c={MID} />
          <Left p={[34, -110, 88]}><T x={0} y={26} size={17} fill={LIGHT} code>{from}</T></Left>
          <Box x={100} y={-25} w={130} d={130} h={10} c={DARK} edge={FAINT} />
          <Path d={[[-90, 40, 4], [-90, -165, 4], [10, -165, 4]]} stroke={WIRE} dash="3 5" w={1.5} />
          <Path d={[[-300, 40, 4], [100, 40, 4]]} stroke="var(--a-c9d8ff)" w={2.5} />
          {[-280, -220, -160].map((x) => <Box key={x} x={x} y={28} z={2} w={24} d={24} h={14} c={PALE} />)}
          <Box x={-116} y={14} w={52} d={52} h={34} c={CELL} />
          <Top p={[-90, 40, 34]}><circle r="9" fill="none" stroke={LIGHT} strokeWidth="4" /></Top>
          {[-34, 30].map((x) => <Box key={x} x={x} y={28} z={2} w={24} d={24} h={14} c={PALE} />)}
          <Box x={110} y={-15} z={10} w={110} d={110} h={104} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Left p={[124, 95, 114]}><T x={0} y={26} size={17} fill={DEEP} code>{to}</T></Left>
          <Tick p={[165, 40, 114]} s={1.5} stroke="#4a3694" />
        </>
      )}
    </Pic>
  );
}

/** Four steps, each letting more in: security fixes, patches, minor versions, everything. One is chosen. */
export function ArtChoice() {
  const steps = ["Everything", "Minor", "Patches", "Security"], w = 100, d = 140, on = 2;
  return (
    <Pic whole box="-320 -270 640 470" label="Four steps from security fixes to every version, with patches chosen">
      {() => (
        <>
          <Floor />
          {steps.map((t, i) => {
            const x = (i - 2) * (w + 8), h = 34 + (3 - i) * 36, chosen = i === on;
            return (
              <g key={t}>
                <Box x={x} y={-d / 2} w={w} d={d} h={h} c={chosen ? VIOLET : i > on ? MID : CELL} />
                <Left p={[x + 10, d / 2, h]}><T x={0} y={24} size={15} fill={chosen ? DEEP : LIGHT}>{t}</T></Left>
                {chosen && <Tick p={[x + w / 2, 0, h]} s={1.5} stroke="#4a3694" />}
              </g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

/** Three databases, each taller, and the data stepping up to the newest. */
export function ArtPostgres() {
  const all = ["16", "17", "18"];
  return (
    <Pic whole box="-320 -222 640 400" label="Postgres 16, 17 and 18 as three drums, with the data moving to the newest">
      {(id) => (
        <>
          <defs>
            <DrumShade id={`${id}d`} a="var(--a-24315f)" b="var(--a-40589f)" c="var(--a-0d1228)" />
            <DrumShade id={`${id}v`} a="#8a74d6" b="#c9b8ff" c="#4a3694" />
          </defs>
          <Floor />
          {all.map((v, i) => {
            const x = (i - 1) * 150, layers = i + 2, last = i === 2;
            return (
              <g key={v}>
                {Array.from({ length: layers }, (_, k) => <Drum key={k} p={[x, 0, k * 34]} r={54} h={28} c={{ side: `url(#${id}${last ? "v" : "d"})`, top: last ? (k === layers - 1 ? "#ece5ff" : "#a994ee") : k === layers - 1 ? "var(--a-83a0ee)" : "var(--a-5871bd)" }} />)}
                <Top p={[x, 0, (layers - 1) * 34 + 28]}><T x={0} y={13} size={36} anchor="middle" fill={last ? "#2c2160" : INK}>{v}</T></Top>
              </g>
            );
          })}
          {[0, 1].map((i) => {
            const [ax, ay] = at((i - 1) * 150, 0, (i + 1) * 34 + 70), [bx, by] = at(i * 150, 0, (i + 2) * 34 + 66);
            return <path key={i} d={`M${ax} ${ay}Q${(ax + bx) / 2} ${ay - 74} ${bx} ${by}`} fill="none" stroke={WIRE} strokeWidth="1.5" strokeDasharray="3 5" />;
          })}
        </>
      )}
    </Pic>
  );
}

/** A status board: a bar for each day, one of them red. */
export function ArtStatus() {
  const rows = ["Sign-in", "Data API", "Files", "Functions"], w = 380, h = 232;
  return (
    <Pic whole box="-320 -330 640 500" label="A status board with a row of bars for each part, one of them red">
      {(id) => (
        <>
          <defs><Shade id={`${id}w`} from="var(--a-26305c)" to="var(--a-141a34)" /></defs>
          <Floor />
          <Box x={-w / 2} y={-22} w={w} d={16} h={h} c={{ top: "var(--a-53648f)", left: `url(#${id}w)`, right: "var(--a-0b0f22)" }} />
          <Left p={[-w / 2, -6, h]}>
            <rect x="18" y="18" width="13" height="13" rx="4" fill="#8fb2ff" /><T x={42} y={30} size={16} fill={LIGHT}>Everything is working</T>
            {rows.map((t, r) => (
              <g key={t} transform={`translate(18 ${50 + r * 44})`}>
                <T x={0} y={11} size={12} fill={QUIET}>{t}</T>
                {Array.from({ length: 34 }, (_, i) => <rect key={i} x={i * 10.2} y={17} width="6.4" height="16" rx="2" fill={r === 1 && i === 21 ? "#ff9d9d" : r === 1 && i === 22 ? "#a994ee" : "var(--a-7d9ff5)"} />)}
              </g>
            ))}
          </Left>
          <Box x={-120} y={70} w={74} d={50} h={10} c={PALE} /><Box x={-20} y={70} w={74} d={50} h={10} c={CELL} /><Box x={80} y={70} w={74} d={50} h={10} c={CELL} />
        </>
      )}
    </Pic>
  );
}

/** One image with Postgres inside it, and the program alone beside a database of your own. */
export function ArtInside() {
  return (
    <Pic whole box="-330 -240 660 430" label="One image that holds the program and its database, beside the program alone">
      {(id) => (
        <>
          <defs>
            <DrumShade id={`${id}d`} a="var(--a-24315f)" b="var(--a-40589f)" c="var(--a-0d1228)" />
            <Shade id={`${id}l`} from="#dfe7fb" to="#92a5d8" /><Shade id={`${id}r`} from="#6478b4" to="var(--a-2a3666)" />
          </defs>
          <Floor />
          <g transform="translate(-134 26)">
            <Cage part="back" x={-92} y={-92} w={184} d={184} h={176} />
            {[0, 1].map((k) => <Drum key={k} p={[0, 0, k * 36]} r={62} h={30} c={{ side: `url(#${id}d)`, top: k ? "var(--a-83a0ee)" : "var(--a-5871bd)" }} />)}
            <Box x={-36} y={-36} z={66} w={72} d={72} h={74} c={{ top: "#fff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
            <Cage part="front" x={-92} y={-92} w={184} d={184} h={176} stroke="var(--a-c3b3ff)" />
            <Left p={[-88, 92, -10]}><T x={0} y={14} size={14} fill={LIGHT} code>pawabase/pawabase</T></Left>
          </g>
          <g transform="translate(170 14)">
            <Box x={-42} y={-42} w={84} d={84} h={86} c={{ top: "#ece5ff", left: "#a994ee", right: "#5b46ac" }} />
            <Left p={[-66, 62, -10]}><T x={0} y={14} size={14} fill={LIGHT} code>pawabase/core</T></Left>
          </g>
        </>
      )}
    </Pic>
  );
}

/** A function made of several files, standing in a row on one tray. */
export function ArtFolder() {
  const files: [string, number[]][] = [["mail.ts", [80, 112, 64]], ["prices.ts", [104, 72, 118]], ["index.ts", [92, 126, 78]]];
  return (
    <Pic whole box="-320 -285 640 470" label="Three files standing on one tray, going into a single function">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <Floor />
          <Box x={-210} y={-120} w={200} d={240} h={12} c={DARK} edge={FAINT} />
          {files.map(([t, lines], i) => {
            const y = -96 + i * 80, front = i === 2;
            return (
              <g key={t}>
                <Box x={-196} y={y} z={12} w={172} d={12} h={132} c={front ? PALE : { top: "var(--a-53648f)", left: "var(--a-26325c)", right: "var(--a-1b2447)" }} />
                <Left p={[-196, y + 12, 144]}>
                  <T x={14} y={25} size={15} fill={front ? INK : LIGHT} code>{t}</T>
                  {lines.map((n, k) => <rect key={k} x={14 + (k % 2) * 14} y={44 + k * 19} width={n} height="7" rx="3.5" fill={front ? "#7f95dc" : "var(--a-4a5b92)"} />)}
                </Left>
              </g>
            );
          })}
          <Path d={[[-10, 0, 6], [90, 0, 6]]} stroke="var(--a-c9d8ff)" w={2.5} />
          <Box x={90} y={-60} w={120} d={120} h={104} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Top p={[150, 10, 104]}><T x={0} y={0} size={34} anchor="middle" fill="#2c2160" code>{"{ }"}</T></Top>
        </>
      )}
    </Pic>
  );
}

/** A path of numbered steps; the first two are done and a marker stands on the third. */
export function ArtGuide() {
  const pads: [number, number][] = [[-170, 90], [-60, 90], [-60, -20], [50, -20], [50, -130], [160, -130]];
  return (
    <Pic whole box="-330 -235 660 420" label="A path of numbered steps with a marker standing on the third">
      {() => (
        <>
          <Floor />
          <Path d={pads.map(([x, y]) => [x, y, 6] as Spot)} stroke={WIRE} dash="3 5" w={1.5} />
          {[...pads.entries()].sort((a, b) => a[1][0] + a[1][1] - b[1][0] - b[1][1]).map(([i, [x, y]]) => {
            const here = i === 2, done = i < 2;
            return (
              <g key={i}>
                <Box x={x - 38} y={y - 38} w={76} d={76} h={here ? 30 : done ? 20 : 12} c={here ? VIOLET : done ? MID : CELL} />
                {done ? <Tick p={[x, y, 20]} stroke={LIGHT} /> : !here && <Top p={[x, y, 12]}><T x={0} y={11} size={30} anchor="middle" fill={QUIET}>{i + 1}</T></Top>}
                {here && <><Box x={x - 13} y={y - 13} z={30} w={26} d={26} h={58} c={MID} /><Box x={x - 40} y={y - 13} z={88} w={104} d={26} h={38} c={PALE} /><Left p={[x - 26, y + 13, 126]}><T x={0} y={25} size={17} fill={INK}>Step 3</T></Left></>}
              </g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

/** The parts of the program as blocks in one tray; only the one that changed is taken out and made again. */
export function ArtParts() {
  const names = ["Sign-in", "Tables", "Files", "Mail", "Functions", "Realtime"], w = 122, d = 78;
  return (
    <Pic whole box="-320 -235 640 420" label="Six parts in one tray, with one lifted out to be made again">
      {() => (
        <>
          <Floor />
          <Box x={-206} y={-100} w={412} d={200} h={14} c={DARK} edge={FAINT} />
          {names.map((t, i) => {
            const x = -194 + (i % 3) * 133, y = i < 3 ? -88 : 10, up = i === 1;
            return (
              <g key={t}>
                {up ? (
                  <>
                    <Cage part="back" x={x} y={y} z={14} w={w} d={d} h={36} /><Cage part="front" x={x} y={y} z={14} w={w} d={d} h={36} stroke={FAINT} />
                    <Box x={x} y={y} z={100} w={w} d={d} h={40} c={VIOLET} />
                    <Top p={[x + 14, y + d - 16, 140]}><T x={0} y={0} size={19} fill={DEEP}>{t}</T></Top>
                  </>
                ) : (
                  <>
                    <Box x={x} y={y} z={14} w={w} d={d} h={36} c={i % 2 ? MID : CELL} />
                    <Top p={[x + 14, y + d - 16, 50]}><T x={0} y={0} size={19} fill={LIGHT}>{t}</T></Top>
                  </>
                )}
              </g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

/** Tables, people and files crossing from one place to another, each checked as it lands. */
export function ArtImport() {
  const rows = ["Tables", "Rules", "People", "Files"];
  return (
    <Pic whole box="-330 -225 660 410" label="Tables, rules, people and files crossing from one project to another">
      {() => (
        <>
          <Floor />
          {rows.map((_, i) => <Path key={i} d={[[-60, -84 + i * 56, 18], [70, -84 + i * 56, 18]]} stroke={WIRE} dash="3 5" w={1.5} />)}
          <Box x={-220} y={-126} w={170} d={252} h={16} c={DARK} edge={FAINT} />
          {rows.map((t, i) => <g key={t}><Cage part="back" x={-208} y={-114 + i * 60} z={16} w={146} d={44} h={24} /><Cage part="front" x={-208} y={-114 + i * 60} z={16} w={146} d={44} h={24} /></g>)}
          <Box x={-18} y={62} z={20} w={52} d={40} h={24} c={PALE} />
          <Box x={64} y={-126} w={176} d={252} h={16} c={{ top: "var(--a-2f3b70)", left: "var(--a-26305c)", right: "var(--a-141a34)" }} />
          {rows.map((t, i) => {
            const y = -114 + i * 60, late = i === 3;
            return (
              <g key={t}>
                <Box x={78} y={y} z={16} w={148} d={44} h={late ? 8 : 30} c={late ? CELL : i === 0 ? PALE : VIOLET} />
                <Top p={[88, y + 29, late ? 24 : 46]}><T x={0} y={0} size={17} fill={late ? QUIET : INK}>{t}</T></Top>
                {!late && <Tick p={[204, y + 22, 46]} s={0.75} stroke={i ? "#4a3694" : BLUE} />}
              </g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

/** A company's own door: people with its address go in, and each gets a part to play. */
export function ArtCompany() {
  return (
    <Pic whole box="-320 -285 640 440" label="People walking to a company's own building, one of them already inside">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /><DrumShade id={`${id}p`} a="#b9c8f2" b="#ffffff" c="#7387c4" /><DrumShade id={`${id}q`} a="var(--a-36446e)" b="var(--a-53648f)" c="var(--a-232e50)" /></defs>
          <Floor />
          <Box x={-60} y={-180} w={210} d={150} h={12} c={DARK} edge={FAINT} />
          <Box x={-44} y={-164} z={12} w={178} d={118} h={170} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Left p={[-44, -46, 178]}>
            <T x={16} y={30} size={19} fill={DEEP}>acme.com</T>
            {Array.from({ length: 8 }, (_, i) => <rect key={i} x={16 + (i % 4) * 38} y={48 + Math.floor(i / 4) * 34} width="26" height="22" rx="3" fill={i === 2 || i === 5 ? "#fff" : "#4a3694"} opacity={i === 2 || i === 5 ? 1 : 0.45} />)}
            <rect x="70" y="118" width="38" height="52" rx="4" fill="#1d1546" />
          </Left>
          <Path d={[[45, -44, 4], [45, 60, 4], [-190, 60, 4]]} stroke="var(--a-c9d8ff)" w={2} dash="4 6" />
          {([[45, 24], [-40, 60], [-130, 60]] as const).map(([x, y], i) => (
            <g key={i}><Drum p={[x, y, 0]} r={17} h={40} c={{ side: `url(#${id}${i ? "q" : "p"})`, top: i ? "var(--a-53648f)" : "#fff" }} /><circle cx={at(x, y, 0)[0]} cy={at(x, y, 62)[1]} r="15" fill={`url(#${id}${i ? "q" : "p"})`} /></g>
          ))}
        </>
      )}
    </Pic>
  );
}

/** A company's own sign-in handing each group of people its role. */
export function ArtRoles() {
  const roles: [string, number, number][] = [["Admin", -130, 1], ["Member", -28, 3], ["Billing", 74, 2]];
  return (
    <Pic whole box="-330 -230 660 410" label="A company's sign-in joined to three groups, each with a role of its own">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#dfe7fb" to="#92a5d8" /><Shade id={`${id}r`} from="#6478b4" to="var(--a-2a3666)" /><DrumShade id={`${id}p`} a="#8a74d6" b="#ece5ff" c="#5b46ac" /></defs>
          <Floor />
          {roles.map(([t, y]) => <Path key={t} d={[[-90, 0, 4], [-20, 0, 4], [-20, y + 42, 4], [30, y + 42, 4]]} stroke="var(--a-c9d8ff)" w={2} dash="4 6" />)}
          <Box x={-220} y={-70} w={140} d={140} h={12} c={DARK} edge={FAINT} />
          <Box x={-210} y={-60} z={12} w={120} d={120} h={92} c={{ top: "#fff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Top p={[-150, 0, 104]}><g transform="rotate(-45)"><path d="M-13 -3v-8a13 13 0 0 1 26 0v8" fill="none" stroke={BLUE} strokeWidth="5" /><rect x="-20" y="-4" width="40" height="30" rx="6" fill={BLUE} /></g></Top>
          <Left p={[-210, 60, 104]}><T x={13} y={30} size={17} fill={INK}>acme.com</T></Left>
          {roles.map(([t, y, n], i) => (
            <g key={t}>
              <Box x={30} y={y} w={190} d={84} h={16} c={i === 0 ? VIOLET : i === 1 ? MID : CELL} />
              <Top p={[42, y + 70, 16]}><T x={0} y={0} size={20} fill={i === 0 ? DEEP : LIGHT}>{t}</T></Top>
              {Array.from({ length: n }, (_, k) => { const px = 196 - k * 34, py = y + 28, [cx, cy] = at(px, py, 60); return <g key={k}><Drum p={[px, py, 16]} r={11} h={27} c={{ side: `url(#${id}p)`, top: "#fff" }} /><circle cx={cx} cy={cy} r="10" fill={`url(#${id}p)`} /></g>; }).reverse()}
            </g>
          ))}
        </>
      )}
    </Pic>
  );
}

/** A machine with keys of its own, beside a person's. */
export function ArtMachines() {
  return (
    <Pic whole box="-320 -235 640 410" label="A small machine beside two keys, one for a service and one for a person">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <Floor />
          {([["pbm_…", "for a service", -96, PALE, "#1f2c55"], ["pbu_…", "for a person", 10, CELL, "#dfe7ff"]] as [string, string, number, Faces, string][]).map(([k, t, y, c, ink]) => (
            <g key={k}>
              <Box x={-10} y={y} w={220} d={72} h={22} c={c} />
              <Top p={[6, y + 34, 22]}><T x={0} y={0} size={21} fill={ink} code>{k}</T><T x={0} y={22} size={13} fill={ink}>{t}</T></Top>
              <Top p={[180, y + 36, 22]}><circle r="13" fill="none" stroke={ink} strokeWidth="5" /></Top>
            </g>
          ))}
          <Path d={[[-60, -60, 4], [-10, -60, 4]]} stroke="var(--a-c9d8ff)" w={2} />
          <Box x={-206} y={-50} w={136} d={136} h={22} c={MID} />
          <Box x={-196} y={-40} z={22} w={116} d={116} h={104} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Left p={[-196, 76, 126]}><rect x="16" y="24" width="84" height="46" rx="12" fill="#1d1546" /><circle cx="42" cy="47" r="8" fill="#ece5ff" /><circle cx="74" cy="47" r="8" fill="#ece5ff" /></Left>
          <Path d={[[-138, 18, 126], [-138, 18, 158]]} stroke="#cfbfff" w={3} /><circle cx={at(-138, 18, 164)[0]} cy={at(-138, 18, 164)[1]} r="6" fill="#fff" />
        </>
      )}
    </Pic>
  );
}

/** Everything about one person, taken out of the drawer as a single card. */
export function ArtPerson() {
  return (
    <Pic whole box="-320 -305 640 450" label="One person's card lifted out of a drawer of cards">
      {() => (
        <>
          <Floor />
          <Box x={-120} y={-110} w={230} d={220} h={14} c={DARK} edge={FAINT} />
          {[0, 1, 2, 3, 4].map((i) => {
            const y = -96 + i * 42, up = i === 2;
            return (
              <g key={i}>
                <Box x={-108} y={y} z={up ? 92 : 14} w={206} d={10} h={122} c={up ? PALE : { top: "var(--a-53648f)", left: "var(--a-26325c)", right: "var(--a-1b2447)" }} />
                <Left p={[-108, y + 10, (up ? 92 : 14) + 122]}>
                  <circle cx="30" cy="31" r="14" fill={up ? "#8fb2ff" : "var(--a-4a5b92)"} />
                  {up ? <><T x={54} y={29} size={16} fill={INK}>Ada Okafor</T><T x={54} y={45} size={11} fill="#4d5a86" code>export.json</T></> : <rect x="54" y="27" width="84" height="7" rx="3.5" fill="var(--a-4a5b92)" />}
                  {[0, 1, 2].map((k) => <rect key={k} x="16" y={64 + k * 15} width={[150, 118, 134][k]} height="6" rx="3" fill={up ? "#a9bbf0" : "var(--a-36446e)"} />)}
                </Left>
              </g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

/** What a project uses, each in a glass as tall as the plan allows. */
export function ArtMeter() {
  const all: [string, number][] = [["Requests", 0.62], ["Traffic", 0.38], ["Realtime", 0.5], ["People", 0.24], ["Files", 0.8]], w = 66, H = 150;
  return (
    <Pic whole box="-330 -285 660 480" label="Five glasses filled to different heights, one for each thing a project uses">
      {() => (
        <>
          <Floor />
          {all.map(([t, full], i) => {
            const x = (i - 2.5) * 88 + 11, c = i === 4 ? PALE : i % 2 ? VIOLET : { top: "#8fb2ff", left: "#4467d8", right: "var(--a-2a429c)" };
            return (
              <g key={t}>
                <Cage part="back" x={x} y={-w / 2} w={w} d={w} h={H} />
                <Box x={x} y={-w / 2} w={w} d={w} h={H * full} c={c} />
                <Cage part="front" x={x} y={-w / 2} w={w} d={w} h={H} />
                <Left p={[x, w / 2, -8]}><T x={0} y={13} size={14} fill={LIGHT}>{t}</T></Left>
              </g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

/** Many services becoming one program beside its database. */
export function ArtOne() {
  const old: [number, number][] = [[-250, -70], [-190, -110], [-250, 10], [-180, -30], [-250, 90], [-180, 50], [-110, -70], [-110, 10], [-110, 90]];
  return (
    <Pic whole box="-350 -245 700 440" label="Nine separate services, drawn as outlines, becoming one block standing on its database">
      {(id) => (
        <>
          <defs>
            <DrumShade id={`${id}d`} a="var(--a-24315f)" b="var(--a-40589f)" c="var(--a-0d1228)" />
            <Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" />
          </defs>
          <Floor />
          {[...old].sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([x, y]) => (
            <g key={`${x}${y}`}>
              <Path d={[[x + 22, y + 22, 2], [-40, y + 22, 2], [-40, 20, 2], [60, 20, 2]]} stroke={FAINT} dash="3 5" />
              <Cage part="back" x={x} y={y} w={44} d={44} h={40} /><Cage part="front" x={x} y={y} w={44} d={44} h={40} />
            </g>
          ))}
          <g transform="translate(120 40)">
            {[0, 1, 2].map((k) => <Drum key={k} p={[20, -20, k * 32]} r={84} h={26} c={{ side: `url(#${id}d)`, top: k === 2 ? "var(--a-83a0ee)" : "var(--a-5871bd)" }} />)}
            <Box x={-32} y={-72} z={90} w={104} d={104} h={96} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
            <Top p={[20, -20, 186]}><T x={0} y={13} size={36} anchor="middle" fill="#2c2160" code>{"<>"}</T></Top>
          </g>
        </>
      )}
    </Pic>
  );
}

/** A letter at its new address; the old one is an outline. */
export function ArtAddress({ from = "old address", to = "new address" }: { from?: string; to?: string }) {
  return (
    <Pic whole box="-330 -225 660 400" label="A letter that has moved from an old address, now empty, to a new one">
      {() => (
        <>
          <Floor />
          <Cage part="back" x={-230} y={-70} w={170} d={130} h={20} stroke={FAINT} /><Cage part="front" x={-230} y={-70} w={170} d={130} h={20} />
          <Left p={[-230, 74, -6]}><T x={0} y={12} size={14} fill={QUIET} code>{from}</T><path d="M0 7.500h138" stroke={QUIET} strokeWidth="1.500" /></Left>
          <path d={(() => { const [a, b] = at(-145, -5, 40), [c, d] = at(110, -5, 120); return `M${a} ${b}Q${(a + c) / 2} ${b - 170} ${c} ${d}`; })()} fill="none" stroke={WIRE} strokeWidth="1.500" strokeDasharray="3 5" />
          <Box x={20} y={-80} w={190} d={150} h={20} c={VIOLET} />
          <Left p={[20, 84, -6]}><T x={0} y={12} size={14} fill={LIGHT} code>{to}</T></Left>
          <Box x={34} y={-66} z={46} w={162} d={122} h={14} c={PALE} />
          <Top p={[34, -66, 60]}><path d="M8 9L81 74L154 9" fill="none" stroke={BLUE} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" /></Top>
        </>
      )}
    </Pic>
  );
}

/** Three notes coming out of a bell. */
export function ArtNotices() {
  const notes = [["A security fix is waiting", CELL, LIGHT], ["An update did not finish", MID, LIGHT], ["A new version is out", PALE, INK]] as [string, Faces, string][];
  return (
    <Pic whole box="-330 -245 660 420" label="Three notices standing in front of a bell">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <Floor />
          <Box x={-60} y={-190} w={140} d={140} h={96} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Top p={[10, -120, 96]}><g transform="rotate(-45) scale(1.700)"><path d="M-17 10c5-5 5-10 5-15a12 12 0 0 1 24 0c0 5 0 10 5 15z" fill="none" stroke="#4a3694" strokeWidth="4" strokeLinejoin="round" /><path d="M-4 17a4.500 4.500 0 0 0 8 0" fill="none" stroke="#4a3694" strokeWidth="4" strokeLinecap="round" /></g></Top>
          {notes.map(([t, c, ink], i) => (
            <g key={t}>
              <Box x={-150 + i * 10} y={-20 + i * 56} w={262} d={12} h={58} c={c} />
              <Left p={[-150 + i * 10, -8 + i * 56, 58]}><circle cx="24" cy="29" r="7" fill={i === 1 ? "#ff9d9d" : i ? BLUE : "#8fb2ff"} /><T x={44} y={34} size={16} fill={ink}>{t}</T></Left>
            </g>
          ))}
        </>
      )}
    </Pic>
  );
}

/** A page of code, and Pawa's panel standing over its right side with two lines it would change. */
export function ArtPawa() {
  return (
    <Pic whole box="-330 -300 660 480" label="Pawa's panel standing over a page of code, offering a change">
      {(id) => (
        <>
          <defs><Shade id={`${id}p`} from="#ffffff" to="#cfd9f8" /></defs>
          <Floor />
          <Box x={-200} y={-70} w={400} d={170} h={12} c={DARK} edge={FAINT} />
          <Box x={-180} y={-40} z={12} w={340} d={14} h={200} c={MID} />
          <Left p={[-174, -26, 206]}>
            <rect width="328" height="188" rx="4" fill="#0b0e1f" />
            {[[0, 120], [0, 74], [1, 150], [1, 96], [2, 130], [1, 60], [0, 40]].map(([depth, w], i) => <rect key={i} x={18 + depth * 18} y={20 + i * 22} width={w} height="7" rx="3.5" fill={i === 3 ? "#8fb0ff" : "#46558a"} />)}
          </Left>
          <Box x={30} y={50} z={12} w={160} d={14} h={226} c={VIOLET} />
          <Left p={[36, 64, 232]}>
            <rect width="148" height="214" rx="4" fill={`url(#${id}p)`} />
            <T x={14} y={28} size={16} fill={INK}>Pawa</T>
            <rect x="46" y="44" width="90" height="24" rx="8" fill="#d6defa" /><rect x="56" y="53" width="66" height="6" rx="3" fill="#6d86d8" />
            {[96, 116].map((y, i) => <g key={y}><rect x="12" y={y - 8} width="124" height="17" rx="3" fill={i ? "#c9efd6" : "#fbd3d5"} /><rect x="22" y={y - 3} width={i ? 98 : 70} height="6" rx="3" fill={i ? "#2f8f56" : "#c0525c"} /></g>)}
            <rect x="12" y="142" width="66" height="22" rx="6" fill={DEEP} /><T x={33} y={158} size={13} fill="#fff">Yes</T>
          </Left>
        </>
      )}
    </Pic>
  );
}

/** Studio as a standing window: its list of pages, and a table with a row picked. */
export function ArtStudio() {
  const w = 350, h = 232;
  return (
    <Pic whole box="-320 -330 640 500" label="Studio as a standing window with a list of pages and a table">
      {(id) => (
        <>
          <defs><Shade id={`${id}w`} from="#ffffff" to="#c3d0f5" /></defs>
          <Floor />
          <Box x={-w / 2 - 20} y={-60} w={w + 40} d={110} h={12} c={DARK} edge={FAINT} />
          <Box x={-w / 2} y={-14} z={12} w={w} d={16} h={h} c={{ top: "#ece5ff", left: "#a994ee", right: "#5b46ac" }} />
          <Left p={[-w / 2 + 6, 2, h + 6]}>
            <rect width={w - 12} height={h - 12} rx="4" fill="#0b0e1f" />
            <rect width="92" height={h - 12} rx="4" fill="#151b38" />
            {["Overview", "Tables", "People", "Files", "Functions", "Mail"].map((t, i) => <g key={t}>{i === 1 && <rect x="8" y={33 + i * 27} width="76" height="21" rx="5" fill="#2c396b" />}<T x={16} y={48 + i * 27} size={12} fill={i === 1 ? "#fff" : "#8f9bbd"}>{t}</T></g>)}
            <T x={108} y={28} size={15} fill="#fff">orders</T>
            {[0, 1, 2, 3, 4].map((r) => (
              <g key={r} transform={`translate(106 ${44 + r * 33})`}>
                <rect width="222" height="26" rx="5" fill={r === 2 ? `url(#${id}w)` : "#1a2347"} />
                {[14, 78, 160].map((x, k) => <rect key={x} x={x} y="10" width={[40, 62, 44][k]} height="6" rx="3" fill={r === 2 ? "#6d86d8" : "#46558a"} />)}
              </g>
            ))}
          </Left>
        </>
      )}
    </Pic>
  );
}

/** The version itself, cut into a stack of plates. For the small releases. */
export function ArtVersion({ to = "2.0" }: { to?: string }) {
  const size = Math.min(84, 300 / Math.max(3, to.length) * 1.35);
  return (
    <Pic whole box="-320 -225 640 400" label={`The number ${to} on a stack of plates`}>
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <Floor />
          {[CELL, MID, { top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }].map((c, i) => <Box key={i} x={-130} y={-95} z={i * 34} w={260} d={190} h={24} c={c} />)}
          <Top p={[0, 0, 92]}><T x={0} y={size * 0.36} size={size} anchor="middle" fill="#2c2160">{to}</T></Top>
        </>
      )}
    </Pic>
  );
}

/** Every part checked on a real server before it goes out. */
export function ArtChecks() {
  return (
    <Pic whole box="-320 -225 640 400" label="A row of servers, each with a tick, and one still being checked">
      {() => (
        <>
          <Floor />
          {[0, 1, 2, 3].map((i) => {
            const x = (i - 2) * 104, last = i === 3;
            return (
              <g key={i}>
                {[0, 1, 2].map((k) => <Box key={k} x={x} y={-62} z={k * 40} w={88} d={124} h={34} c={last ? CELL : k === 2 ? VIOLET : MID} />)}
                {!last && <Tick p={[x + 44, 0, 114]} s={1.5} stroke="#4a3694" />}
                {[0, 1, 2].map((k) => <Left key={k} p={[x + 12, 62, k * 40 + 34]}><circle cx="5" cy="17" r="4" fill={last ? RED.top : "#8fb2ff"} opacity={last && k ? 0.3 : 1} /><rect x="18" y="14" width="42" height="6" rx="3" fill="var(--a-7d8bb8)" /></Left>)}
              </g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

type Given = { from?: string; to?: string };
/** Every picture a release may name. */
export const ART: Record<string, (p: Given) => ReactElement> = {
  updates: ArtUpdates, choice: ArtChoice, postgres: ArtPostgres, status: ArtStatus, inside: ArtInside, folder: ArtFolder, guide: ArtGuide,
  parts: ArtParts, import: ArtImport, company: ArtCompany, roles: ArtRoles, machines: ArtMachines, person: ArtPerson, meter: ArtMeter, one: ArtOne,
  address: ArtAddress, notices: ArtNotices, studio: ArtStudio, pawa: ArtPawa, version: ArtVersion, checks: ArtChecks,
  "sign-in": ArtSignIn, rules: ArtRules, data: ArtData, files: ArtFiles, live: ArtLive, work: ArtWork, layers: ArtLayers, versions: ArtVersions, found: ArtFound, webhooks: ArtHooks,
};
