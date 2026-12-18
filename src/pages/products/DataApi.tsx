import { Code1, EyeSlash, Lock1, MagicStar, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, Code, LIFT, Row, Switch, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Data API: five chapters in the Platform layout. Data in the pictures is example data. */

const M: Record<string, string> = { GET: "#2c8a54", POST: "#3b5bc8", PATCH: "#b5781c", DELETE: "#cf4141" };
const Method = ({ m }: { m: string }) => <span className={`${mono} w-14 shrink-0 text-[11.5px]`} style={{ color: M[m] }}>{m}</span>;

function EndpointsStage() {
  const eps: [string, string, string, boolean][] = [
    ["GET", "/rest/v1/orders", "list · anyone", true], ["GET", "/rest/v1/orders/:id", "get · owns the record", true], ["POST", "/rest/v1/orders", "create · is signed in", true],
    ["PATCH", "/rest/v1/orders/:id", "update · staff", true], ["DELETE", "/rest/v1/orders/:id", "delete · not served", false], ["GET", "/rest/v1/products/similar", "by meaning · list rule", true],
  ];
  return (
    <>
      <Win title={<><Code1 size={15} color="#0e7490" variant="TwoTone" />Endpoints</>} meta="served now" className="absolute left-0 top-0 h-[560px] w-[600px]">
        {eps.map(([m, p, note, on]) => <Row key={p + m} lead={<Method m={m} />} name={<span className={`${mono} text-[12.5px] ${on ? "" : "line-through opacity-50"}`}>{p}</span>} note={note} right={<Switch on={on} />} />)}
      </Win>
      <Win title="Response" meta="200 · 38 ms" className={`absolute right-0 top-[180px] w-[300px] ${LIFT}`}>
        <Code className="px-4 py-3">{`{ "data": [ … 50 ],
  "page": 1,
  "per_page": 50,
  "total": 1284 }`}</Code>
      </Win>
    </>
  );
}
function OffTile() {
  return (
    <Win title="delete · off" meta="orders">
      <Code className="px-4 py-3">{`DELETE /rest/v1/orders/01JD8Z…
→ answered as if it doesn't exist`}</Code>
    </Win>
  );
}
function SimilarTile() {
  return (
    <Win title={<><MagicStar size={15} color="#7c3aed" variant="TwoTone" />/similar</>} meta="vector field">
      {[["Trail sneakers", "0.91"], ["Running shoes", "0.86"], ["Canvas trainers", "0.74"]].map(([n, v]) => <Row key={n} name={n} right={<span className={`${mono} text-[11.5px] text-[#7c3aed]`}>{v}</span>} />)}
    </Win>
  );
}

function QueryStage() {
  const parts: [string, string, string][] = [["filter[status]", "eq.paid", "only paid"], ["sort", "-total", "largest first"], ["expand", "customer", "with the customer"], ["per_page", "20", "twenty a page"], ["q", "sneakers", "text search"]];
  return (
    <>
      <Win title="API Explorer" meta="as a signed-in user" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <div className={`${mono} border-b border-(--tone)/[0.06] px-4 py-3 text-[12px] leading-[1.7] text-(--ink)`}><span className="text-[#2c8a54]">GET</span> /rest/v1/orders?<span className="text-[#0e7490]">filter[status]=eq.paid&amp;sort=-total&amp;expand=customer&amp;per_page=20&amp;q=sneakers</span></div>
        {parts.map(([k, v, note]) => <Row key={k} name={<span className={mono}>{k}</span>} note={note} right={<span className={`${mono} rounded-[6px] bg-(--panel-2) px-2 py-0.5 text-[12px] text-(--ink)`}>{v}</span>} />)}
        <div className="flex gap-2 px-4 py-3"><Btn dark>Send</Btn><Btn>Copy as cURL</Btn></div>
      </Win>
      <Win title="Response" meta="200" className={`absolute right-0 top-[230px] w-[310px] ${LIFT}`}>
        <Code className="px-4 py-3">{`{ "data": [{
    "id": "01JD8Z…",
    "total": 61000,
    "customer": { "name": "Ada Obi" }
  }, …],
  "total": 212 }`}</Code>
      </Win>
    </>
  );
}
function UnknownTile() {
  return (
    <Win title={<><Warning2 size={15} color="#cf4141" variant="Bold" />400</>} meta="unknown field">
      <Code className="px-4 py-3">{`?filter[stauts]=eq.paid
→ "stauts" is not a field of orders`}</Code>
    </Win>
  );
}
function OpsTile() {
  return (
    <Win title="Filters">
      <div className={`${mono} flex flex-wrap gap-1.5 px-4 py-4 text-[12px]`}>
        {["eq", "neq", "gt", "gte", "lt", "lte", "like", "ilike", "in", "nin", "is", "isnot"].map((o) => <span key={o} className="rounded-[6px] bg-(--panel-2) px-2 py-1 text-(--ink)">{o}</span>)}
      </div>
    </Win>
  );
}

function PrivacyStage() {
  return (
    <>
      <Win title={<><Avatar s="M" hue="rgb(201 138 43/0.14)" ink="#b5781c" />Signed in as Musa</>} meta="someone else's order" className="absolute left-0 top-0 h-[560px] w-[560px]">
        <div className={`${mono} border-b border-(--tone)/[0.06] px-4 py-3 text-[12.5px] text-(--ink)`}><span className="text-[#2c8a54]">GET</span> /rest/v1/orders/01JD8Z…</div>
        <Code className="px-4 py-3">{`404 Not Found
{ "error": "not_found",
  "request_id": "req_7Hq2…" }`}</Code>
        <div className="mx-4 rounded-[10px] bg-(--panel-2) px-4 py-3 text-[12.5px] text-(--soft)">The order exists. Musa can't read it, so the API answers as if it didn't.</div>
      </Win>
      <Win title={<><EyeSlash size={15} color="var(--soft)" />expand=customer</>} meta="as a visitor" className={`absolute right-0 top-[170px] w-[320px] ${LIFT}`}>
        <Code className="px-4 py-3">{`{ "id": "01JD8V…",
  "total": 18100,
  "customer": null }`}</Code>
        <Row lead={<Lock1 size={15} color="var(--faint)" />} name="customers rule said no" note="the order still comes back" />
      </Win>
    </>
  );
}
function NeverTile() {
  return (
    <Win title="Never returned">
      <Row name={<span className={mono}>pin</span>} tag="write-only" tone="violet" />
      <Row name={<span className={mono}>embedding</span>} note="unless asked for by name" tag="vector" tone="dim" />
    </Win>
  );
}
function CountTile() {
  return (
    <Win title="Honest totals">
      <Code className="px-4 py-3">{`{ "data": [ … ],
  "total": null }   `}<span className="text-(--faint)">a rule filtered after reading</span></Code>
    </Win>
  );
}

function ClientStage() {
  return (
    <>
      <Win title="orders.ts" meta="TypeScript" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Code className="px-5 py-4 text-[13px] leading-[1.85]">{`import { pawabase } from "./pawabase";

const { data } = await pawabase
  .from("orders")
  .eq("status", "paid")
  .order("total", "desc")
  .expand("customer")
  .perPage(20);

const paid = await pawabase.from("orders")
  .eq("status", "paid")
  .count();`}</Code>
      </Win>
      <Win title={<><Warning2 size={15} color="#cf4141" variant="Bold" />Type error</>} className={`absolute right-0 top-[260px] w-[320px] ${LIFT}`}>
        <Code className="px-4 py-3 text-[11.5px]">{`.eq("totl", 100)
"totl" isn't a column of orders
(types made from your tables)`}</Code>
      </Win>
    </>
  );
}
function HelpersTile() {
  return (
    <Win title="Helpers">
      {[["first()", "the first match, or null"], ["single()", "exactly one, or an error"], ["count()", "how many match"], ["exists()", "true or false"]].map(([h, n]) => <Row key={h} name={<span className={mono}>{h}</span>} note={n} />)}
    </Win>
  );
}
function ErrorTile() {
  return (
    <Win title="Every refusal" meta="403">
      <Code className="px-4 py-3">{`{ "error": "forbidden",
  "message": "Only staff may update",
  "request_id": "req_9Lm4…" }`}</Code>
    </Win>
  );
}

function VersionStage() {
  return (
    <>
      <Win title="API versions" meta="orders" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row lead={<span className={`${mono} w-10 text-[14px] text-(--faint)`}>v1</span>} name="mobile app 2.3, partner sync" note="older apps keep calling it" tag="live" tone="ok" />
        <Row lead={<span className={`${mono} w-10 text-[14px] text-[#0e7490]`}>v2</span>} name="web app, mobile app 3.0" note="adds reviews and order.note" tag="live" tone="ok" />
        <div className="m-4 rounded-[10px] bg-(--panel-2) p-4">
          <p className={`${mono} m-0 text-[11px] text-(--faint)`}>v2 adds</p>
          <p className={`${mono} m-0 mt-2 text-[12.5px] text-(--ink)`}>+ table reviews</p>
          <p className={`${mono} m-0 mt-1 text-[12.5px] text-(--ink)`}>+ column orders.note</p>
          <p className={`${mono} m-0 mt-1 text-[12.5px] text-(--ink)`}>+ index orders.created_at</p>
        </div>
      </Win>
      <Win title={<><Lock1 size={15} color="#b5781c" />Blocked</>} meta="v1 still uses it" className={`absolute right-0 top-[260px] w-[300px] ${LIFT}`}>
        <Row name={<span className={mono}>rename orders.total</span>} note="v1 is live and reads it" tag="refused" tone="stop" />
      </Win>
    </>
  );
}
function RetireTile() {
  return (
    <Win title="v1" meta="older apps updated">
      <div className="flex items-center justify-between px-4 py-3 text-[13px] text-(--soft)">Nothing calls it any more.<Btn dark>Retire v1</Btn></div>
    </Win>
  );
}
function SameDataTile() {
  return (
    <Win title="Same tables, same rows">
      <Row name={<span className={mono}>/rest/v1/orders/01JD8Z…</span>} tag="₦61,000" tone="info" />
      <Row name={<span className={mono}>/rest/v2/orders/01JD8Z…</span>} tag="₦61,000" tone="info" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Endpoints", strong: "Five endpoints per table.", rest: "List, read, create, update and delete, each with its own rule. Turn one off and it isn't served at all.", stage: () => <EndpointsStage />, tiles: [["Off means gone.", "An operation that's off isn't served.", () => <OffTile />], ["Search by meaning.", "Tables with a vector field get /similar.", () => <SimilarTile />]] },
  { nav: "Queries", strong: "Ask for exactly the rows you want.", rest: "Filters, sorting, relations, text search and pages, all in the address.", stage: () => <QueryStage />, tiles: [["Typos are refused.", "An unknown field is a 400, not everything.", () => <UnknownTile />], ["Filters for every shape.", "Repeat one for more fields; all must match.", () => <OpsTile />]] },
  { nav: "Privacy", strong: "What it won't tell the wrong person.", rest: "A hidden record looks missing, related records keep their own rules, and some fields never leave.", stage: () => <PrivacyStage />, tiles: [["Some fields stay in.", "Write-only fields are never returned.", () => <NeverTile />], ["Counts it can stand behind.", "When it can't, total is null.", () => <CountTile />]] },
  { nav: "Clients", strong: "Clients that read like a sentence.", rest: "TypeScript and Python build the same requests; types from your tables catch a wrong column.", stage: () => <ClientStage />, tiles: [["Helpers for the usual shapes.", "First, single, count, exists.", () => <HelpersTile />], ["Errors you can look up.", "A code, a message and a request id.", () => <ErrorTile />]] },
  { nav: "Versions", strong: "The next API, beside the current one.", rest: "Serve /rest/v2 next to /rest/v1 over the same data, and retire v1 when nothing calls it.", stage: () => <VersionStage />, tiles: [["Retire when it's quiet.", "When nothing calls it, switch it off.", () => <RetireTile />], ["One set of data.", "Versions are views, not copies.", () => <SameDataTile />]] },
];

export default function DataApiPage() {
  return (
    <Shell title="REST Data API for Every Table | Pawabase" description="A REST API for every table: filters, sorting, relations, search, pages, typed clients for TypeScript and Python, and versions served side by side.">
      <Tour name="Data API" title="The API for your tables is already written." rest="Every table is served at /rest/v1 from the moment it exists, under your rules." docs="/database/rest-api" chapters={CHAPTERS} />
    </Shell>
  );
}
