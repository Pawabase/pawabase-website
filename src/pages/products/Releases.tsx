import { ArrowRight, ArrowRotateLeft, Code1, Refresh2, TickCircle } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Btn, Code, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Environments: four chapters in the Platform layout. Changes and names in the pictures are example data. */

const Env = ({ n, on }: { n: string; on?: boolean }) => <span className={`rounded-[6px] px-2 py-0.5 text-[12px] ${on ? "bg-(--key) text-(--key-ink)" : "bg-(--panel-2) text-(--ink)"}`}>{n}</span>;

function EnvStage() {
  const envs: [string, string, string, string][] = [["development", "412 users · test data", "12 keys", "you"], ["staging", "38 users · test data", "4 keys", "QA"], ["production", "48,210 users", "6 keys", "customers"]];
  return (
    <>
      <Win title={<><Refresh2 size={15} color="#0e7490" />sell4me</>} meta="environments" className="absolute left-0 top-0 h-[560px] w-[600px]">
        {envs.map(([n, users, keys, who]) => <Row key={n} lead={<span className={`size-2 rounded-full ${n === "production" ? "bg-[#2c8a54]" : "bg-(--faint)"}`} />} name={n} note={`${users} · ${keys}`} tag={who} tone={n === "production" ? "ok" : "dim"} />)}
        <div className="m-4 rounded-[10px] bg-(--panel-2) p-4 text-[12.5px] leading-[1.55] text-(--soft)">Each environment has its own tables, data, users, keys, files and settings. Nothing is shared by accident.</div>
      </Win>
      <Win title="staging key, in production" className={`absolute right-0 top-[260px] w-[290px] ${LIFT}`}>
        <Code className="px-4 py-3">{`→ refused: the key belongs
  to staging`}</Code>
      </Win>
    </>
  );
}
function UsersTile() {
  return (
    <Win title="ada@acme.io">
      <Row name="production" tag="real user" tone="ok" /><Row name="development" tag="doesn't exist" tone="dim" />
    </Win>
  );
}
function MoreTile() {
  return (
    <Win title="As many as you need">
      <Row name="development, staging, production" /><Row name="and more" note="per team, per client" />
    </Win>
  );
}

function PromoteStage() {
  const diffs: [string, string, string, "ok" | "wait" | "info"][] = [["+", "table reviews", "new", "ok"], ["~", "rule orders.update", "staff → staff or owner", "wait"], ["+", "flow notify_seller", "new", "ok"], ["~", "setting session length", "30 → 14 days", "wait"], ["+", "route GET /reviews", "new", "ok"]];
  return (
    <>
      <Win title={<span className="flex items-center gap-2"><Env n="staging" /><ArrowRight size={13} color="var(--faint)" /><Env n="production" on /></span>} meta="5 differences" className="absolute left-0 top-0 h-[560px] w-[600px]">
        {diffs.map(([s, n, note, tone]) => <Row key={n} lead={<span className={`${mono} w-4 text-[13px] ${s === "+" ? "text-[#2c8a54]" : "text-[#b5781c]"}`}>{s}</span>} name={<span className={mono}>{n}</span>} note={note} tag={s === "+" ? "add" : "change"} tone={tone} />)}
        <div className="flex gap-2 px-4 py-4"><Btn dark>Promote 5 changes</Btn><Btn>Pick some</Btn></div>
      </Win>
      <Win title="Moves definitions only" className={`absolute right-0 top-[250px] w-[300px] ${LIFT}`}>
        <Row name="Tables, rules, flows, settings" tag="moved" tone="ok" />
        <Row name="Rows in your tables" note="data stays where it is" tag="never" tone="dim" />
      </Win>
    </>
  );
}
function ReadTile() {
  return (
    <Win title="rule orders.update" meta="in production">
      <Code className="px-4 py-3">{`- role("staff")
+ role("staff") or owner("owner_id")`}</Code>
    </Win>
  );
}
function VersionTile() {
  return (
    <Win title="Would break old apps?">
      <Row name="Publish /rest/v2 instead" note="v1 keeps answering" tag="v2" tone="info" />
    </Win>
  );
}

function CodeStage() {
  return (
    <>
      <Win title={<><Code1 size={15} color="#0e7490" />terminal</>} meta="sell4me" className="absolute left-0 top-0 h-[560px] w-[600px] bg-(--panel)">
        <Code className="px-5 py-4 text-[12.5px] leading-[1.85]">{`$ pawabase plan ./app
  + resource reviews
  ~ policy own_or_staff
  + flow notify_seller
  3 changes, 0 destructive

$ pawabase deploy ./app
  ✓ resource reviews
  ✓ policy own_or_staff
  ✓ flow notify_seller
  deployed to sell4me-production`}</Code>
      </Win>
      <Win title="Deploys" meta="history" className={`absolute right-0 top-[250px] w-[300px] ${LIFT}`}>
        <Row lead={<TickCircle size={15} color="#2c8a54" variant="Bold" />} name="3 changes" note="CI · today 14:02" right={<Btn>Roll back</Btn>} />
        <Row lead={<TickCircle size={15} color="#2c8a54" variant="Bold" />} name="1 change" note="Ada · Dec 16" />
      </Win>
    </>
  );
}
function GitTile() {
  return (
    <Win title="app/" meta="in git">
      <Code className="px-4 py-3">{`orders.pwa
access.pwa
checkout.pwa
schedules.pwa`}</Code>
    </Win>
  );
}
function RollTile() {
  return (
    <Win title={<><ArrowRotateLeft size={15} color="#3b5bc8" />Roll back</>}>
      <Row name="Back to Dec 16" note="the environment as it was" tag="restored" tone="ok" />
    </Win>
  );
}

function PreviewStage() {
  return (
    <>
      <Win title="New preview" meta="from staging" className="absolute left-0 top-0 h-[560px] w-[560px]">
        <Row name="Name" right={<span className={`${mono} text-[12.5px] text-(--ink)`}>try-new-checkout</span>} />
        <Row name="Starts from" right={<span className="text-[12.5px] text-(--ink)">staging's definitions</span>} />
        <Row name="Ends" right={<span className="text-[12.5px] text-(--ink)">when you throw it away</span>} />
        <div className="flex gap-2 px-4 py-4"><Btn dark>Create preview</Btn></div>
      </Win>
      <Win title="try-new-checkout" meta="preview" className={`absolute right-0 top-[230px] w-[300px] ${LIFT}`}>
        <Row name="Nobody else disturbed" tag="isolated" tone="ok" />
        <div className="px-4 pb-4 pt-1"><Btn>Throw away</Btn></div>
      </Win>
    </>
  );
}
function PlanTile() {
  return (
    <Win title="Before anything runs">
      <Row name="Plan" note="exactly what a deploy would change" />
      <Row name="Confirm" note="anything destructive" />
    </Win>
  );
}
function HistTile() {
  return (
    <Win title="History">
      <Row name="Every deploy and promotion" note="with what it changed" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Environments", strong: "Environments that share nothing by accident.", rest: "Development, staging, production and more, each with its own data, users, keys, files and settings.", stage: () => <EnvStage />, tiles: [["Real users stay real.", "Test accounts never mix with them.", () => <UsersTile />], ["As many as you need.", "Per team or per client.", () => <MoreTile />]] },
  { nav: "Promote", strong: "Promote what you've checked.", rest: "Compare two environments, read every difference, pick the ones you want and move them across.", stage: () => <PromoteStage />, tiles: [["Read before it moves.", "What each change will do.", () => <ReadTile />], ["Breaking changes, safely.", "A new API version instead.", () => <VersionTile />]] },
  { nav: "As code", strong: "The whole environment as code.", rest: "Tables, rules, flows, routes, schedules and settings as .pwa files, planned and deployed from your terminal or CI.", stage: () => <CodeStage />, tiles: [["In git.", "Reviewed in pull requests.", () => <GitTile />], ["Undo a deploy.", "Back to an earlier one.", () => <RollTile />]] },
  { nav: "Previews", strong: "Somewhere to try a change.", rest: "Create a short-lived preview environment, try the change, and throw it away when you're done.", stage: () => <PreviewStage />, tiles: [["No surprises.", "Plan first, confirm the risky parts.", () => <PlanTile />], ["Every change on record.", "Deploys and promotions.", () => <HistTile />]] },
];

export default function ReleasesPage() {
  return (
    <Shell title="Environments, Promotion and Deploys | Pawabase" description="Separate environments, reviewed promotion of definitions, API versions side by side, the whole environment as code with plan, deploy and roll back.">
      <Tour name="Environments" title="Change production without crossing your fingers." rest="Build in development, check in staging, promote what you've checked." docs="/environments/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
