import { CELL, DARK, Floor, Left, PALE, Path, Pic, T, Top } from "./BentoArt";
import { at, Box, Shade } from "./Art";

/*
 * Pictures for the pages that had none, in the same block world as BentoArt.tsx: sign-in, access rules, API keys, mail and
 * webhooks. They are used on the share images (scripts/seo/og.mjs).
 */

const VIOLET = { top: "#ece5ff", left: "#a994ee", right: "#5b46ac" };
const RED = { top: "#ff9d9d", left: "#e06a72", right: "#9c3b4c" };
const MID = { top: "var(--a-53648f)", left: "var(--a-36446e)", right: "var(--a-232e50)" };
const WIRE = "rgb(var(--art-line)/0.4)";

/** Three ways in, one account. */
export function ArtSignIn() {
  const ways = ["Passkey", "Google", "Password"];
  return (
    <Pic whole box="-300 -215 600 400" label="Three ways to sign in, each leading to the same account">
      {() => (
        <>
          <Floor />
          {ways.map((t, i) => <Path key={t} d={[[-130, (i - 1) * 90, 8], [40, (i - 1) * 90, 8], [40, 0, 8], [110, 0, 8]]} stroke={WIRE} dash="3 5" />)}
          {ways.map((t, i) => (
            <g key={t}>
              <Box x={-210} y={(i - 1) * 90 - 32} w={80} d={64} h={26} c={i ? CELL : PALE} />
              <Left p={[-204, (i - 1) * 90 + 32, 22]}><T x={0} y={12} size={14} fill={i ? "var(--a-dfe7ff)" : "#141a33"}>{t}</T></Left>
            </g>
          ))}
          <Box x={90} y={-60} w={120} d={120} h={16} c={DARK} edge="rgb(var(--art-line)/0.18)" />
          <Box x={120} y={-30} z={16} w={60} d={60} h={74} c={VIOLET} />
          <Top p={[150, 0, 90]}><circle r="13" fill="#4a3694" /></Top>
        </>
      )}
    </Pic>
  );
}

/** A wall with one gate: what the rule allows goes through, the rest stops. */
export function ArtRules() {
  return (
    <Pic whole box="-300 -215 600 400" label="Requests reaching a rule: the allowed one passes through, the others stop">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /></defs>
          <Floor />
          {[-90, 0, 90].map((y) => <Path key={y} d={[[-220, y, 4], [y ? -40 : 190, y, 4]]} stroke={WIRE} dash="3 5" />)}
          <Box x={-10} y={-150} w={20} d={120} h={96} c={MID} />
          <Box x={-150} y={-112} w={52} d={44} h={30} c={RED} />
          <Box x={-10} y={30} w={20} d={120} h={96} c={MID} />
          <Box x={110} y={-26} w={60} d={52} h={34} c={PALE} />
          <Top p={[140, 0, 34]}><path d="M-11 1l7 7L12 -8" fill="none" stroke="#3558c8" strokeWidth="5" strokeLinecap="round" /></Top>
          <Box x={-150} y={68} w={52} d={44} h={30} c={RED} />
          <Box x={-10} y={-30} z={96} w={20} d={60} h={18} c={{ ...VIOLET, left: `url(#${id}l)` }} />
        </>
      )}
    </Pic>
  );
}

/** Two keys side by side: one for the browser, one that stays on the server. */
export function ArtKeys() {
  const key = (y: number, c: typeof PALE, name: string, ink: string) => (
    <g>
      <Box x={-180} y={y} w={270} d={70} h={24} c={c} />
      <Left p={[-164, y + 70, 24]}><T x={0} y={17} size={15} fill={ink} code>{name}</T></Left>
      <Top p={[55, y + 35, 24]}><circle r="15" fill="none" stroke={ink} strokeWidth="5" /></Top>
    </g>
  );
  return (
    <Pic whole box="-300 -215 600 400" label="A publishable key and a secret key beside a lock">
      {() => (
        <>
          <Floor />
          {key(-100, CELL, "pb_pk_…", "#dfe7ff")}
          {key(20, PALE, "pb_sk_…", "#1f2c55")}
          <Box x={120} y={-50} w={90} d={90} h={90} c={VIOLET} />
          <Left p={[120, 40, 90]}><rect x="30" y="42" width="30" height="26" rx="5" fill="#2c2160" /><path d="M36 42v-8a9 9 0 0 1 18 0v8" fill="none" stroke="#2c2160" strokeWidth="5" /></Left>
        </>
      )}
    </Pic>
  );
}

/** A letter leaving a stack of templates. */
export function ArtPost() {
  return (
    <Pic whole box="-300 -225 600 400" label="An email lifting off a stack of templates">
      {() => (
        <>
          <Floor />
          {[0, 1, 2].map((i) => <Box key={i} x={-110} y={-80} z={i * 22} w={200} d={140} h={14} c={i === 2 ? MID : CELL} />)}
          {([[-110, 60], [90, 60], [90, -80]] as const).map(([x, y]) => <Path key={`${x}${y}`} d={[[x, y, 58], [x, y, 120]]} stroke={WIRE} dash="2 4" />)}
          <Box x={-110} y={-80} z={120} w={200} d={140} h={12} c={PALE} />
          <Top p={[-110, -80, 132]}><path d="M6 8L100 82L194 8" fill="none" stroke="#3558c8" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" /></Top>
        </>
      )}
    </Pic>
  );
}

/** Two servers passing signed events both ways. */
export function ArtHooks() {
  const line = (y: number) => [at(-130, y, 30), at(130, y, 30)].map((p) => p.join(",")).join(" ");
  return (
    <Pic whole box="-320 -215 640 400" label="Signed events travelling both ways between two services">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <Floor />
          {[-34, 34].map((y) => <polyline key={y} points={line(y)} fill="none" stroke={WIRE} strokeWidth="1.5" strokeDasharray="3 5" />)}
          <Box x={-230} y={-60} w={100} d={120} h={90} c={MID} />
          <Box x={-50} y={-54} z={24} w={40} d={40} h={16} c={PALE} />
          <Box x={30} y={14} z={24} w={40} d={40} h={16} c={PALE} />
          <Box x={130} y={-60} w={100} d={120} h={90} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Left p={[-218, 60, 62]}><T x={0} y={0} size={14} fill="#dfe7ff">Stripe</T></Left>
          <Left p={[142, 60, 62]}><T x={0} y={0} size={14} fill="#1d1546">your app</T></Left>
        </>
      )}
    </Pic>
  );
}
