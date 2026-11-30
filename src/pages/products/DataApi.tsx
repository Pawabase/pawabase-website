import { Points, ProductArticle } from "@/components/product/Article";

export default function DataApiPage() {
  return (
    <ProductArticle
      name="Data API"
      title="REST Data API for Every Table | Pawabase"
      description="A REST API for every table: filters, sorting, relations, search, pages, typed clients for TypeScript and Python, and versions served side by side."
      heading="The API for your tables is already written"
      lead={<p>Every table is served at <code>/rest/v1/&lt;table&gt;</code> from the moment it exists, with filters, sorting, relations, search and pages in the address, and your access rules applied to every call.</p>}
      docs="/database/rest-api"
      related={["Database", "Access policies", "API security"]}
      sections={[
        {
          title: "Five endpoints per table",
          body: (
            <>
              <p>A table named <code>orders</code> gets a list, a read by id, a create, an update that changes only the fields you send, and a delete. Each operation can be switched off, and an operation that's off isn't served at all, so a table can be readable by everyone and writable by no one, or accept new records without ever listing them. Each operation that is on has its own rule.</p>
              <p>Tables with a vector field get one more endpoint, <code>/similar</code>, which finds records by meaning and follows the table's list rule.</p>
            </>
          ),
        },
        {
          title: "Ask for exactly the rows you want",
          body: (
            <>
              <p>A request for paid orders, largest first, with each order's customer, twenty to a page, is one address:</p>
              <p><code>/rest/v1/orders?filter[status]=eq.paid&amp;sort=-total&amp;expand=customer&amp;per_page=20</code></p>
              <p>Filters cover equals and not equals, greater and less than, patterns with or without case, lists of values, and null, true or false. Repeat a filter for more fields and all must match. Sort by several fields, choose which fields come back, search the table's text, and page through results. The answer holds the page of records, the page you're on, and how many match in all.</p>
              <p>Asking about a field the table doesn't have is refused with 400 and the field's name, rather than quietly returning everything.</p>
            </>
          ),
        },
        {
          title: "What the API won't tell the wrong person",
          body: (
            <Points
              items={[
                ["A hidden record looks missing", "reading a record the caller may not see answers 404, so the API never confirms it exists."],
                ["Related records keep their own rules", "with expand=customer, the customer is read under the customers table's rules, and comes back null if the caller may not see it."],
                ["Some fields never leave", "write-only fields are never returned, and vectors only when you ask for them by name."],
                ["A count it can't stand behind is null", "when a rule filters rows after they're read, total is null instead of a wrong number."],
              ]}
            />
          ),
        },
        {
          title: "Clients that read like a sentence",
          body: (
            <>
              <p>The TypeScript and Python clients build the same requests for you: <code>from("orders").eq("status", "paid").order("total", "desc").expand("customer")</code>. Types generated from your tables make a wrong column a compile error. Helpers such as <code>first()</code>, <code>single()</code>, <code>count()</code> and <code>exists()</code> cover the common shapes, and a walk pages through every match for you.</p>
              <p>Every refusal has a stable error code, a message for people and a request id you can look up in Activity. In Studio, the API Explorer lets you send any request as a real user of your app and copy it as cURL, which is the quickest way to check a rule behaves.</p>
            </>
          ),
        },
        {
          title: "The next API, beside the one people have",
          body: (
            <p>An app in an app store can't be updated the moment your schema changes. When a change would break it, release a new version: <code>/rest/v2</code> is served next to <code>/rest/v1</code>, over the same tables and the same data. A version may add tables, columns and indexes, but it can't rename, retype or remove anything a live version still uses. When nothing calls an old version any more, retire it.</p>
          ),
        },
      ]}
      questions={[
        ["Do I have to write any endpoints?", "No. Every table is served as soon as it exists. Write a custom route with a flow only for logic a table can't express."],
        ["Is it safe to call from the browser?", "Yes, with the publishable key. It can only do what the rules on each table allow visitors and signed-in people to do. Secret keys stay on your servers."],
        ["What happens when I change a table?", "Its API changes with it. For changes that would break apps in use, publish a new API version beside the old one."],
      ]}
    />
  );
}
