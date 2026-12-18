import { Key, Lock1, ShieldTick, Timer1, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, Code, LIFT, Row, Switch, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* API security: four chapters in the Platform layout. Keys, addresses and people in the pictures are example data. */

function KeysStage() {
  return (
    <>
      <Win title={<><Key size={15} color="#cf4141" variant="TwoTone" />API keys</>} meta="production" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row lead={<span className="grid size-8 place-items-center rounded-[8px] bg-[rgb(59_91_200/0.1)]"><Key size={15} color="#3b5bc8" /></span>} name="Web and mobile app" note={<span className={mono}>pb_pk_7Hq2…</span>} tag="publishable" tone="info" />
        <Row lead={<span className="grid size-8 place-items-center rounded-[8px] bg-[rgb(207_65_65/0.1)]"><Key size={15} color="#cf4141" /></span>} name="Nightly report" note={<span className={mono}>pb_sk_••••9fK2</span>} tag="secret" tone="stop" />
        <Row lead={<span className="grid size-8 place-items-center rounded-[8px] bg-[rgb(207_65_65/0.1)]"><Key size={15} color="#cf4141" /></span>} name="Import job" note={<span className={mono}>pb_sk_••••3mLx</span>} tag="secret" tone="stop" />
        <div className="m-4 rounded-[10px] bg-(--panel-2) p-4 text-[12.5px] leading-[1.55] text-(--soft)">Publishable keys can only do what your rules allow a visitor or a signed-in person to do. Secret keys pass every rule, so they stay on your servers.</div>
      </Win>
      <Win title="In the browser" meta="safe" className={`absolute right-0 top-[260px] w-[300px] ${LIFT}`}>
        <Code className="px-4 py-3">{`createClient({
  url, project,
  apiKey: "pb_pk_7Hq2…",
})`}</Code>
      </Win>
    </>
  );
}
function PubTile() {
  return (
    <Win title="Publishable">
      <Row name="Goes in your app" note="browser or phone" tag="public" tone="info" />
      <Row name="Held to your rules" note="like any visitor" />
    </Win>
  );
}
function SecTile() {
  return (
    <Win title="Secret">
      <Row name="Stays on your servers" note="reports, imports, jobs" tag="private" tone="stop" />
      <Row name="Passes every rule" note="so protect it" />
    </Win>
  );
}

function NarrowStage() {
  return (
    <>
      <Win title="Nightly report" meta="secret key · limits" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Row name="Scopes" note="which parts of the API" right={<span className={`${mono} rounded-[6px] bg-(--panel-2) px-2 py-0.5 text-[12px] text-(--ink)`}>data:read</span>} />
        <Row name="Routes" note="custom routes it may call" right={<span className={`${mono} rounded-[6px] bg-(--panel-2) px-2 py-0.5 text-[12px] text-(--ink)`}>GET /reports/*</span>} />
        <Row name="Addresses" note="where it may be used from" right={<span className={`${mono} rounded-[6px] bg-(--panel-2) px-2 py-0.5 text-[12px] text-(--ink)`}>102.209.46.0/24</span>} />
        <Row name="Environment" note="this one only" right={<span className="text-[12.5px] text-(--ink)">production</span>} />
        <Row name="Expires" note="stops on its own" right={<span className="text-[12.5px] text-(--ink)">31 Mar 2027</span>} />
        <div className="flex gap-2 px-4 py-4"><Btn dark>Save</Btn><Btn>Cancel</Btn></div>
      </Win>
      <Win title={<><Warning2 size={15} color="#cf4141" variant="Bold" />Refused</>} className={`absolute right-0 top-[270px] w-[310px] ${LIFT}`}>
        <Row name={<span className={mono}>DELETE /rest/v1/orders/…</span>} note="outside the key's scope" tag="403" tone="stop" />
        <Row name="From 41.58.12.9" note="not an allowed address" tag="403" tone="stop" />
      </Win>
    </>
  );
}
function StagingTile() {
  return (
    <Win title="staging key" meta="in production">
      <Code className="px-4 py-3">{`→ refused: this key belongs
  to staging`}</Code>
    </Win>
  );
}
function ExpiryTile() {
  return (
    <Win title={<><Timer1 size={15} color="var(--soft)" />Expiry</>}>
      <Row name="Contractor access" note="ends 31 Jan" tag="23 days" tone="wait" />
    </Win>
  );
}

function EdgeStage() {
  const checks: [string, string, string][] = [["Key", "pb_pk_7Hq2… is valid", "passed"], ["Origin", "https://acme.app is allowed", "passed"], ["Rate limit", "58 of 60 this minute", "passed"], ["Address", "publishable key: any", "passed"], ["Rule", "owns the record", "passed"]];
  return (
    <>
      <Win title={<><ShieldTick size={15} color="#2c8a54" variant="TwoTone" />One request</>} meta="GET /rest/v1/orders/01JD8Z…" className="absolute left-0 top-0 h-[560px] w-[580px]">
        {checks.map(([n, note, t], i) => <Row key={n} lead={<span className={`${mono} w-5 text-[11px] text-(--faint)`}>0{i + 1}</span>} name={n} note={note} tag={t} tone="ok" />)}
        <div className="m-4 flex items-center justify-between rounded-[10px] bg-[rgb(44_138_84/0.08)] px-4 py-3 text-[13px] text-[#2c8a54]">Reached the table<span className={mono}>200 · 31 ms</span></div>
      </Win>
      <Win title="Over the limit" className={`absolute right-0 top-[250px] w-[300px] ${LIFT}`}>
        <Code className="px-4 py-3">{`429 Too Many Requests
Retry-After: 12`}</Code>
      </Win>
    </>
  );
}
function TighterTile() {
  return (
    <Win title="Rate limits">
      <Row name="Per caller" right={<span className="text-[12.5px] text-(--ink)">60 / min</span>} />
      <Row name={<span className={mono}>POST /checkout</span>} note="tighter, its own" right={<span className="text-[12.5px] text-(--ink)">10 / min</span>} />
    </Win>
  );
}
function StableTile() {
  return (
    <Win title="Turned away at the edge">
      <Row name="Never touches your data" note="a stable code and the reason" tag="edge" tone="info" />
    </Win>
  );
}

function AuditStage() {
  return (
    <>
      <Win title="Audit log" meta="keys and limits" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row lead={<Avatar s="A" />} name="Ada revoked Import job" note="Studio · 09:14" tag="revoked" tone="stop" />
        <Row lead={<Avatar s="A" />} name="Ada created Import job (2)" note="Studio · 09:15" tag="created" tone="ok" />
        <Row lead={<Avatar s="CI" hue="var(--cell)" ink="var(--soft)" />} name="deploy changed a rate limit" note="pawabase deploy · Dec 17" tag="changed" tone="info" />
        <Row lead={<Avatar s="AI" hue="rgb(124 58 237/0.12)" ink="#7c3aed" />} name="support-agent added an address" note="agent key · Dec 16" tag="changed" tone="violet" />
      </Win>
      <Win title={<><Lock1 size={15} color="#cf4141" />Import job</>} meta="revoked" className={`absolute right-0 top-[240px] w-[300px] ${LIFT}`}>
        <Row name="Stopped at once" note="every call now refused" tag="401" tone="stop" />
        <Row name="Other keys untouched" note="each service has its own" />
      </Win>
    </>
  );
}
function NarrowLeakTile() {
  return (
    <Win title="If a key leaks">
      <Row name="It can only do one job" note="because it was narrow" tag="contained" tone="ok" />
    </Win>
  );
}
function OriginsTile() {
  return (
    <Win title="Allowed websites">
      <Row name="https://acme.app" right={<Switch on />} />
      <Row name="https://staging.acme.app" right={<Switch on={false} />} />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Two kinds of key", strong: "Keys that only do their job.", rest: "A publishable key for your app, held to your rules. A secret key for your servers, which passes them.", stage: () => <KeysStage />, tiles: [["Safe in a browser.", "It can do what a visitor can.", () => <PubTile />], ["Kept on your servers.", "For work done on behalf of everyone.", () => <SecTile />]] },
  { nav: "Narrow keys", strong: "Give each key the smallest reach.", rest: "Scopes, routes, addresses, one environment and an end date, set per key.", stage: () => <NarrowStage />, tiles: [["One environment each.", "Staging can't touch production.", () => <StagingTile />], ["Keys that end.", "On the day you choose.", () => <ExpiryTile />]] },
  { nav: "At the edge", strong: "The checks every request passes.", rest: "Key, origin, rate limit and address, before anything reaches a table.", stage: () => <EdgeStage />, tiles: [["Limits per caller.", "And tighter ones per route.", () => <TighterTile />], ["Refused early.", "With a stable code and the reason.", () => <StableTile />]] },
  { nav: "Leaks and audit", strong: "When a key leaks, it's one click.", rest: "Revoke it and it stops at once; every change to keys and limits is on record with who made it.", stage: () => <AuditStage />, tiles: [["Contained by design.", "A narrow key leaks narrowly.", () => <NarrowLeakTile />], ["Browsers you trust.", "Origins allowed per environment.", () => <OriginsTile />]] },
];

export default function ApiSecurityPage() {
  return (
    <Shell title="API Security: Scoped Keys, Rate Limits and Audit Log | Pawabase" description="Publishable and secret keys, keys scoped to routes and addresses, expiring keys, rate limits and an audit log of who did what.">
      <Tour name="API security" title="Keys that only do their job." rest="Narrow keys, the same checks on every request, and a record of every change." docs="/environments/api-keys" chapters={CHAPTERS} />
    </Shell>
  );
}
