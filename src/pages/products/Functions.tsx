import { Calendar, Clock, Code1 as CodeIcon, Flash, Hierarchy, Link21, Lock1, Refresh2, TaskSquare, TickCircle, Warning2 } from "iconsax-react";

import { Line } from "@/components/dev/SdkSection";
import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";
import { SOURCE } from "@/lib/links";

/* Functions: five chapters in the Platform layout. The shop in the pictures is an example. */

/** A file as Studio's editor shows it. */
const File = ({ code }: { code: string }) => (
  <pre className={`${mono} m-0 px-5 py-4 text-[12px] leading-[1.9]`}>
    {code.split("\n").map((l, i) => <div key={i} className="flex whitespace-pre"><span className="w-7 shrink-0 text-(--c-ln)">{i + 1}</span>{l ? <Line text={l} /> : " "}</div>)}
  </pre>
);

const CHECKOUT = `export default async (req, ctx) => {
  const { product_id } = await req.json();

  const [order] = await ctx.sql\`
    INSERT INTO orders (owner_id, product_id)
    VALUES (\${ctx.user.id}, \${product_id})
    RETURNING id\`;

  await ctx.queue("send_receipt", { order: order.id });
  return { order: order.id };
};`;

function WriteStage() {
  return (
    <>
      <Win title={<><CodeIcon size={15} color="var(--soft)" />checkout.ts</>} meta="saved" className="absolute left-0 top-0 h-[560px] w-[620px]"><File code={CHECKOUT} /></Win>
      <Win title="In your app" className={`absolute right-0 top-[290px] w-[320px] ${LIFT}`}>
        <pre className={`${mono} m-0 px-4 py-3 text-[11.5px] leading-[1.8]`}><Line text="POST /functions/v1/checkout" /></pre>
        <Row name="Called by Ada" note="signed in, from the web app" tag="200" tone="ok" />
      </Win>
    </>
  );
}
function BesideTile() {
  return (
    <Win title="Within reach">
      {[["ctx.sql", "your tables"], ["ctx.user", "who is calling"], ["ctx.queue", "work for later"], ["ctx.cache", "values worth keeping"]].map(([n, what]) => <Row key={n} name={<span className={mono}>{n}</span>} note={what} />)}
    </Win>
  );
}
function WhoTile() {
  return (
    <Win title="Who may call it" meta="checkout">
      <Row name="Anyone" /><Row name="Signed-in people" tag="chosen" tone="info" /><Row name="People with a role" /><Row name="Your servers" />
    </Win>
  );
}

const STARTS = [
  [Link21, "A call", "POST /functions/v1/checkout", "checkout", "#8fb2ff"],
  [Flash, "An event", "orders.created", "notify_seller", "#b8a0ff"],
  [Calendar, "A schedule", "Mondays at 09:00", "weekly_report", "#6cc392"],
  [Hierarchy, "A webhook", "from Paystack", "mark_paid", "#dfb06a"],
] as const;
function StartStage() {
  return (
    <div className="absolute inset-x-0 top-0 flex flex-col gap-3">
      {STARTS.map(([Ic, how, what, fn, c]) => (
        <div key={fn} className="flex items-center gap-4">
          <div className="flex h-[76px] flex-1 items-center gap-4 rounded-[12px] border border-(--line) bg-(--panel) px-5">
            <Ic size={19} color={c} variant="TwoTone" />
            <span><span className="block text-[13px] text-(--ink)">{how}</span><span className={`${mono} mt-0.5 block text-[11.5px] text-(--soft)`}>{what}</span></span>
          </div>
          <span className="h-px w-10 bg-(--faint)" />
          <div className="flex h-[76px] w-[250px] items-center gap-3 rounded-[12px] border border-(--line) bg-(--panel) px-5">
            <CodeIcon size={16} color="var(--soft)" /><span className={`${mono} text-[12px] text-(--ink)`}>{fn}.ts</span>
          </div>
        </div>
      ))}
    </div>
  );
}
function ClockTile() {
  return (
    <Win title="weekly_report" meta="schedule">
      <Row lead={<Clock size={15} color="var(--soft)" />} name="Every Monday at 09:00" note="Africa/Lagos" tag="on" tone="ok" />
    </Win>
  );
}
function SeveralTile() {
  return (
    <Win title="orders.created">
      <Row name={<span className={mono}>notify_seller</span>} tag="ran" tone="ok" /><Row name={<span className={mono}>update_stock</span>} tag="ran" tone="ok" />
    </Win>
  );
}

function QueueStage() {
  return (
    <>
      <Win title={<><TaskSquare size={15} color="var(--soft)" variant="TwoTone" />send_receipt</>} meta="runs" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row name="Order 1011" note="412 ms" tag="done" tone="ok" />
        <Row name="Order 1010" note="attempt 2 of 5 · trying again in 40 s" tag="waiting" tone="wait" />
        <Row name="Order 1009" note="388 ms" tag="done" tone="ok" />
        <Row name="Order 1008" note="attempt 3 of 5 · 401 ms" tag="done" tone="ok" />
        <Row name="Order 1007" note="the address does not exist" tag="failed" tone="stop" />
      </Win>
      <Win title={<><Refresh2 size={15} color="var(--soft)" />Order 1007</>} meta="5 attempts" className={`absolute right-0 top-[260px] w-[300px] ${LIFT}`}>
        <p className="m-0 px-4 pt-3 text-[12px] text-(--soft)">Fixed the address?</p>
        <div className="px-4 py-3"><Btn dark>Run it again</Btn></div>
      </Win>
    </>
  );
}
function LaterTile() {
  return (
    <Win title="Later, or once">
      <Row name="Start in an hour" note={<span className={mono}>delay: 3600</span>} /><Row name="Only once per order" note={<span className={mono}>key: order.id</span>} />
    </Win>
  );
}
function NothingTile() {
  return (
    <Win title="To set up">
      <Row name="A queue" tag="none" tone="dim" /><Row name="Workers" tag="none" tone="dim" />
    </Win>
  );
}

function BackStage() {
  return (
    <>
      <Win title="checkout.ts" meta="versions" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Row lead={<Avatar s="A" />} name="Version 7" note="Ada · today 14:02" tag="live" tone="ok" />
        <Row lead={<Avatar s="T" hue="rgb(44 138 84/0.12)" ink="#6cc392" />} name="Version 6" note="Tunde · yesterday" right={<Btn>Bring back</Btn>} />
        <Row lead={<Avatar s="A" />} name="Version 5" note="Ada · Monday" right={<Btn>Bring back</Btn>} />
        <Row lead={<Avatar s="A" />} name="Version 4" note="Ada · last week" right={<Btn>Bring back</Btn>} />
      </Win>
      <Win title="Before you deploy" className={`absolute right-0 top-[250px] w-[310px] ${LIFT}`}>
        <Row lead={<Warning2 size={15} color="#f08a8a" variant="Bold" />} name="Line 9: a bracket is missing" tag="fix" tone="stop" />
        <Row lead={<TickCircle size={15} color="#6cc392" variant="Bold" />} name="Tried as Ada" note="200 · 41 ms" />
      </Win>
    </>
  );
}
function PackagesTile() {
  return (
    <Win title="Packages">
      <Row name={<span className={mono}>import {"{ z }"} from "zod"</span>} note="import it, and it is there" tag="added" tone="ok" />
    </Win>
  );
}
function RunTile() {
  return (
    <Win title="One run" meta="41 ms">
      <Row name="What it was given" /><Row name="What it logged" /><Row name="What it answered" tag="200" tone="ok" />
    </Win>
  );
}

function SafeStage() {
  return (
    <>
      <Win title={<><Lock1 size={15} color="var(--soft)" variant="TwoTone" />Every call, a fresh sandbox</>} className="absolute left-0 top-0 h-[560px] w-[560px]">
        <Row name="The database password" tag="never inside" tone="dim" />
        <Row name="Another function's values" tag="never inside" tone="dim" />
        <Row name="Your private network" tag="closed" tone="dim" />
        <Row name="Time and memory" note="30 seconds, 64 MB, yours to change" tag="limited" tone="info" />
      </Win>
      <Win title="Values" meta="encrypted" className={`absolute right-0 top-[220px] w-[310px] ${LIFT}`}>
        <Row name={<span className={mono}>PAYSTACK_SECRET</span>} right={<span className={`${mono} text-[11.5px] text-(--faint)`}>••••••••</span>} />
        <Row name={<span className={mono}>COURIER_KEY</span>} right={<span className={`${mono} text-[11.5px] text-(--faint)`}>••••••••</span>} />
      </Win>
    </>
  );
}
function RulesTile() {
  return (
    <Win title="Your rules still hold">
      <Row lead={<Avatar s="A" />} name="Ada's call sees Ada's orders" note="unless you say otherwise" tag="by default" tone="ok" />
    </Win>
  );
}
function HiddenTile() {
  return (
    <Win title="PAYSTACK_SECRET">
      <Row name="Read by your code" tag="yes" tone="ok" /><Row name="Shown again in Studio" tag="never" tone="dim" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Write", strong: "Some things are only yours.", rest: "The price, the discount, the checkout. Write them in TypeScript, right beside your data.", stage: () => <WriteStage />, tiles: [["Everything within reach.", "Data, the caller and the queue are already there.", () => <BesideTile />], ["You decide who calls.", "Anyone, people signed in, or a role.", () => <WhoTile />]] },
  { nav: "Run", strong: "Run it when it matters.", rest: "When someone calls, when something happens, or every Monday at nine.", stage: () => <StartStage />, tiles: [["In your time zone.", "Nine in Lagos is nine in Lagos.", () => <ClockTile />], ["One event, many functions.", "Each does its own part.", () => <SeveralTile />]] },
  { nav: "Queue", strong: "Slow work waits its turn.", rest: "Answer at once and leave the receipt to the queue. What fails is tried again.", stage: () => <QueueStage />, tiles: [["Later, or only once.", "Give it a delay or a key.", () => <LaterTile />], ["Nothing to look after.", "The queue is part of Pawabase.", () => <NothingTile />]] },
  { nav: "Deploy", strong: "Change it without holding your breath.", rest: "Try it as a real person first. Every version is kept, so going back is one click.", stage: () => <BackStage />, tiles: [["Packages from npm.", "Import one and carry on.", () => <PackagesTile />], ["Every run on record.", "See what went in and what came out.", () => <RunTile />]] },
  { nav: "Safety", strong: "Your code, in a room of its own.", rest: "Each call starts clean, with no passwords inside and nothing left behind.", stage: () => <SafeStage />, tiles: [["Rules still apply.", "A function sees what its caller may see.", () => <RulesTile />], ["Secrets stay secret.", "Kept encrypted, never shown again.", () => <HiddenTile />]] },
];

export default function FunctionsPage() {
  return (
    <Shell title="TypeScript Functions Beside Your Data | Pawabase" description="Write your own TypeScript beside your data and run it on a call, an event, a schedule or a webhook, with a queue, retries and every version kept.">
      <Tour name="Functions" title="Your own code, on your terms." rest="TypeScript that runs beside your data, with nothing to host." docs={`${SOURCE}#your-own-code-on-your-terms`} chapters={CHAPTERS} />
    </Shell>
  );
}
