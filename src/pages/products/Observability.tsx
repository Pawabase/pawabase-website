import { Activity, Notification, SearchNormal1, TickCircle } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Observability: five chapters in the Platform layout. Requests, numbers and people in the pictures are example data. */

function TraceStage() {
  const spans: [string, number, number, string][] = [["gateway · key, origin, limit", 0, 6, "#0e7490"], ["rule · owns the record", 6, 3, "#3b5bc8"], ["orders.update", 9, 14, "#3b5bc8"], ["event order.paid", 23, 2, "#7c3aed"], ["flow notify_seller", 25, 38, "#0f7b4f"], ["mail.send receipt", 41, 20, "#c2410c"]];
  return (
    <>
      <Win title={<><Activity size={15} color="#2c8a54" />req_7Hq2…</>} meta="PATCH /rest/v1/orders/01JD8Z… · 200" className="absolute left-0 top-0 h-[560px] w-[620px]">
        <div className="px-4 py-4">
          {spans.map(([n, start, len, c]) => (
            <div key={n} className="flex items-center gap-3 py-2">
              <span className="w-[190px] truncate text-[12.5px] text-(--ink)">{n}</span>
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
        <div className={`${mono} mx-4 my-3 rounded-[8px] bg-(--panel-2) px-3 py-2 text-[12px] text-(--ink)`}>req_7Hq2…</div>
        <Row name="Quoted from an error" note="by the customer" />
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
          <div className="flex gap-6 text-[12.5px]"><span className="text-(--ink)">Requests</span><span className="text-[#cf4141]">Errors</span><span className="text-(--soft)">p95 latency 84 ms</span></div>
          <svg viewBox="0 0 540 180" className="mt-4 w-full overflow-visible" aria-hidden>
            {[0, 1, 2, 3].map((k) => <line key={k} x1="0" x2="540" y1={20 + k * 50} y2={20 + k * 50} stroke="var(--line)" strokeDasharray="3 4" />)}
            <path d={`${line(pts, 2.4)} L540 180 L0 180Z`} fill="rgb(59 91 200/0.08)" />
            <path d={line(pts, 2.4)} fill="none" stroke="#3b5bc8" strokeWidth="2" />
            <path d={line(err, 9)} fill="none" stroke="#cf4141" strokeWidth="1.6" />
          </svg>
        </div>
        <div className="mt-4 border-t border-(--tone)/[0.06]">
          <Row name="flow notify_seller" note="error · partner returned 503" tag="error" tone="stop" />
          <Row name="orders.update" note="info · status → paid" tag="info" tone="info" />
        </div>
      </Win>
      <Win title="Background work" className={`absolute right-0 top-[260px] w-[290px] ${LIFT}`}>
        <Row name="Jobs" tag="1,204" tone="info" /><Row name="Failed jobs" tag="3" tone="stop" /><Row name="Flow runs" tag="8,930" tone="info" />
      </Win>
    </>
  );
}
function LogsTile() {
  return (
    <Win title="Logs" meta="searchable">
      <Row name="level: error" tag="flows" tone="stop" /><Row name="level: info" tag="auth" tone="info" />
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

function AlarmStage() {
  return (
    <>
      <Win title={<><Notification size={15} color="#b5781c" variant="TwoTone" />Alarms</>} className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row name="Error rate above 2%" note="checked every minute" tag="firing" tone="stop" />
        <Row name="p95 latency above 500 ms" note="checked every minute" tag="ok" tone="ok" />
        <Row name="Failed jobs above 0" note="muted until 18:00 · planned work" tag="muted" tone="dim" />
        <Row name="Failed mail above 5" note="checked every minute" tag="ok" tone="ok" />
        <div className="flex gap-2 px-4 py-4"><Btn dark>New alarm</Btn><Btn>Test</Btn></div>
      </Win>
      <Win title="Email to Ada, Tunde" meta="14:02" className={`absolute right-0 top-[260px] w-[300px] ${LIFT}`}>
        <p className="m-0 px-4 pt-3 text-[13px] text-(--ink)">Error rate is 3.4%, above 2%.</p>
        <p className="m-0 px-4 pb-3 pt-1 text-[12px] text-(--soft)">You'll hear again when it recovers.</p>
      </Win>
    </>
  );
}
function RemindTile() {
  return (
    <Win title="While it stays bad">
      <Row name="Reminders while it stays bad" tag="on" tone="info" />
    </Win>
  );
}
function RecoverTile() {
  return (
    <Win title="Recovered" meta="14:31">
      <Row lead={<TickCircle size={15} color="#2c8a54" variant="Bold" />} name="Error rate back to 0.4%" tag="told" tone="ok" />
    </Win>
  );
}

function StatusStage() {
  const parts: [string, string][] = [["Gateway", "Working"], ["Sign-in", "Working"], ["Realtime", "Working"], ["Background workers", "Slower than usual"]];
  return (
    <>
      <Win title="status.acme.app" meta="public" className="absolute left-0 top-0 h-[560px] w-[560px]">
        <div className="px-5 py-5">
          <p className="m-0 text-[18px] text-(--ink)">Acme status</p>
          <p className="m-0 mt-1 text-[13px] text-(--soft)">Updated a minute ago</p>
        </div>
        {parts.map(([n, s]) => <Row key={n} name={n} tag={s} tone={s === "Working" ? "ok" : "wait"} right={<span className="flex gap-[2px]">{Array.from({ length: 24 }, (_, i) => <i key={i} className="h-5 w-[5px] rounded-[1px]" style={{ background: s !== "Working" && i > 20 ? "#b5781c" : "#2c8a54", opacity: 0.7 }} />)}</span>} />)}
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
      <Row lead={<Avatar s="CI" hue="var(--cell)" ink="var(--soft)" />} name="deploy: 3 changes" note="pawabase deploy · 14:02" />
      <Row lead={<Avatar s="AI" hue="rgb(124 58 237/0.12)" ink="#7c3aed" />} name="agent rotated a key" note="agent key · Dec 16" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Requests", strong: "Every request, with its whole path.", rest: "Who made it, which key, how long it took, and every rule, flow and event along the way.", stage: () => <TraceStage />, tiles: [["The whole story.", "From the gateway to the last flow.", () => <WhoTile />], ["Straight to the problem.", "Filter by status, path or id.", () => <FilterTile />]] },
  { nav: "Logs & metrics", strong: "Logs and metrics, side by side.", rest: "Searchable logs from your flows and Pawabase, and charts of traffic, background work and delivery.", stage: () => <MetricsStage />, tiles: [["Logs you can search.", "By level and category.", () => <LogsTile />], ["Mail and webhooks too.", "Sent, failed, delivered.", () => <DeliveryTile />]] },
  { nav: "Alarms", strong: "Alarms that tell the right people.", rest: "On any metric, checked every minute, emailed to the people you name, and again when it recovers.", stage: () => <AlarmStage />, tiles: [["Reminders while it's bad.", "Until someone fixes it.", () => <RemindTile />], ["And when it's fixed.", "A recovery email.", () => <RecoverTile />]] },
  { nav: "Status page", strong: "A status page that keeps itself current.", rest: "Components follow what Pawabase sees: the gateway, sign-in, realtime and background workers.", stage: () => <StatusStage />, tiles: [["Before they write in.", "Your users check it first.", () => <BeforeTile />], ["Who changed what.", "People, deploys and agents.", () => <AuditTile />]] },
];

export default function ObservabilityPage() {
  return (
    <Shell title="Observability: Requests, Logs, Alarms and Status | Pawabase" description="Every request with its whole path, logs and metrics, alarms that email the right people, a status page for your users and an audit log for your team.">
      <Tour name="Observability" title="See what your backend is doing." rest="Requests, logs, alarms and a status page, part of every environment." docs="/activity/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
