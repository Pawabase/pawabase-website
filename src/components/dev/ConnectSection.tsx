import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { SiAngular, SiAstro, SiGithubcopilot, SiNextdotjs, SiNuxt, SiReact, SiRemix, SiSolid, SiSvelte } from "@icons-pack/react-simple-icons";
import { ArrowRight2, Calendar, Code1, Data, FingerScan, Global, Hashtag, TickCircle, User } from "iconsax-react";

import { DOCS } from "@/lib/links";

/*
 * Between the bento and the sideways row: a project from start to finish in three parts, connect, build and monitor. The names of the
 * parts stand on the left and stay in view until the last part has passed; on the right are joined cells, each a sentence whose first
 * words are strong over a small still screen that fades out at the bottom. Nothing here moves. What the screens show exists in Studio,
 * and each step an agent takes is a tool of the Cloud's MCP server (api/src/mcp/tools.rs). Numbers and names are example data.
 */

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";
const BLUE = "var(--blue)";
const PICKED = { borderColor: BLUE, background: "color-mix(in srgb, var(--blue) 9%, transparent)" };

/* ── the cells ──────────────────────────────────────────────────────────────────────────────────────────────────────── */

function Cell({ lead, children, art }: { lead: string; children: string; art: ReactNode }) {
  return (
    <div className="flex h-[380px] flex-col overflow-hidden border-b border-(--line) px-8 pt-8 odd:border-r max-lg:h-[372px] max-lg:px-6 max-lg:odd:border-r-0">
      <p className="m-0 max-w-[440px] text-[16.5px] leading-[1.45] tracking-[-0.01em] text-(--soft)"><b className="font-medium text-(--ink)">{lead}</b> {children}</p>
      <div className="mt-6 min-h-0 flex-1 mask-b-from-55% mask-b-to-100%">{art}</div>
    </div>
  );
}

/** A small screen: two lines around it, open at the bottom, where the cell fades it out. */
const Screen = ({ children, flush }: { children: ReactNode; flush?: boolean }) => (
  <div className="h-[330px] rounded-t-[14px] border border-b-0 border-(--line) px-2 pt-2"><div className={`h-full overflow-hidden rounded-t-[8px] border border-b-0 border-(--line) bg-(--screen) ${flush ? "" : "p-5 max-lg:p-4"}`}>{children}</div></div>
);

/** One line of a list on a screen. */
function Row({ icon, name, note, end }: { icon?: ReactNode; name: ReactNode; note?: string; end?: ReactNode }) {
  return (
    <div className="flex h-[50px] items-center gap-3.5 border-b border-(--line) px-5 max-lg:px-4">
      {icon}<span className="min-w-0 flex-1 truncate text-[14px] font-medium text-(--ink)">{name}</span>
      {note && <span className="shrink-0 text-[13px] text-(--soft)">{note}</span>}{end}
    </div>
  );
}

/** Steps down a line: the ones done are ticked, the one it is at is ringed. */
function Steps({ steps, at }: { steps: [string, string][]; at: number }) {
  return (
    <ol className="m-0 list-none p-0">
      {steps.map(([what, how], i) => (
        <li key={what} className="relative flex h-[58px] items-start gap-4">
          {i < steps.length - 1 && <i className="absolute left-[9.5px] top-[25px] h-[28px] w-px" style={{ background: i < at ? BLUE : "var(--line)" }} />}
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center">
            {i < at ? <TickCircle size={20} color={BLUE} variant="Bold" /> : <i className="grid size-[18px] place-items-center rounded-full border" style={{ borderColor: i === at ? BLUE : "var(--faint)" }}><i className="size-1.5 rounded-full" style={{ background: i === at ? BLUE : "var(--faint)" }} /></i>}
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block truncate text-[14px] font-medium leading-6 ${i <= at ? "text-(--ink)" : "text-(--soft)"}`}>{what}</span>
            <span className={`${mono} block truncate text-[11.5px] leading-4 text-(--soft) max-lg:text-[10.5px]`}>{how}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ── connect ────────────────────────────────────────────────────────────────────────────────────────────────────────── */

const Vue = () => <svg viewBox="0 0 24 24" width={30} height={30} aria-hidden="true"><path fill="#41B883" d="M24 1.61h-9.94L12 5.16 9.94 1.61H0l12 20.78z" /><path fill="#35495E" d="M19.2 1.61h-5.14L12 5.16 9.94 1.61H4.8L12 14.08z" /></svg>;
type Logo = ComponentType<{ size?: number; color?: string }>;
const FRAMEWORKS: [Logo, string, string][] = [
  [SiReact, "React", "#61DAFB"], [SiNextdotjs, "Next.js", "var(--ink)"], [Vue, "Vue", ""],
  [SiSvelte, "Svelte", "#FF3E00"], [SiNuxt, "Nuxt", "#00DC82"], [SiAstro, "Astro", "#FF5D01"],
  [SiAngular, "Angular", "#F6124F"], [SiSolid, "Solid", "#4F88C6"], [SiRemix, "Remix", "var(--ink)"],
];
const Frameworks = () => (
  <Screen>
    <div className="grid grid-cols-3 gap-2.5">
      {FRAMEWORKS.map(([Ic, name, colour], i) => (
        <div key={name} className="flex h-[92px] flex-col items-center justify-center gap-2.5 rounded-[8px] border border-(--line)" style={i === 0 ? PICKED : undefined}>
          <Ic size={30} color={colour} /><span className="text-[13.5px] font-medium text-(--ink)">{name}</span>
        </div>
      ))}
    </div>
  </Screen>
);

const agent = (file: string) => <img src={`/brand/agents/${file}.svg`} alt="" className={`size-[24px] ${file === "claude" ? "" : "brightness-0 invert in-data-[theme=light]:invert-0"}`} />;
const AGENTS: [string, string, ReactNode][] = [
  ["Claude", "In the terminal or the desktop app", agent("claude")],
  ["Cursor", "In your editor", agent("cursor")],
  ["Codex", "From OpenAI", agent("openai")],
  ["VS Code", "Through GitHub Copilot", <SiGithubcopilot key="c" size={24} color="var(--ink)" />],
];
const Agents = () => (
  <div className="flex flex-col gap-2.5">
    {AGENTS.map(([name, where, logo], i) => (
      <div key={name} className="flex h-[62px] shrink-0 items-center gap-4 rounded-[8px] border border-(--line) bg-(--screen) px-4" style={i === 0 ? PICKED : undefined}>
        {logo}
        <span className="min-w-0 flex-1"><span className="block text-[14px] font-medium leading-5 text-(--ink)">{name}</span><span className="block truncate text-[12.5px] leading-5 text-(--soft)">{where}</span></span>
        {i === 0 && <span className="text-[12.5px] font-medium" style={{ color: BLUE }}>Connected</span>}
      </div>
    ))}
  </div>
);

/* ── build ──────────────────────────────────────────────────────────────────────────────────────────────────────────── */

const icon = (Ic: typeof Data) => <Ic size={18} color={BLUE} variant="Bold" className="shrink-0" />;
const Table = () => (
  <Screen flush>
    <Row icon={icon(Data)} name="orders" note="Table" />
    <Row icon={icon(User)} name="buyer" note="A person" />
    <Row icon={icon(Hashtag)} name="total" note="Number" />
    <Row icon={icon(TickCircle)} name="status" note="new, paid or sent" />
    <Row icon={icon(Calendar)} name="deliver_on" note="Date" />
  </Screen>
);

const provider = (file: string) => <img src={`/brand/auth/${file}.svg`} alt="" className={`size-[20px] shrink-0 object-contain ${file === "github" || file === "apple" ? "brightness-0 invert in-data-[theme=light]:invert-0" : ""}`} />;
const Switch = ({ on }: { on?: boolean }) => <span className="flex h-[18px] w-8 shrink-0 items-center rounded-full px-[3px]" style={{ background: on ? BLUE : "var(--off)", justifyContent: on ? "flex-end" : "flex-start" }}><i className="size-3 rounded-full bg-white" /></span>;
const SignIn = () => (
  <Screen flush>
    <Row icon={provider("google")} name="Google" end={<Switch on />} />
    <Row icon={provider("github")} name="GitHub" end={<Switch on />} />
    <Row icon={provider("apple")} name="Apple" end={<Switch on />} />
    <Row icon={<FingerScan size={20} color="var(--ink)" className="shrink-0" />} name="Passkeys" end={<Switch on />} />
    <Row icon={provider("microsoft")} name="Microsoft" end={<Switch />} />
  </Screen>
);

const Rules = () => (
  <Screen flush>
    <div className="grid h-[42px] grid-cols-[1fr_1fr_1fr] items-center border-b border-(--line) px-5 text-[12.5px] text-(--soft) max-lg:px-4"><span>orders</span><span>Can read</span><span>Can change</span></div>
    {[["Visitors", "Nothing", "Nothing"], ["The buyer", "Their own", "Their own"], ["Support", "All of them", "Nothing"], ["Admins", "All of them", "All of them"]].map((r) => (
      <div key={r[0]} className="grid h-[50px] grid-cols-[1fr_1fr_1fr] items-center border-b border-(--line) px-5 text-[13.5px] max-lg:px-4 max-lg:text-[12.5px]">
        {r.map((t, i) => <span key={i} className={i === 0 ? "font-medium text-(--ink)" : t === "Nothing" ? "text-(--faint)" : ""} style={i && t !== "Nothing" ? { color: BLUE } : undefined}>{t}</span>)}
      </div>
    ))}
  </Screen>
);

const Code = () => (
  <Screen flush>
    <Row icon={icon(Code1)} name={<span className={`${mono} text-[13px]`}>send_receipt</span>} note="Function" />
    <Row icon={icon(Global)} name="When your app calls it" note="POST" />
    <Row icon={icon(Data)} name="When a row is added" note="orders" />
    <Row icon={icon(User)} name="When someone signs up" note="Sign-in" />
    <Row icon={icon(Calendar)} name="By the clock" note="Mondays, 9:00" />
  </Screen>
);

/* ── monitor ────────────────────────────────────────────────────────────────────────────────────────────────────────── */

const HOURS = [22, 18, 14, 12, 15, 24, 38, 52, 61, 70, 66, 74, 82, 78, 71, 76, 88, 96, 90, 79, 64, 52, 41, 30];
const Traffic = () => (
  <Screen>
    <div className="flex gap-10">
      {[["182,940", "requests today"], ["84 ms", "for 95 in 100 of them"]].map(([n, t]) => <p key={t} className="m-0 text-[12.5px] text-(--soft)"><b className="mb-1 block text-[24px] font-medium leading-none tracking-[-0.02em] text-(--ink)">{n}</b>{t}</p>)}
    </div>
    <div className="mt-6 flex h-[120px] items-end gap-[5px] border-b border-(--line)">{HOURS.map((h, i) => <i key={i} className="flex-1 rounded-t-[2px]" style={{ height: `${h}%`, background: i === 17 ? BLUE : "color-mix(in srgb, var(--blue) 34%, transparent)" }} />)}</div>
    <div className={`${mono} mt-2 flex justify-between text-[11px] text-(--soft)`}><span>00:00</span><span>12:00</span><span>now</span></div>
  </Screen>
);

const LOG: [string, string, string, string][] = [["GET", "/rest/v1/orders", "200", "38 ms"], ["POST", "/functions/v1/checkout", "500", "41 ms"], ["GET", "/rest/v1/carts", "403", "9 ms"], ["POST", "/auth/v1/token", "200", "62 ms"], ["GET", "/storage/v1/photos", "200", "12 ms"]];
const Logs = () => (
  <Screen flush>
    {LOG.map(([how, where, said, took]) => (
      <div key={where} className={`${mono} flex h-[46px] items-center gap-3.5 border-b border-(--line) px-5 text-[12.5px] max-lg:gap-2.5 max-lg:px-4 max-lg:text-[11px]`}>
        <span className="w-9 shrink-0 text-(--soft)">{how}</span><span className="min-w-0 flex-1 truncate font-medium text-(--ink)">{where}</span>
        <span className="shrink-0 font-medium" style={{ color: said === "500" ? "var(--t-stop)" : said === "403" ? "var(--t-wait)" : "var(--t-ok)" }}>{said}</span><span className="w-12 shrink-0 text-right text-(--soft)">{took}</span>
      </div>
    ))}
  </Screen>
);

/* ── the section ────────────────────────────────────────────────────────────────────────────────────────────────────── */

const PARTS: { id: string; name: string; cells: { lead: string; line: string; art: ReactNode }[] }[] = [
  { id: "connect", name: "Connect", cells: [
    { lead: "Works with your framework.", line: "React, Next.js, Vue, Svelte or plain JavaScript, with the same small client.", art: <Frameworks /> },
    { lead: "Connected in minutes.", line: "Install the client, paste your address and key, and your screens have real data.", art: <Screen><Steps at={3} steps={[["Install the client", "npm install @pawabase/client"], ["Paste your address and key", "createClient({ url, project, apiKey })"], ["Read your first rows", 'pawabase.from("orders").perPage(20)'], ["Sign someone in", "pawabase.auth.signInWithPassword(…)"]]} /></Screen> },
    { lead: "Bring your own agent.", line: "Connect Claude, Cursor, Codex or VS Code to your Cloud project and ask.", art: <Agents /> },
    { lead: "It builds, you decide.", line: "Your agent does the work, and is told to ask before it deletes anything.", art: <Screen><Steps at={2} steps={[["Made the orders table", "create_table"], ["People see only their own", "create_policy"], ["Delete old_orders? Waiting for you", "delete_table"], ["Then the checkout function", "create_function"]]} /></Screen> },
  ] },
  { id: "build", name: "Build", cells: [
    { lead: "Make a table.", line: "Name it, add its columns, and it has an API your app can call.", art: <Table /> },
    { lead: "Let people in.", line: "Turn on Google, GitHub, Apple or passkeys. Email and password work too.", art: <SignIn /> },
    { lead: "Say who sees what.", line: "Set it once per table, and it holds for every request and every live update.", art: <Rules /> },
    { lead: "Run your own code.", line: "Start a function from your app, from a change in your data, or by the clock.", art: <Code /> },
  ] },
  { id: "monitor", name: "Monitor", cells: [
    { lead: "Know how it's doing.", line: "How many requests came in, how fast they were answered, and where from.", art: <Traffic /> },
    { lead: "Find what went wrong.", line: "Every request is in the logs. Open one to see who made it and what happened.", art: <Logs /> },
  ] },
];

export function ConnectSection() {
  const parts = useRef<HTMLDivElement>(null);
  const [here, setHere] = useState(0);
  // the part being read is the last one whose top has come up past the middle of the window
  useEffect(() => {
    const read = () => { const tops = [...(parts.current?.children ?? [])].map((c) => c.getBoundingClientRect().top); setHere(Math.max(0, tops.filter((t) => t < window.innerHeight * 0.55).length - 1)); };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);
  return (
    <section className="relative z-[1]">
      <div className="mx-auto w-[1320px] max-w-[calc(100%-32px)] border-x border-(--line)">
        <div className="flex items-end justify-between gap-8 border-b border-(--line) px-10 pb-9 pt-14 max-lg:px-6 max-lg:pb-8 max-lg:pt-12">
          <h2 className="m-0 text-[28px] font-[350] leading-[1.2] tracking-[-0.025em] text-(--ink) max-lg:text-[24px]">
            Connect what you already use.<br /><span className="text-(--soft)">Build on it, then watch it run.</span>
          </h2>
          <a href={DOCS} className="flex shrink-0 items-center gap-1.5 text-[13.5px] text-(--soft) no-underline transition-colors hover:text-(--ink) max-md:hidden">Read the guides <ArrowRight2 size={13} color="currentColor" /></a>
        </div>
        <div className="lg:grid lg:grid-cols-[232px_1fr]">
          <div className="border-r border-b border-(--line) max-lg:hidden">
            <nav aria-label="Connect, build and monitor" className="sticky top-14 flex flex-col pt-8">
              {PARTS.map((p, i) => (
                <a key={p.id} href={`#${p.id}`} aria-current={here === i ? "true" : undefined} className={`flex h-11 items-center border-0 border-l-[3px] border-solid pl-[37px] text-[16px] no-underline ${here === i ? "border-(--ink) font-medium text-(--ink)" : "border-transparent text-(--soft) hover:text-(--ink)"}`}>{p.name}</a>
              ))}
            </nav>
          </div>
          <div ref={parts}>
            {PARTS.map((p) => (
              <div key={p.id} id={p.id} className="scroll-mt-14">
                <h3 className="m-0 border-b border-(--line) px-6 py-4 text-[15px] font-medium text-(--ink) lg:hidden">{p.name}</h3>
                <div className="grid lg:grid-cols-2">{p.cells.map((c) => <Cell key={c.lead} lead={c.lead} art={c.art}>{c.line}</Cell>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
