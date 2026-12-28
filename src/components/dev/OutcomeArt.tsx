import { CELL, DARK, Left, PALE, Path, Pic, T, Top } from "./BentoArt";
import { at, Box, Shade } from "./Art";

/*
 * Five more pictures in the block world of the bento, one for each outcome in the row under it: one project made of layers, a job
 * that gets there on the third try, a small server with a big number, an old version coming back, the one request that failed.
 * The movements are the bn- classes in styles.css.
 */

const VIOLET = { top: "#ece5ff", left: "#a994ee", right: "#5b46ac" };
const RED = { top: "#ff9d9d", left: "#e06a72", right: "#9c3b4c" };

export function ArtLayers() {
  const parts = ["Database", "Sign-in", "Files", "Functions", "Mail"], w = 200, d = 140, pitch = 41;
  return (
    <Pic whole box="-350 -308 700 448" label="Five layers stacked into one project: database, sign-in, files, functions and mail">
      {() => (
        <>
          {parts.map((n, i) => {
            const c = i === 4 ? PALE : i === 3 ? VIOLET : { top: "var(--a-53648f)", left: ["var(--a-26325c)", "var(--a-2f3d6e)", "var(--a-3a4a82)"][i], right: "var(--a-1b2447)" };
            return (
              <g key={n} className={`bn-layer bn-layer-${i}`}><g className="bn-breathe" style={{ animationDelay: `${i * -0.5}s` }}>
                <Box x={-w / 2} y={-d / 2} z={i * pitch} w={w} d={d} h={28} c={c} />
                <Left p={[-w / 2 + 14, d / 2, i * pitch + 28]}><T x={0} y={19.5} size={16} fill={i > 2 ? "#1d1546" : "var(--a-dfe7ff)"}>{n}</T></Left>
              </g></g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

export function ArtTries() {
  const step = 150, s = 62, pads = ["1st try", "2nd try", "sent"];
  const hop = (i: number) => { const [ax, ay] = at(i * step - step, 0, s + 26), [bx, by] = at(i * step, 0, s + 26); return `M${ax} ${ay}Q${(ax + bx) / 2} ${Math.min(ay, by) - 70} ${bx} ${by}`; };
  return (
    <Pic whole box="-300 -205 600 375" label="A job that fails twice and is sent on the third try">
      {() => (
        <>
          {pads.map((t, i) => (
            <g key={t}>
              <Box x={(i - 1) * step - 50} y={-50} w={100} d={100} h={14} c={i === 2 ? { top: "var(--a-53648f)", left: "var(--a-36446e)", right: "var(--a-232e50)" } : DARK} edge="rgb(var(--art-line)/0.18)" />
              <Left p={[(i - 1) * step - 44, 50, -8]}><T x={0} y={12} size={15} fill={i === 2 ? "var(--a-dfe7ff)" : "var(--a-8f9bbd)"}>{t}</T></Left>
            </g>
          ))}
          {[0, 1].map((i) => <path key={i} d={hop(i)} fill="none" stroke="rgb(var(--art-line)/0.4)" strokeWidth="1.5" strokeDasharray="3 5" />)}
          <g className="bn-hop"><g className="bn-hop-try">
            <Box x={-step - s / 2} y={-s / 2} z={14} w={s} d={s} h={46} c={{ top: "var(--a-7d8bb8)", left: "var(--a-46558a)", right: "var(--a-2b3763)" }} />
            <Top p={[-step, 0, 60]}><path className="bn-hop-no" d="M-9 -9L9 9M9 -9L-9 9" stroke="var(--a-ff9c9c)" strokeWidth="5" strokeLinecap="round" /></Top>
          </g></g>
          <g className="bn-hop-done">
            <Box x={step - s / 2} y={-s / 2} z={14} w={s} d={s} h={46} c={PALE} />
            <Top p={[step, 0, 60]}><path d="M-12 1l8 8L13 -9" fill="none" stroke="#3558c8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></Top>
          </g>
        </>
      )}
    </Pic>
  );
}

export function ArtSmall() {
  const lanes = [-60, -20, 20, 60];
  return (
    <Pic whole box="-330 -222 660 412" label="One small server with requests streaming through it, and the number it answered: 111,346">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          {lanes.map((y, i) => (
            <g key={y}>
              <Path d={[[-900, y - 40, 0], [900, y - 40, 0]]} stroke="rgb(var(--art-line)/0.16)" />
              <polyline className="bn-stream" style={{ animationDelay: `${i * -0.7}s` }} points={[at(-900, y - 40, 0), at(900, y - 40, 0)].map((p) => p.join(",")).join(" ")} pathLength={100} fill="none" stroke="var(--a-c9d8ff)" strokeWidth="3" strokeLinecap="round" strokeDasharray="1.5 4.75" />
            </g>
          ))}
          <Box x={-76} y={-116} w={152} d={152} h={104} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Left p={[-62, 36, 88]}><T x={0} y={0} size={15} fill="#1d1546" code>1 core</T><T x={0} y={20} size={15} fill="#1d1546" code>512 MB</T></Left>
          <Top p={[0, -40, 104]}><g className="bn-code"><rect x="-26" y="-26" width="52" height="52" rx="8" fill="none" stroke="#4a3694" strokeWidth="5" /><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#4a3694" /></g></Top>
          <Top p={[-176, 118, 0]}><T x={0} y={0} size={74} fill="var(--a-f2f3f8)">111,346</T></Top>
        </>
      )}
    </Pic>
  );
}

export function ArtVersions() {
  const w = 190, h = 150, pages: [string, number[]][] = [["Version 5", [96, 128, 70, 112]], ["Version 6", [112, 80, 134, 96]], ["Version 7", [90, 130, 104, 60]]];
  return (
    <Pic whole box="-300 -248 600 375" label="Three versions of a function standing in a row, with an earlier one lifted out">
      {() => (
        <>
          {pages.map(([t, lines], i) => {
            const y = (i - 1) * 74 - 20, x = -w / 2 + 6, back = i === 1;
            return (
              <g key={t} className={back ? "bn-back" : undefined}><g className={back ? "bn-lift" : undefined}>
                <Box x={x} y={y} w={w} d={14} h={h} c={back ? PALE : { top: "var(--a-53648f)", left: "var(--a-26325c)", right: "var(--a-1b2447)" }} />
                <Left p={[x, y + 14, h]}>
                  <T x={16} y={27} size={16} fill={back ? "#141a33" : "var(--a-dfe7ff)"}>{t}</T>
                  {lines.map((n, k) => <rect key={k} x={16 + (k % 3 ? 14 : 0)} y={46 + k * 20} width={n} height="7" rx="3.5" fill={back ? "#7f95dc" : "var(--a-4a5b92)"} />)}
                </Left>
              </g></g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

export function ArtFound() {
  const s = 44, gap = 6, nx = 8, ny = 6, bad = [4, 2], ox = -(nx * (s + gap)) / 2, oy = -(ny * (s + gap)) / 2 + 26;
  const spot = (i: number, j: number) => [ox + i * (s + gap), oy + j * (s + gap)] as const;
  const [bx, by] = spot(bad[0], bad[1]);
  return (
    <Pic whole box="-330 -232 660 412" label="Many requests side by side, one of them red and lifted, with a note saying why it failed">
      {() => (
        <>
          {Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => {
            const [x, y] = spot(i, j);
            if (i === bad[0] && j === bad[1]) return <g key={`${i}-${j}`} className="bn-bad"><Box x={x} y={y} w={s} d={s} h={58} c={RED} /></g>;
            return <g key={`${i}-${j}`} className="bn-ripple" style={{ animationDelay: `${(i + j) * 80}ms` }}><Box x={x} y={y} w={s} d={s} h={10} c={(i * 5 + j * 3) % 7 === 0 ? { top: "var(--a-53648f)", left: "var(--a-36446e)", right: "var(--a-232e50)" } : CELL} /></g>;
          }))}
          <g className="bn-note"><g className="bn-breathe">
            <Path d={[[bx + s / 2, by + s / 2, 62], [bx + s / 2, by + s / 2, 92]]} stroke="var(--a-ff9c9c)" w={2} />
            <Box x={bx - 78} y={by + s / 2 - 5} z={92} w={200} d={10} h={74} c={PALE} />
            <Left p={[bx - 78, by + s / 2 + 5, 166]}>
              <T x={14} y={27} size={16} fill="#141a33">product_id was empty</T>
              <T x={14} y={52} size={13} fill="#4d5a86" code>checkout.ts, line 5</T>
            </Left>
          </g></g>
        </>
      )}
    </Pic>
  );
}
