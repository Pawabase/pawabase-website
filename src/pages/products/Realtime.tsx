import { Messages2, Profile2User, Routing2, Timer1, Wifi } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Code, LIFT, Row, Switch, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Realtime: five chapters in the Platform layout. Names and messages in the pictures are example data. */

const Dot = ({ c = "#6cc392" }: { c?: string }) => <i className="size-2 shrink-0 animate-pulse rounded-full" style={{ background: c }} />;

export function ChangesStage() {
  return (
    <>
      <Win title={<><Routing2 size={15} color="var(--soft)" variant="TwoTone" />Orders, live</>} meta="record changes" className="absolute left-0 top-0 h-[560px] w-[520px]">
        <Row lead={<Dot />} name="Order 1012 · Zainab Umar" note="created · just now" tag="new" tone="info" />
        <Row name="Order 1011 · Seun Ade" note="status → paid · 4 s ago" tag="paid" tone="ok" />
        <Row name="Order 1010 · Kemi Lawal" note="1 min ago" tag="paid" tone="ok" />
        <Row name="Order 1009 · Bola Sule" note="deleted · 3 min ago" tag="gone" tone="dim" />
        <Row name="Order 1008 · Ife Ade" note="6 min ago" tag="pending" tone="wait" />
      </Win>
      <Win title="Event" meta="orders · created" className={`absolute right-0 top-[150px] w-[330px] ${LIFT}`}>
        <Code className="px-4 py-3">{`{ "event": "created",
  "table": "orders",
  "record": {
    "id": "01JD90…",
    "customer": "Zainab Umar",
    "total": 44000 } }`}</Code>
      </Win>
    </>
  );
}
function BroadcastTile() {
  return (
    <Win title="orders" meta="table settings">
      <Row name="Broadcast changes" note="created, updated, deleted" right={<Switch on />} />
    </Win>
  );
}
function ReadRulesTile() {
  return (
    <Win title="Who hears about 1012">
      <Row lead={<Avatar s="Z" />} name="Zainab" note="owns it" tag="sent" tone="ok" />
      <Row lead={<Avatar s="M" hue="rgb(201 138 43/0.14)" ink="#dfb06a" />} name="Musa" note="can't read it" tag="not sent" tone="dim" />
    </Win>
  );
}

function QueryStage() {
  return (
    <>
      <Win title="My open tasks" meta="live query" className="absolute left-0 top-0 h-[560px] w-[560px]">
        <div className={`${mono} border-b border-(--line) px-4 py-3 text-[11.5px] text-(--ink)`}>tasks?filter[done]=eq.false&amp;sort=due&amp;per_page=10</div>
        {[["Send the March invoices", "today", "wait"], ["Call the courier", "tomorrow", "info"], ["Review the refund", "Fri", "info"], ["Update the price list", "Mon", "dim"]].map(([t, d, tone]) => <Row key={t} name={t} tag={d} tone={tone as "wait"} />)}
      </Win>
      <Win title="Whole result, again" meta="on every change" className={`absolute right-0 top-[210px] w-[300px] ${LIFT}`}>
        <Code className="px-4 py-3">{`live("tasks", query, ({ data }) =>
  setRows(data))`}</Code>
        <Row name="A task was marked done" note="the list comes back without it" tag="4 rows" tone="ok" />
      </Win>
    </>
  );
}
function WhichTile() {
  return (
    <Win title="Pick by the screen">
      <Row name="Record changes" note="feeds, chats, logs, counters" />
      <Row name="Live queries" note="dashboards, top-ten lists" />
    </Win>
  );
}
function NoPollTile() {
  return (
    <Win title="No polling" meta="one connection">
      <Row lead={<Wifi size={15} color="#6cc392" />} name="WebSocket open" note="the client library keeps it" tag="connected" tone="ok" />
    </Win>
  );
}

function ChannelStage() {
  return (
    <>
      <Win title={<><Messages2 size={15} color="var(--soft)" variant="TwoTone" />New channel rule</>} className="absolute left-0 top-0 h-[560px] w-[560px]">
        <Row name="Pattern" right={<span className={`${mono} rounded-[6px] bg-(--panel-2) px-2 py-0.5 text-[11.5px] text-(--ink)`}>{"user:{{ auth.user_id }}"}</span>} />
        <Row name="Who may join" right={<span className="text-[12px] text-(--ink)">the person it's named for</span>} />
        <Row name="Who may send" right={<span className="text-[12px] text-(--ink)">your servers</span>} />
        <Row name="Presence" right={<Switch on={false} />} />
        <Row name="History" right={<span className="text-[12px] text-(--ink)">last 50</span>} />
        <Row name="Apps may publish" right={<Switch on={false} />} />
      </Win>
      <Win title="Join" meta="as Musa" className={`absolute right-0 top-[260px] w-[300px] ${LIFT}`}>
        <Row name={<span className={mono}>user:usr_musa</span>} tag="joined" tone="ok" />
        <Row name={<span className={mono}>user:usr_ada</span>} tag="refused" tone="stop" />
      </Win>
    </>
  );
}
function PurposeTile() {
  return (
    <Win title="What is it for?">
      {["A chat room", "Personal notifications", "A broadcast", "Who's online", "A durable log"].map((p, i) => <Row key={p} name={p} tag={i === 1 ? "chosen" : undefined} tone="info" />)}
    </Win>
  );
}
function PublishTile() {
  return (
    <Win title="Publish from a server" meta="secret key">
      <Code className="px-4 py-3">{`await pawabase.realtime.publish(
  "user:usr_musa", "order.shipped",
  { order: "1011" });`}</Code>
    </Win>
  );
}

function PresenceStage() {
  const ppl: [string, string, string, string][] = [["Ada Obi", "A", "rgb(143 178 255/0.12)", "#8fb2ff"], ["Tunde Bello", "T", "rgb(44 138 84/0.12)", "#6cc392"], ["Kemi Lawal", "K", "rgb(124 58 237/0.12)", "#b8a0ff"], ["Musa Ali", "M", "rgb(201 138 43/0.14)", "#dfb06a"]];
  return (
    <>
      <Win title={<><Profile2User size={15} color="var(--soft)" variant="TwoTone" />doc:pricing-2027</>} meta="4 here" className="absolute left-0 top-0 h-[560px] w-[520px]">
        {ppl.map(([n, s, h, i], k) => <Row key={n} lead={<Avatar s={s} hue={h} ink={i} />} name={n} note={["editing section 2", "reading", "editing section 4", "just arrived"][k]} right={<Dot c={k === 3 ? "#8fb2ff" : "#6cc392"} />} />)}
      </Win>
      <Win title="Presence event" className={`absolute right-0 top-[230px] w-[300px] ${LIFT}`}>
        <Code className="px-4 py-3">{`{ "type": "join",
  "who": { "name": "Musa Ali",
           "page": "/pricing" } }`}</Code>
      </Win>
    </>
  );
}
function TwoDevicesTile() {
  return (
    <Win title="Ada, on two devices">
      <Row lead={<Avatar s="A" />} name="Shows once" note="laptop and phone" tag="1 person" tone="info" />
    </Win>
  );
}
function ReconnectTile() {
  return (
    <Win title="After a reconnect">
      <Row name="Details sent again" note="name, avatar, page" tag="restored" tone="ok" />
    </Win>
  );
}

function HistoryStage() {
  return (
    <>
      <Win title="chat:lobby" meta="history · last 50" className="absolute left-0 top-0 h-[560px] w-[560px]">
        {[["Ada", "Morning all"], ["Tunde", "Courier is at the gate"], ["Kemi", "On my way down"], ["Ada", "Thanks!"]].map(([w, m], i) => <Row key={i} lead={<Avatar s={w[0]} />} name={m} note={w} />)}
        <div className="flex items-center gap-2 px-4 py-3 text-[11.5px] text-(--faint)"><i className="h-px flex-1 bg-(--line)" />missed while offline<i className="h-px flex-1 bg-(--line)" /></div>
        <Row lead={<Avatar s="M" hue="rgb(201 138 43/0.14)" ink="#dfb06a" />} name="Signed for it" note="Musa · replayed" tag="caught up" tone="ok" />
      </Win>
      <Win title={<><Timer1 size={15} color="var(--soft)" />Durable</>} meta="kept 90 days" className={`absolute right-0 top-[240px] w-[290px] ${LIFT}`}>
        <Row name="Every message saved" note="survives a restart" right={<Switch on />} />
      </Win>
    </>
  );
}
function WaysTile() {
  return (
    <Win title="Connect">
      <Row name="WebSockets" note="both ways" tag="client libraries" tone="info" />
      <Row name="Server-sent events" note="one way, strict proxies" tag="available" tone="ok" />
      <Row name="HTTP publish" note="from your servers" tag="available" tone="ok" />
    </Win>
  );
}
function PlaygroundTile() {
  return (
    <Win title="Playground" meta="Studio">
      <Row name="Join a channel, send by hand" note="see active channels and connections live" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Record changes", strong: "One change, on everyone's screen.", rest: "Flip one switch on a table. An order arrives, and the kitchen screen fills up.", stage: () => <ChangesStage />, tiles: [["One switch per table.", "No socket server of your own.", () => <BroadcastTile />], ["Only rows they can read.", "Every change is checked first.", () => <ReadRulesTile />]] },
  { nav: "Live queries", strong: "A list that stays current.", rest: "Ask for a list once, and it keeps itself fresh.", stage: () => <QueryStage />, tiles: [["Two ways, one rule set.", "Pick by what the screen shows.", () => <WhichTile />], ["Nothing to poll.", "One connection carries it all.", () => <NoPollTile />]] },
  { nav: "Channels", strong: "Channels with rules.", rest: "Open a channel and talk. One rule decides who joins and who speaks.", stage: () => <ChannelStage />, tiles: [["Say what it's for.", "Studio fills in the rule to match.", () => <PurposeTile />], ["Servers can speak too.", "With a secret key, or from a function.", () => <PublishTile />]] },
  { nav: "Presence", strong: "Who's here, kept current.", rest: "See who is in the room, as they come and go.", stage: () => <PresenceStage />, tiles: [["One person, one entry.", "Two devices show once.", () => <TwoDevicesTile />], ["Back after a drop.", "Details are sent again.", () => <ReconnectTile />]] },
  { nav: "History", strong: "Latecomers get the conversation so far.", rest: "Open the chat late, or lose your signal, and you still catch up.", stage: () => <HistoryStage />, tiles: [["Connect your way.", "WebSockets, server-sent events or HTTP.", () => <WaysTile />], ["Try it by hand.", "A playground in Studio.", () => <PlaygroundTile />]] },
];

export default function RealtimePage() {
  return (
    <Shell title="Realtime: Live Changes, Channels and Presence | Pawabase" description="Live record changes and live queries, channels with rules, presence and message history over WebSockets or server-sent events, under the same access rules as your data.">
      <Tour name="Realtime" title="Live, without the hard part." rest="Chat, presence, and a kitchen screen that fills up as orders arrive." docs="/realtime/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
