import { Code1, EyeSlash, Lock1, MagicStar, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, Code, LIFT, Row, Switch, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Data API: five chapters in the Platform layout. Data in the pictures is example data. */

const M: Record<string, string> = { GET: "#6cc392", POST: "#8fb2ff", PATCH: "#dfb06a", DELETE: "#f08a8a" };
const Method = ({ m }: { m: string }) => <span className={`${mono} w-14 shrink-0 text-[11px]`} style={{ color: M[m] }}>{m}</span>;

function EndpointsStage() {
  const eps: [string, string, string, boolean][] = [
    ["GET", "/rest/v1/orders", "list · anyone", true], ["GET", "/rest/v1/orders/:id", "get · owns the record", true], ["POST", "/rest/v1/orders", "create · is signed in", true],
    ["PATCH", "/rest/v1/orders/:id", "update · staff", true], ["DELETE", "/rest/v1/orders/:id", "delete · not served", false], ["GET", "/rest/v1/products/similar", "by meaning · list rule", true],
  ];
  return (
    <>
      <Win title={<><Code1 size={15} color="var(--soft)" variant="TwoTone" />Endpoints</>} meta="served now" className="absolute left-0 top-0 h-[560px] w-[600px]">
        {eps.map(([m, p, note, on]) => <Row key={p + m} lead={<Method m={m} />} name={<span className={`${mono} text-[12px] ${on ? "" : "line-through opacity-50"}`}>{p}</span>} note={note} right={<Switch on={on} />} />)}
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
    <Win title={<><MagicStar size={15} color="var(--soft)" variant="TwoTone" />/similar</>} meta="vector field">
      {[["Trail sneakers", "0.91"], ["Running shoes", "0.86"], ["Canvas trainers", "0.74"]].map(([n, v]) => <Row key={n} name={n} right={<span className={`${mono} text-[11px] text-(--t-violet)`}>{v}</span>} />)}
    </Win>
  );
}

function QueryStage() {
  const parts: [string, string, string][] = [["filter[status]", "eq.paid", "only paid"], ["sort", "-total", "largest first"], ["expand", "customer", "with the customer"], ["per_page", "20", "twenty a page"], ["q", "sneakers", "text search"]];
  return (
    <>
      <Win title="Any query" meta="as a signed-in user" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <div className={`${mono} border-b border-(--line) px-4 py-3 text-[11.5px] leading-[1.7] text-(--ink)`}><span className="text-(--t-ok)">GET</span> /rest/v1/orders?<span className="text-(--c-type)">filter[status]=eq.paid&amp;sort=-total&amp;expand=customer&amp;per_page=20&amp;q=sneakers</span></div>
        {parts.map(([k, v, note]) => <Row key={k} name={<span className={mono}>{k}</span>} note={note} right={<span className={`${mono} rounded-[6px] bg-(--panel-2) px-2 py-0.5 text-[11.5px] text-(--ink)`}>{v}</span>} />)}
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
    <Win title={<><Warning2 size={15} color="#f08a8a" variant="Bold" />400</>} meta="unknown field">
      <Code className="px-4 py-3">{`?filter[stauts]=eq.paid
→ "stauts" is not a field of orders`}</Code>
    </Win>
  );
}
function OpsTile() {
  return (
    <Win title="Filters">
      <div className={`${mono} flex flex-wrap gap-1.5 px-4 py-4 text-[11.5px]`}>
        {["eq", "neq", "gt", "gte", "lt", "lte", "like", "ilike", "in", "nin", "is", "isnot"].map((o) => <span key={o} className="rounded-[6px] bg-(--panel-2) px-2 py-1 text-(--ink)">{o}</span>)}
      </div>
    </Win>
  );
}

function PrivacyStage() {
  return (
    <>
      <Win title={<><Avatar s="M" hue="rgb(201 138 43/0.14)" ink="#dfb06a" />Signed in as Musa</>} meta="someone else's order" className="absolute left-0 top-0 h-[560px] w-[560px]">
        <div className={`${mono} border-b border-(--line) px-4 py-3 text-[12px] text-(--ink)`}><span className="text-(--t-ok)">GET</span> /rest/v1/orders/01JD8Z…</div>
        <Code className="px-4 py-3">{`404 Not Found
{ "error": "not_found",
  "request_id": "req_7Hq2…" }`}</Code>
        <div className="mx-4 rounded-[10px] bg-(--panel-2) px-4 py-3 text-[12px] text-(--soft)">The order exists. Musa can't read it, so the API answers as if it didn't.</div>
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
        <Code className="px-5 py-4 text-[12px] leading-[1.85]">{`import { pawabase } from "./pawabase";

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
      <Win title={<><Warning2 size={15} color="#f08a8a" variant="Bold" />Type error</>} className={`absolute right-0 top-[260px] w-[320px] ${LIFT}`}>
        <Code className="px-4 py-3 text-[11px]">{`.eq("totl", 100)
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

function BatchStage() {
  return (
    <>
      <Win title="POST /rest/v1/batch" meta="one request" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Code className="px-5 py-4 text-[12px] leading-[1.85]">{`[
  { "method": "POST",
    "table": "orders",
    "data": { "product_id": "p_204" } },

  { "method": "PATCH",
    "table": "products", "id": "p_204",
    "data": { "stock": 11 } }
]`}</Code>
      </Win>
      <Win title={<><Warning2 size={15} color="#f08a8a" variant="Bold" />The second one failed</>} className={`absolute right-0 top-[270px] w-[310px] ${LIFT}`}>
        <Row name="Order" note="not created" tag="undone" tone="dim" />
        <Row name="Stock" note="as it was" tag="unchanged" tone="dim" />
      </Win>
    </>
  );
}
function ManyTile() {
  return (
    <Win title="POST /rest/v1/products" meta="a list">
      <Row name="200 products, one request" tag="all in" tone="ok" />
    </Win>
  );
}
function TypesTile() {
  return (
    <Win title="From your tables">
      <Row name="TypeScript types" tag="ready" tone="info" /><Row name="OpenAPI" note="for every other tool" tag="ready" tone="info" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Endpoints", strong: "The endpoints are already there.", rest: "List, read, create, update and delete, for every table. Turn one off and it is simply gone.", stage: () => <EndpointsStage />, tiles: [["Off means gone.", "An operation that's off isn't served.", () => <OffTile />], ["Search by meaning.", "Tables with a vector field get /similar.", () => <SimilarTile />]] },
  { nav: "Queries", strong: "Ask for exactly the rows you want.", rest: "Filter, sort, search and turn the page, all in the address.", stage: () => <QueryStage />, tiles: [["Typos are refused.", "An unknown field is a 400, not everything.", () => <UnknownTile />], ["Filters for every shape.", "Repeat one for more fields; all must match.", () => <OpsTile />]] },
  { nav: "Privacy", strong: "What it won't tell the wrong person.", rest: "A row they can't see looks like it was never there.", stage: () => <PrivacyStage />, tiles: [["Some fields stay in.", "Write-only fields are never returned.", () => <NeverTile />], ["Counts it can stand behind.", "When it can't, total is null.", () => <CountTile />]] },
  { nav: "Clients", strong: "Clients that read like a sentence.", rest: "From TypeScript or Python. A wrong column name shows up before you run it.", stage: () => <ClientStage />, tiles: [["Helpers for the usual shapes.", "First, single, count, exists.", () => <HelpersTile />], ["Errors you can look up.", "A code, a message and a request id.", () => <ErrorTile />]] },
  { nav: "Batches", strong: "All of it, or none of it.", rest: "Send several changes together. If one fails, nothing happened.", stage: () => <BatchStage />, tiles: [["Many rows at once.", "Send a list and save a trip.", () => <ManyTile />], ["Types for free.", "Made from your tables, always current.", () => <TypesTile />]] },
];

export default function DataApiPage() {
  return (
    <Shell title="REST Data API for Every Table | Pawabase" description="A REST API for every table: filters, sorting, relations, search, pages, changes that all happen or none do, and types made from your tables.">
      <Tour name="Data API" title="The API for your tables is already written." rest="Make a table and call it. There is nothing to write in between." docs="/database/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
