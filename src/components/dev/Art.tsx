import { useId, type ReactNode } from "react";

/*
 * Pawabase's own pictures: solid blocks drawn at one angle, in the site's own blue, violet and white on its
 * dark stage, with a fine grain over everything. Each one says a
 * single thing (many requests, one core, a small download, two parts), so it can stand without a caption. Drawn in code: no image
 * files, sharp at any size, and nothing moves.
 */

const C = Math.cos(Math.PI / 6), S = 0.5;
/** A point in the block world (x to the right-front, y to the left-front, z up) on the flat picture. */
export const at = (x: number, y: number, z: number) => [(x - y) * C, (x + y) * S - z] as const;
const pts = (list: (readonly [number, number])[]) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

type Faces = { top: string; left: string; right: string };
export function Box({ x = 0, y = 0, z = 0, w, d, h, c, edge }: { x?: number; y?: number; z?: number; w: number; d: number; h: number; c: Faces; edge?: string }) {
  const top = [at(x, y, z + h), at(x + w, y, z + h), at(x + w, y + d, z + h), at(x, y + d, z + h)];
  const left = [at(x, y + d, z + h), at(x + w, y + d, z + h), at(x + w, y + d, z), at(x, y + d, z)];
  const right = [at(x + w, y, z + h), at(x + w, y + d, z + h), at(x + w, y + d, z), at(x + w, y, z)];
  return (
    <g stroke={edge ?? "none"} strokeWidth="0.75" strokeLinejoin="round">
      <polygon points={pts(left)} fill={c.left} /><polygon points={pts(right)} fill={c.right} /><polygon points={pts(top)} fill={c.top} />
    </g>
  );
}
export const Seg = ({ a, b, stroke, dash }: { a: readonly [number, number]; b: readonly [number, number]; stroke: string; dash?: string }) => (
  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={stroke} strokeWidth="1" strokeDasharray={dash} />
);

/** The stage and the grain. The scene is drawn round 0,0 in the middle of a 360 by 360 field and fills any shape it is given. */
function Scene({ children, label }: { children: (id: string) => ReactNode; label: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="-180 -180 360 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="block size-full" style={{ background: "var(--art)" }}>
      <defs>
        <filter id={`${id}g`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.02" />
        </filter>
      </defs>
      {children(id)}
      <rect x="-400" y="-400" width="800" height="800" filter={`url(#${id}g)`} style={{ opacity: "calc(0.2 * var(--grain))" }} />
    </svg>
  );
}
export const Shade = ({ id, from, to }: { id: string; from: string; to: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
);

/** Many requests: a field of columns that climbs toward the back. */
export function ArtMany() {
  const N = 7, step = 32, size = 22;
  const cells: [number, number, number][] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const far = (N - 1 - i + (N - 1 - j)) / (2 * (N - 1));
    cells.push([i, j, 10 + far ** 1.7 * 132 + ((i * 5 + j * 3) % 4) * 7]);
  }
  return (
    <Scene label="A field of columns climbing toward the back">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="var(--a-7d9ff5)" to="var(--a-2c4696)" /><Shade id={`${id}r`} from="var(--a-2b4085)" to="var(--a-10183a)" /></defs>
          {Array.from({ length: 9 }, (_, i) => <Seg key={i} a={[-400, -160 + i * 40]} b={[400, -160 + i * 40]} stroke="rgb(var(--art-line)/0.1)" />)}
          <g transform="translate(0 46) scale(0.74)">
            {cells.map(([i, j, h]) => (
              <Box key={`${i}-${j}`} x={(i - N / 2) * step} y={(j - N / 2) * step} w={size} d={size} h={h} c={{ top: "var(--a-e3ebfe)", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
            ))}
          </g>
        </>
      )}
    </Scene>
  );
}

/** One core: a single chip on its board, the traces running off the edge. */
export function ArtCore() {
  const line = "rgb(var(--art-line)/0.3)";
  return (
    <Scene label="One small chip on a board">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="var(--a-26305c)" to="var(--a-141a34)" /><Shade id={`${id}r`} from="var(--a-171d3b)" to="var(--a-0b0e1f)" /></defs>
          {[-36, -18, 0, 18, 36].map((o, i) => (
            <g key={o}>
              <Seg a={at(o, 50, 0)} b={at(o, 420, 0)} stroke={line} /><Seg a={at(o, -50, 0)} b={at(o, -420, 0)} stroke={line} />
              <Seg a={at(50, o, 0)} b={at(420, o, 0)} stroke={line} /><Seg a={at(-50, o, 0)} b={at(-420, o, 0)} stroke={line} />
              {[at(o, 104 + (i % 3) * 22, 0), at(104 + ((i + 1) % 3) * 22, o, 0), at(o, -104 - ((i + 2) % 3) * 22, 0), at(-104 - (i % 2) * 26, o, 0)].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.6" fill="var(--a-a5c0ff)" />)}
            </g>
          ))}
          <Box x={-58} y={-58} w={116} d={116} h={16} c={{ top: "var(--a-2f3b70)", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Box x={-32} y={-32} z={16} w={64} d={64} h={26} c={{ top: "#ece6ff", left: "#a48eea", right: "#5f4ba6" }} />
        </>
      )}
    </Scene>
  );
}

/** A small download: one little block, inside the outline of what people expect. */
export function ArtSmall() {
  const s = 98, line = "rgb(var(--art-line)/0.38)";
  const v = (x: number, y: number, z: number) => at(x * s, y * s, z * s * 2 - s + 6);
  const edges: [number, number, number, number, number, number, boolean?][] = [
    [-1, -1, 0, 1, -1, 0, true], [-1, -1, 0, -1, 1, 0, true], [-1, -1, 0, -1, -1, 1, true],
    [1, -1, 0, 1, 1, 0], [-1, 1, 0, 1, 1, 0], [1, -1, 0, 1, -1, 1], [1, 1, 0, 1, 1, 1], [-1, 1, 0, -1, 1, 1],
    [-1, -1, 1, 1, -1, 1], [1, -1, 1, 1, 1, 1], [1, 1, 1, -1, 1, 1], [-1, 1, 1, -1, -1, 1],
  ];
  return (
    <Scene label="One small block inside the outline of a much larger one">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#c3cfee" to="#6d7fb4" /><Shade id={`${id}r`} from="var(--a-54659c)" to="var(--a-232c4e)" /></defs>
          <g transform="scale(0.66)">
          {edges.filter((e) => e[6]).map((e, i) => <Seg key={i} a={v(e[0], e[1], e[2])} b={v(e[3], e[4], e[5])} stroke="rgb(var(--art-line)/0.2)" dash="3 4" />)}
          <Box x={-22} y={-22} z={-s + 6} w={44} d={44} h={40} c={{ top: "#ffffff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          {edges.filter((e) => !e[6]).map((e, i) => <Seg key={i} a={v(e[0], e[1], e[2])} b={v(e[3], e[4], e[5])} stroke={line} />)}
          </g>
        </>
      )}
    </Scene>
  );
}

/** Two parts: the program standing on its database. */
export function ArtTwo() {
  const R = 88, ry = R * 0.577, disc = 30;
  return (
    <Scene label="One block standing on a database">
      {(id) => (
        <>
          <defs>
            <linearGradient id={`${id}d`} x1="0" x2="1"><stop offset="0" stopColor="var(--a-24315f)" /><stop offset="0.45" stopColor="var(--a-40589f)" /><stop offset="1" stopColor="var(--a-0d1228)" /></linearGradient>
            <Shade id={`${id}l`} from="#dfe7fb" to="#92a5d8" /><Shade id={`${id}r`} from="#6478b4" to="var(--a-2a3666)" />
          </defs>
          {Array.from({ length: 13 }, (_, i) => <Seg key={i} a={at(-400, (i - 6) * 46, -90)} b={at(400, (i - 6) * 46, -90)} stroke="rgb(var(--art-line)/0.1)" />)}
          <g transform="translate(0 -22) scale(0.86)">
          {[2, 1, 0].map((k) => {
            const y = 26 + k * (disc + 8);
            return (
              <g key={k}>
                <path d={`M${-R} ${y}V${y + disc}A${R} ${ry} 0 0 0 ${R} ${y + disc}V${y}`} fill={`url(#${id}d)`} />
                <ellipse cx="0" cy={y} rx={R} ry={ry} fill={k ? "var(--a-5871bd)" : "var(--a-83a0ee)"} />
              </g>
            );
          })}
          <Box x={-34} y={-34} z={-26} w={68} d={68} h={92} c={{ top: "#ffffff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          </g>
        </>
      )}
    </Scene>
  );
}

/** Memory at rest: a sheet of 144 cells for 512 MB, of which only ten are in use. */
export function ArtRest() {
  const N = 12, step = 21, size = 17, used = new Set(["4,5", "5,5", "6,5", "7,5", "4,6", "5,6", "6,6", "7,6", "5,7", "6,7"]);
  return (
    <Scene label="A sheet of memory cells, nearly all of them free">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <g transform="translate(0 10) scale(0.7)">
            {Array.from({ length: N * N }, (_, k) => {
              const i = Math.floor(k / N), j = k % N, on = used.has(`${i},${j}`);
              return <Box key={k} x={(i - N / 2) * step} y={(j - N / 2) * step} w={size} d={size} h={on ? 44 : 7} c={on ? { top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` } : { top: "var(--a-2c396b)", left: "var(--a-1a2347)", right: "var(--a-121835)" }} />;
            })}
          </g>
        </>
      )}
    </Scene>
  );
}

/** Time to start: a minute laid out as a ring of sixty marks, with the first two lit, and the program in the middle. */
export function ArtStart() {
  const R = 158, marks = Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2 - Math.PI / 4; return { i, x: Math.cos(a) * R, y: Math.sin(a) * R }; }).sort((p, q) => p.x + p.y - q.x - q.y);
  const mark = ({ i, x, y }: { i: number; x: number; y: number }) => <Box key={i} x={x - 4.5} y={y - 4.5} w={9} d={9} h={i < 2 ? 50 : i % 5 ? 6 : 15} c={i < 2 ? { top: "var(--a-fefefe)", left: "var(--a-c4d0ee)", right: "var(--a-7488c4)" } : { top: "var(--a-5871bd)", left: "var(--a-2c3a72)", right: "var(--a-18204a)" }} />;
  return (
    <Scene label="A ring of sixty marks with only the first two lit">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="var(--a-7d9ff5)" to="var(--a-2c4696)" /><Shade id={`${id}r`} from="var(--a-2b4085)" to="var(--a-10183a)" /></defs>
          <g transform="translate(0 14) scale(0.74)">
            {marks.filter((p) => p.x + p.y < 0).map(mark)}
            <Box x={-40} y={-40} w={80} d={80} h={72} c={{ top: "var(--a-e3ebfe)", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
            {marks.filter((p) => p.x + p.y >= 0).map(mark)}
          </g>
        </>
      )}
    </Scene>
  );
}
