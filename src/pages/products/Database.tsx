import { ArrowRotateLeft, Data, Hierarchy, Lock1, MagicStar, SearchNormal1, TickCircle, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, Code, LIFT, Row, Switch, Tag, Tour, Win, mono, type Chapter, type Tone } from "@/components/products/Tour";

/* Database: five chapters, each a stage and two tiles, in the home page's Platform layout. Data in the pictures is example data. */

const ORDERS: [string, string, string, string, Tone][] = [
  ["01JD8Z…", "Ada Obi", "₦61,000", "paid", "ok"], ["01JD8Y…", "Musa Ali", "₦3,750", "pending", "wait"], ["01JD8X…", "Ife Ade", "₦12,900", "paid", "ok"],
  ["01JD8W…", "Bola Sule", "₦5,400", "refunded", "dim"], ["01JD8V…", "Kemi Lawal", "₦18,100", "paid", "ok"], ["01JD8U…", "Tunde Bello", "₦9,250", "pending", "wait"],
  ["01JD8T…", "Chi Eze", "₦2,300", "paid", "ok"], ["01JD8S…", "Zainab Umar", "₦44,000", "paid", "ok"],
];

function TableStage() {
  return (
    <>
      <Win title={<><Data size={15} color="var(--soft)" variant="TwoTone" />orders</>} meta="1,284 rows" className="absolute left-0 top-0 h-[560px] w-[620px]">
        <div className={`${mono} grid grid-cols-[1.1fr_1.3fr_1fr_0.9fr] border-b border-(--line) bg-(--panel-2) px-4 py-2 text-[11px] text-(--faint)`}><span>id</span><span>customer</span><span>total</span><span>status</span></div>
        {ORDERS.map(([id, c, t, s, tone]) => (
          <div key={id} className="grid grid-cols-[1.1fr_1.3fr_1fr_0.9fr] items-center border-b border-(--line) px-4 py-[11px] text-[12px]">
            <span className={`${mono} text-[11px] text-(--faint)`}>{id}</span><span className="text-(--ink)">{c}</span><span className={`${mono} text-[11.5px] text-(--ink)`}>{t}</span><span><Tag tone={tone}>{s}</Tag></span>
          </div>
        ))}
      </Win>
      <Win title="Operations" meta="orders" className={`absolute right-0 top-[150px] w-[300px] ${LIFT}`}>
        {([["list", "anyone", true], ["get", "owns the record", true], ["create", "is signed in", true], ["update", "staff", true], ["delete", "", false]] as const).map(([op, rule, on]) => (
          <Row key={op} name={<span className={mono}>{op}</span>} note={on ? rule : "not served"} right={<Switch on={on} />} />
        ))}
      </Win>
    </>
  );
}
function IdTile() {
  return (
    <Win title="New record" meta="filled for you">
      <Code className="px-4 py-3">{`{
  "id": "01JD8Z4M7Q…",      `}<span className="text-(--faint)">ULID, sorts by time</span>{`
  "created_at": "2026-12-18T09:12Z",
  "updated_at": "2026-12-18T09:12Z"
}`}</Code>
    </Win>
  );
}
function ExistingTile() {
  return (
    <Win title="Serve an existing table" meta="legacy.customers">
      <Row name="Integer keys" note="id serial, kept as it is" tag="kept" tone="ok" />
      <Row name="REST API" note="/rest/v1/customers" tag="served" tone="info" />
      <Row name="Table editor" note="in Studio, no data moved" tag="ready" tone="ok" />
    </Win>
  );
}

function ValidateStage() {
  const cols: [string, string, string][] = [
    ["customer", "Short text", "required"], ["email", "Email", "unique"], ["total", "Decimal", "≥ 0"], ["status", "One of", "paid · pending · refunded"],
    ["pin", "Short text", "write-only"], ["address", "Object", "street, city"], ["tags", "List", "max 10"], ["embedding", "Vector", "1536"],
  ];
  return (
    <>
      <Win title="Columns" meta="orders" className="absolute left-0 top-0 h-[560px] w-[560px]">
        {cols.map(([c, t, rule]) => <Row key={c} name={<span className={mono}>{c}</span>} note={t} right={<span className="text-[11.5px] text-(--soft)">{rule}</span>} />)}
      </Win>
      <Win title={<><Warning2 size={15} color="#f08a8a" variant="Bold" />422 · Invalid input</>} className={`absolute right-0 top-[110px] w-[330px] ${LIFT}`}>
        <Code className="bg-(--panel-2) px-4 py-3">{`POST /rest/v1/orders
{ "email": "ada@", "total": -200 }`}</Code>
        <Row name={<span className={mono}>email</span>} note="must be a valid email address" tag="email" tone="stop" />
        <Row name={<span className={mono}>total</span>} note="must be 0 or more" tag="min" tone="stop" />
        <Row name={<span className={mono}>customer</span>} note="is required" tag="required" tone="stop" />
      </Win>
    </>
  );
}
function FieldTile() {
  return (
    <Win title="Field access">
      <Row name={<span className={mono}>pin</span>} note="accepted on write, never returned" tag="write-only" tone="violet" />
      <Row name={<span className={mono}>total_paid</span>} note="returned, never accepted" tag="read-only" tone="info" />
      <Row name={<span className={mono}>embedding</span>} note="returned only when asked for" tag="on request" tone="dim" />
    </Win>
  );
}
function ShapeTile() {
  return (
    <Win title="Shared shape" meta="address">
      <Code className="px-4 py-3">{`address {
  street  text   required
  city    text   required
  zip     text   pattern ^\\d{6}$
}`}</Code>
    </Win>
  );
}

function OwnerStage() {
  const view = (who: string, c: string, ink: string, rows: string[], cls: string) => (
    <Win title={<><Avatar s={who[0]} hue={c} ink={ink} />Signed in as {who}</>} meta="GET /rest/v1/orders" className={cls}>
      {rows.map((r) => <Row key={r} name={r} note="owner_id = you" tag="yours" tone="ok" />)}
      <div className="px-4 py-3 text-[11.5px] text-(--faint)">total: {rows.length}</div>
    </Win>
  );
  return (
    <>
      {view("Ada", "rgb(143 178 255/0.12)", "#8fb2ff", ["Order 1011 · ₦61,000", "Order 1004 · ₦2,300", "Order 0998 · ₦7,800", "Order 0990 · ₦14,000"], "absolute left-0 top-0 h-[560px] w-[440px]")}
      {view("Musa", "rgb(201 138 43/0.14)", "#dfb06a", ["Order 1010 · ₦3,750"], `absolute right-0 top-[170px] w-[340px] ${LIFT}`)}
    </>
  );
}
function OwnerFillTile() {
  return (
    <Win title="Create" meta="as Ada">
      <Code className="px-4 py-3">{`POST /rest/v1/orders
{ "total": 2300 }

→ 201 { "owner_id": "usr_ada…" }`}</Code>
    </Win>
  );
}
function OneRuleTile() {
  return (
    <Win title="Rules" meta="orders">
      {["list", "get", "update", "delete"].map((op) => <Row key={op} name={<span className={mono}>{op}</span>} right={<span className="text-[11.5px] text-(--t-info)">owns the record</span>} />)}
    </Win>
  );
}

function PlanStage() {
  return (
    <>
      <Win title="Apply changes" meta="orders · 3 statements" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row name={<span className={mono}>ADD COLUMN note text</span>} note="New column, no data touched" tag="safe" tone="ok" />
        <Row name={<span className={mono}>CREATE INDEX orders_status</span>} note="Faster filters and sorts on status" tag="safe" tone="ok" />
        <Row name={<span className={mono}>DROP COLUMN coupon</span>} note="Values are kept aside until you purge them" tag="needs review" tone="wait" />
        <Code className="m-4 rounded-[10px] bg-(--panel-2) px-4 py-3 text-[11px]">{`ALTER TABLE orders ADD COLUMN note text;
CREATE INDEX orders_status ON orders (status);
-- coupon: served no more,
-- values kept until you purge them`}</Code>
        <div className="flex gap-2 px-4"><Btn dark>Apply</Btn><Btn>Cancel</Btn></div>
      </Win>
      <Win title="Migrations" meta="history" className={`absolute right-0 top-[200px] w-[290px] ${LIFT}`}>
        <Row lead={<TickCircle size={16} color="#6cc392" variant="Bold" />} name="add note, index" note="Ada · today 14:02" />
        <Row lead={<TickCircle size={16} color="#6cc392" variant="Bold" />} name="create orders" note="Tunde · Dec 2" />
      </Win>
    </>
  );
}
function RollbackTile() {
  return (
    <Win title="Roll back" meta="add note, index">
      <Row lead={<ArrowRotateLeft size={16} color="#8fb2ff" />} name="coupon restored" note="1,284 values came back" tag="done" tone="ok" />
      <Row lead={<ArrowRotateLeft size={16} color="#8fb2ff" />} name="note removed" note="nothing else touched" tag="done" tone="ok" />
    </Win>
  );
}
function DriftTile() {
  return (
    <Win title={<><Warning2 size={15} color="var(--soft)" variant="Bold" />Changed outside Studio</>}>
      <Row name="orders.discount" note="added with SQL directly" tag="drift" tone="wait" />
      <div className="flex gap-2 px-4 py-3"><Btn dark>Accept as it is</Btn><Btn>Put it back</Btn></div>
    </Win>
  );
}

function AroundStage() {
  return (
    <>
      <Win title={<><Hierarchy size={15} color="var(--soft)" variant="TwoTone" />API Explorer</>} meta="as Ada" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <div className={`${mono} border-b border-(--line) px-4 py-3 text-[12px] text-(--ink)`}><span className="text-(--t-ok)">GET</span> /rest/v1/orders?<span className="text-(--t-info)">expand=customer</span>&amp;<span className="text-(--t-info)">q=sneakers</span></div>
        <Code className="px-4 py-3">{`{ "data": [{
    "id": "01JD8Z…",
    "total": 61000,
    "customer": {
      "name": "Ada Obi",
      "email": "ada@acme.io"
    }
  }],
  "page": 1, "per_page": 50, "total": 1 }`}</Code>
      </Win>
      <Win title={<><MagicStar size={15} color="var(--soft)" variant="TwoTone" />Similar</>} meta="by meaning" className={`absolute right-0 top-[150px] w-[290px] ${LIFT}`}>
        {[["Running shoes", 0.91], ["Trail sneakers", 0.86], ["Canvas trainers", 0.74]].map(([n, v]) => (
          <Row key={n as string} name={n as string} right={<span className={`${mono} text-[11px] text-(--t-violet)`}>{(v as number).toFixed(2)}</span>} />
        ))}
      </Win>
    </>
  );
}
function IndexTile() {
  return (
    <Win title="Indexes" meta="orders">
      <Row name={<span className={mono}>status</span>} note="one column" right={<Switch on />} />
      <Row name={<span className={mono}>customer_id, created_at</span>} note="several at once" right={<Switch on />} />
      <Row name={<span className={mono}>email</span>} note="unique" right={<Switch on={false} />} />
    </Win>
  );
}
function SearchTile() {
  return (
    <Win title={<><SearchNormal1 size={15} color="var(--soft)" />Search fields</>} meta="?q=">
      <Row name="title, description" note="searched by ?q=" tag="on" tone="info" />
      <Row lead={<Lock1 size={15} color="var(--faint)" />} name="Results follow the list rule" note="nobody sees rows they can't read" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Tables", strong: "Make a table, and that's your API.", rest: "It can be read, filtered, searched and written straight away. There are no endpoints to write and nothing to keep in step.", stage: () => <TableStage />, tiles: [["Every record has an id.", "A ULID by default, with created and updated times kept for you.", () => <IdTile />], ["Serve what you already have.", "Point a definition at an existing table, integer keys and all.", () => <ExistingTile />]] },
  { nav: "Validation", strong: "Columns that check themselves.", rest: "If something doesn't fit, you get one message per field, ready to sit beside the right input.", stage: () => <ValidateStage />, tiles: [["Fields that only go one way.", "Write-only for secrets, read-only for totals.", () => <FieldTile />], ["Shapes you reuse.", "Nested objects and shared shapes, checked like columns.", () => <ShapeTile />]] },
  { nav: "Ownership", strong: "One table, everyone sees their own.", rest: "Say who owns a row, and one rule keeps Ada's orders with Ada.", stage: () => <OwnerStage />, tiles: [["Filled in for you.", "Nobody can create a record for someone else.", () => <OwnerFillTile />], ["One rule, every operation.", "The rule becomes a filter in the query, so pages come back full.", () => <OneRuleTile />]] },
  { nav: "Schema changes", strong: "Change the shape without losing data.", rest: "See the plan first, with the risky parts marked. Every change is kept, so there is a way back.", stage: () => <PlanStage />, tiles: [["Undo brings the data back.", "Roll a migration back and removed values return.", () => <RollbackTile />], ["Changes made elsewhere show up.", "Accept the table as it is, or put it back.", () => <DriftTile />]] },
  { nav: "Around the table", strong: "Everything a table needs.", rest: "Relations, indexes, and search by word or by meaning. SQL is there when you want it.", stage: () => <AroundStage />, tiles: [["Indexes with a switch.", "On one column, on several, unique or partial.", () => <IndexTile />], ["Search that follows your rules.", "Name the fields; ?q= searches them.", () => <SearchTile />]] },
];

export default function DatabasePage() {
  return (
    <Shell title="Postgres Database with an Instant API | Pawabase" description="Postgres tables that come with a REST API, access rules, live updates and safe schema changes from the moment you define them.">
      <Tour name="Database" title="A database with its API attached." rest="Underneath it is plain Postgres, and your data is always yours to take." docs="/database/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
