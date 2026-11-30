import { Points, ProductArticle } from "@/components/product/Article";

export default function ApiSecurityPage() {
  return (
    <ProductArticle
      name="API security"
      title="API Security: Scoped Keys, Rate Limits and Audit Log | Pawabase"
      description="Publishable and secret keys, keys scoped to routes and addresses, expiring keys, rate limits and an audit log of who did what."
      heading="Keys that only do their job"
      lead={<p>Every call to your API carries a key. Give each one the smallest reach that works, put the same checks around every request, and keep a record of every change.</p>}
      docs="/environments/api-keys"
      related={["Access policies", "Authentication", "Observability"]}
      sections={[
        {
          title: "Two kinds of key",
          body: (
            <>
              <p>A <b>publishable key</b> goes in your app. It can only do what your rules allow a visitor or a signed-in person to do, so it's safe in a browser or a phone app.</p>
              <p>A <b>secret key</b> stays on your servers. It passes every rule, so it is the one to protect. Use it for jobs your server does on behalf of everyone, such as a nightly report or an import.</p>
            </>
          ),
        },
        {
          title: "Narrow each key to what it needs",
          body: (
            <Points
              items={[
                ["Scopes", "limit a key to parts of the API, such as data only."],
                ["Routes", "limit it to some of your custom routes."],
                ["Addresses", "allow a secret key only from your servers' addresses."],
                ["One environment", "a key for staging can't touch production."],
                ["An end date", "a key that stops working on the day you choose."],
              ]}
            />
          ),
        },
        {
          title: "The checks every request passes",
          body: (
            <>
              <p>Before a request reaches a table, it is checked at the edge of your API: the key, the website it came from when it's called from a browser, the caller's rate limit, and the addresses secret keys may come from. Whatever fails is turned away with a stable error code and the reason, and never touches your data.</p>
              <p>Rate limits apply per caller, and a single table or route can have a tighter limit of its own. A caller over the limit receives 429 with how long to wait.</p>
            </>
          ),
        },
        {
          title: "When a key leaks",
          body: (
            <p>Revoke it in Studio and it stops at once. Issue a new key for the service that needs it without touching any of the others. Because each key is narrow, a leaked key can only do what that one service could do.</p>
          ),
        },
        {
          title: "A record of who did what",
          body: (
            <p>Every change to a key, a limit or an allowed address is written to the audit log with who made it, whether a person, a server or an AI agent. When something looks wrong, the log says what changed and when, and Activity shows each request with the key that made it.</p>
          ),
        },
      ]}
      questions={[
        ["Which key goes in my app?", "The publishable key. It can only do what your rules allow visitors and signed-in people to do."],
        ["What if a secret key leaks?", "Revoke it in Studio; it stops at once. Issue a new one for the service that needs it."],
        ["Can I limit where secret keys work?", "Yes. Allow them only from your servers' addresses, for one environment, or until a date."],
      ]}
    />
  );
}
