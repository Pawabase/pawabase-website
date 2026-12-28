import { Activity, SearchNormal1, TickCircle, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Observability: five chapters in the Platform layout. Requests, numbers and people in the pictures are example data. */

export function TraceStage() {
  const spans: [string, number, number, string][] = [["gateway · key, origin, limit", 0, 6, "#6fd3e0"], ["rule · owns the record", 6, 3, "#8fb2ff"], ["orders.update", 9, 14, "#8fb2ff"], ["event orders.updated", 23, 2, "#b8a0ff"], ["notify_seller", 25, 38, "#0f7b4f"], ["receipt queued", 41, 20, "#f0a27a"]];
  return (
    <>
      <Win title={<><Activity size={15} color="var(--soft)" />req_7Hq2…</>} meta="PATCH /rest/v1/orders/01JD8Z… · 200" className="absolute left-0 top-0 h-[560px] w-[620px]">
        <div className="px-4 py-4">
          {spans.map(([n, start, len, c]) => (
            <div key={n} className="flex items-center gap-3 py-2">
              <span className="w-[190px] truncate text-[12px] text-(--ink)">{n}</span>
              <div className="relative h-5 flex-1 rounded-[4px] bg-(--panel-2)">
                <i className="absolute inset-y-0 rounded-[4px]" style={{ left: `${(start / 63) * 100}%`, width: `${(len / 63) * 100}%`, background: c, opacity: 0.75 }} />
              </div>
              <span className={`${mono} w-12 text-right text-[11px] text-(--faint)`}>{len} ms</span>
            </div>
          ))}
        </div>
        <Row lead={<Avatar s="A" />} name="Ada Obi · web app" note="publishable key · Lagos" tag="63 ms" tone="ok" />
      </Win>
      <Win title={<><SearchNormal1 size={15} color="var(--soft)" />Find a request</>} className={`absolute right-0 top-[280px] w-[290px] ${LIFT}`}>
        <div className={`${mono} mx-4 my-3 rounded-[8px] bg-(--panel-2) px-3 py-2 text-[11.5px] text-(--ink)`}>req_7Hq2…</div>
        <Row name="Quoted from an error" note="by whoever saw it" />
      </Win>
    </>
  );
}
function WhoTile() {
  return (
    <Win title="Each request">
      <Row name="Who, which key, how long" /><Row name="Every step it went through" />
    </Win>
  );
}
function FilterTile() {
  return (
    <Win title="Filter">
      <Row name="status 5xx" tag="12" tone="stop" /><Row name={<span className={mono}>/rest/v1/orders</span>} tag="4,120" tone="info" />
    </Win>
  );
}

function MetricsStage() {
  const pts = [22, 26, 24, 31, 29, 35, 41, 38, 44, 52, 49, 58, 63, 61];
  const err = [1, 1, 2, 1, 1, 6, 9, 3, 1, 1, 2, 1, 1, 1];
  const line = (v: number[], k: number) => v.map((y, i) => `${i ? "L" : "M"}${(i * 540) / (v.length - 1)} ${170 - y * k}`).join(" ");
  return (
    <>
      <Win title="Traffic" meta="last 24 h" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <div className="px-5 pt-5">
          <div className="flex gap-6 text-[12px]"><span className="text-(--ink)">Requests</span><span className="text-(--t-stop)">Errors</span><span className="text-(--soft)">p95 latency 84 ms</span></div>
          <svg viewBox="0 0 540 180" className="mt-4 w-full overflow-visible" aria-hidden>
            {[0, 1, 2, 3].map((k) => <line key={k} x1="0" x2="540" y1={20 + k * 50} y2={20 + k * 50} stroke="var(--line)" strokeDasharray="3 4" />)}
            <path d={`${line(pts, 2.4)} L540 180 L0 180Z`} fill="rgb(143 178 255/0.08)" />
            <path d={line(pts, 2.4)} fill="none" stroke="#8fb2ff" strokeWidth="1" />
            <path d={line(err, 9)} fill="none" stroke="#f08a8a" strokeWidth="1" />
          </svg>
        </div>
        <div className="mt-4 border-t border-(--line)">
          <Row name="notify_seller" note="error · partner returned 503" tag="error" tone="stop" />
          <Row name="orders.update" note="info · status → paid" tag="info" tone="info" />
        </div>
      </Win>
      <Win title="Background work" className={`absolute right-0 top-[260px] w-[290px] ${LIFT}`}>
        <Row name="Jobs" tag="1,204" tone="info" /><Row name="Failed jobs" tag="3" tone="stop" /><Row name="Function runs" tag="8,930" tone="info" />
      </Win>
    </>
  );
}
function LogsTile() {
  return (
    <Win title="Logs" meta="searchable">
      <Row name="level: error" tag="functions" tone="stop" /><Row name="level: info" tag="auth" tone="info" />
    </Win>
  );
}
function DeliveryTile() {
  return (
    <Win title="Delivery">
      <Row name="Mail sent" tag="2,310" tone="ok" /><Row name="Webhook deliveries" tag="912" tone="ok" />
    </Win>
  );
}

function ErrorStage() {
  return (
    <>
      <Win title={<><Warning2 size={15} color="#f08a8a" variant="Bold" />Errors</>} meta="last 24 h" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row name="TypeError in send_receipt" note="14 times · first at 09:12" tag="new" tone="stop" />
        <Row name="Payment provider timed out" note="6 times · payment_webhook" tag="open" tone="wait" />
        <Row name="500 on POST /rest/v1/reviews" note="3 times · last at 08:40" tag="open" tone="wait" />
        <Row name="403 on DELETE /rest/v1/carts" note="policy changed at 11:40" tag="resolved" tone="ok" />
      </Win>
      <Win title="TypeError in send_receipt" className={`absolute right-0 top-[240px] w-[320px] ${LIFT}`}>
        <Row name="order.email is undefined" note="send_receipt.ts · line 12" />
        <div className="flex gap-2 px-4 py-3"><Btn dark>Mark as fixed</Btn><Btn>See a request</Btn></div>
      </Win>
    </>
  );
}
function CountTile() {
  return (
    <Win title="Same error, one line">
      <Row name="TypeError in send_receipt" tag="× 14" tone="stop" />
    </Win>
  );
}
function FixedTile() {
  return (
    <Win title="Done with it">
      <Row lead={<TickCircle size={15} color="#6cc392" variant="Bold" />} name="Marked as fixed" note="by Ada · 14:31" tag="resolved" tone="ok" />
    </Win>
  );
}

function StatusStage() {
  const parts: [string, string][] = [["Data API", "Working"], ["Sign-in", "Working"], ["Realtime", "Working"], ["Functions", "Slower than usual"]];
  return (
    <>
      <Win title="status.acme.app" meta="public" className="absolute left-0 top-0 h-[560px] w-[560px]">
        <div className="px-5 py-5">
          <p className="m-0 text-[15px] text-(--ink)">Acme status</p>
          <p className="m-0 mt-1 text-[12px] text-(--soft)">Updated a minute ago</p>
        </div>
        {parts.map(([n, s]) => <Row key={n} name={n} tag={s} tone={s === "Working" ? "ok" : "wait"} right={<span className="flex gap-[2px]">{Array.from({ length: 24 }, (_, i) => <i key={i} className="h-5 w-[5px] rounded-[1px]" style={{ background: s !== "Working" && i > 20 ? "#dfb06a" : "#6cc392", opacity: 0.7 }} />)}</span>} />)}
      </Win>
      <Win title="Follows what Pawabase sees" className={`absolute right-0 top-[270px] w-[300px] ${LIFT}`}>
        <Row name="No updates to write" note="components update themselves" tag="auto" tone="info" />
      </Win>
    </>
  );
}
function BeforeTile() {
  return (
    <Win title="Your users">
      <Row name="Check it before they write" note="fewer support emails" />
    </Win>
  );
}
function AuditTile() {
  return (
    <Win title="Audit log">
      <Row lead={<Avatar s="A" />} name="Ada changed rule orders.update" note="Studio · 09:14" />
      <Row lead={<Avatar s="CI" hue="var(--cell)" ink="var(--soft)" />} name="CI deployed checkout.ts" note="secret key · 14:02" />
      <Row lead={<Avatar s="T" hue="rgb(124 58 237/0.12)" ink="#b8a0ff" />} name="Tunde made a key" note="Studio · Dec 16" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Requests", strong: "Every request, with its whole path.", rest: "Who asked, how long it took, and what happened along the way.", stage: () => <TraceStage />, tiles: [["The whole story.", "From the first check to the answer.", () => <WhoTile />], ["Straight to the problem.", "Filter by status, path or id.", () => <FilterTile />]] },
  { nav: "Logs & metrics", strong: "Logs and metrics, side by side.", rest: "Find out why something failed, or just see what happened today.", stage: () => <MetricsStage />, tiles: [["Logs you can search.", "By level and category.", () => <LogsTile />], ["Mail and webhooks too.", "Sent, failed, delivered.", () => <DeliveryTile />]] },
  { nav: "Errors", strong: "The same error, counted once.", rest: "What broke, how often, and since when.", stage: () => <ErrorStage />, tiles: [["No wall of red.", "Fourteen failures, one thing to fix.", () => <CountTile />], ["Fixed is fixed.", "Mark it, and your team knows.", () => <FixedTile />]] },
  { nav: "Status page", strong: "A status page that keeps itself current.", rest: "So people can check it before they write to you.", stage: () => <StatusStage />, tiles: [["Before they write in.", "Your users check it first.", () => <BeforeTile />], ["Who changed what.", "Every change, with a name on it.", () => <AuditTile />]] },
];

export default function ObservabilityPage() {
  return (
    <Shell title="Observability: Requests, Logs, Errors and Status | Pawabase" description="Every request on record, logs and metrics, errors counted together, a status page for your users and an audit log for your team.">
      <Tour name="Observability" title="Every request, in one calm place." rest="It comes with every Pawabase, at no extra cost." docs="/activity/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
