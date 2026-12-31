import { useState } from "react";

import { at, Box } from "@/components/dev/Art";
import { CELL, Floor, Left, PALE, Pic, T } from "@/components/dev/BentoArt";
import { isSmall, type Release } from "@/lib/releases";

const VIOLET = { top: "#ece5ff", left: "#a994ee", right: "#5b46ac" };
const MID = { top: "var(--a-53648f)", left: "var(--a-36446e)", right: "var(--a-232e50)" };
const W = 58, D = 104, GAP = 7;
/** A title on two lines, broken near its middle. */
const halves = (t: string) => { const words = t.split(" "); let a = ""; while (words.length && a.length + words[0].length / 2 < t.length / 2) a += `${words.shift()} `; return [a.trim(), words.join(" ")]; };

/** Every release as a block, as tall as there is new in it, oldest at the back. Each one leads to its notes below; the one pointed at is named. */
export function Skyline({ releases }: { releases: Release[] }) {
  const all = [...releases].reverse(), last = all.length - 1;
  const [pointed, setPointed] = useState<string>();
  const found = all.findIndex((r) => r.version === pointed), hot = found < 0 ? last : found;
  const heights = all.map((r) => (isSmall(r) ? 30 : 40 + r.sections.reduce((n, s) => n + (s.picture ? 20 : 6), 0)));
  const x0 = -(all.length * (W + GAP)) / 2, x = (i: number) => x0 + i * (W + GAP);
  const [nx, ny] = at(x(hot) + W / 2, 0, heights[hot]), [, ly] = at(x(hot) + W / 2, 0, Math.max(...heights.slice(hot, hot + 3)) + 104);
  const name = halves(all[hot].title);
  return (
    <Pic whole box="-420 -352 1010 620" label="Every release of Pawabase as a row of blocks, taller when more is new">
      {() => (
        <>
          <Floor />
          {all.map((r, i) => {
            const on = i === hot, h = heights[i];
            return (
              <a key={r.version} href={`#v${r.version}`} aria-label={`Pawabase ${r.version}: ${r.title}`} onMouseEnter={() => setPointed(r.version)} onFocus={() => setPointed(r.version)} className="cursor-pointer outline-none">
                <Box x={x(i)} y={-D / 2} w={W} d={D} h={h} c={on ? (i === last ? VIOLET : PALE) : i % 2 ? CELL : MID} />
                <Left p={[x(i), D / 2, h]}><T x={W / 2} y={21} size={16} anchor="middle" fill={on ? "#1d1546" : "var(--a-c4d0ee)"}>{r.version}</T></Left>
              </a>
            );
          })}
          <g className="pointer-events-none max-lg:hidden">
            <path d={`M${nx} ${ny - 6}V${ly}`} stroke="rgb(var(--art-line)/0.5)" strokeWidth="1.500" />
            {name.map((l, i) => <text key={i} x={nx + 14} y={ly + 14 + i * 23} fontSize="19" fill="var(--ink)">{l}</text>)}
          </g>
        </>
      )}
    </Pic>
  );
}
