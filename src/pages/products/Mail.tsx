import { Brush2, Notification, Send2, Sms, TickCircle, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Btn, Code, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Mail: four chapters in the Platform layout. Brands, people and messages in the pictures are example data. */

function AuthMailStage() {
  const mails = ["Confirm your email", "Sign-in code", "Sign-in link", "Reset your password", "Password changed", "Verification code", "New sign-in", "Confirm a new address", "Invitation"];
  return (
    <>
      <Win title={<><Sms size={15} color="#c2410c" variant="TwoTone" />Authentication emails</>} meta="9 · sent for you" className="absolute left-0 top-0 h-[560px] w-[560px]">
        {mails.map((m, i) => <Row key={m} name={m} note={i === 1 ? "your template" : "default wording"} tag={i === 1 ? "custom" : "default"} tone={i === 1 ? "violet" : "dim"} />)}
      </Win>
      <Win title="Your sign-in code" meta="to ada@acme.io" className={`absolute right-0 top-[170px] w-[320px] ${LIFT}`}>
        <div className="px-5 py-5">
          <div className="flex items-center gap-2"><span className="grid size-7 place-items-center rounded-[7px] bg-[#1c1d1f] text-[12px] font-semibold text-[#ffffff]">A</span><span className="text-[13px] text-(--ink)">Acme</span></div>
          <p className="m-0 mt-4 text-[13px] text-(--soft)">Use this code to sign in.</p>
          <p className={`${mono} m-0 mt-2 text-[26px] tracking-[0.2em] text-(--ink)`}>481906</p>
          <p className="m-0 mt-4 text-[11.5px] text-(--faint)">Acme Ltd · Lagos</p>
        </div>
      </Win>
    </>
  );
}
function DayOneTile() {
  return (
    <Win title="On day one">
      <Row name="Sign-in mail works with no setup" note="Pawabase's sender" tag="ready" tone="ok" />
    </Win>
  );
}
function RewordTile() {
  return (
    <Win title="Reword or redesign">
      <Row name="Change the default wording" /><Row name="Or use a template of your own" />
    </Win>
  );
}

function EditorStage() {
  return (
    <>
      <Win title={<><Brush2 size={15} color="#7c3aed" variant="TwoTone" />receipt</>} meta="visual editor" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <div className="flex h-[515px]">
          <div className="w-[150px] border-r border-(--tone)/[0.06] px-3 py-3">
            {["Heading", "Text", "Button", "Columns", "Image", "Divider", "Condition", "Loop"].map((b) => <p key={b} className="m-0 rounded-[7px] px-2 py-1.5 text-[12.5px] text-(--soft)">{b}</p>)}
          </div>
          <div className="flex-1 bg-(--panel-2) p-5">
            <div className="rounded-[10px] bg-(--panel) p-5 shadow-[0_0_0_1px_var(--line)]">
              <div className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-[6px] bg-[#1c1d1f] text-[11px] font-semibold text-[#ffffff]">A</span><span className="text-[12.5px] text-(--ink)">Acme</span></div>
              <p className="m-0 mt-4 text-[16px] text-(--ink)">Thanks, {"{{ name }}"}!</p>
              <p className="m-0 mt-2 text-[12.5px] text-(--soft)">Order {"{{ order.id }}"} is paid.</p>
              <div className="mt-4 rounded-[8px] ring-2 ring-[#3b5bc8]/40">
                {[["Sneakers", "₦42,000"], ["Socks ×2", "₦4,000"]].map(([a, b]) => <div key={a} className="flex justify-between px-3 py-2 text-[12px] text-(--ink)"><span>{a}</span><span className={mono}>{b}</span></div>)}
              </div>
              <div className="mt-4 inline-flex h-8 items-center rounded-[7px] bg-[#c2410c] px-3 text-[12px] text-[#ffffff]">View your order</div>
            </div>
          </div>
        </div>
      </Win>
      <Win title="Loop" meta="selected" className={`absolute right-0 top-[250px] w-[280px] ${LIFT}`}>
        <Code className="px-4 py-3">{`{% for item in order.items %}
  {{ item.name }}  {{ item.total }}
{% endfor %}`}</Code>
      </Win>
    </>
  );
}
function BrandTile() {
  return (
    <Win title="Brand kit">
      <div className="flex items-center gap-2 px-4 py-4">{["#1c1d1f", "#c2410c", "#f6efe7"].map((c) => <span key={c} className="size-8 rounded-[8px] shadow-[0_0_0_1px_var(--line)]" style={{ background: c }} />)}<span className="ml-2 text-[12.5px] text-(--soft)">logo, colours, fonts, footer</span></div>
    </Win>
  );
}
function HtmlTile() {
  return (
    <Win title="Or write HTML" meta="receipt.html">
      <Code className="px-4 py-3">{`<h1>Thanks, {{ name }}!</h1>`}</Code>
    </Win>
  );
}

function SendStage() {
  return (
    <>
      <Win title="order_paid" meta="flow · on event order.paid" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Row lead={<span className="grid size-8 place-items-center rounded-[8px] bg-(--panel-2)"><Notification size={15} color="#3b5bc8" /></span>} name="order.paid" note="event" />
        <Row lead={<span className="grid size-8 place-items-center rounded-[8px] bg-(--panel-2)"><Send2 size={15} color="#c2410c" /></span>} name="Send mail" note="template: receipt" tag="selected" tone="info" />
        <Code className="m-4 rounded-[10px] bg-(--panel-2) px-4 py-3">{`mail.send(
    to: order.email,
    template: "receipt",
    data: { name: order.name, order: order })`}</Code>
      </Win>
      <Win title="Sent" meta="receipt · 2 s" className={`absolute right-0 top-[260px] w-[290px] ${LIFT}`}>
        <Row lead={<TickCircle size={15} color="#2c8a54" variant="Bold" />} name="ada@acme.io" note="Thanks, Ada!" tag="sent" tone="ok" />
      </Win>
    </>
  );
}
function ReminderTile() {
  return (
    <Win title="Appointment reminder">
      <Row name="Day before, 09:00" note="schedule → send mail" tag="daily" tone="info" />
    </Win>
  );
}
function AppTile() {
  return (
    <Win title="Your app">
      <Row name="Knows nothing about mail" note="the flow sends it" />
    </Win>
  );
}

function LogStage() {
  return (
    <>
      <Win title="Delivery log" meta="today" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row name="ada@acme.io" note="receipt · 09:14" tag="sent" tone="ok" />
        <Row name="tunde@mail.com" note="sign-in code · 09:12" tag="sent" tone="ok" />
        <Row name="kemi@acme.io" note="invited · 09:03" tag="sent" tone="ok" />
        <Row name="musa@partner" note="receipt · 08:55" tag="failed" tone="stop" />
        <Row name="ife@acme.io" note="weekly summary · 08:00" tag="sent" tone="ok" />
      </Win>
      <Win title={<><Warning2 size={15} color="#cf4141" variant="Bold" />musa@partner</>} meta="failed" className={`absolute right-0 top-[230px] w-[300px] ${LIFT}`}>
        <p className="m-0 px-4 py-3 text-[12.5px] text-(--soft)">The address has no domain.</p>
        <div className="px-4 pb-4"><Btn dark>Send again</Btn></div>
      </Win>
    </>
  );
}
function SenderTile() {
  return (
    <Win title="Sender">
      <Row name="Your SMTP provider" note="from your domain" tag="yours" tone="info" />
      <Row name="Pawabase mail" note="to get started" tag="default" tone="dim" />
    </Win>
  );
}
function AlarmTile() {
  return (
    <Win title="Alarm" meta="failed mail">
      <Row name="Above 0 in 10 min" note="emails Ada" tag="armed" tone="wait" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Sign-in emails", strong: "The emails you'd otherwise write first.", rest: "Codes, links, resets and invitations go out from day one, nine in all, in your brand.", stage: () => <AuthMailStage />, tiles: [["Working from the start.", "No mail setup before sign-in.", () => <DayOneTile />], ["Yours to change.", "Words or the whole design.", () => <RewordTile />]] },
  { nav: "Templates", strong: "Templates you can design or write.", rest: "Blocks in a visual editor with a live preview, or HTML, with values, conditions and loops.", stage: () => <EditorStage />, tiles: [["One brand everywhere.", "Applied to every template.", () => <BrandTile />], ["HTML when you want it.", "Same data, same tags.", () => <HtmlTile />]] },
  { nav: "Sending", strong: "Send from a flow.", rest: "One step: the template, the recipient and the data. A receipt on payment, a reminder on a schedule.", stage: () => <SendStage />, tiles: [["On a schedule.", "Reminders and summaries.", () => <ReminderTile />], ["Out of your app's way.", "It never handles mail.", () => <AppTile />]] },
  { nav: "Delivery", strong: "See what happened to every message.", rest: "Every message is logged with its status. Read why one failed and send it again.", stage: () => <LogStage />, tiles: [["Your sender or ours.", "SMTP from your domain, or ours to start.", () => <SenderTile />], ["Hear about failures.", "An alarm on failed mail.", () => <AlarmTile />]] },
];

export default function MailPage() {
  return (
    <Shell title="Mail: Branded Email from Templates | Pawabase" description="Sign-in emails from the first day, templates you design or write, sending from any flow, and a delivery log for every message.">
      <Tour name="Mail" title="Email that belongs to your app." rest="Sign-in mail on day one, your own templates, and a log of every message." docs="/mail/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
