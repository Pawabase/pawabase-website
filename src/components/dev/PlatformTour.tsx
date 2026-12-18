import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  Activity, ArrowRight2, Clock, CloseCircle, Code, Copy, Data, DocumentText, Flash, FolderOpen, Hierarchy, Link21, Profile2User, SecurityUser, ShieldTick, Sms,
} from "iconsax-react";

/*
 * The section under the hero, built the way attio.com builds its "Platform" section: a head across the top, then a sticky list of
 * chapters on the left (a thin blue bar marks the one in view) beside chapters that scroll on the right. Each chapter is a heading
 * line, a stage with one main screen and one screen laid over it, and two tiles with a small picture each. The left list stays put
 * until the last chapter has gone by. Sizes follow attio.com: 40px head, 24px chapter lines, 18px tile titles, a 654px stage.
 */

const INK = "var(--ink)", SOFT = "var(--soft)", FAINT = "var(--faint)", BLUE = "#3b5bc8";
const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";

type Tone = "ok" | "stop" | "wait" | "info" | "dim";
const TONE: Record<Tone, string> = {
  ok: "bg-[rgb(44_138_84/0.1)] text-[#2c8a54]", stop: "bg-[rgb(207_65_65/0.1)] text-[#cf4141]", wait: "bg-[rgb(201_138_43/0.12)] text-[#b5781c]", info: "bg-[rgb(59_91_200/0.1)] text-[#3b5bc8]", dim: "bg-(--cell) text-[#80848a]",
};
function Tag({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`${mono} shrink-0 rounded-[5px] px-1.5 py-[2px] text-[11px] leading-[16px] ${TONE[tone]}`}>{children}</span>;
}

/* ── the pieces of a stage: a window, and a window laid over it ──────────────────────────────────────────────────────── */

function Win({ title, meta, children, className = "", style }: { title: ReactNode; meta?: ReactNode; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`overflow-hidden rounded-[12px] border border-(--tone)/[0.07] bg-(--panel) shadow-[inset_0_1px_0_rgb(255_255_255),0_1px_2px_rgba(0,22,62,0.04),0_8px_24px_-12px_rgba(0,22,62,0.10)] ${className}`} style={style}>
      <div className="flex h-11 items-center gap-2 border-b border-(--tone)/[0.06] px-4 text-[13px]" style={{ color: INK }}>
        {title}{meta && <span className={`${mono} ml-auto text-[11.5px]`} style={{ color: FAINT }}>{meta}</span>}
      </div>
      {children}
    </div>
  );
}
const LIFT = "shadow-[0_0_1px_1px_rgba(0,22,62,0.02),0_4px_12px_-1px_rgba(0,22,62,0.08),0_16px_36px_-12px_rgba(0,22,62,0.14)]";

function Row({ name, note, tag, tone, lead }: { name: ReactNode; note?: string; tag?: string; tone?: Tone; lead?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-(--tone)/[0.05] px-4 py-[11px] last:border-b-0">
      {lead}
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13.5px]" style={{ color: INK }}>{name}</div>
        {note && <div className="mt-0.5 truncate text-[12px]" style={{ color: SOFT }}>{note}</div>}
      </div>
      {tag && tone && <Tag tone={tone}>{tag}</Tag>}
    </div>
  );
}
const Btn = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <span className={`inline-flex h-7 items-center gap-1.5 rounded-[7px] px-2.5 text-[12.5px] ${dark ? "bg-[#1c1d1f] text-[#ffffff]" : "border border-(--tone)/[0.08] text-[#505967]"}`}>{children}</span>
);
const initials = (s: string, hue = "#ebf0fd", ink = BLUE) => <span className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold" style={{ background: hue, color: ink }}>{s}</span>;

/* ── chapter 1: database as API ───────────────────────────────────────────────────────────────────────────────────── */

function DbStage() {
  const rows: [string, string, string, string, Tone][] = [
    ["1004", "Ada Obi", "₦24,500", "paid", "ok"], ["1005", "Tunde Bello", "₦8,200", "pending", "wait"], ["1006", "Chi Eze", "₦61,000", "paid", "ok"],
    ["1007", "Musa Ali", "₦3,750", "refunded", "dim"], ["1008", "Ife Ade", "₦12,900", "paid", "ok"], ["1009", "Bola Sule", "₦5,400", "pending", "wait"], ["1010", "Kemi Lawal", "₦18,100", "paid", "ok"],
  ];
  return (
    <>
      <Win className="absolute left-0 top-0 h-[560px] w-[620px]" title={<><Data size={16} color={BLUE} variant="TwoTone" />orders</>} meta="7 rows">
        <div className="flex items-center gap-1.5 border-b border-(--tone)/[0.06] px-4 py-2"><Btn>Filter</Btn><Btn>Sort</Btn><Btn>Columns</Btn><span className="ml-auto"><Btn dark>+ Add row</Btn></span></div>
        <div className={`${mono} grid grid-cols-[70px_1fr_110px_100px] border-b border-(--tone)/[0.06] bg-(--panel-2) px-4 py-2 text-[10.5px]`} style={{ color: FAINT }}><span>id</span><span>customer</span><span>total</span><span>status</span></div>
        {rows.map(([id, who, total, st, tone]) => (
          <div key={id} className={`grid grid-cols-[70px_1fr_110px_100px] items-center border-b border-(--tone)/[0.05] px-4 py-[9px] text-[13px] ${id === "1006" ? "bg-[rgb(59_91_200/0.06)]" : ""}`}>
            <span className={`${mono} text-[11.5px]`} style={{ color: SOFT }}>{id}</span><span style={{ color: INK }}>{who}</span><span style={{ color: INK }}>{total}</span><span><Tag tone={tone}>{st}</Tag></span>
          </div>
        ))}
      </Win>
      <Win className={`absolute left-[440px] top-[150px] w-[300px] ${LIFT}`} title={<><span className={`${mono} rounded-[4px] bg-[rgb(59_91_200/0.1)] px-1.5 text-[11px] text-[#3b5bc8]`}>GET</span><span className={`${mono} text-[11.5px]`}>/rest/v1/orders/1006</span></>} meta={<Tag tone="ok">200</Tag>}>
        <pre className={`${mono} m-0 px-4 py-3 text-[11.5px] leading-[1.75]`} style={{ color: SOFT }}>{`{
  "id": `}<span style={{ color: BLUE }}>1006</span>{`,
  "customer": `}<span className="text-[#2c8a54]">"Chi Eze"</span>{`,
  "total": `}<span style={{ color: BLUE }}>61000</span>{`,
  "status": `}<span className="text-[#2c8a54]">"paid"</span>{`
}`}</pre>
        <div className={`${mono} border-t border-(--tone)/[0.06] px-4 py-2 text-[10.5px]`} style={{ color: FAINT }}>38 ms · policy “owner or staff”</div>
      </Win>
    </>
  );
}
function LiveTile() {
  return (
    <div className="w-[340px] overflow-hidden rounded-[12px] border border-(--tone)/[0.06] bg-(--panel)">
      <div className="flex items-center gap-2 border-b border-(--tone)/[0.06] px-4 py-2.5 text-[12.5px]" style={{ color: INK }}><span className="size-1.5 rounded-full bg-[#2c8a54]" />Orders, live</div>
      <Row name="Order 1011 · Seun Ade" note="just now" tag="new" tone="info" />
      <Row name="Order 1010 · Kemi Lawal" note="2 min ago" tag="paid" tone="ok" />
      <Row name="Order 1009 · Bola Sule" note="5 min ago" tag="pending" tone="wait" />
    </div>
  );
}
function HistoryTile() {
  const ev: [string, string, string][] = [["status → paid", "Ada Obi · checkout", "14:02"], ["total → ₦24,500", "Tunde (staff) · Studio", "13:40"], ["created", "API key · mobile app", "13:38"]];
  return (
    <div className="w-[340px]">
      {ev.map(([what, who, t], i) => (
        <div key={what} className="relative flex gap-3 pb-5 pl-1">
          <span className="relative z-[1] mt-1.5 size-2.5 shrink-0 rounded-full border-2 bg-(--panel-2)" style={{ borderColor: i ? "#c7ccd6" : BLUE }} />
          {i < ev.length - 1 && <span className="absolute left-[9px] top-4 h-full w-px bg-(--cell)" />}
          <div className="min-w-0 flex-1"><div className={`${mono} text-[12.5px]`} style={{ color: INK }}>{what}</div><div className="text-[12px]" style={{ color: SOFT }}>{who}</div></div>
          <span className={`${mono} text-[11px]`} style={{ color: FAINT }}>{t}</span>
        </div>
      ))}
      <div className="pl-7"><Btn>Restore this version</Btn></div>
    </div>
  );
}

/* ── chapter 2: sign-up and sign-in ───────────────────────────────────────────────────────────────────────────────── */

const Google = () => (
  <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h6c-.3 1.4-1 2.6-2.2 3.4v2.8h3.6c2.1-1.9 3.2-4.8 3.2-8.2z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.6-2.8c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2v2.9C3.8 20.5 7.6 23 12 23z"/><path fill="#FBBC05" d="M5.7 14c-.2-.7-.4-1.4-.4-2s.1-1.4.4-2V7.1H2C1.4 8.6 1 10.3 1 12s.4 3.4 1 4.9L5.7 14z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2C17.5 2.1 15 1 12 1 7.6 1 3.8 3.5 2 7.1L5.7 10c.9-2.6 3.4-4.6 6.3-4.6z"/></svg>
);
function AuthStage() {
  const field = "mt-1.5 flex h-9 items-center rounded-[8px] border px-3 text-[13px]";
  return (
    <>
      <Win className="absolute left-0 top-0 h-[560px] w-[560px]" title={<><Profile2User size={16} color={BLUE} variant="TwoTone" />Sign-up page</>} meta="acme.app/signup">
        <div className="mx-auto w-[320px] py-7">
          <div className="flex items-center gap-2.5"><span className="grid size-7 place-items-center rounded-[7px] bg-[#1c1d1f] text-[13px] font-semibold text-[#ffffff]">A</span><span className="text-[16px]" style={{ color: INK }}>Create your Acme account</span></div>
          <div className="mt-5 flex h-9 items-center justify-center gap-2 rounded-[8px] border border-(--tone)/10 text-[13px]" style={{ color: INK }}><Google />Sign up with Google</div>
          <div className="my-3.5 flex items-center gap-3 text-[11px]" style={{ color: FAINT }}><span className="h-px flex-1 bg-(--tone)/[0.07]" />or<span className="h-px flex-1 bg-(--tone)/[0.07]" /></div>
          <div className="text-[12px]" style={{ color: SOFT }}>Work email</div>
          <div className={`${field} border-[#3b5bc8]/50 shadow-[0_0_0_3px_rgb(59_91_200/0.08)]`} style={{ color: INK }}>ada@acme.io</div>
          <div className="mt-3 flex justify-between text-[12px]" style={{ color: SOFT }}><span>Password</span><span className="text-[#2c8a54]">Strong</span></div>
          <div className={`${field} border-(--tone)/10 tracking-[0.3em]`} style={{ color: INK }}>••••••••••••</div>
          <div className="mt-4 grid h-9 place-items-center rounded-[8px] bg-[#1c1d1f] text-[13px] text-[#ffffff]">Create account</div>
          <div className="mt-3 text-center text-[12px]" style={{ color: SOFT }}>Already have an account? <span className="underline underline-offset-2" style={{ color: INK }}>Sign in</span></div>
        </div>
      </Win>
      <Win className={`absolute left-[470px] top-[120px] w-[280px] ${LIFT}`} title={<><ShieldTick size={16} color={BLUE} variant="TwoTone" />Session</>} meta={<Tag tone="ok">active</Tag>}>
        {[["user", "ada@acme.io"], ["organization", "Acme"], ["role", "editor"], ["two-step", "passed"], ["expires", "in 7 days"]].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between border-b border-(--tone)/[0.05] px-4 py-[9px] text-[13px] last:border-b-0"><span className={`${mono} text-[11.5px]`} style={{ color: FAINT }}>{k}</span><span style={{ color: INK }}>{v}</span></div>
        ))}
      </Win>
    </>
  );
}
function OrgTile() {
  return (
    <div className="w-[340px] overflow-hidden rounded-[12px] border border-(--tone)/[0.06] bg-(--panel)">
      <div className="flex items-center gap-2 border-b border-(--tone)/[0.06] px-4 py-2.5 text-[12.5px]" style={{ color: INK }}>Acme · members<span className="ml-auto"><Btn>Invite</Btn></span></div>
      <Row lead={initials("AO")} name="Ada Obi" note="ada@acme.io" tag="owner" tone="info" />
      <Row lead={initials("TB", "#e9f6ee", "#2c8a54")} name="Tunde Bello" note="tunde@acme.io" tag="editor" tone="ok" />
      <Row lead={initials("CE", "#fdf3e1", "#b5781c")} name="Chi Eze" note="invited yesterday" tag="viewer" tone="dim" />
    </div>
  );
}
function CodeTile() {
  return (
    <div className="w-[320px] text-center">
      <div className="text-[13px]" style={{ color: SOFT }}>Enter the code from your authenticator</div>
      <div className="mt-4 flex justify-center gap-2">
        {["4", "8", "1", "9", "0", ""].map((d, i) => <span key={i} className={`${mono} grid h-12 w-10 place-items-center rounded-[10px] border bg-(--panel) text-[18px] ${d ? "border-(--tone)/10" : "border-[#3b5bc8]/50 shadow-[0_0_0_3px_rgb(59_91_200/0.08)]"}`} style={{ color: INK }}>{d}</span>)}
      </div>
      <div className="mt-5 text-[12.5px]" style={{ color: SOFT }}>or use a <span style={{ color: INK }}>passkey</span> · <span style={{ color: INK }}>email code</span></div>
    </div>
  );
}

/* ── chapter 3: flows ─────────────────────────────────────────────────────────────────────────────────────────────── */

/**
 * Flows: Studio's flow editor in miniature, laid out as Studio lays it out: the blocks palette on the left, the canvas in the middle
 * (blocks top to bottom, grey links, green and amber branches with their labels), and the flow's settings on the right.
 * Drawn at full size and scaled to fit the stage.
 */
function FNode({ x, y, w = 250, icon: Ic, tone, title, family, id, face, selected }: {
  x: number; y: number; w?: number; icon: typeof Data; tone: string; title: string; family: string; id: string; face: ReactNode; selected?: boolean;
}) {
  return (
    <div className={`absolute rounded-[14px] border bg-(--panel) p-1 ${selected ? "border-[#1c1d1f] shadow-[0_0_0_1px_#1c1d1f]" : "border-(--tone)/[0.09]"}`} style={{ left: x, top: y, width: w }}>
      <div className="flex items-center gap-2.5 px-2 pb-2.5 pt-1.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-(--panel-2) shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_1px_2px_rgb(0_0_0/0.04)]"><Ic size={16} color={tone} variant="TwoTone" /></span>
        <span className="flex min-w-0 flex-1 flex-col leading-tight">
          <b className="truncate text-[13.5px] font-semibold tracking-[-0.01em]" style={{ color: INK }}>{title}</b>
          <span className="truncate text-[10.5px]" style={{ color: FAINT }}>{family}</span>
        </span>
        <span className={`${mono} shrink-0 self-start rounded-[5px] bg-(--tone)/[0.05] px-1.5 text-[9.5px] leading-4`} style={{ color: FAINT }}>{id}</span>
      </div>
      <div className="rounded-[10px] bg-(--panel-2) px-3 py-2.5 shadow-[0_0_0_1px_rgb(0_0_0/0.03)]">{face}</div>
      <i className="absolute -right-[3px] top-[22px] size-1.5 rounded-full bg-[#9aa1ad]" />
    </div>
  );
}
function FlowStage() {
  const pill = (x: number, y: number, label: string, c: string) => (
    <g><rect x={x - 18} y={y - 8} width="36" height="16" rx="8" fill="#ffffff" stroke={c} strokeOpacity="0.55" /><text x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fill={c} fontFamily="JetBrains Mono, monospace">{label}</text></g>
  );
  const dot = (x: number, y: number) => <circle cx={x} cy={y} r="2.6" fill="#9aa1ad" />;
  return (
    <div className="absolute inset-0">
      <svg className="absolute inset-0 size-full" aria-hidden="true">
        <g fill="none" strokeWidth="1.4">
          <path d="M375 108 V150" stroke="#b9c0cf" />
          <path d="M330 252 C 330 290, 250 280, 250 312" stroke="#2f9e6a" />
          <path d="M430 252 C 430 290, 540 280, 540 302" stroke="#c98a2b" />
          <path d="M250 356 V404" stroke="#b9c0cf" />
        </g>
        {dot(375, 108)}{dot(375, 150)}{dot(250, 356)}{dot(250, 404)}
        {pill(330, 266, "true", "#2f9e6a")}{pill(430, 266, "false", "#c98a2b")}
      </svg>
      <FNode x={250} y={0} icon={Data} tone="#2c8a54" title="SQL query" family="Records" id="access"
        face={<code className={`${mono} block text-[10.5px] leading-[1.55]`} style={{ color: "#505967" }}>SELECT s.id, s.slug, s.name, s.status,<br />m.role, m.id AS member_id …</code>} />
      <FNode x={250} y={150} selected icon={Hierarchy} tone={BLUE} title="If" family="Logic" id="allowed"
        face={<span className="flex items-center gap-1.5 text-[11.5px]"><code className={`${mono} rounded-[5px] bg-[rgb(59_91_200/0.1)] px-1.5 text-[10.5px] text-[#3b5bc8]`}>steps.access.0.id</code><span style={{ color: SOFT }}>is set</span></span>} />
      <div className="absolute flex w-[210px] items-center gap-2 rounded-[12px] border border-(--tone)/[0.09] bg-(--panel) p-1.5" style={{ left: 145, top: 312 }}>
        <span className="grid size-7 place-items-center rounded-[8px] bg-(--panel-2)"><Code size={14} color={SOFT} /></span>
        <span className="flex flex-col leading-tight"><b className="text-[12.5px] font-semibold" style={{ color: INK }}>Parse JSON</b><span className={`${mono} text-[10px]`} style={{ color: FAINT }}>steps.cart.body</span></span>
        <span className={`${mono} ml-auto self-start text-[9.5px]`} style={{ color: FAINT }}>parse</span>
      </div>
      <FNode x={420} y={302} w={240} icon={CloseCircle} tone="#cf4141" title="Fail" family="Reply" id="refused"
        face={<div><span className="flex items-center gap-2"><b className={`${mono} rounded-[5px] bg-[rgb(207_65_65/0.1)] px-1.5 text-[10.5px] text-[#cf4141]`}>403</b><span className={`${mono} text-[10.5px]`} style={{ color: INK }}>forbidden</span></span><div className="mt-1.5 text-[10.5px]" style={{ color: SOFT }}>You do not have access to this store.</div></div>} />
      <FNode x={125} y={404} icon={Data} tone="#2c8a54" title="SQL query" family="Records" id="owned"
        face={<code className={`${mono} block text-[10.5px]`} style={{ color: "#505967" }}>SELECT email, token, cart_id FROM carts …</code>} />
    </div>
  );
}

function TriggersTile() {
  const t: [typeof Data, string, string][] = [[Link21, "Route", "POST /api/checkout"], [Flash, "Event", "order.created"], [Clock, "Schedule", "every day at 02:00"], [Sms, "Webhook", "payments.charge.success"]];
  return (
    <div className="w-[340px] space-y-2">
      {t.map(([Ic, k, v]) => (
        <div key={k} className="flex items-center gap-3 rounded-[10px] border border-(--tone)/[0.06] bg-(--panel) px-3.5 py-2.5">
          <span className="grid size-7 place-items-center rounded-[8px] bg-(--panel-2)"><Ic size={15} color={BLUE} variant="TwoTone" /></span>
          <span className="text-[13px]" style={{ color: INK }}>{k}</span><span className={`${mono} ml-auto truncate text-[11.5px]`} style={{ color: SOFT }}>{v}</span>
        </div>
      ))}
    </div>
  );
}
function RetryTile() {
  return (
    <div className="w-[340px]">
      {([["Attempt 1", "timed out after 30 s", "stop"], ["Attempt 2", "waited 10 s · 502 from provider", "stop"], ["Attempt 3", "waited 40 s · charged", "ok"]] as [string, string, Tone][]).map(([a, n, tone], i) => (
        <div key={a} className="relative flex items-start gap-3 pb-5">
          <span className="relative z-[1] mt-1 size-2.5 shrink-0 rounded-full" style={{ background: tone === "ok" ? "#2c8a54" : "#cf4141" }} />
          {i < 2 && <span className="absolute left-[4.5px] top-3.5 h-full w-px bg-(--cell)" />}
          <div className="flex-1"><div className="text-[13px]" style={{ color: INK }}>{a}</div><div className="text-[12px]" style={{ color: SOFT }}>{n}</div></div>
          <Tag tone={tone}>{tone === "ok" ? "succeeded" : "failed"}</Tag>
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
        <div className="flex items-center gap-2 border-b border-(--tone)/[0.06] px-4 py-2 text-[12.5px]"><span style={{ color: SOFT }}>uploads</span><span style={{ color: FAINT }}>/</span><span style={{ color: INK }}>invoices</span><span className="ml-auto"><Btn dark>Upload</Btn></span></div>
        {files.map(([n, note, tag, tone, art]) => (
          <Row key={n} name={n} note={note} tag={tag} tone={tone}
            lead={art ? <span className="size-8 shrink-0 rounded-[7px]" style={{ background: art }} /> : <span className="grid size-8 shrink-0 place-items-center rounded-[7px] bg-(--panel-2)"><DocumentText size={16} color={BLUE} variant="TwoTone" /></span>} />
        ))}
      </Win>
      <Win className={`absolute left-[440px] top-[160px] w-[310px] ${LIFT}`} title={<><Link21 size={16} color={BLUE} variant="TwoTone" />Share 1006.pdf</>}>
        <div className="space-y-3 p-4">
          <div className={`${mono} flex h-9 items-center gap-2 rounded-[8px] border border-(--tone)/10 px-3 text-[11.5px]`} style={{ color: INK }}><span className="truncate">files.acme.app/s/9fK2…</span><Copy size={14} color={SOFT} className="ml-auto shrink-0" /></div>
          <div className="flex items-center justify-between text-[12.5px]"><span style={{ color: SOFT }}>Expires</span><span className="rounded-[7px] border border-(--tone)/10 px-2.5 py-1" style={{ color: INK }}>in 7 days ▾</span></div>
          <div className="flex items-center justify-between text-[12.5px]"><span style={{ color: SOFT }}>Who can open</span><span style={{ color: INK }}>anyone with the link</span></div>
          <div className="grid h-8 place-items-center rounded-[8px] bg-[#1c1d1f] text-[12.5px] text-[#ffffff]">Copy link</div>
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
      <div className={`${mono} ml-2 self-center whitespace-nowrap text-[11.5px] leading-[1.8]`} style={{ color: SOFT }}>ada.png?width=64<br />ada.png?width=128<br />ada.png?width=160</div>
    </div>
  );
}
function RulesTile() {
  return (
    <div className="w-[340px] overflow-hidden rounded-[12px] border border-(--tone)/[0.06] bg-(--panel)">
      <div className="border-b border-(--tone)/[0.06] px-4 py-2.5 text-[12.5px]" style={{ color: INK }}>Bucket rules · invoices</div>
      <Row name="Upload" note="signed-in users" tag="on" tone="ok" />
      <Row name="Read" note="the owner, or staff" tag="on" tone="ok" />
      <Row name="Delete" note="nobody" tag="off" tone="dim" />
    </div>
  );
}

/* ── chapter 5: secure and monitor ────────────────────────────────────────────────────────────────────────────────── */

const SERIES = Array.from({ length: 49 }, (_, i) => {
  const t = i / 48, day = Math.sin((t - 0.3) * Math.PI) * 0.5 + 0.5, wob = Math.sin(i * 1.7) * 0.06 + Math.sin(i * 0.53) * 0.08;
  return Math.max(0.08, Math.min(1, 0.18 + day * 0.62 + wob));
});
function WatchStage() {
  const Wd = 560, H = 120;
  const pts = SERIES.map((v, i) => [(i / 48) * Wd, H - v * H] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <>
      <Win className="absolute left-0 top-0 h-[560px] w-[600px]" title={<><Activity size={16} color={BLUE} variant="TwoTone" />Requests</>} meta="182,940 today · p95 84 ms">
        <div className="border-b border-(--tone)/[0.06] px-4 pb-3 pt-4">
          <svg viewBox={`0 0 ${Wd} ${H}`} className="w-full" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="tour-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={BLUE} stopOpacity="0.14" /><stop offset="1" stopColor={BLUE} stopOpacity="0" /></linearGradient></defs>
            <path d={`${line} L${Wd} ${H} L0 ${H} Z`} fill="url(#tour-fill)" />
            <path d={line} fill="none" stroke={BLUE} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className={`${mono} mt-1.5 flex justify-between text-[10.5px]`} style={{ color: FAINT }}><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span></div>
        </div>
        <Row name="GET /rest/v1/orders" note="14:04:18 · 38 ms · ada@acme.io" tag="200" tone="ok" />
        <Row name="POST /auth/v1/token" note="14:04:19 · 900 tries a minute" tag="429" tone="stop" />
        <Row name="DELETE /rest/v1/carts/88" note="14:04:22 · row rule: not the owner" tag="403" tone="stop" />
      </Win>
      <Win className={`absolute left-[450px] top-[170px] w-[300px] ${LIFT}`} title={<><ShieldTick size={16} color={BLUE} variant="TwoTone" />Policy · orders</>} meta="test">
        <div className="space-y-2.5 p-4">
          <code className={`${mono} block rounded-[6px] bg-(--panel-2) px-2 py-1.5 text-[11.5px] text-[#3b5bc8]`}>row.customer_id = auth.user_id</code>
          <code className={`${mono} block rounded-[6px] bg-(--panel-2) px-2 py-1.5 text-[11.5px] text-[#3b5bc8]`}>auth.role in ["staff", "admin"]</code>
          <div className="flex items-center gap-2 pt-1 text-[12.5px]"><span style={{ color: SOFT }}>as</span><span style={{ color: INK }}>ada@acme.io</span><span style={{ color: FAINT }}>→ order 1006</span><span className="ml-auto"><Tag tone="stop">denied</Tag></span></div>
        </div>
      </Win>
    </>
  );
}
function BotTile() {
  return (
    <div className="w-[340px]">
      <div className="flex h-12 items-center gap-3 rounded-[10px] border border-(--tone)/[0.09] bg-(--panel) px-3.5 text-[13px]" style={{ color: INK }}>
        <span className="grid size-5 place-items-center rounded-[5px] bg-[#2c8a54] text-[11px] text-[#ffffff]">✓</span>Verified, you are human<span className={`${mono} ml-auto text-[10.5px]`} style={{ color: FAINT }}>pawabase</span>
      </div>
      <div className="mt-4 space-y-2 text-[12.5px]">
        {([["Passed quietly", "1,912", "ok"], ["Asked a puzzle", "64", "wait"], ["Blocked", "23", "stop"]] as [string, string, Tone][]).map(([k, v, t]) => (
          <div key={k} className="flex items-center justify-between"><span style={{ color: SOFT }}>{k}</span><Tag tone={t}>{v}</Tag></div>
        ))}
      </div>
    </div>
  );
}
function IssuesTile() {
  return (
    <div className="w-[340px] overflow-hidden rounded-[12px] border border-(--tone)/[0.06] bg-(--panel)">
      <div className="border-b border-(--tone)/[0.06] px-4 py-2.5 text-[12.5px]" style={{ color: INK }}>Issues · last 24 hours</div>
      <Row name="TypeError in send_receipt" note="14 times · 3 people" tag="new" tone="stop" />
      <Row name="Payment provider timed out" note="6 times · payment_webhook" tag="ongoing" tone="wait" />
      <Row name="403 on DELETE /rest/v1/carts" note="fixed in policy version 4" tag="resolved" tone="ok" />
    </div>
  );
}

/* ── the chapters ─────────────────────────────────────────────────────────────────────────────────────────────────── */

type Chapter = { nav: string; icon: typeof Data; strong: string; rest: string; stage: () => ReactNode; tiles: [string, string, () => ReactNode][] };
const CHAPTERS: Chapter[] = [
  {
    nav: "Database as API", icon: Data, strong: "Your data, ready as an API.", rest: "Tables you shape in Studio answer over REST the moment they exist, with filters, search and live updates.",
    stage: () => <DbStage />, tiles: [["Lists that update themselves.", "Live queries push new and changed rows to your app as they happen.", () => <LiveTile />], ["Every change on record.", "See who changed a row, from where, and put it back.", () => <HistoryTile />]],
  },
  {
    nav: "Sign-up & sign-in", icon: Profile2User, strong: "Sign-up your users will trust.", rest: "Email, Google, passkeys and two-step codes, with organizations and roles your app can read.",
    stage: () => <AuthStage />, tiles: [["Organizations and roles.", "Invite people, give them roles, and let your rules read both.", () => <OrgTile />], ["Two-step, built in.", "Codes from an authenticator, by email, or a passkey.", () => <CodeTile />]],
  },
  {
    nav: "Flows", icon: Flash, strong: "Logic without servers.", rest: "Flows run on routes, events, schedules and webhooks, built from blocks you can read at a glance.",
    stage: () => <FlowStage />, tiles: [["Start from anything.", "A route, an event, a schedule or a webhook can start a flow.", () => <TriggersTile />], ["Retries, handled.", "Steps that fail wait and try again, and every attempt is kept.", () => <RetryTile />]],
  },
  {
    nav: "Storage", icon: FolderOpen, strong: "Files with rules.", rest: "Uploads, share links and image sizes, guarded by the same kind of rules as your data.",
    stage: () => <StorageStage />, tiles: [["Image sizes on request.", "Ask for a width and get a copy made for it, kept for next time.", () => <SizesTile />], ["Rules per bucket.", "Decide who can upload, read and delete, bucket by bucket.", () => <RulesTile />]],
  },
  {
    nav: "Secure & monitor", icon: ShieldTick, strong: "Safe by default, visible always.", rest: "Policies, bot checks and rate limits on every request, and every request on record.",
    stage: () => <WatchStage />, tiles: [["Bots stay out.", "A check on your forms that real people rarely notice.", () => <BotTile />], ["Errors, grouped.", "Failures become issues you can follow, with who they hit.", () => <IssuesTile />]],
  },
];

function ChapterView({ c, i, setRef }: { c: Chapter; i: number; setRef: (i: number, el: HTMLElement | null) => void }) {
  return (
    <article ref={(el) => setRef(i, el)} data-i={i} className="scroll-mt-[120px] border-b last:border-b-0" style={{ borderColor: "var(--line)" }}>
      <div className="px-[56px] pb-[72px] pt-[104px]">
        <h3 className="m-0 max-w-[580px] text-[25px] font-medium leading-[1.2] tracking-[-0.015em]" style={{ color: "var(--ink)" }}>{c.strong} <span style={{ color: "var(--soft)" }}>{c.rest}</span></h3>
      </div>
      {/* the stage: the main screen rises from the bottom edge and fades into it; the second screen lies over it */}
      <div className="relative h-[560px] overflow-hidden border-t bg-[linear-gradient(180deg,var(--stage-a),var(--stage-b))]" style={{ borderColor: "var(--line)" }}>
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgb(var(--tone-rgb)/0.07)_1px,transparent_1.3px)] bg-[size:20px_20px] mask-radial-from-20% mask-radial-to-80%" />
        <div className="absolute bottom-0 left-1/2 top-16 w-[750px] -translate-x-1/2 overflow-hidden mask-b-from-72% mask-b-to-100%">{c.stage()}</div>
      </div>
      <div className="grid grid-cols-2 border-t bg-(--sunk)" style={{ borderColor: "var(--line)" }}>
        {c.tiles.map(([t, p, pic], k) => (
          <div key={t} className={`flex h-[420px] flex-col overflow-hidden ${k === 0 ? "border-r" : ""}`} style={{ borderColor: "var(--line)" }}>
            <div className="px-8 pt-11">
              <h4 className="m-0 text-[18px] font-medium leading-[22px]" style={{ color: "var(--ink)" }}>{t}</h4>
              <p className="m-0 mt-1 max-w-[352px] text-[16px] leading-[22px]" style={{ color: "var(--soft)" }}>{p}</p>
            </div>
            <div className="flex flex-1 items-end justify-center px-8 pt-8">
              <div className="translate-y-3 mask-b-from-65% mask-b-to-100%">{pic()}</div>
            </div>
          </div>
        ))}
      </div>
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
        <div className="px-[56px] pb-16 pt-28 max-lg:px-6">
          <span className="text-[15px] font-medium" style={{ color: "var(--ink)" }}>Platform</span>
          <h2 className="m-0 mt-5 max-w-[900px] text-[40px] font-medium leading-[44px] tracking-[-0.01em]" style={{ color: "var(--ink)" }}>
            Everything your app runs on.<br /><span style={{ color: "var(--soft)" }}>Data, sign-in, logic and files, in one place your whole team works in.</span>
          </h2>
        </div>
        <div className="grid grid-cols-[320px_1fr] border-t max-lg:grid-cols-1" style={{ borderColor: "var(--line)" }}>
          {/* the chapters' names: they stay put while the chapters scroll by; a thin blue bar marks the one in view */}
          <nav aria-label="Platform" className="sticky top-14 self-start border-r bg-(--sunk) pt-28 max-lg:hidden" style={{ borderColor: "var(--line)", height: "calc(100vh - 56px)" }}>
            <ol className="relative m-0 list-none p-0">
              <span className="absolute -left-px w-0.5 rounded-full transition-[top] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ top: active * 38, height: 30, background: "#709ff5" }} />
              {CHAPTERS.map((c, i) => (
                <li key={c.nav}>
                  <button type="button" onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="flex h-[38px] w-full cursor-pointer items-center gap-2.5 border-0 bg-transparent pl-8 pr-5 text-left font-[inherit] text-[18px] font-medium leading-[1.2] transition-colors duration-300"
                    style={{ color: i === active ? "var(--ink)" : "var(--faint)" }}>
                    {c.nav}
                  </button>
                </li>
              ))}
            </ol>
            <a href="https://docs.pawabase.com" className="mt-10 ml-8 inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-(--key) px-3.5 text-[13.5px] text-(--key-ink)">Read the docs <ArrowRight2 size={14} color="currentColor" /></a>
          </nav>
          <div>{CHAPTERS.map((c, i) => <ChapterView key={c.nav} c={c} i={i} setRef={setRef} />)}</div>
        </div>
      </div>
    </section>
  );
}

void SecurityUser;
