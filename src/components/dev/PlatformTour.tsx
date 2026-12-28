import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight2, Clock, Code1 as Code, Copy, Data, DocumentText, Flash, FolderOpen, Hierarchy, Link21, Profile2User, ShieldTick } from "iconsax-react";

import { EditorStage } from "@/pages/products/Mail";
import { TraceStage } from "@/pages/products/Observability";
import { BuilderStage, EachTile } from "@/pages/products/Policies";
import { JobsStage } from "@/pages/products/Queues";
import { ChangesStage } from "@/pages/products/Realtime";
import { InStage } from "@/pages/products/Webhooks";

import { Line } from "./SdkSection";

/*
 * The section under the hero, built the way attio.com builds its "Platform" section: a head across the top, then a sticky list of
 * chapters on the left (a thin blue bar marks the one in view) beside chapters that scroll on the right. Each chapter is a heading
 * line, a short text with three plain points, and a stage with one main screen and one laid over it; some have two small tiles. The left list stays put
 * until the last chapter has gone by. The text is kept small, so the pictures lead.
 */

const INK = "var(--ink)", SOFT = "var(--soft)", FAINT = "var(--faint)", BLUE = "#8fb2ff";
const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";

type Tone = "ok" | "stop" | "wait" | "info" | "dim";
const TONE: Record<Tone, string> = {
  ok: "border-[rgb(108_195_146/0.28)] text-(--t-ok)",
  stop: "border-[rgb(240_138_138/0.28)] text-(--t-stop)",
  wait: "border-[rgb(223_176_106/0.28)] text-(--t-wait)",
  info: "border-[rgb(143_178_255/0.28)] text-(--t-info)",
  dim: "border-(--tone)/[0.12] text-(--soft)",
};
function Tag({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`${mono} shrink-0 rounded-[4px] border px-1.5 py-px text-[10.5px] leading-[15px] ${TONE[tone]}`}>{children}</span>;
}

/* ── the pieces of a stage: a window, and a window laid over it ──────────────────────────────────────────────────────── */

function Win({ title, meta, children, className = "", style }: { title: ReactNode; meta?: ReactNode; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`overflow-hidden rounded-[9px] border border-(--tone)/[0.09] bg-(--panel) shadow-(--frame)  ${className}`} style={style}>
      <div className="flex h-11 items-center gap-2 border-b border-(--line) px-4 text-[12px]" style={{ color: INK }}>
        {title}{meta && <span className={`${mono} ml-auto text-[11px]`} style={{ color: FAINT }}>{meta}</span>}
      </div>
      {children}
    </div>
  );
}
const LIFT = "xl:translate-x-11 !border-(--tone)/[0.09]";

function Row({ name, note, tag, tone, lead }: { name: ReactNode; note?: string; tag?: string; tone?: Tone; lead?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-(--line) px-4 py-[11px] last:border-b-0">
      {lead}
      <div className="min-w-0 flex-1">
        <div className="truncate text-[12.5px]" style={{ color: INK }}>{name}</div>
        {note && <div className="mt-0.5 truncate text-[11.5px]" style={{ color: SOFT }}>{note}</div>}
      </div>
      {tag && tone && <Tag tone={tone}>{tag}</Tag>}
    </div>
  );
}
const Btn = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <span className={`inline-flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-[12px] ${dark ? "border border-[rgb(143_178_255/0.3)] bg-[rgb(143_178_255/0.12)] text-(--t-info)" : "border border-(--line) text-(--soft)"}`}>{children}</span>
);
const initials = (s: string, hue = "rgb(143 178 255 / 0.12)", ink = BLUE) => <span className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-medium" style={{ background: hue, color: ink }}>{s}</span>;

/* ── chapter 1: database as API ───────────────────────────────────────────────────────────────────────────────────── */

function DbStage() {
  const rows: [string, string, string, string, Tone][] = [
    ["1004", "Ada Obi", "₦24,500", "paid", "ok"], ["1005", "Tunde Bello", "₦8,200", "pending", "wait"], ["1006", "Chi Eze", "₦61,000", "paid", "ok"],
    ["1007", "Musa Ali", "₦3,750", "refunded", "dim"], ["1008", "Ife Ade", "₦12,900", "paid", "ok"], ["1009", "Bola Sule", "₦5,400", "pending", "wait"], ["1010", "Kemi Lawal", "₦18,100", "paid", "ok"],
  ];
  return (
    <>
      <Win className="absolute left-0 top-0 h-[560px] w-[620px]" title={<><Data size={16} color={BLUE} variant="TwoTone" />orders</>} meta="7 rows">
        <div className="flex items-center gap-1.5 border-b border-(--line) px-4 py-2"><Btn>Filter</Btn><Btn>Sort</Btn><Btn>Columns</Btn><span className="ml-auto"><Btn dark>+ Add row</Btn></span></div>
        <div className={`${mono} grid grid-cols-[70px_1fr_110px_100px] border-b border-(--line) bg-(--panel-2) px-4 py-2 text-[11px]`} style={{ color: FAINT }}><span>id</span><span>customer</span><span>total</span><span>status</span></div>
        {rows.map(([id, who, total, st, tone]) => (
          <div key={id} className={`grid grid-cols-[70px_1fr_110px_100px] items-center border-b border-(--line) px-4 py-[9px] text-[12px] ${id === "1006" ? "bg-[rgb(143_178_255/0.06)]" : ""}`}>
            <span className={`${mono} text-[11px]`} style={{ color: SOFT }}>{id}</span><span style={{ color: INK }}>{who}</span><span style={{ color: INK }}>{total}</span><span><Tag tone={tone}>{st}</Tag></span>
          </div>
        ))}
      </Win>
      <Win className={`absolute left-[440px] top-[150px] w-[300px] ${LIFT}`} title={<><span className={`${mono} rounded-[4px] bg-[rgb(143_178_255/0.1)] px-1.5 text-[11px] text-(--t-info)`}>GET</span><span className={`${mono} text-[11px]`}>/rest/v1/orders/1006</span></>} meta={<Tag tone="ok">200</Tag>}>
        <pre className={`${mono} m-0 px-4 py-3 text-[11px] leading-[1.75]`} style={{ color: SOFT }}>{`{
  "id": `}<span style={{ color: BLUE }}>1006</span>{`,
  "customer": `}<span className="text-(--t-ok)">"Chi Eze"</span>{`,
  "total": `}<span style={{ color: BLUE }}>61000</span>{`,
  "status": `}<span className="text-(--t-ok)">"paid"</span>{`
}`}</pre>
        <div className={`${mono} border-t border-(--line) px-4 py-2 text-[11px]`} style={{ color: FAINT }}>38 ms · policy “owner or staff”</div>
      </Win>
    </>
  );
}
function LiveTile() {
  return (
    <div className="w-full overflow-hidden rounded-[9px] border border-(--tone)/[0.09] bg-(--panel) shadow-(--frame)">
      <div className="flex items-center gap-2 border-b border-(--line) px-4 py-2.5 text-[12px]" style={{ color: INK }}><span className="size-1.5 rounded-full bg-(--t-ok)" />Orders, live</div>
      <Row name="Order 1011 · Seun Ade" note="just now" tag="new" tone="info" />
      <Row name="Order 1010 · Kemi Lawal" note="2 min ago" tag="paid" tone="ok" />
      <Row name="Order 1009 · Bola Sule" note="5 min ago" tag="pending" tone="wait" />
    </div>
  );
}
function UndoTile() {
  const ev: [string, string, string][] = [["coupon removed", "Ada Obi · Studio", "14:02"], ["note added", "Tunde Bello · Studio", "13:40"], ["orders created", "Ada Obi · Studio", "13:38"]];
  return (
    <div className="w-full">
      {ev.map(([what, who, t], i) => (
        <div key={what} className="relative flex gap-3 pb-5 pl-1">
          <span className="relative z-[1] mt-1.5 size-2.5 shrink-0 rounded-full border bg-(--panel-2)" style={{ borderColor: i ? "#c7ccd6" : BLUE }} />
          {i < ev.length - 1 && <span className="absolute left-[9px] top-4 h-full w-px bg-(--cell)" />}
          <div className="min-w-0 flex-1"><div className={`${mono} text-[12px]`} style={{ color: INK }}>{what}</div><div className="text-[11.5px]" style={{ color: SOFT }}>{who}</div></div>
          <span className={`${mono} text-[11px]`} style={{ color: FAINT }}>{t}</span>
        </div>
      ))}
      <div className="pl-7"><Btn>Undo the last change</Btn></div>
    </div>
  );
}

/* ── chapter 2: sign-up and sign-in ───────────────────────────────────────────────────────────────────────────────── */

const Google = () => (
  <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h6c-.3 1.4-1 2.6-2.2 3.4v2.8h3.6c2.1-1.9 3.2-4.8 3.2-8.2z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.6-2.8c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2v2.9C3.8 20.5 7.6 23 12 23z"/><path fill="#FBBC05" d="M5.7 14c-.2-.7-.4-1.4-.4-2s.1-1.4.4-2V7.1H2C1.4 8.6 1 10.3 1 12s.4 3.4 1 4.9L5.7 14z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2C17.5 2.1 15 1 12 1 7.6 1 3.8 3.5 2 7.1L5.7 10c.9-2.6 3.4-4.6 6.3-4.6z"/></svg>
);
function AuthStage() {
  const field = "mt-1.5 flex h-9 items-center rounded-[8px] border px-3 text-[12px]";
  return (
    <>
      <Win className="absolute left-0 top-0 h-[560px] w-[560px]" title={<><Profile2User size={16} color={BLUE} variant="TwoTone" />Sign-up page</>} meta="acme.app/signup">
        <div className="mx-auto w-[320px] py-7">
          <div className="flex items-center gap-2.5"><span className="grid size-7 place-items-center rounded-[6px] bg-(--key) text-[12px] font-medium text-(--key-ink)">A</span><span className="text-[14px]" style={{ color: INK }}>Create your Acme account</span></div>
          <div className="mt-5 flex h-9 items-center justify-center gap-2 rounded-[8px] border border-(--line) text-[12px]" style={{ color: INK }}><Google />Sign up with Google</div>
          <div className="my-3.5 flex items-center gap-3 text-[11px]" style={{ color: FAINT }}><span className="h-px flex-1 bg-(--tone)/[0.07]" />or<span className="h-px flex-1 bg-(--tone)/[0.07]" /></div>
          <div className="text-[11.5px]" style={{ color: SOFT }}>Work email</div>
          <div className={`${field} border-(--faint)`} style={{ color: INK }}>ada@acme.io</div>
          <div className="mt-3 flex justify-between text-[11.5px]" style={{ color: SOFT }}><span>Password</span><span className="text-(--t-ok)">Strong</span></div>
          <div className={`${field} border-(--line) tracking-[0.3em]`} style={{ color: INK }}>••••••••••••</div>
          <div className="mt-4 grid h-9 place-items-center rounded-[8px] bg-(--key) text-[12px] text-(--key-ink)">Create account</div>
          <div className="mt-3 text-center text-[11.5px]" style={{ color: SOFT }}>Already have an account? <span className="underline underline-offset-2" style={{ color: INK }}>Sign in</span></div>
        </div>
      </Win>
      <Win className={`absolute left-[470px] top-[120px] w-[280px] ${LIFT}`} title={<><ShieldTick size={16} color={BLUE} variant="TwoTone" />Session</>} meta={<Tag tone="ok">active</Tag>}>
        {[["user", "ada@acme.io"], ["organization", "Acme"], ["role", "editor"], ["two-step", "passed"], ["expires", "in 7 days"]].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between border-b border-(--line) px-4 py-[9px] text-[12px] last:border-b-0"><span className={`${mono} text-[11px]`} style={{ color: FAINT }}>{k}</span><span style={{ color: INK }}>{v}</span></div>
        ))}
      </Win>
    </>
  );
}
function OrgTile() {
  return (
    <div className="w-full overflow-hidden rounded-[9px] border border-(--tone)/[0.09] bg-(--panel) shadow-(--frame)">
      <div className="flex items-center gap-2 border-b border-(--line) px-4 py-2.5 text-[12px]" style={{ color: INK }}>Acme · members<span className="ml-auto"><Btn>Invite</Btn></span></div>
      <Row lead={initials("AO")} name="Ada Obi" note="ada@acme.io" tag="owner" tone="info" />
      <Row lead={initials("TB", "rgb(108 195 146/0.14)", "#6cc392")} name="Tunde Bello" note="tunde@acme.io" tag="editor" tone="ok" />
      <Row lead={initials("CE", "rgb(223 176 106/0.14)", "#dfb06a")} name="Chi Eze" note="invited yesterday" tag="viewer" tone="dim" />
    </div>
  );
}
function CodeTile() {
  return (
    <div className="w-[320px] pt-1">
      <div className="text-[12px]" style={{ color: SOFT }}>Enter the code from your authenticator</div>
      <div className="mt-4 flex gap-2">
        {["4", "8", "1", "9", "0", ""].map((d, i) => <span key={i} className={`${mono} grid h-12 w-10 place-items-center rounded-[10px] border bg-(--panel) text-[15px] ${d ? "border-(--line)" : "border-(--faint)"}`} style={{ color: INK }}>{d}</span>)}
      </div>
      <div className="mt-5 text-[12px]" style={{ color: SOFT }}>or use a <span style={{ color: INK }}>passkey</span> · <span style={{ color: INK }}>email code</span></div>
    </div>
  );
}

/* ── chapter 3: functions ─────────────────────────────────────────────────────────────────────────────────────────── */

const CHECKOUT = `export default async (req, ctx) => {
  const { product_id } = await req.json();

  const [order] = await ctx.sql\`
    INSERT INTO orders (owner_id, product_id)
    VALUES (\${ctx.user.id}, \${product_id})
    RETURNING id\`;

  await ctx.queue("send_receipt", { order: order.id });
  return { order: order.id };
};`;
function FunctionStage() {
  return (
    <>
      <Win className="absolute left-0 top-0 h-[560px] w-[620px]" title={<><Code size={16} color={BLUE} />checkout.ts</>} meta="live · version 7">
        <pre className={`${mono} m-0 px-5 py-4 text-[12px] leading-[1.9]`}>
          {CHECKOUT.split("\n").map((l, i) => <div key={i} className="flex whitespace-pre"><span className="w-7 shrink-0 text-(--c-ln)">{i + 1}</span>{l ? <Line text={l} /> : " "}</div>)}
        </pre>
      </Win>
      <Win className={`absolute left-[440px] top-[290px] w-[310px] ${LIFT}`} title={<><Flash size={16} color={BLUE} variant="TwoTone" />Try it</>} meta={<Tag tone="ok">200 · 41 ms</Tag>}>
        <Row name="Signed in as ada@acme.io" note={'{ "product_id": "p_204" }'} />
        <Row name="send_receipt" note="waiting in the queue" tag="queued" tone="info" />
      </Win>
    </>
  );
}

function StartsTile() {
  const t: [typeof Data, string, string][] = [[Link21, "A call", "POST /functions/v1/checkout"], [Flash, "An event", "orders.created"], [Clock, "A schedule", "Mondays at 09:00"], [Hierarchy, "A webhook", "from Paystack"]];
  return (
    <div className="w-full space-y-2">
      {t.map(([Ic, k, v]) => (
        <div key={k} className="flex items-center gap-3 rounded-[10px] border border-(--line) bg-(--panel) px-3.5 py-2.5">
          <span className="grid size-7 place-items-center rounded-[8px] bg-(--panel-2)"><Ic size={15} color="var(--soft)" variant="TwoTone" /></span>
          <span className="text-[12px]" style={{ color: INK }}>{k}</span><span className={`${mono} ml-auto truncate text-[11px]`} style={{ color: SOFT }}>{v}</span>
        </div>
      ))}
    </div>
  );
}
function RetryTile() {
  return (
    <div className="w-full">
      {([["Attempt 1", "timed out", "stop"], ["Attempt 2", "502 from the provider", "stop"], ["Attempt 3", "receipt sent", "ok"]] as [string, string, Tone][]).map(([a, n, tone], i) => (
        <div key={a} className="relative flex items-start gap-3 pb-5">
          <span className="relative z-[1] mt-1 size-2.5 shrink-0 rounded-full" style={{ background: tone === "ok" ? "#6cc392" : "#f08a8a" }} />
          {i < 2 && <span className="absolute left-[4.5px] top-3.5 h-full w-px bg-(--cell)" />}
          <div className="flex-1"><div className="text-[12px]" style={{ color: INK }}>{a}</div><div className="text-[11.5px]" style={{ color: SOFT }}>{n}</div></div>
          <Tag tone={tone}>{tone === "ok" ? "done" : "failed"}</Tag>
        </div>
      ))}
    </div>
  );
}

/* ── chapter 4: storage ───────────────────────────────────────────────────────────────────────────────────────────── */

function StorageStage() {
  const files: [string, string, string, Tone, string][] = [
    ["ada.png", "48 KB · image", "Public", "info", "linear-gradient(135deg,#f6c99b,#e7898a)"],
    ["1006.pdf", "212 KB · invoice", "Shared", "ok", ""],
    ["acme-contract.pdf", "1.4 MB · contract", "Private", "wait", ""],
    ["team.jpg", "2.1 MB · image", "Public", "info", "linear-gradient(135deg,#9bb7f6,#7b8fe0)"],
    ["orders-may.csv", "88 KB · export", "Private", "wait", ""],
  ];
  return (
    <>
      <Win className="absolute left-0 top-0 h-[560px] w-[600px]" title={<><FolderOpen size={16} color={BLUE} variant="TwoTone" />Storage</>} meta="1,204 files · 3.2 GB">
        <div className="flex items-center gap-2 border-b border-(--line) px-4 py-2 text-[12px]"><span style={{ color: SOFT }}>uploads</span><span style={{ color: FAINT }}>/</span><span style={{ color: INK }}>invoices</span><span className="ml-auto"><Btn dark>Upload</Btn></span></div>
        {files.map(([n, note, tag, tone, art]) => (
          <Row key={n} name={n} note={note} tag={tag} tone={tone}
            lead={art ? <span className="size-8 shrink-0 rounded-[6px]" style={{ background: art }} /> : <span className="grid size-8 shrink-0 place-items-center rounded-[6px] bg-(--panel-2)"><DocumentText size={16} color={BLUE} variant="TwoTone" /></span>} />
        ))}
      </Win>
      <Win className={`absolute left-[440px] top-[160px] w-[310px] ${LIFT}`} title={<><Link21 size={16} color={BLUE} variant="TwoTone" />Share 1006.pdf</>}>
        <div className="space-y-3 p-4">
          <div className={`${mono} flex h-9 items-center gap-2 rounded-[8px] border border-(--line) px-3 text-[11px]`} style={{ color: INK }}><span className="truncate">files.acme.app/s/9fK2…</span><Copy size={14} color={SOFT} className="ml-auto shrink-0" /></div>
          <div className="flex items-center justify-between text-[12px]"><span style={{ color: SOFT }}>Expires</span><span className="rounded-[6px] border border-(--line) px-2.5 py-1" style={{ color: INK }}>in 7 days ▾</span></div>
          <div className="flex items-center justify-between text-[12px]"><span style={{ color: SOFT }}>Who can open</span><span style={{ color: INK }}>anyone with the link</span></div>
          <div className="grid h-8 place-items-center rounded-[8px] bg-(--key) text-[12px] text-(--key-ink)">Copy link</div>
        </div>
      </Win>
    </>
  );
}
function SizesTile() {
  return (
    <div className="flex items-end gap-5">
      {[64, 128, 160].map((s) => (
        <div key={s} className="text-center">
          <span className="block rounded-[10px]" style={{ width: s * 0.75, height: s * 0.75, background: "linear-gradient(135deg,#f6c99b,#e7898a)" }} />
          <span className={`${mono} mt-2 block text-[11px]`} style={{ color: FAINT }}>{s} px</span>
        </div>
      ))}
      <div className={`${mono} ml-2 self-center whitespace-nowrap text-[11px] leading-[1.8]`} style={{ color: SOFT }}>ada.png?width=64<br />ada.png?width=128<br />ada.png?width=160</div>
    </div>
  );
}
function RulesTile() {
  return (
    <div className="w-full overflow-hidden rounded-[9px] border border-(--tone)/[0.09] bg-(--panel) shadow-(--frame)">
      <div className="border-b border-(--line) px-4 py-2.5 text-[12px]" style={{ color: INK }}>Bucket rules · invoices</div>
      <Row name="Upload" note="signed-in users" tag="on" tone="ok" />
      <Row name="Read" note="the owner, or staff" tag="on" tone="ok" />
      <Row name="Delete" note="nobody" tag="off" tone="dim" />
    </div>
  );
}

/* ── chapter 5: secure and monitor ────────────────────────────────────────────────────────────────────────────────── */

function KeyTile() {
  return (
    <div className="w-full overflow-hidden rounded-[9px] border border-(--tone)/[0.09] bg-(--panel) shadow-(--frame)">
      <div className="border-b border-(--line) px-4 py-2.5 text-[12px]" style={{ color: INK }}>Nightly report · secret key</div>
      <Row name="May" note="read data, nothing else" />
      <Row name="From" note="102.209.46.0/24" />
      <Row name="Ends" note="31 January" tag="35 days" tone="wait" />
    </div>
  );
}

/* ── the chapters ─────────────────────────────────────────────────────────────────────────────────────────────────── */

type Chapter = { nav: string; strong: string; rest: string; points: string[]; more: [string, string]; stage: () => ReactNode; tiles?: [string, string, () => ReactNode][] };
const CHAPTERS: Chapter[] = [
  {
    nav: "Database", strong: "A database with its API attached.",
    rest: "Make a table and your app can read, filter, search and write to it straight away. There are no endpoints to write and nothing to keep in step. Underneath it is plain Postgres, so your data is always yours to take.",
    points: ["Search by word or by meaning", "Types made from your tables", "SQL whenever you want it"], more: ["See the database", "/products/database"],
    stage: () => <DbStage />, tiles: [["Lists that update themselves.", "Ask once, and new rows arrive as they happen.", () => <LiveTile />], ["Changes you can take back.", "Undo a change to a table, step by step.", () => <UndoTile />]],
  },
  {
    nav: "Sign-in", strong: "Sign-in that is already finished.",
    rest: "People can create an account in your app this afternoon. The session looks after itself: it is kept, renewed and shared between tabs without a line from you.",
    points: ["Passwords, passkeys and magic links", "Google and GitHub", "Guests who sign up later"], more: ["See sign-in", "/products/authentication"],
    stage: () => <AuthStage />, tiles: [["Teams and roles.", "Invite people and let your rules read who they are.", () => <OrgTile />], ["A second step, built in.", "An authenticator app or a code by email.", () => <CodeTile />]],
  },
  {
    nav: "Rules", strong: "Rules you say once.",
    rest: "Decide who may see and change what in one place, and every door follows it: the API, files and live updates. The person asking never has to be trusted, because the server already knows what is theirs.",
    points: ["Built from plain sentences", "Try a rule as any person", "Reuse one rule everywhere"], more: ["See the rules", "/products/policies"],
    stage: () => <BuilderStage />, tiles: [["Same list, different rows.", "Ada asks for orders and gets Ada's.", () => <EachTile />], ["Keys with limits.", "What a key may do, from where, and until when.", () => <KeyTile />]],
  },
  {
    nav: "Functions", strong: "Your own code, on your terms.",
    rest: "Some things are only yours: the price, the discount, the checkout. Write them in TypeScript, beside your data. Every version is kept, so going back is one click.",
    points: ["Packages from npm", "Secrets kept encrypted", "Try it before it goes live"], more: ["See functions", "/products/functions"],
    stage: () => <FunctionStage />, tiles: [["Run when it matters.", "When someone calls, when something happens, or every Monday at nine.", () => <StartsTile />], ["What fails is tried again.", "Every attempt is kept, with the reason.", () => <RetryTile />]],
  },
  {
    nav: "Queues", strong: "Slow work waits its turn.",
    rest: "Say thank you now, and let the receipt go out a moment later. If a job gives up, it says why and waits for you, so nothing disappears quietly.",
    points: ["Now, later or on a schedule", "Longer waits between tries", "Run failed jobs again"], more: ["See queues", "/products/queues"],
    stage: () => <JobsStage />,
  },
  {
    nav: "Live updates", strong: "Live, without the hard part.",
    rest: "Chat, presence, a kitchen screen that fills up as orders arrive. Ask for a list once and keep it fresh, or open a channel and talk. When a connection drops, it comes back by itself.",
    points: ["Only rows a person may read", "See who is in the room", "Catch up after a drop"], more: ["See live updates", "/products/realtime"],
    stage: () => <ChangesStage />,
  },
  {
    nav: "Files", strong: "Files, from upload to thumbnail.",
    rest: "Take a photo from a phone, keep it private or make it public, and serve it at the size the page needs. Store files on your own disk or in any S3 bucket. Your app will not know the difference.",
    points: ["Links that expire", "AVIF and WebP included", "Checked on the way in"], more: ["See storage", "/products/storage"],
    stage: () => <StorageStage />, tiles: [["The size the page needs.", "Ask for a width and get a copy made for it.", () => <SizesTile />], ["Rules per bucket.", "Decide who can upload, read and delete.", () => <RulesTile />]],
  },
  {
    nav: "Mail", strong: "Email people want to open.",
    rest: "Design your messages with your colours and your logo, and send them through the provider you already use. Every message is written down, so “I never got it” has an answer.",
    points: ["Sign-in mail already written", "A visual editor, or HTML", "One brand on every message"], more: ["See mail", "/products/mail"],
    stage: () => <EditorStage />,
  },
  {
    nav: "Webhooks", strong: "On speaking terms with everything else.",
    rest: "Hear from Stripe, Paystack, GitHub, Shopify and Slack, with every signature checked before your code runs. Tell other systems when something happens in yours, and if they are down, Pawabase keeps trying.",
    points: ["Signed in both directions", "Every message kept", "Send again with one click"], more: ["See webhooks", "/products/webhooks"],
    stage: () => <InStage />,
  },
  {
    nav: "Logs", strong: "Every request, in one calm place.",
    rest: "Find out why something failed, or just see what happened today. Who asked, how long it took, and what went on along the way. The same error is counted once, not fourteen times.",
    points: ["Search by status, path or id", "Errors grouped for you", "A status page for your users"], more: ["See observability", "/products/observability"],
    stage: () => <TraceStage />,
  },
];

function ChapterView({ c, i, setRef }: { c: Chapter; i: number; setRef: (i: number, el: HTMLElement | null) => void }) {
  return (
    <article ref={(el) => setRef(i, el)} data-i={i} className="scroll-mt-[120px] border-b last:border-b-0" style={{ borderColor: "var(--line)" }}>
      <div className="grid grid-cols-[1fr_270px] items-end gap-12 px-10 pb-12 pt-20 max-lg:grid-cols-1 max-lg:gap-7 max-lg:px-6 max-lg:pt-14">
        <div>
          <h3 className="m-0 text-[21px] font-[350] leading-[1.3] tracking-[-0.025em]" style={{ color: INK }}>{c.strong}</h3>
          <p className="m-0 mt-3 max-w-[540px] text-[14px] leading-[24px]" style={{ color: SOFT }}>{c.rest}</p>
          <a href={c.more[1]} className="group mt-5 inline-flex items-center gap-1.5 text-[13px] no-underline" style={{ color: INK }}>{c.more[0]} <ArrowRight2 size={12} color="currentColor" className="transition-transform duration-300 group-hover:translate-x-1" /></a>
        </div>
        <ul className="m-0 list-none p-0 text-[13px] leading-[20px]" style={{ color: INK }}>
          {c.points.map((p) => <li key={p} className="border-t border-(--line) py-2">{p}</li>)}
        </ul>
      </div>
      {/* the stage has a ground of its own: a soft tint and fine dots, with the windows layered on it */}
      <div className="relative h-[470px] overflow-hidden border-t border-(--line) [background:var(--stage)] max-lg:h-[460px]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgb(var(--tone-rgb)/0.09)_1px,transparent_1.3px)] bg-[size:20px_20px] mask-radial-from-20% mask-radial-to-80%" />
        <div className="absolute bottom-0 left-1/2 top-14 w-[750px] max-w-[calc(100%-44px)] -translate-x-1/2">{c.stage()}</div>
      </div>
      {c.tiles && <div className="grid grid-cols-2 border-t border-(--line) max-md:grid-cols-1">
        {c.tiles.map(([t, p, pic], k) => (
          <div key={t} className={`flex flex-col overflow-hidden ${k === 0 ? "border-r border-(--line) max-md:border-b max-md:border-r-0" : ""}`}>
            <div className="px-10 pt-10 text-[14px] leading-[24px] tracking-[-0.015em] max-lg:px-6">
              <h4 className="m-0 text-[14px] font-normal" style={{ color: INK }}>{t}</h4>
              <p className="m-0 max-w-[400px]" style={{ color: SOFT }}>{p}</p>
            </div>
            <div className="pb-11 pl-[45px] pr-10 pt-8 max-lg:pl-[29px] max-lg:pr-[29px]"><div className="w-full max-w-[400px]">{pic()}</div></div>
          </div>
        ))}
      </div>}
    </article>
  );
}

export function PlatformTour() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const setRef = (i: number, el: HTMLElement | null) => { refs.current[i] = el; };
  // the chapter that crosses the middle of the window is the active one
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
    }, { rootMargin: "-45% 0px -54% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="relative z-[1] border-b" style={{ borderColor: "var(--line)" }}>
      <div className="relative mx-auto w-[1320px] max-w-[calc(100%-32px)]">
        <div className="px-10 pb-14 pt-20 max-lg:px-6">
                    <h2 className="m-0 max-w-[860px] text-[24px] font-[350] leading-[1.2] tracking-[-0.02em] max-lg:text-[19px]" style={{ color: "var(--ink)" }}>
            Everything your app runs on.<br /><span style={{ color: "var(--soft)" }}>Skip the plumbing, and start on the part only you can build.</span>
          </h2>
        </div>
        <div className="grid grid-cols-[240px_1fr] border-t max-lg:grid-cols-1" style={{ borderColor: "var(--line)" }}>
          {/* the chapters' names: they stay put while the chapters scroll by; a thin blue bar marks the one in view */}
          <nav aria-label="Platform" className="sticky top-14 self-start border-x pt-16 max-lg:hidden" style={{ borderColor: "var(--line)", height: "calc(100vh - 56px)" }}>
            <ol className="relative m-0 list-none p-0">
              <span className="absolute -left-px w-px transition-[top] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ top: active * 32 + 4, height: 24, background: "var(--ink)" }} />
              {CHAPTERS.map((c, i) => (
                <li key={c.nav}>
                  <button type="button" onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="flex h-8 w-full cursor-pointer items-center border-0 bg-transparent pl-7 pr-4 text-left font-[inherit] text-[12.5px] font-normal leading-[1.2] transition-colors duration-300"
                    style={{ color: i === active ? "var(--ink)" : "var(--faint)" }}>
                    {c.nav}
                  </button>
                </li>
              ))}
            </ol>
            <a href="https://docs.pawabase.com" className="ml-7 mt-7 inline-flex h-8 items-center gap-1.5 rounded-[6px] bg-(--key) px-3 text-[12px] text-(--key-ink)">Read the docs <ArrowRight2 size={14} color="currentColor" /></a>
          </nav>
          <div>{CHAPTERS.map((c, i) => <ChapterView key={c.nav} c={c} i={i} setRef={setRef} />)}</div>
        </div>
      </div>
    </section>
  );
}
