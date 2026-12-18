import type { ReactNode } from "react";
import { Calendar, Code1, Data, Flash, Global, Hierarchy, MagicStar, Repeat, Routing2, Sms, TickCircle, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Btn, Code, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Flows: five chapters in the Platform layout. The checkout flow in the pictures is an example. */

function Node({ x, y, w = 230, icon, tint, title, kind, ok, sel }: { x: number; y: number; w?: number; icon: ReactNode; tint: string; title: string; kind: string; ok?: boolean; sel?: boolean }) {
  return (
    <div className="absolute" style={{ left: x, top: y, width: w }}>
      <div className={`rounded-[12px] bg-(--panel) p-1 shadow-[0_0_0_1px_var(--line),0_6px_16px_-8px_rgb(0_0_0/0.18)] ${sel ? "ring-2 ring-[#3b5bc8]/50" : ""}`}>
        <div className="flex items-center gap-2.5 rounded-[9px] px-2.5 py-2">
          <span className="grid size-7 place-items-center rounded-[7px]" style={{ background: `${tint}1a` }}>{icon}</span>
          <span className="min-w-0 flex-1"><span className="block truncate text-[13px] text-(--ink)">{title}</span><span className={`${mono} block text-[10.5px] text-(--faint)`}>{kind}</span></span>
          {ok && <TickCircle size={15} color="#2c8a54" variant="Bold" />}
        </div>
      </div>
    </div>
  );
}
const Edge = ({ d, dash }: { d: string; dash?: boolean }) => <path d={d} fill="none" stroke="var(--faint)" strokeWidth="1.3" strokeDasharray={dash ? "4 4" : undefined} />;

function CanvasStage() {
  return (
    <>
      <div className="absolute left-0 top-0 h-[560px] w-[750px]">
        <svg className="absolute inset-0 size-full" aria-hidden>
          <Edge d="M155 62 V112" /><Edge d="M155 166 V216" /><Edge d="M155 270 C155 300 60 300 60 330" /><Edge d="M155 270 C155 300 300 300 300 330" /><Edge d="M300 384 V434" />
        </svg>
        <Node x={40} y={10} icon={<Global size={15} color="#0e7490" />} tint="#0e7490" title="POST /checkout" kind="route" ok />
        <Node x={40} y={114} icon={<Data size={15} color="#3b5bc8" />} tint="#3b5bc8" title="Read cart" kind="carts.get" ok />
        <Node x={40} y={218} icon={<Hierarchy size={15} color="#7c3aed" />} tint="#7c3aed" title="In stock?" kind="if" ok sel />
        <Node x={-20} y={332} w={170} icon={<Warning2 size={15} color="#cf4141" />} tint="#cf4141" title="Answer 409" kind="respond" />
        <Node x={190} y={332} icon={<Flash size={15} color="#b5781c" />} tint="#b5781c" title="Charge card" kind="http.request · retry 3" ok />
        <Node x={190} y={436} icon={<Sms size={15} color="#c2410c" />} tint="#c2410c" title="Send receipt" kind="mail.send" ok />
        <span className="absolute left-[60px] top-[296px] rounded-full bg-(--panel) px-2 text-[10.5px] text-[#cf4141] shadow-[0_0_0_1px_var(--line)]">false</span>
        <span className="absolute left-[262px] top-[296px] rounded-full bg-(--panel) px-2 text-[10.5px] text-[#2c8a54] shadow-[0_0_0_1px_var(--line)]">true</span>
      </div>
      <Win title="In stock?" meta="if" className={`absolute right-0 top-[120px] w-[290px] ${LIFT}`}>
        <Code className="px-4 py-3">{`cart.in_stock`}</Code>
        <Row name="true" note="→ Charge card" /><Row name="false" note="→ Answer 409" />
      </Win>
    </>
  );
}
function NoServerTile() {
  return (
    <Win title="Deploy">
      <Row name="Nothing to deploy" note="saved in Studio = live" tag="live" tone="ok" />
      <Row name="Only what its blocks do" note="a flow has the rights you give it" />
    </Win>
  );
}
function RespondTile() {
  return (
    <Win title="POST /checkout" meta="answered by the flow">
      <Code className="px-4 py-3">{`201 { "order": "01JD90…",
      "status": "paid" }`}</Code>
    </Win>
  );
}

function TriggerStage() {
  const t: [ReactNode, string, string, string][] = [
    [<Global size={16} color="#0e7490" />, "A request", "POST /checkout", "route"], [<Data size={16} color="#3b5bc8" />, "An event", "orders.created", "event"],
    [<Calendar size={16} color="#2c8a54" />, "A schedule", "0 1 * * *  Africa/Lagos", "cron"], [<Routing2 size={16} color="#7c3aed" />, "A webhook", "paystack · verified", "hook"],
    [<Flash size={16} color="#b5781c" />, "By hand", "Studio, API or another flow", "manual"],
  ];
  return (
    <>
      <Win title="What starts it" meta="5 kinds" className="absolute left-0 top-0 h-[560px] w-[560px]">
        {t.map(([ic, n, note, tag]) => <Row key={n} lead={<span className="grid size-8 place-items-center rounded-[8px] bg-(--panel-2)">{ic}</span>} name={n} note={<span className={mono}>{note}</span>} tag={tag} tone="info" />)}
      </Win>
      <Win title="orders.created" meta="event" className={`absolute right-0 top-[240px] w-[310px] ${LIFT}`}>
        <Row name="welcome_first_order" note="started 12 s ago" tag="running" tone="wait" />
        <Row name="notify_seller" note="started 12 s ago" tag="done" tone="ok" />
      </Win>
    </>
  );
}
function CronTile() {
  return (
    <Win title="Nightly report">
      <Row name={<span className={mono}>0 1 * * *</span>} note="every night at 01:00, Lagos time" tag="cron" tone="info" />
    </Win>
  );
}
function VerifiedTile() {
  return (
    <Win title="Incoming hook">
      <Row name="Signature checked first" note="before the flow runs" tag="HMAC" tone="ok" />
    </Win>
  );
}

function BlocksStage() {
  const g: [string, string[]][] = [
    ["Data", ["Get record", "Create record", "Update record", "Read-only SQL", "Transaction"]],
    ["Outside", ["HTTP request", "Send mail", "Signed file link", "Realtime publish"]],
    ["Shape", ["If", "Switch", "For each", "While"]],
    ["AI", ["Ask a model", "Run an agent"]],
  ];
  return (
    <>
      <Win title="Add a block" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <div className="grid grid-cols-2 gap-x-4 px-4 py-3">
          {g.map(([h, items]) => (
            <div key={h} className="mb-3">
              <p className="m-0 pb-1.5 text-[11.5px] text-(--faint)">{h}</p>
              {items.map((it) => <p key={it} className="m-0 rounded-[7px] px-2 py-1.5 text-[13px] text-(--ink) hover:bg-(--panel-2)">{it}</p>)}
            </div>
          ))}
        </div>
      </Win>
      <Win title="Charge card" meta="error handling" className={`absolute right-0 top-[240px] w-[300px] ${LIFT}`}>
        <Row name="Retry" right={<span className="text-[12.5px] text-(--ink)">3 times</span>} />
        <Row name="Time out" right={<span className="text-[12.5px] text-(--ink)">10 s</span>} />
        <Row name="On error" right={<span className="text-[12.5px] text-(--ink)">answer 502</span>} />
      </Win>
    </>
  );
}
function SecretsTile() {
  return (
    <Win title="Secrets">
      <Row name={<span className={mono}>PAYSTACK_SECRET</span>} note="used by blocks, never written to runs" tag="hidden" tone="dim" />
    </Win>
  );
}
function LoopTile() {
  return (
    <Win title={<><Repeat size={15} color="#7c3aed" />For each item</>}>
      <Row name="Reserve stock" note="3 of 3" tag="done" tone="ok" />
    </Win>
  );
}

function CodeStage() {
  return (
    <>
      <Win title={<><Code1 size={15} color="#0f7b4f" />checkout.pwa</>} meta="same flow" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Code className="px-5 py-4 text-[12.5px] leading-[1.85]">{`flow checkout {
    on request
    cart = carts.get(input.body.cart_id) else fail 404 "No such cart"
    if cart.in_stock {
        tries = control.retry(attempts: 3, base_delay: 1) {
            attempt {
                charge = http.request(url: env.PAY_URL,
                    method: "POST", body: cart)
            }
        }
        mail.send(to: auth.email, template: "receipt")
        return 201 { order: cart.id }
    } else {
        fail 409 "Out of stock"
    }
}`}</Code>
      </Win>
      <Win title="Pull request" meta="#142" className={`absolute right-0 top-[270px] w-[300px] ${LIFT}`}>
        <Row name="Retry the charge 3 times" note="reviewed by Tunde" tag="approved" tone="ok" />
        <div className="px-4 py-3"><Btn dark>pawabase deploy</Btn></div>
      </Win>
    </>
  );
}
function SameTile() {
  return (
    <Win title="One definition">
      <Row name="Canvas in Studio" tag="same" tone="info" /><Row name=".pwa in your editor" tag="same" tone="info" />
    </Win>
  );
}
function GitTile() {
  return (
    <Win title="Workflow">
      <Row name="Review in a pull request" /><Row name="Deploy with the pawabase command" />
    </Win>
  );
}

function RunsStage() {
  const steps: [string, string, string, "ok" | "stop" | "dim"][] = [["POST /checkout", "cart_id: 7f3c…", "2 ms", "ok"], ["Read cart", "3 items", "6 ms", "ok"], ["In stock?", "true", "1 ms", "ok"], ["Charge card", "502 from provider · attempt 3", "9.8 s", "stop"], ["Send receipt", "not reached", "", "dim"]];
  return (
    <>
      <Win title="Run 4f2a…" meta="failed · 11.2 s" className="absolute left-0 top-0 h-[560px] w-[580px]">
        {steps.map(([n, note, t, tone]) => <Row key={n} name={n} note={note} right={<span className={`${mono} text-[11px] text-(--faint)`}>{t}</span>} tag={tone === "ok" ? "ok" : tone === "stop" ? "failed" : "skipped"} tone={tone} />)}
        <div className="flex gap-2 px-4 py-4"><Btn dark>Run again</Btn><Btn>Copy input</Btn></div>
      </Win>
      <Win title="Charge card" meta="what it received" className={`absolute right-0 top-[250px] w-[310px] ${LIFT}`}>
        <Code className="px-4 py-3">{`{ "amount": 61000,
  "currency": "NGN",
  "email": "ada@acme.io" }
← 502 Bad Gateway`}</Code>
      </Win>
    </>
  );
}
function TryTile() {
  return (
    <Win title="Try it" meta="sample input">
      <Code className="px-4 py-3">{`{ "cart_id": "test_cart_1" }
→ 201 in 140 ms`}</Code>
    </Win>
  );
}
function AiTile() {
  return (
    <Win title={<><MagicStar size={15} color="#7c3aed" variant="TwoTone" />Ask a model</>}>
      <Row name="Classify the support email" note="answer feeds the next step" tag="refund" tone="violet" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "The canvas", strong: "The logic behind your app, where you can see it.", rest: "Build a flow from blocks on a canvas. It runs on Pawabase, with no server to deploy and no function to package.", stage: () => <CanvasStage />, tiles: [["Nothing to deploy.", "Save it and it's live.", () => <NoServerTile />], ["Answers requests.", "Its last step returns the response.", () => <RespondTile />]] },
  { nav: "Triggers", strong: "Started by anything that happens.", rest: "A request, an event, a schedule in your time zone, a verified webhook, or by hand.", stage: () => <TriggerStage />, tiles: [["Schedules in your time.", "Cron or an interval.", () => <CronTile />], ["Webhooks, verified.", "Before anything runs.", () => <VerifiedTile />]] },
  { nav: "Blocks", strong: "Blocks for the work apps do.", rest: "Records, SQL, HTTP, mail, files, realtime, cache and AI, with branches, loops, retries and timeouts.", stage: () => <BlocksStage />, tiles: [["Secrets stay secret.", "Never written to the run history.", () => <SecretsTile />], ["Loops and branches.", "If, switch, for each, while.", () => <LoopTile />]] },
  { nav: "Canvas or code", strong: "Canvas or code, kept in step.", rest: "The same flow is a canvas in Studio and a few lines in a .pwa file, reviewed in a pull request.", stage: () => <CodeStage />, tiles: [["One definition.", "Whoever's next picks their view.", () => <SameTile />], ["Your workflow.", "Git, review, deploy.", () => <GitTile />]] },
  { nav: "Runs", strong: "Every run, step by step.", rest: "What each block received and returned. Open the run, see the step that failed, fix it, run it again.", stage: () => <RunsStage />, tiles: [["Try before it's live.", "Run it with sample input.", () => <TryTile />], ["AI as a step.", "Ask a model or run an agent.", () => <AiTile />]] },
];

export default function FlowsPage() {
  return (
    <Shell title="Flows: Workflows on Any Trigger | Pawabase" description="Build backend logic from blocks on a canvas or in code: routes, events, schedules and webhooks, with every run recorded step by step.">
      <Tour name="Flows" title="The logic behind your app, where you can see it." rest="Blocks on a canvas or lines of code, started by anything, with every run on record." docs="/automation/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
