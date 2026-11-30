import { Points, ProductArticle } from "@/components/product/Article";

export default function DatabasePage() {
  return (
    <ProductArticle
      name="Database"
      title="Postgres Database with an Instant API | Pawabase"
      description="Postgres tables that come with a REST API, access rules, live updates and safe schema changes from the moment you define them."
      heading="A Postgres table that is already an API"
      lead={<p>Define a table in Studio or in a .pwa file, and Pawabase creates it in Postgres, serves it over REST, checks every write against its columns and applies your access rules to every row.</p>}
      docs="/database/overview"
      related={["Data API", "Access policies", "Realtime"]}
      sections={[
        {
          title: "The table is the backend",
          body: (
            <>
              <p>On a typical stack, adding an <code>orders</code> table means writing a migration, a model, a set of endpoints, request validation, a permission check on each endpoint, a way to page through results, and some screen where the team can fix a wrong row. Each layer can disagree with the others, and the permission check is the one that gets forgotten.</p>
              <p>In Pawabase those layers are properties of the table. The columns say what a valid row looks like. The operations say which of list, get, create, update and delete are served, and the rule on each says who may use it. The rules run inside the database query, so a list only ever contains rows the caller may read, and its count is right.</p>
            </>
          ),
        },
        {
          title: "Columns that check themselves",
          body: (
            <>
              <p>Each column has a type: short and long text, integers and decimals, yes or no, dates and times, ULIDs and UUIDs, email addresses and URLs, JSON, lists, nested objects, shared shapes, and vectors for search by meaning.</p>
              <p>On top of the type a column can be required, unique, limited in length or range, held to a pattern, or held to a list of allowed values. A write that doesn't fit is refused with 422, one entry per field, each naming the field, so your form can put the message beside the right input. Read-only columns are returned and never accepted; write-only columns, such as a PIN, are accepted and never returned.</p>
            </>
          ),
        },
        {
          title: "Records that belong to someone",
          body: (
            <>
              <p>Set an owner field on a table and it is filled with the signed-in person's id when they create a record, so nobody can create a record for someone else. One rule, “owns the record”, then keeps every customer to their own orders on every list, read, update and delete.</p>
              <p>Every record gets an id (a ULID by default, which sorts by creation time) and keeps <code>created_at</code> and <code>updated_at</code> for you.</p>
            </>
          ),
        },
        {
          title: "Change the shape without losing data",
          body: (
            <>
              <p>When you change a table's definition, Pawabase compares it with the real table and shows a plan: the statements it would run, with risky ones marked <b>Needs review</b>. Adding a column or an index is safe. Changing a type or removing a column is not, so the old values are kept beside the column until you purge them.</p>
              <p>Apply the plan and a migration is recorded with its SQL, who applied it and when. If the change was a mistake, roll it back and the data comes back with it. If someone changes a table with SQL directly, Studio says so, and you either accept the table as it now is or put it back.</p>
            </>
          ),
        },
        {
          title: "Everything around the table",
          body: (
            <Points
              items={[
                ["Relations", "belongs_to and has_many links, returned together with ?expand=."],
                ["Indexes", "on one column with a switch, on several at once, unique, or partial."],
                ["Full-text search", "name a table's search fields and ?q= searches them."],
                ["Search by meaning", "vector fields, filled in on every save by your embedding model."],
                ["Table editor and SQL editor", "browse and fix rows in Studio, or run SQL when you need it."],
                ["Import and export", "CSV or JSON in, as new rows or as an upsert; CSV or JSON out."],
                ["TypeScript types", "generated from your tables, so a misspelt column is a compile error."],
                ["Events and caching", "every write raises an event for flows and webhooks, and clears cached answers."],
              ]}
            />
          ),
        },
        {
          title: "Your Postgres, if you prefer",
          body: (
            <p>Projects on Pawabase Cloud use a database we run. A project can instead use a Postgres you run yourself, on your own server or cloud account. You never hand over its address or password: a small program, pawabase-connector, runs next to it and connects out to Pawabase over one encrypted connection, so you open no port. The API, rules, flows and Studio then work exactly as they do on ours. Bringing your own database is in beta.</p>
          ),
        },
      ]}
      questions={[
        ["Is it real Postgres?", "Yes. Each table is an ordinary Postgres table you can query with SQL and reach with your own tools."],
        ["What happens when I remove a column?", "The API stops serving it at once, but its values are kept aside until you purge them, so the change can be rolled back with the data."],
        ["Can I serve a table I already have?", "Yes. Point a table definition at the existing table, including one with integer keys, and it gets an API and a Studio editor without moving the data."],
      ]}
    />
  );
}
