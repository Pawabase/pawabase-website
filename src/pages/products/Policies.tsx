import { Danger, Profile2User, ShieldTick, TickCircle } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, Code, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Access policies: five chapters in the Platform layout. Names in the pictures are example data. */

const Cond = ({ children, op }: { children: React.ReactNode; op?: string }) => (
  <div className="flex items-center gap-2 px-4 py-2">
    {op && <span className={`${mono} w-10 text-[11px] text-(--faint)`}>{op}</span>}
    <span className="flex flex-1 items-center gap-1.5 rounded-[9px] bg-(--panel-2) px-3 py-2 text-[13px] text-(--ink) shadow-[inset_0_0_0_1px_var(--line)]">{children}</span>
  </div>
);
const Chip = ({ children }: { children: React.ReactNode }) => <span className="rounded-[6px] bg-[rgb(59_91_200/0.1)] px-1.5 py-0.5 text-[12.5px] text-[#3b5bc8]">{children}</span>;

function BuilderStage() {
  return (
    <>
      <Win title={<><ShieldTick size={15} color="#3b5bc8" variant="TwoTone" />team_member</>} meta="named rule" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <p className="m-0 px-4 pb-1 pt-4 text-[12px] text-(--faint)">All of these</p>
        <Cond>The caller <Chip>is signed in</Chip></Cond>
        <Cond op="and">The caller's <Chip>organization</Chip> equals the record's <Chip>org_id</Chip></Cond>
        <p className="m-0 px-4 pb-1 pt-4 text-[12px] text-(--faint)">Any of these</p>
        <Cond>The caller <Chip>owns the record</Chip></Cond>
        <Cond op="or">The caller has role <Chip>staff</Chip></Cond>
        <div className="flex gap-2 px-4 py-4"><Btn dark>Save rule</Btn><Btn>Test as a user</Btn></div>
      </Win>
      <Win title="The same rule, in code" meta="access.pwa" className={`absolute right-0 top-[260px] w-[310px] ${LIFT}`}>
        <Code className="px-4 py-3">{`policy team_member {
  condition: org("org_id")
    and (owner("owner_id")
         or role("staff"))
}`}</Code>
      </Win>
    </>
  );
}
function FactsTile() {
  return (
    <Win title="Conditions read">
      {[["the caller", "id, roles, organization, 2FA"], ["the record", "any field"], ["the data sent", "what they're writing"], ["the request", "key, address"]].map(([a, b]) => <Row key={a} name={a} note={b} />)}
    </Win>
  );
}
function GroupsTile() {
  return (
    <Win title="Groups">
      <Row name="All of these" tag="and" tone="info" /><Row name="Any of these" tag="or" tone="info" /><Row name="None of these" tag="not" tone="info" />
    </Win>
  );
}

function ServerStage() {
  return (
    <>
      <Win title="Requests" meta="orders · get" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row lead={<Avatar s="A" />} name="Ada · from the web app" note="owns the record" tag="200" tone="ok" />
        <Row lead={<Avatar s="M" hue="rgb(201 138 43/0.14)" ink="#b5781c" />} name="Musa · from the iOS app" note="doesn't own it" tag="404" tone="dim" />
        <Row lead={<Avatar s="?" hue="var(--cell)" ink="var(--soft)" />} name="A script with a publishable key" note="not signed in" tag="401" tone="stop" />
        <Row lead={<Avatar s="S" hue="rgb(44 138 84/0.12)" ink="#2c8a54" />} name="Your server · secret key" note="passes every rule" tag="200" tone="ok" />
      </Win>
      <Win title="Why 404?" className={`absolute right-0 top-[230px] w-[300px] ${LIFT}`}>
        <p className="m-0 px-4 py-4 text-[13px] leading-[1.55] text-(--soft)">A record the caller may not read answers as missing, so its existence isn't revealed.</p>
      </Win>
    </>
  );
}
function NoSkipTile() {
  return (
    <Win title="Where rules run">
      <Row name="In Pawabase" tag="always" tone="ok" />
      <Row name="In the browser" note="nothing there can skip them" tag="never" tone="dim" />
    </Win>
  );
}
function RefusalTile() {
  return (
    <Win title="403" meta="refused">
      <Code className="px-4 py-3">{`{ "error": "forbidden",
  "policy": "staff_with_2fa",
  "request_id": "req_4Kp…" }`}</Code>
    </Win>
  );
}

function ListStage() {
  return (
    <>
      <Win title="How a list is decided" meta="orders · list" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row lead={<span className={`${mono} w-5 text-[11px] text-(--faint)`}>01</span>} name="Checks that don't need a row" note="signed in? has the role?" tag="settled first" tone="info" />
        <Row lead={<span className={`${mono} w-5 text-[11px] text-(--faint)`}>02</span>} name="The rest becomes a filter" note="added to the query itself" tag="in SQL" tone="ok" />
        <Row lead={<span className={`${mono} w-5 text-[11px] text-(--faint)`}>03</span>} name="Anything left, row by row" note="the docs show how to avoid it" tag="rare" tone="dim" />
        <Code className="m-4 rounded-[10px] bg-(--panel-2) px-4 py-3">{`owner("owner_id")
  ↓
SELECT … FROM orders
WHERE owner_id = 'usr_ada…'
LIMIT 50`}</Code>
      </Win>
      <Win title="The answer" className={`absolute right-0 top-[250px] w-[290px] ${LIFT}`}>
        <Row name="Pages come back full" tag="50" tone="ok" />
        <Row name="The total is exact" tag="212" tone="ok" />
      </Win>
    </>
  );
}
function FastTile() {
  return (
    <Win title="Fast form">
      <Row lead={<TickCircle size={15} color="#2c8a54" variant="Bold" />} name="owner, role, org checks" note="become WHERE clauses" />
    </Win>
  );
}
function EachTile() {
  return (
    <Win title="Each person, their rows">
      <Row lead={<Avatar s="A" />} name="Ada" tag="212 rows" tone="info" />
      <Row lead={<Avatar s="M" hue="rgb(201 138 43/0.14)" ink="#b5781c" />} name="Musa" tag="9 rows" tone="info" />
    </Win>
  );
}

function NamedStage() {
  const uses: [string, string][] = [["orders", "table · list, get"], ["invoices", "bucket · read"], ["team:*", "channel · join"], ["POST /refunds", "route"], ["order.*", "event subscription"]];
  return (
    <>
      <Win title={<><ShieldTick size={15} color="#3b5bc8" variant="TwoTone" />staff_with_2fa</>} meta="used in 5 places" className="absolute left-0 top-0 h-[560px] w-[560px]">
        <Cond>The caller has role <Chip>staff</Chip></Cond>
        <Cond op="and">Signed in with a <Chip>second step</Chip></Cond>
        <p className="m-0 px-4 pb-2 pt-5 text-[12px] text-(--faint)">Used by</p>
        {uses.map(([n, k]) => <Row key={n} name={<span className={mono}>{n}</span>} note={k} />)}
      </Win>
      <Win title="Edit once" className={`absolute right-0 top-[280px] w-[300px] ${LIFT}`}>
        <Row name="+ or role finance" note="every use follows at once" tag="5 updated" tone="ok" />
      </Win>
    </>
  );
}
function ExplainsTile() {
  return (
    <Win title="orders" meta="rules">
      <Row name={<span className={mono}>update</span>} right={<span className="text-[12px] text-[#3b5bc8]">team_member</span>} />
      <Row name={<span className={mono}>delete</span>} right={<span className="text-[12px] text-[#3b5bc8]">staff_with_2fa</span>} />
    </Win>
  );
}
function ReadyTile() {
  return (
    <Win title="Ready-made checks">
      <div className="flex flex-wrap gap-1.5 px-4 py-4">{["Is signed in", "Has role", "Has permission", "Owns the record", "Signed in with 2FA", "Uses a secret key", "Key has scope", "Same organization"].map((c) => <span key={c} className="rounded-[6px] bg-(--panel-2) px-2 py-1 text-[12px] text-(--ink)">{c}</span>)}</div>
    </Win>
  );
}

function TestStage() {
  return (
    <>
      <Win title={<><Profile2User size={15} color="#3b5bc8" variant="TwoTone" />API Explorer</>} meta="act as" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <div className="flex gap-2 px-4 py-3">{["Ada · staff", "Musa · customer", "Visitor"].map((p, i) => <span key={p} className={`rounded-[7px] px-2.5 py-1 text-[12.5px] ${i === 1 ? "bg-(--key) text-(--key-ink)" : "bg-(--panel-2) text-(--soft)"}`}>{p}</span>)}</div>
        <div className={`${mono} border-y border-(--tone)/[0.06] px-4 py-3 text-[12.5px] text-(--ink)`}><span className="text-[#cf4141]">DELETE</span> /rest/v1/orders/01JD8Z…</div>
        <Code className="px-4 py-3">{`403 Forbidden
{ "error": "forbidden",
  "policy": "staff_with_2fa",
  "request_id": "req_4Kp…" }`}</Code>
      </Win>
      <Win title="Activity" meta="req_4Kp…" className={`absolute right-0 top-[240px] w-[310px] ${LIFT}`}>
        <Row name="Decided by staff_with_2fa" note="role staff: no" tag="refused" tone="stop" />
        <Row lead={<Danger size={15} color="var(--faint)" />} name="Musa · customer" note="as a test user" />
      </Win>
    </>
  );
}
function TryTile() {
  return (
    <Win title="Try both sides">
      <Row name="What should work" tag="200" tone="ok" />
      <Row name="What shouldn't" tag="403" tone="stop" />
    </Win>
  );
}
function SafeTile() {
  return (
    <Win title="Changing a named rule">
      <Row name="Try it on one low-risk table first" note="then everywhere follows" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Rules", strong: "Rules that read like sentences.", rest: "Click conditions together in Studio, or write the same rule in code. Most of the time you just pick one.", stage: () => <BuilderStage />, tiles: [["About anything in the request.", "The caller, the record, the data, the request.", () => <FactsTile />], ["Groups.", "All, any or none of these.", () => <GroupsTile />]] },
  { nav: "On the server", strong: "Checked for every request.", rest: "Rules run in Pawabase, so they hold whatever app, script or key made the call.", stage: () => <ServerStage />, tiles: [["Nothing skips them.", "Not a browser, not a script.", () => <NoSkipTile />], ["Refusals explain themselves.", "The rule and a request id.", () => <RefusalTile />]] },
  { nav: "Lists", strong: "A list is decided before rows are read.", rest: "What doesn't need a row is settled first; the rest becomes a filter in the query, so pages are full and totals exact.", stage: () => <ListStage />, tiles: [["The fast form.", "Owner, role and org checks become SQL.", () => <FastTile />], ["Same list, different rows.", "Each person receives only theirs.", () => <EachTile />]] },
  { nav: "Named rules", strong: "Name it once, use it everywhere.", rest: "Tables, buckets, channels, routes and events point at one rule; change it once and they all follow.", stage: () => <NamedStage />, tiles: [["Tables that explain themselves.", "A name says what it checks.", () => <ExplainsTile />], ["Checks for the usual cases.", "Pick one from a menu.", () => <ReadyTile />]] },
  { nav: "Testing", strong: "Test it before it matters.", rest: "Send real requests as different people of your app, and see which rule decided each one.", stage: () => <TestStage />, tiles: [["Both sides of a rule.", "What should work, and what shouldn't.", () => <TryTile />], ["Change with care.", "One table first.", () => <SafeTile />]] },
];

export default function PoliciesPage() {
  return (
    <Shell title="Access Policies for Tables, Files, Flows and Routes | Pawabase" description="Write an access rule once and reuse it across tables, files, channels, flows and routes, enforced in the database so it can't be skipped.">
      <Tour name="Access policies" title="Write who may do what, once." rest="One rule, named and reused on every table, bucket, channel and route." docs="/policies/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
