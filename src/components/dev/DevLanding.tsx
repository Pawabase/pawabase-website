import { useEffect, useRef, useState, type ReactNode } from "react";

import { Activity, ArrowRight2, Danger, Data, DocumentText, Element3, Flash, FolderOpen, Hierarchy, Key, Profile2User, SecurityUser, ShieldTick, Sms, Speedometer, Timer1 } from "iconsax-react";

import { DOCS } from "@/lib/links";

import { PawaSection } from "./PawaSection";
import { SdkSection } from "./SdkSection";
import { OutcomesSection } from "./OutcomesSection";
import { Shell } from "./Shell";
import { PlatformTour } from "./PlatformTour";

/*
 * The home page, in Tailwind, laid out to the measurements of the reference recording at a 1440px window: a 1320px column on a
 * 48.333px unit (--u), solid outer rails and dashed inner rails, full-width section lines, card rows whose joints carry small squares.
 * Every colour is a variable on the root so the toggle in the last section can turn the page green ("hacker mode").
 * Card pictures are layered and quiet: tiles with an inner ring, panels that fade out at their edges, dashed connectors with stops,
 * rings that turn slowly; each picture rises into place the first time it scrolls into view. The words are placeholders.
 */

import { U } from "./theme";

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";
const ease = "ease-[cubic-bezier(.22,1,.36,1)]";

/* ── small pieces ─────────────────────────────────────────────────────────────────────────────────────────────────── */

/** True once the element has scrolled into view (and stays true). */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/** Letters that settle from noise into the text, once, when shown. */
function useScramble(text: string, run: boolean) {
  const [out, setOut] = useState(text.replace(/[^\s/]/g, " "));
  useEffect(() => {
    if (!run) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      setOut([...text].map((c, i) => (/[\s/]/.test(c) || frame > i * 1.6 + 6 ? c : chars[(i * 7 + frame * 13) % chars.length])).join(""));
      if (frame > text.length * 1.6 + 8) window.clearInterval(id);
    }, 38);
    return () => window.clearInterval(id);
  }, [run, text]);
  return out;
}

/** A 4px square where lines meet. */
function Joint({ x, y }: { x: number | string; y: number | string }) {
  return <i className="pointer-events-none absolute z-[2] -ml-0.5 -mt-0.5 size-1 bg-(--joint)" style={{ left: x, top: y }} />;
}
function Corners() {
  return <>{[["0", "0"], ["100%", "0"], ["0", "100%"], ["100%", "100%"]].map(([x, y]) => <Joint key={x + y} x={x} y={y} />)}</>;
}

/** The reference's grid: a 2-unit tile with solid edges and dashed lines through its middle. */
function GridBg({ id }: { id: string }) {
  const t = 2 * U;
  return (
    <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <pattern id={id} width={t} height={t} patternUnits="userSpaceOnUse">
          <path d={`M${U} 0V${t}M0 ${U}H${t}`} stroke="var(--dash)" strokeDasharray="4 4" fill="none" />
          <path d={`M0.5 0V${t}M0 0.5H${t}`} stroke="var(--line-soft)" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/* ── the hero picture: a recording of Studio, in a soft frame, rising into place ────────────────────────────────────── */

/** The agents Pawabase works with (through its MCP server and agent skill): their own logos, from the LobeHub icon set. */
const AGENTS: [string, string][] = [["claude", "Claude"], ["openai", "ChatGPT"], ["cursor", "Cursor"]];
const AGENT_PROMPT = "Read https://pawabase.com/SKILL.md, then set up a Pawabase backend for this app.";

/** Clerk's pattern: the agents' logos, the prompt in mono, and a button that copies it. */
function AgentPrompt() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(AGENT_PROMPT); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { /* no clipboard: the text is visible to select */ }
  };
  return (
    <div className="flex h-11 max-w-full items-center gap-3 rounded-xl border border-(--line) bg-(--page) pl-2 pr-1.5 shadow-[0_1px_2px_rgb(16_24_40/0.04)]">
      <span className="flex shrink-0 -space-x-1.5">
        {AGENTS.map(([file, name]) => (
          <span key={file} className="grid size-7 place-items-center rounded-full bg-(--page) shadow-[0_0_0_1px_var(--line)]">
            <img src={`/brand/agents/${file}.svg`} alt={name} title={name} width={15} height={15} className="block size-[15px]" />
          </span>
        ))}
      </span>
      <code className={`${mono} max-w-[330px] truncate text-[12px] text-(--soft)`} title={AGENT_PROMPT}>{AGENT_PROMPT}</code>
      <button type="button" onClick={copy} className="h-8 shrink-0 cursor-pointer rounded-lg border-0 bg-(--key) px-3 font-[inherit] text-[12.5px] font-semibold text-(--key-ink) transition-[filter] hover:brightness-125">
        {copied ? "Copied" : "Copy prompt"}
      </button>
    </div>
  );
}

/* ── the hero: centred words over a dot field, then the products as panels, one open at a time (ogbon.com's shape) ───────── */

const BLUE = "#3b5bc8";
type Tone = "ok" | "stop" | "wait" | "info" | "dim";
const TAG: Record<Tone, string> = {
  ok: "bg-[#e9f6ee] text-[#2c8a54]", stop: "bg-[#fdeded] text-[#cf4141]", wait: "bg-[#fdf3e1] text-[#b5781c]", info: "bg-[#ebf0fd] text-[#3b5bc8]", dim: "bg-(--cell) text-[#80848a]",
};
function STag({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`${mono} shrink-0 rounded-[5px] px-2 py-[3px] text-[12px] ${TAG[tone]}`}>{children}</span>;
}

/** The product's own box, pinned to the panel's bottom-right corner (ogbon.com's way): a header line, then its rows. */
const PIN = "absolute bottom-0 right-0 top-[132px] w-[56%]";
function Pinned({ title, meta, children, at = PIN }: { title: ReactNode; meta: string; children: ReactNode; at?: string }) {
  return (
    <div className={`${at} overflow-hidden rounded-tl-[16px] border-l border-t border-(--tone)/[0.08] bg-(--panel)`}>
      <div className="flex h-[58px] items-center justify-between border-b border-(--tone)/[0.07] pl-6 pr-10">
        <span className="flex items-center gap-2 text-[15px] text-(--ink)">{title}</span><span className={`${mono} text-[12.5px] text-(--faint)`}>{meta}</span>
      </div>
      {children}
    </div>
  );
}
function SRow({ name, note, tag, tone, lead }: { name: ReactNode; note: string; tag: string; tone: Tone; lead?: ReactNode }) {
  return (
    <div className="flex items-center gap-3.5 border-b border-(--tone)/[0.06] px-6 py-[14px] last:border-b-0">
      {lead}
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] text-(--ink)">{name}</div>
        <div className="mt-1 truncate text-[13.5px] text-(--soft)">{note}</div>
      </div>
      <STag tone={tone}>{tag}</STag>
    </div>
  );
}

function DatabaseBox({ at }: { at?: string }) {
  const rows: [string, string, string, string, Tone][] = [
    ["1004", "Ada Obi", "₦24,500", "paid", "ok"], ["1005", "Tunde Bello", "₦8,200", "pending", "wait"], ["1006", "Chi Eze", "₦61,000", "paid", "ok"],
    ["1007", "Musa Ali", "₦3,750", "refunded", "dim"], ["1008", "Ife Ade", "₦12,900", "paid", "ok"], ["1009", "Bola Sule", "₦5,400", "pending", "wait"],
  ];
  return (
    <Pinned at={at} title={<><Data size={17} color={BLUE} variant="TwoTone" />Database as API · orders</>} meta="GET /rest/v1/orders">
      <div className="flex items-center gap-2 border-b border-(--tone)/[0.07] px-6 py-2.5 text-[13px]">
        {["Filter", "Sort", "Columns"].map((t) => <span key={t} className="rounded-[7px] border border-(--tone)/[0.08] px-2.5 py-1 text-(--soft)">{t}</span>)}
        <span className="ml-auto rounded-[7px] bg-[#1c1d1f] px-2.5 py-1 text-[#ffffff]">+ Add row</span>
      </div>
      <div className={`${mono} grid grid-cols-[84px_1fr_120px_110px] border-b border-(--tone)/[0.07] bg-(--panel-2) px-6 py-2.5 text-[11.5px] text-(--faint)`}><span>id</span><span>customer</span><span>total</span><span>status</span></div>
      {rows.map(([id, who, total, st, tone]) => (
        <div key={id} className="grid grid-cols-[84px_1fr_120px_110px] items-center border-b border-(--tone)/[0.06] px-6 py-[13px] text-[14.5px]">
          <span className={`${mono} text-[12.5px] text-(--soft)`}>{id}</span><span className="text-(--ink)">{who}</span><span className="text-(--ink)">{total}</span>
          <span><STag tone={tone}>{st}</STag></span>
        </div>
      ))}
    </Pinned>
  );
}
/** Sign-up: the page your users see, as Pawabase serves it. */
function SignupBox({ at }: { at?: string }) {
  const field = "mt-1.5 flex h-9 items-center rounded-[8px] border px-3 text-[13.5px]";
  return (
    <Pinned at={at} title={<><Profile2User size={17} color={BLUE} variant="TwoTone" />Sign-up page</>} meta="acme.app/signup">
      <div className="mx-auto w-[330px] pt-5">
        <div className="flex items-center gap-2.5"><span className="grid size-7 place-items-center rounded-[7px] bg-[#1c1d1f] text-[13px] font-semibold text-[#ffffff]">A</span><span className="text-[16px] text-(--ink)">Create your Acme account</span></div>
        <div className="mt-4 flex h-9 items-center justify-center gap-2 rounded-[8px] border border-(--tone)/10 text-[13.5px] text-(--ink)">
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h6c-.3 1.4-1 2.6-2.2 3.4v2.8h3.6c2.1-1.9 3.2-4.8 3.2-8.2z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.6-2.8c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2v2.9C3.8 20.5 7.6 23 12 23z"/><path fill="#FBBC05" d="M5.7 14c-.2-.7-.4-1.4-.4-2s.1-1.4.4-2V7.1H2C1.4 8.6 1 10.3 1 12s.4 3.4 1 4.9L5.7 14z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2C17.5 2.1 15 1 12 1 7.6 1 3.8 3.5 2 7.1L5.7 10c.9-2.6 3.4-4.6 6.3-4.6z"/></svg>
          Sign up with Google
        </div>
        <div className="my-3 flex items-center gap-3 text-[11px] text-(--faint)"><span className="h-px flex-1 bg-(--tone)/[0.07]" />or<span className="h-px flex-1 bg-(--tone)/[0.07]" /></div>
        <div className="text-[12px] text-(--soft)">Work email</div>
        <div className={`${field} border-[#3b5bc8]/50 text-(--ink) shadow-[0_0_0_3px_rgb(59_91_200/0.08)]`}>ada@acme.io</div>
        <div className="mt-3 flex justify-between text-[12px] text-(--soft)"><span>Password</span><span className="text-[#2c8a54]">Strong</span></div>
        <div className={`${field} border-(--tone)/10 tracking-[0.3em] text-(--ink)`}>••••••••••••</div>
        <div className="mt-4 grid h-9 place-items-center rounded-[8px] bg-[#1c1d1f] text-[13.5px] text-[#ffffff]">Create account</div>
        <div className="mt-3 text-center text-[12px] text-(--soft)">Already have an account? <span className="text-(--ink) underline underline-offset-2">Sign in</span></div>
      </div>
    </Pinned>
  );
}
/** Files: a bucket in the file browser, with a path, an upload button, and who can reach each file. */
function FilesBox({ at }: { at?: string }) {
  const files: [string, string, string, Tone, string][] = [
    ["ada.png", "48 KB · 128 px copy made", "Public", "info", "linear-gradient(135deg,#f6c99b,#e7898a)"],
    ["1006.pdf", "212 KB · link expires in 7 days", "Shared", "ok", ""],
    ["acme-contract.pdf", "1.4 MB · owner only", "Private", "wait", ""],
    ["team.jpg", "2.1 MB · 640 px copy made", "Public", "info", "linear-gradient(135deg,#9bb7f6,#7b8fe0)"],
  ];
  return (
    <Pinned at={at} title={<><FolderOpen size={17} color={BLUE} variant="TwoTone" />Storage</>} meta="1,204 files · 3.2 GB">
      <div className="flex items-center gap-2 border-b border-(--tone)/[0.07] px-6 py-2.5 text-[13px]">
        <span className="text-(--soft)">uploads</span><span className="text-(--faint)">/</span><span className="text-(--ink)">invoices</span>
        <span className="ml-auto rounded-[7px] bg-[#1c1d1f] px-2.5 py-1 text-[#ffffff]">Upload</span>
      </div>
      {files.map(([name, note, tag, tone, art]) => (
        <SRow key={name} name={name} note={note} tag={tag} tone={tone}
          lead={art ? <span className="size-9 shrink-0 rounded-[8px]" style={{ background: art }} /> : <span className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-(--panel-2)"><DocumentText size={18} color={BLUE} variant="TwoTone" /></span>} />
      ))}
    </Pinned>
  );
}

/** One block as Studio's flow editor draws it: icon tile, title and family, its id, and its face; a tick when it ran. */
function FlowNode({ x, y, icon: Ic, tone, title, family, id, face, trigger, ran = true }: {
  x: number; y: number; icon: typeof Data; tone: string; title: string; family: string; id: string; face: ReactNode; trigger?: boolean; ran?: boolean;
}) {
  return (
    <div className={`absolute w-[236px] ${trigger ? "pt-[18px]" : ""}`} style={{ left: x, top: y }}>
      {trigger && <span className="absolute left-3 top-0 inline-flex items-center gap-1 rounded-t-[8px] bg-[#1c1d1f] px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.06em] text-[#ffffff]"><Flash size={10} color="#ffffff" variant="Bold" />Starts the flow</span>}
      <div className={`relative border border-(--tone)/[0.09] bg-(--panel) p-1 ${trigger ? "rounded-[14px] rounded-tl-[4px]" : "rounded-[14px]"} ${ran ? "ring-1 ring-[#2c8a54]/40" : ""}`}>
        <div className="flex items-center gap-2.5 px-2 pb-2.5 pt-1.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-(--panel-2) shadow-[inset_0_0_0_1px_rgb(0_0_0/0.04)]"><Ic size={16} color={tone} variant="TwoTone" /></span>
          <span className="flex min-w-0 flex-1 flex-col leading-tight">
            <b className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-(--ink)">{title}</b>
            <span className="truncate text-[10.5px] text-(--faint)">{family}</span>
          </span>
          <span className={`${mono} shrink-0 self-start rounded-[5px] bg-(--tone)/[0.05] px-1.5 text-[9.5px] leading-4 text-(--faint)`}>{id}</span>
        </div>
        <div className="rounded-[10px] bg-(--panel-2) px-3 py-2.5 text-[11.5px]">{face}</div>
      </div>
      {ran && <span className="absolute -right-2 -top-2 z-[2] grid size-5 place-items-center rounded-full border-2 border-(--page) bg-[#2c8a54] text-[10px] text-[#ffffff]" style={trigger ? { top: 10 } : undefined}>✓</span>}
    </div>
  );
}

/** Flows: the editor itself: a trigger, a condition that branches, and what each branch does, joined as Studio joins them. */
function FlowsBox({ at }: { at?: string }) {
  const port = (x: number, y: number, label: string, c: string) => (
    <g><rect x={x - 17} y={y - 8} width="34" height="16" rx="8" fill="var(--panel)" stroke={c} strokeOpacity="0.5" /><text x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fill={c} fontFamily="JetBrains Mono, monospace">{label}</text></g>
  );
  return (
    <Pinned at={at} title={<><Flash size={17} color={BLUE} variant="TwoTone" />abandoned_notify</>} meta="Live · run 4812 ✓">
      <div className="relative h-[calc(100%-58px)] overflow-hidden bg-(--panel-2)">
        <div className="absolute left-0 top-0 h-[430px] w-[760px] origin-top-left scale-[0.74]">
          <svg className="absolute inset-0 size-full" aria-hidden="true"><g fill="none" strokeWidth="1.5">
            <path d="M130 128 V170" stroke="#b9c0cf" />
            <path d="M130 268 C 130 300, 130 300, 130 330" stroke="#2c8a54" />
            <path d="M200 268 C 200 300, 420 290, 420 330" stroke="#c98a2b" />
          </g>{port(130, 296, "true", "#2c8a54")}{port(330, 300, "false", "#c98a2b")}</svg>
          <FlowNode x={12} y={8} trigger icon={Flash} tone="#1c1d1f" title="Event" family="Starts the flow" id="when"
            face={<span className="flex items-center gap-2"><span className="text-(--faint)">when</span><code className={`${mono} rounded-[5px] border border-(--tone)/10 px-1.5 text-[11.5px] text-(--ink)`}>order.created</code></span>} />
          <FlowNode x={12} y={170} icon={Hierarchy} tone={BLUE} title="If" family="Logic" id="big_order"
            face={<span className="flex items-center gap-1.5"><code className={`${mono} rounded-[5px] bg-[#ebf0fd] px-1.5 text-[10.5px] text-[#3b5bc8]`}>input.total</code><b className={`${mono} text-[12px] text-[#3b5bc8]`}>&gt;</b><span className={`${mono} text-[10.5px] text-(--soft)`}>50000</span></span>} />
          <FlowNode x={12} y={330} icon={Sms} tone={BLUE} title="Send mail" family="Mail" id="thank_you"
            face={<span className="flex items-center gap-2"><span className="text-(--faint)">template</span><span className={`${mono} text-[11px] text-(--ink)`}>vip_thank_you</span></span>} />
          <FlowNode x={300} y={330} icon={Data} tone="#2c8a54" title="Update record" family="Records" id="tag_vip" ran={false}
            face={<span className="flex items-center gap-2"><span className="text-(--faint)">set</span><span className={`${mono} text-[11px] text-(--ink)`}>tags + "vip"</span></span>} />
        </div>
      </div>
    </Pinned>
  );
}

/** Security: a policy as it is edited: which actions are open, the rules that decide who, and a check as a real user. */
function SecurityBox({ at }: { at?: string }) {
  const acts: [string, boolean][] = [["Read", true], ["Create", true], ["Update", true], ["Delete", false]];
  const rules: [string, string][] = [["Customers see their own orders", "row.customer_id = auth.user_id"], ["Staff see every order", 'auth.role in ["staff", "admin"]']];
  return (
    <Pinned at={at} title={<><ShieldTick size={17} color={BLUE} variant="TwoTone" />Policy · orders</>} meta="/rest/v1/orders">
      <div className="flex items-center gap-2 border-b border-(--tone)/[0.07] px-6 py-3 text-[13px]">
        {acts.map(([a, on]) => (
          <span key={a} className={`flex items-center gap-2 rounded-[7px] border px-2.5 py-1 ${on ? "border-(--tone)/[0.08] text-(--ink)" : "border-dashed border-(--tone)/15 text-(--faint)"}`}>
            <i className={`relative h-3 w-[22px] rounded-full ${on ? "bg-[#3b5bc8]" : "bg-(--tone)/15"}`}><i className={`absolute top-0.5 size-2 rounded-full bg-[#ffffff] ${on ? "right-0.5" : "left-0.5"}`} /></i>{a}
          </span>
        ))}
      </div>
      {rules.map(([who, code]) => (
        <div key={who} className="border-b border-(--tone)/[0.06] px-6 py-3.5">
          <div className="text-[14.5px] text-(--ink)">{who}</div>
          <code className={`${mono} mt-1.5 inline-block rounded-[6px] bg-(--panel-2) px-2 py-1 text-[12.5px] text-[#3b5bc8]`}>{code}</code>
        </div>
      ))}
      <div className="flex items-center gap-3 px-6 py-3.5 text-[13.5px]">
        <span className="text-(--soft)">Test as</span><span className="text-(--ink)">ada@acme.io</span><span className="text-(--faint)">→ order 1006</span>
        <span className="ml-auto"><STag tone="stop">Denied · not her order</STag></span>
      </div>
    </Pinned>
  );
}
function BotBox({ at }: { at?: string }) {
  return (
    <Pinned at={at} title={<><SecurityUser size={17} color={BLUE} variant="TwoTone" />Bot protection · sign-up form</>} meta="Last hour">
      <div className="flex items-center gap-3 border-b border-(--tone)/[0.07] px-6 py-4">
        <span className="flex h-11 flex-1 items-center gap-3 rounded-[10px] border border-(--tone)/[0.09] px-3.5 text-[13.5px] text-(--ink)">
          <span className="grid size-5 place-items-center rounded-[5px] bg-[#2c8a54] text-[11px] text-[#ffffff]">✓</span>Verified, you are human
          <span className={`${mono} ml-auto text-[10.5px] text-(--faint)`}>pawabase</span>
        </span>
      </div>
      <SRow name="Sign-up · Lagos" note="Chrome on Android · passed quietly" tag="Passed" tone="ok" />
      <SRow name="Headless browser" note="No real pointer, 40 forms a minute" tag="Blocked" tone="stop" />
      <SRow name="Sign-up · new network" note="Asked to solve a short puzzle" tag="Challenged" tone="wait" />
    </Pinned>
  );
}
function RateBox({ at }: { at?: string }) {
  const limits: [string, string, number, Tone, string][] = [
    ["POST /auth/v1/token", "10 a minute, per address", 0.3, "ok", "3 / 10"],
    ["/rest/v1/*", "600 a minute, per key", 0.12, "ok", "72 / 600"],
    ["POST /auth/v1/signup", "5 an hour, per address", 1, "stop", "Limit reached"],
  ];
  return (
    <Pinned at={at} title={<><Speedometer size={17} color={BLUE} variant="TwoTone" />Rate limits</>} meta="Live">
      {limits.map(([route, rule, use, tone, tag]) => (
        <div key={route} className="border-b border-(--tone)/[0.06] px-6 py-4">
          <div className="flex items-center justify-between gap-3"><span className={`${mono} truncate text-[13px] text-(--ink)`}>{route}</span><STag tone={tone}>{tag}</STag></div>
          <div className="mt-1 text-[13px] text-(--soft)">{rule}</div>
          <div className="mt-2.5 h-1.5 rounded-full bg-(--tone)/[0.06]"><div className="h-full rounded-full" style={{ width: `${use * 100}%`, background: tone === "stop" ? "#cf4141" : BLUE }} /></div>
        </div>
      ))}
    </Pinned>
  );
}
function KeysBox({ at }: { at?: string }) {
  return (
    <Pinned at={at} title={<><Key size={17} color={BLUE} variant="TwoTone" />API keys</>} meta="4 keys">
      <SRow name={<span className={mono}>pb_live_…4f2a</span>} note="Mobile app · read orders, write carts" tag="Active" tone="ok" />
      <SRow name={<span className={mono}>pbm_…9c1e</span>} note="billing-service · read invoices only" tag="Active" tone="ok" />
      <SRow name={<span className={mono}>pb_test_…77d0</span>} note="Test environment · everything" tag="Test" tone="info" />
      <SRow name={<span className={mono}>pb_live_…0b13</span>} note="Old web app · rotated last week" tag="Revoked" tone="dim" />
    </Pinned>
  );
}

const SERIES = Array.from({ length: 49 }, (_, i) => {
  const t = i / 48, day = Math.sin((t - 0.3) * Math.PI) * 0.5 + 0.5, wob = Math.sin(i * 1.7) * 0.06 + Math.sin(i * 0.53) * 0.08;
  return Math.max(0.08, Math.min(1, 0.18 + day * 0.62 + wob));
});
function ObserveBox({ at }: { at?: string }) {
  const Wd = 600, H = 96;
  const pts = SERIES.map((v, i) => [(i / 48) * Wd, H - v * H] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const log: [string, string, string, Tone][] = [["GET /rest/v1/orders", "14:04:18 · 38 ms", "200", "ok"], ["RUN abandoned_notify", "14:04:21 · 412 ms", "ok", "ok"], ["GET /rest/v1/carts/88", "14:04:22 · 9 ms", "403", "stop"]];
  return (
    <Pinned at={at} title={<><Activity size={17} color={BLUE} variant="TwoTone" />Requests</>} meta="182,940 today · p95 84 ms">
      <div className="border-b border-(--tone)/[0.06] px-6 pb-3 pt-5">
        <svg viewBox={`0 0 ${Wd} ${H}`} className="w-full" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="obs-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={BLUE} stopOpacity="0.14" /><stop offset="1" stopColor={BLUE} stopOpacity="0" /></linearGradient></defs>
          <path d={`${line} L${Wd} ${H} L0 ${H} Z`} fill="url(#obs-fill)" />
          <path d={line} fill="none" stroke={BLUE} strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className={`${mono} mt-2 flex justify-between text-[11px] text-(--faint)`}><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span></div>
      </div>
      {log.map(([n, note, tag, tone]) => <SRow key={n} name={n} note={note} tag={tag} tone={tone} />)}
    </Pinned>
  );
}

function IssuesBox({ at }: { at?: string }) {
  return (
    <Pinned at={at} title={<><Danger size={17} color={BLUE} variant="TwoTone" />Issues</>} meta="Last 24 hours">
      <SRow name="TypeError in send_receipt" note="14 times · 3 people · since 09:12" tag="New" tone="stop" />
      <SRow name="Payment provider timed out" note="6 times · flow payment_webhook" tag="Ongoing" tone="wait" />
      <SRow name="403 on DELETE /rest/v1/carts" note="Fixed in policy version 4" tag="Resolved" tone="ok" />
      <SRow name="Slow query on products search" note="p95 1.2 s · index suggested" tag="Watching" tone="info" />
    </Pinned>
  );
}
function RunsBox({ at }: { at?: string }) {
  return (
    <Pinned at={at} title={<><Timer1 size={17} color={BLUE} variant="TwoTone" />Flow runs</>} meta="Last hour · 9,412">
      <SRow name="abandoned_notify" note="Event order.created · 412 ms" tag="Succeeded" tone="ok" />
      <SRow name="nightly_report" note="Schedule 02:00 · 3.4 s" tag="Succeeded" tone="ok" />
      <SRow name="sync_inventory" note="Step 3 of 5 · trying again" tag="Retrying" tone="wait" />
      <SRow name="payment_webhook" note="Provider timed out · 30 s" tag="Failed" tone="stop" />
    </Pinned>
  );
}

/**
 * A panel's picture: its screens stacked in the bottom-right corner, fanned and slightly turned; every few seconds the front one
 * slips to the back and the next comes forward.
 */
function Stack({ screens }: { screens: ((p: { at?: string }) => ReactNode)[] }) {
  const [front, setFront] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setFront((x) => (x + 1) % screens.length), 3200);
    return () => window.clearInterval(id);
  }, [screens.length]);
  const n = screens.length;
  return (
    <div className={PIN}>
      {screens.map((Screen, i) => {
        const d = (i - front + n) % n, leaving = d === n - 1 && n > 2;
        return (
          <div key={i} className="absolute inset-0 origin-bottom-right transition-[transform,opacity] duration-[800ms] ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ zIndex: n - d, opacity: leaving ? 0 : d > 2 ? 0 : 1, transform: leaving ? "translate(-10px, 70px) rotate(1deg)" : `translate(${-d * 10}px, ${-d * 30}px) rotate(${-d * 2.4}deg)` }}>
            <Screen at="absolute inset-0 shadow-[0_-10px_30px_-16px_rgb(16_24_40/0.22)]" />
          </div>
        );
      })}
    </div>
  );
}

type Feature = { icon: typeof Data; label: string; title: string; cta: string; href: string; box: () => ReactNode };
const SHOWCASE: Feature[] = [
  { icon: Element3, label: "Build", title: "Everything you need to build: database as API, sign-up, storage and logic", cta: "Explore the platform", href: DOCS, box: () => <Stack screens={[DatabaseBox, SignupBox, FilesBox, FlowsBox]} /> },
  { icon: ShieldTick, label: "Secure", title: "Policies, bot protection, rate limits and keys, on every request", cta: "Explore security", href: `${DOCS}/policies/overview`, box: () => <Stack screens={[SecurityBox, BotBox, RateBox, KeysBox]} /> },
  { icon: Activity, label: "Monitor", title: "Requests, issues and runs, as they happen", cta: "Explore monitoring", href: `${DOCS}/activity/overview`, box: () => <Stack screens={[ObserveBox, IssuesBox, RunsBox]} /> },
];

/** One part as a panel: open, its words and its screen; closed, a narrow strip with a + and its name on its side (ogbon.com). */
function Panel({ f, open, first, onOpen, onHover, onLeave }: { f: Feature; open: boolean; first: boolean; onOpen: () => void; onHover: () => void; onLeave: () => void }) {
  const Icon = f.icon;
  return (
    <div onClick={open ? undefined : onOpen} onPointerEnter={open ? undefined : onHover} onPointerLeave={onLeave}
      className={`relative h-[480px] min-w-0 overflow-hidden rounded-[24px] transition-[flex-grow] duration-[800ms] ease-[cubic-bezier(.22,1,.36,1)] ${open ? "grow" : "grow-0 cursor-pointer"} ${
        first ? "bg-[linear-gradient(180deg,var(--hero-a),var(--hero-b)_70%)]" : "bg-(--hero-c)"}`}
      style={{ flexBasis: 132 }}>
      <div className={`absolute inset-0 flex flex-col items-center justify-between py-11 transition-opacity duration-300 ${open ? "pointer-events-none opacity-0" : "opacity-100 delay-300"}`}>
        <span className="grid size-[32px] place-items-center rounded-[8px] border border-(--tone)/10 bg-(--page)/70 text-[17px] leading-none text-(--soft)">+</span>
        <span className="flex rotate-180 items-center gap-2.5 whitespace-nowrap text-[19px] text-(--ink) [writing-mode:vertical-rl]"><span className="rotate-90"><Icon size={18} color={BLUE} variant="TwoTone" /></span>{f.label}</span>
      </div>
      <div className={`absolute inset-0 transition-opacity duration-500 ${open ? "opacity-100 delay-300" : "pointer-events-none opacity-0"}`}>
        <div className="w-[36%] p-11 pr-2">
          <span className="flex items-center gap-2.5 text-[16px] text-(--soft)"><Icon size={19} color={BLUE} variant="TwoTone" />{f.label}</span>
          <h3 className="m-0 mt-5 max-w-[340px] text-[28px] font-medium leading-[1.2] tracking-[-0.03em] text-(--ink)">{f.title}</h3>
          <a href={f.href} className="mt-7 inline-flex h-10 items-center gap-2 rounded-[10px] bg-(--key) px-4 text-[14.5px] text-(--key-ink) transition-opacity hover:opacity-90">{f.cta} <ArrowRight2 size={15} color="currentColor" /></a>
        </div>
        {open && f.box()}
      </div>
    </div>
  );
}

/** Build, Secure and Monitor side by side: one open at a time; pointing at (or clicking) another opens it, and it stays open. */
function Showcase() {
  const [open, setOpen] = useState(0);
  const timer = useRef(0);
  const settleUntil = useRef(0);
  // a switch resizes the panels, which can slide another one under a still pointer; so a hover only counts after the pointer has
  // rested on a panel for a moment, and never while the panels are still moving
  const go = (i: number) => {
    window.clearTimeout(timer.current);
    setOpen((cur) => { if (cur !== i) settleUntil.current = performance.now() + 850; return i; });
  };
  const hover = (i: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { if (performance.now() >= settleUntil.current) go(i); }, 160);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <div className="flex gap-3.5">
      {SHOWCASE.map((f, i) => (
        <Panel key={f.label} f={f} first={i === 0} open={open === i} onOpen={() => go(i)} onHover={() => hover(i)} onLeave={() => window.clearTimeout(timer.current)} />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <header className="relative z-[1] overflow-hidden border-b border-(--line) bg-(--page)">
      <HeroDots />
      <div className="relative mx-auto w-[1320px] max-w-[calc(100%-32px)] px-6 pb-14 pt-[88px] text-center max-lg:pt-16">
        <a href={`${DOCS}/guides/import-from-supabase/`} className="inline-flex h-9 animate-hero-in items-center gap-3 rounded-full border border-(--line) bg-(--page) pl-1.5 pr-4 text-[14px] text-(--ink) shadow-[0_1px_2px_rgb(16_24_40/0.04)] transition-colors hover:border-(--tone)/25">
          <span className="rounded-full bg-[#ebf0fd] px-2.5 py-1 text-[12px] leading-none text-[#3b5bc8]">New</span>
          Import from Supabase or Appwrite <span aria-hidden="true" className="text-(--soft)">›</span>
        </a>
        <h1 className="m-0 mx-auto mt-6 max-w-[1100px] text-[54px] font-medium leading-[1.06] tracking-[-0.045em] text-(--ink) max-lg:text-[38px]">
          {"One platform for your whole backend".split(" ").map((w, i) => (
            <span key={i} className="inline-block animate-hero-in" style={{ animationDelay: `${100 + i * 50}ms` }}>{w}{"\u00a0"}</span>
          ))}
        </h1>
        <p className="m-0 mx-auto mt-4 max-w-[700px] animate-hero-in text-[18px] leading-[1.5] text-(--soft) [animation-delay:450ms]">
          Pawabase gives teams data, APIs, sign-in, flows, files and mail in one place, built in Studio and shared with everyone who works on the app.
        </p>
        <div className="mt-7 flex animate-hero-in justify-center [animation-delay:560ms]"><AgentPrompt /></div>
        <div className="mt-12 animate-hero-window text-left [animation-delay:650ms] max-lg:hidden"><Showcase /></div>
      </div>
    </header>
  );
}

/**
 * A fine field of dots behind the hero. Near the pointer they swell, darken and lean away from it, then ease back when it leaves.
 * Drawn on a canvas, only while something is moving; still for people who ask for less motion.
 */
function HeroDots() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 22, REACH = 150;
    let w = 0, h = 0, dpr = 1, raf = 0;
    const target = { x: -9999, y: -9999 }, cur = { x: -9999, y: -9999, k: 0 };
    let on = false;
    const tone = () => getComputedStyle(canvas).getPropertyValue("--tone-rgb").trim() || "28 29 31";
    const draw = () => {
      raf = 0;
      cur.x += (target.x - cur.x) * 0.18; cur.y += (target.y - cur.y) * 0.18;
      cur.k += ((on ? 1 : 0) - cur.k) * 0.08;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const rgb = tone().split(/\s+/).join(",");
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const dx = x - cur.x, dy = y - cur.y, d = Math.hypot(dx, dy);
          const f = d < REACH ? (1 - d / REACH) ** 2 * cur.k : 0;
          const push = f * 6, nx = d ? dx / d : 0, ny = d ? dy / d : 0;
          ctx.fillStyle = `rgba(${rgb},${0.13 + f * 0.5})`;
          ctx.beginPath(); ctx.arc(x + nx * push, y + ny * push, 0.9 + f * 1.4, 0, Math.PI * 2); ctx.fill();
        }
      }
      const moving = Math.abs(target.x - cur.x) > 0.3 || Math.abs(target.y - cur.y) > 0.3 || Math.abs((on ? 1 : 0) - cur.k) > 0.01;
      if (moving) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const size = () => {
      const r = canvas.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); kick();
    };
    const move = (e: PointerEvent) => {
      if (still) return;
      const r = canvas.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      target.x = e.clientX - r.left; target.y = e.clientY - r.top;
      if (inside && !on && cur.k < 0.02) { cur.x = target.x; cur.y = target.y; }
      on = inside; kick();
    };
    const ro = new ResizeObserver(size); ro.observe(canvas); size();
    window.addEventListener("pointermove", move, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full mask-b-from-30% mask-b-to-62%" />;
}

/** A section: full width, with a line across the whole window under it. The page's outer rails are its only side lines. */
function Section({ children, className = "" }: { children: ReactNode; rails?: boolean; className?: string }) {
  return (
    <section className="relative z-[1] border-b border-(--line)">
      <div className={`relative mx-auto w-[1320px] max-w-[calc(100%-32px)] ${className}`}>
        {children}
      </div>
    </section>
  );
}

/* ── testimonials ───────────────────────────────────────────────────────────────────────────────────────────────────── */

type Person = { who: string; role: string; quote: string; photo: string };

/**
 * What people say, as a slideshow: the portrait on the left and the quote on the right, one person at a time. It moves on by
 * itself every few seconds while in view (not while the pointer is on it), and the arrows step through by hand. Portraits
 * cross-fade; the quote rises in; the name and role type themselves out again for each person.
 */
function Testimonial({ id, people }: { id: string; people: Person[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [at, setAt] = useState(0);
  const [hold, setHold] = useState(false);
  const p = people[at];
  const name = useScramble(p.who.toUpperCase(), seen), title = useScramble(`// ${p.role.toUpperCase()}`, seen);
  const step = (d: number) => setAt((i) => (i + d + people.length) % people.length);
  const SLIDE = 8000;
  useEffect(() => {
    if (!seen || hold || people.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => step(1), SLIDE);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, hold, at]);
  const arrow = "grid size-8 cursor-pointer place-items-center rounded-[8px] border-0 bg-(--tone)/[0.06] text-(--ink) transition-colors hover:bg-(--tone)/[0.1]";
  return (
    <Section rails={false}>
      <div ref={ref} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} className="relative h-[calc(var(--u)*10)] max-lg:h-auto max-lg:px-6 max-lg:py-12" aria-roledescription="carousel" aria-label="What people say">
        <GridBg id={`${id}-grid`} />
        {/* the portraits, stacked, the current one shown */}
        <div className={`absolute left-[calc(var(--u)*2)] top-[98px] h-[290px] w-[290px] transition-opacity duration-1000 ${seen ? "opacity-100" : "opacity-0"} max-lg:relative max-lg:left-0 max-lg:top-0`}>
          {people.map((x, i) => (
            <img key={x.who} src={x.photo} alt={i === at ? x.who : ""} width={290} height={290}
              className={`absolute inset-0 block size-full object-contain transition-[opacity,transform] duration-700 ${ease} in-data-[theme=dark]:rounded-[24px] in-data-[theme=dark]:bg-[#e9eaed] ${i === at ? "scale-100 opacity-100" : "scale-[0.98] opacity-0"}`} />
          ))}
        </div>
        {/* the quote, who said it, and the controls */}
        <div className="absolute left-[calc(var(--u)*8)] right-[calc(var(--u)*2)] top-[146px] flex h-[calc(var(--u)*4)] flex-col items-start justify-center gap-5 bg-(--page) pl-[38px] pr-[60px] max-lg:relative max-lg:inset-auto max-lg:mt-6 max-lg:h-auto max-lg:p-6" aria-live="polite">
          <q key={p.who} className={`-indent-2.5 animate-[word-in_.7s_cubic-bezier(.22,1,.36,1)_both] pl-2.5 text-[22px] leading-[1.3] tracking-[-0.015em] text-(--ink) [quotes:none] transition-opacity duration-1000 ${seen ? "opacity-100" : "opacity-0"}`}>“{p.quote}”</q>
          <div className={`${mono} pl-2.5 text-[10.5px] leading-[1.5] tracking-[0.04em] text-(--soft)`}>{name} {title}</div>
          <span className="max-lg:hidden"><Corners /></span>
        </div>
        {people.length > 1 && (
          <div className="absolute bottom-[54px] right-[calc(var(--u)*2)] flex items-center gap-3 max-lg:relative max-lg:bottom-0 max-lg:right-0 max-lg:mt-6">
            <span className="relative h-px w-16 overflow-hidden bg-(--line)">
              <i key={`${at}-${hold}`} className="absolute inset-y-0 left-0 bg-(--ink)" style={{ width: "100%", transformOrigin: "left", animation: hold || !seen ? "none" : `grow-x ${SLIDE}ms linear both` }} />
            </span>
            <button type="button" aria-label="Previous" onClick={() => step(-1)} className={arrow}><ArrowRight2 size={14} color="currentColor" className="rotate-180" /></button>
            <button type="button" aria-label="Next" onClick={() => step(1)} className={arrow}><ArrowRight2 size={14} color="currentColor" /></button>
          </div>
        )}
      </div>
    </Section>
  );
}

/* ── the page ───────────────────────────────────────────────────────────────────────────────────────────────────────── */

export function DevLanding() {
  return (
    <Shell>
      <Hero />

      <PlatformTour />

      {/* NOTE: both quotes were drafted for the people named (Honour's second sentence, all of Uche's); get each person's sign-off on the wording before this goes live */}
      <Testimonial id="t1" people={[
        { who: "Honour", role: "CEO, Pxxl", photo: "/people/honour.png", quote: "I'm super bullish on Pawabase. It already does what used to take a whole backend team, and it's only getting started." },
        { who: "Uche Ogbu", role: "Head of Engineering and DevOps", photo: "/people/uche.png", quote: "I've used a lot of backend tools. Pawabase is the first one that feels complete." },
      ]} />

      <PawaSection />

      <SdkSection />

      <OutcomesSection />

    </Shell>
  );
}
