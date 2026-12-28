import { ArrowDown, ArrowUp, Hierarchy, ShieldTick, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Btn, Code, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Webhooks: four chapters in the Platform layout. Services and payloads in the pictures are example data. */

const Out = () => <span className="grid size-7 place-items-center rounded-[7px] bg-[rgb(143_178_255/0.1)]"><ArrowUp size={14} color="#8fb2ff" /></span>;
const In = () => <span className="grid size-7 place-items-center rounded-[7px] bg-[rgb(108_195_146/0.1)]"><ArrowDown size={14} color="#6cc392" /></span>;

function OutStage() {
  return (
    <>
      <Win title={<><Hierarchy size={15} color="var(--soft)" variant="TwoTone" />New webhook</>} meta="outgoing" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Row name="Address" right={<span className={`${mono} text-[11.5px] text-(--ink)`}>https://erp.acme.io/hooks</span>} />
        <Row name="Events" right={<span className={`${mono} rounded-[6px] bg-(--panel-2) px-2 py-0.5 text-[11.5px] text-(--ink)`}>orders.*</span>} />
        <Row name="Attempts" right={<span className="text-[12px] text-(--ink)">up to 8</span>} />
        <p className="m-0 px-4 pb-1 pt-4 text-[11.5px] text-(--faint)">Matches</p>
        {["orders.created", "orders.updated", "orders.deleted"].map((e) => <Row key={e} lead={<Out />} name={<span className={mono}>{e}</span>} tag="sent" tone="info" />)}
        <Row lead={<Out />} name={<span className={`${mono} opacity-50`}>user.created</span>} tag="not matched" tone="dim" />
      </Win>
      <Win title="Delivery" meta="orders.updated" className={`absolute right-0 top-[250px] w-[310px] ${LIFT}`}>
        <Code className="px-4 py-3">{`POST https://erp.acme.io/hooks
webhook-id: …
webhook-timestamp: 1798372800
webhook-signature: v1,…`}</Code>
      </Win>
    </>
  );
}
function PatternTile() {
  return (
    <Win title="Events">
      <Row name={<span className={mono}>orders.created</span>} note="exact name" /><Row name={<span className={mono}>orders.*</span>} note="a pattern" />
    </Win>
  );
}
function DownTile() {
  return (
    <Win title="Receiver down">
      <Row name="Tried again, waiting longer" note="up to 8 times" tag="retrying" tone="wait" />
    </Win>
  );
}

export function InStage() {
  return (
    <>
      <Win title={<><ShieldTick size={15} color="var(--soft)" variant="TwoTone" />Incoming hook</>} meta="paystack" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Row name="Address" right={<span className={`${mono} text-[11.5px] text-(--ink)`}>…/webhooks/v1/paystack</span>} />
        <Row name="Comes from" right={<span className="text-[12px] text-(--ink)">Paystack</span>} />
        <Row name="Then" right={<span className="text-[12px] text-(--ink)">run mark_order_paid</span>} />
        <p className="m-0 px-4 pb-1 pt-4 text-[11.5px] text-(--faint)">Received</p>
        <Row lead={<In />} name="charge.success" note="signature checked" tag="ran" tone="ok" />
        <Row lead={<In />} name="transfer.success" note="signature checked" tag="ran" tone="ok" />
      </Win>
      <Win title={<><Warning2 size={15} color="#f08a8a" variant="Bold" />Refused</>} className={`absolute right-0 top-[240px] w-[300px] ${LIFT}`}>
        <Row name="Signature didn't match" note="nothing ran" tag="401" tone="stop" />
      </Win>
    </>
  );
}
function ChecksTile() {
  return (
    <Win title="Already understood">
      <Row name="Stripe, Paystack, GitHub" /><Row name="Shopify, Slack" /><Row name="Standard Webhooks" note="and everyone who signs that way" />
    </Win>
  );
}
function AgainTile() {
  return (
    <Win title="charge.success" meta="kept">
      <Row name="Your function had a bug?" note="fix it, then play the message again" right={<Btn>Run again</Btn>} />
    </Win>
  );
}

function SignStage() {
  return (
    <>
      <Win title="Verify a delivery" meta="on your server" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Code className="px-5 py-4 text-[12px] leading-[1.85]">{`import { Webhook } from "standardwebhooks";

const hook = new Webhook(process.env.WEBHOOK_SECRET);

app.post("/hooks", (req, res) => {
  const event = hook.verify(req.body, req.headers);
  // from here on, it came from you
  res.status(204).end();
});`}</Code>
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
      <Row name={<span className={mono}>whsec_••••••••</span>} note="the old one keeps working for a while" right={<Btn>Rotate</Btn>} />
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
        <Row lead={<Out />} name="orders.updated → erp.acme.io" note="200 · 140 ms" tag="delivered" tone="ok" />
        <Row lead={<In />} name="paystack → mark_order_paid" note="signature ok" tag="accepted" tone="ok" />
        <Row lead={<Out />} name="orders.deleted → erp.acme.io" note="503 · attempt 3 of 8" tag="retrying" tone="wait" />
        <Row lead={<Out />} name="orders.created → crm.partner" note="410 · gave up" tag="failed" tone="stop" />
        <Row lead={<In />} name="github → note_release" note="signature ok" tag="accepted" tone="ok" />
      </Win>
      <Win title="orders.created → crm.partner" className={`absolute right-0 top-[240px] w-[310px] ${LIFT}`}>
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
function ResendTile() {
  return (
    <Win title="Back online">
      <Row name="orders.created" note="sent again · 200" tag="delivered" tone="ok" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Out", strong: "Tell other services what happened.", rest: "When something happens in yours, they hear about it. If they are down, Pawabase keeps trying.", stage: () => <OutStage />, tiles: [["Exact or a pattern.", "orders.created, or orders.*.", () => <PatternTile />], ["Patient with outages.", "Retries with a growing wait.", () => <DownTile />]] },
  { nav: "In", strong: "Let other services tell you.", rest: "Hear from Stripe, Paystack, GitHub, Shopify and Slack, with every signature checked before your code runs.", stage: () => <InStage />, tiles: [["No signature code to write.", "The usual senders are built in.", () => <ChecksTile />], ["Nothing is lost.", "Every message is kept, to run again.", () => <AgainTile />]] },
  { nav: "Signatures", strong: "Proof it came from you.", rest: "Every delivery is signed the Standard Webhooks way, so your receiver can check it in three lines.", stage: () => <SignStage />, tiles: [["A secret per webhook.", "Rotate when you need to.", () => <SecretTile />], ["Always signed.", "Every delivery, every time.", () => <FromYouTile />]] },
  { nav: "Deliveries", strong: "Every delivery on the record.", rest: "See what was said and what came back, and send anything again with one click.", stage: () => <LogStage />, tiles: [["Both sides of it.", "What you sent, what they said.", () => <BothTile />], ["Send anything again.", "One click, once they are back.", () => <ResendTile />]] },
];

export default function WebhooksPage() {
  return (
    <Shell title="Webhooks: Signed Events In and Out | Pawabase" description="Send signed events to other services with retries, receive verified webhooks that run your functions, and see every delivery in both directions.">
      <Tour name="Webhooks" title="On speaking terms with everything else." rest="Hear from them, and let them hear from you." docs="/automation/webhooks" chapters={CHAPTERS} />
    </Shell>
  );
}
