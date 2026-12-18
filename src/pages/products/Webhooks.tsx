import { ArrowDown, ArrowUp, Hierarchy, ShieldTick, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Btn, Code, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Webhooks: four chapters in the Platform layout. Services and payloads in the pictures are example data. */

const Out = () => <span className="grid size-7 place-items-center rounded-[7px] bg-[rgb(59_91_200/0.1)]"><ArrowUp size={14} color="#3b5bc8" /></span>;
const In = () => <span className="grid size-7 place-items-center rounded-[7px] bg-[rgb(44_138_84/0.1)]"><ArrowDown size={14} color="#2c8a54" /></span>;

function OutStage() {
  return (
    <>
      <Win title={<><Hierarchy size={15} color="#7c3aed" variant="TwoTone" />New webhook</>} meta="outgoing" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Row name="Address" right={<span className={`${mono} text-[12px] text-(--ink)`}>https://erp.acme.io/hooks</span>} />
        <Row name="Events" right={<span className={`${mono} rounded-[6px] bg-(--panel-2) px-2 py-0.5 text-[12px] text-(--ink)`}>order.*</span>} />
        <Row name="Attempts" right={<span className="text-[12.5px] text-(--ink)">8</span>} />
        <p className="m-0 px-4 pb-1 pt-4 text-[12px] text-(--faint)">Matches</p>
        {["order.created", "order.paid", "order.refunded"].map((e) => <Row key={e} lead={<Out />} name={<span className={mono}>{e}</span>} tag="sent" tone="info" />)}
        <Row lead={<Out />} name={<span className={`${mono} opacity-50`}>user.created</span>} tag="not matched" tone="dim" />
      </Win>
      <Win title="Delivery" meta="order.paid" className={`absolute right-0 top-[250px] w-[310px] ${LIFT}`}>
        <Code className="px-4 py-3">{`POST https://erp.acme.io/hooks
Pawabase-Signature: t=…,v1=…
{ "event": "order.paid",
  "data": { "id": "01JD8Z…" } }`}</Code>
      </Win>
    </>
  );
}
function PatternTile() {
  return (
    <Win title="Events">
      <Row name={<span className={mono}>order.paid</span>} note="exact name" /><Row name={<span className={mono}>order.*</span>} note="a pattern" />
    </Win>
  );
}
function DownTile() {
  return (
    <Win title="Receiver down">
      <Row name="Tried again, waiting longer" note="up to the attempts you set" tag="retrying" tone="wait" />
    </Win>
  );
}

function InStage() {
  return (
    <>
      <Win title={<><ShieldTick size={15} color="#2c8a54" variant="TwoTone" />Incoming hook</>} meta="paystack" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Row name="Address" right={<span className={`${mono} text-[12px] text-(--ink)`}>…/hooks/v1/production/paystack</span>} />
        <Row name="Check" right={<span className="text-[12.5px] text-(--ink)">HMAC SHA-512</span>} />
        <Row name="Then" right={<span className="text-[12.5px] text-(--ink)">raise event payment.received</span>} />
        <p className="m-0 px-4 pb-1 pt-4 text-[12px] text-(--faint)">Reacting</p>
        <Row lead={<In />} name="mark_order_paid" note="flow" tag="ran" tone="ok" />
        <Row lead={<In />} name="send_receipt" note="flow" tag="ran" tone="ok" />
      </Win>
      <Win title={<><Warning2 size={15} color="#cf4141" variant="Bold" />Refused</>} className={`absolute right-0 top-[240px] w-[300px] ${LIFT}`}>
        <Row name="Signature didn't match" note="nothing ran" tag="401" tone="stop" />
      </Win>
    </>
  );
}
function ChecksTile() {
  return (
    <Win title="Ways to check">
      <Row name="HMAC SHA-256 or SHA-512" note="as most providers send" />
      <Row name="Timestamped signatures" note="old requests refused" />
      <Row name="A shared token" note="for simple services" />
    </Win>
  );
}
function ManyTile() {
  return (
    <Win title="One hook, many flows">
      <Row name="Raise an event" note="every flow on it reacts" tag="fan out" tone="info" />
    </Win>
  );
}

function SignStage() {
  return (
    <>
      <Win title="Verify a delivery" meta="on your server" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Code className="px-5 py-4 text-[12.5px] leading-[1.85]">{`const header = req.get("Pawabase-Signature") ?? "";
const { t, v1 } = Object.fromEntries(
  header.split(",").map((p) => p.split("=", 2)));

const expected = crypto
  .createHmac("sha256", process.env.WEBHOOK_SECRET!)
  .update(\`\${t}.\`).update(req.body).digest("hex");

if (Math.abs(Date.now() / 1000 - Number(t)) > 300
    || expected !== v1)
  return res.status(401).end();`}</Code>
      </Win>
      <Win title="Replayed" meta="20 min later" className={`absolute right-0 top-[280px] w-[290px] ${LIFT}`}>
        <Row name="Timestamp too old" note="refused" tag="401" tone="stop" />
      </Win>
    </>
  );
}
function SecretTile() {
  return (
    <Win title="Signing secret">
      <Row name={<span className={mono}>whsec_••••••••</span>} note="per webhook" right={<Btn>Rotate</Btn>} />
    </Win>
  );
}
function FromYouTile() {
  return (
    <Win title="Came from you">
      <Row name="Every delivery is signed" tag="always" tone="ok" />
    </Win>
  );
}

function LogStage() {
  return (
    <>
      <Win title="Deliveries" meta="both directions" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row lead={<Out />} name="order.paid → erp.acme.io" note="200 · 140 ms" tag="delivered" tone="ok" />
        <Row lead={<In />} name="paystack → payment.received" note="signature ok" tag="accepted" tone="ok" />
        <Row lead={<Out />} name="order.refunded → erp.acme.io" note="503 · attempt 3 of 8" tag="retrying" tone="wait" />
        <Row lead={<Out />} name="order.created → crm.partner" note="410 · gave up" tag="failed" tone="stop" />
        <Row lead={<In />} name="github → deploy.requested" note="token ok" tag="accepted" tone="ok" />
      </Win>
      <Win title="order.created → crm.partner" className={`absolute right-0 top-[240px] w-[310px] ${LIFT}`}>
        <Code className="px-4 py-3">{`← 410 Gone
{ "error": "endpoint moved" }`}</Code>
        <div className="px-4 pb-4"><Btn dark>Send again</Btn></div>
      </Win>
    </>
  );
}
function BothTile() {
  return (
    <Win title="On the record">
      <Row name="What was sent" /><Row name="What came back" />
    </Win>
  );
}
function AlarmTile() {
  return (
    <Win title="Alarm" meta="failed deliveries">
      <Row name="A broken integration" note="heard about early" tag="armed" tone="wait" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Out", strong: "Tell other services what happened.", rest: "Pick events by name or pattern, give an address, and each one is delivered, signed and retried.", stage: () => <OutStage />, tiles: [["Exact or a pattern.", "order.paid, or order.*.", () => <PatternTile />], ["Patient with outages.", "Retries with a growing wait.", () => <DownTile />]] },
  { nav: "In", strong: "Let other services tell you.", rest: "An incoming hook checks the caller's signature before anything runs, then starts a flow or raises an event.", stage: () => <InStage />, tiles: [["Signatures, checked.", "HMAC, timestamped, or a token.", () => <ChecksTile />], ["One call, many reactions.", "Raise an event; flows follow.", () => <ManyTile />]] },
  { nav: "Signatures", strong: "Proof it came from you.", rest: "Every outgoing delivery carries a signature your receiver checks with a shared secret.", stage: () => <SignStage />, tiles: [["A secret per webhook.", "Rotate when you need to.", () => <SecretTile />], ["Always signed.", "Every delivery, every time.", () => <FromYouTile />]] },
  { nav: "Deliveries", strong: "Every delivery on the record.", rest: "Each attempt in either direction, with its status and the reply. Send one again once it's fixed.", stage: () => <LogStage />, tiles: [["Both sides of it.", "What you sent, what they said.", () => <BothTile />], ["Hear it early.", "An alarm on failed deliveries.", () => <AlarmTile />]] },
];

export default function WebhooksPage() {
  return (
    <Shell title="Webhooks: Signed Events In and Out | Pawabase" description="Send signed events to other services with retries, receive verified webhooks that start flows, and see every delivery in both directions.">
      <Tour name="Webhooks" title="Talk to other services, both ways." rest="Signed, retried and logged in both directions." docs="/automation/webhooks" chapters={CHAPTERS} />
    </Shell>
  );
}
