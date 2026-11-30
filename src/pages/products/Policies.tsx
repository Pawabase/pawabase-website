import { Points, ProductArticle } from "@/components/product/Article";

export default function PoliciesPage() {
  return (
    <ProductArticle
      name="Access policies"
      title="Access Policies for Tables, Files, Flows and Routes | Pawabase"
      description="Write an access rule once and reuse it across tables, files, channels, flows and routes, enforced in the database so it can't be skipped."
      heading="Write who may do what, once"
      lead={<p>An access rule answers one question about one request: may this caller do this, here, now? Write it once, give it a name, and use it on every table, bucket, channel and route that needs it.</p>}
      docs="/policies/overview"
      related={["Authentication", "Database", "API security"]}
      sections={[
        {
          title: "Rules that read like sentences",
          body: (
            <>
              <p>“The caller is signed in, and the record's owner is the caller.” That is a whole rule. You build it in Studio by clicking conditions together, or write it in code as <code>owner("owner_id")</code>, and most of the time you just pick “Record owner” from a menu.</p>
              <p>Conditions read facts about the caller (their id, roles, permissions, organization, whether they completed a second step), the record, the data being submitted, and the request. Groups combine them: all of these, any of these, none of these.</p>
            </>
          ),
        },
        {
          title: "Checked on the server, for every request",
          body: (
            <p>Rules run in Pawabase, not in your app, so they hold whatever app, script or key made the request. Nothing in a browser can skip them. A record the caller may not read answers 404 when asked for directly, so its existence isn't revealed.</p>
          ),
        },
        {
          title: "A list is decided before any rows are read",
          body: (
            <>
              <p>For a single record, Pawabase has the record in hand and checks the whole rule. A list is different: there may be thousands of candidate rows. So Pawabase first decides everything that doesn't depend on a record, such as whether the caller is signed in or has the role, and refuses or allows at once if that settles it.</p>
              <p>What remains becomes a filter in the database query. “The owner is the caller” turns into <code>WHERE owner_id = 'caller'</code>, so each person receives only their rows, pages come back full, and the total is exact. Anything that can't become a filter is checked row by row afterwards, and the docs explain how to keep rules in the fast form.</p>
            </>
          ),
        },
        {
          title: "Name it once, use it everywhere",
          body: (
            <>
              <p>Save a rule under a name such as <code>team_member</code> or <code>staff_with_2fa</code> and refer to it from any table, bucket, channel or route. A table that says <code>team_member</code> explains itself, and changing who counts as a team member is one edit that every place using it follows at once.</p>
              <Points
                items={[
                  ["Tables", "a rule for each of list, get, create, update and delete."],
                  ["Storage", "rules for reading, uploading, listing, replacing and deleting files."],
                  ["Realtime", "who may join a channel and who may send on it."],
                  ["Routes and events", "who may call a custom route, and which events a subscription receives."],
                ]}
              />
            </>
          ),
        },
        {
          title: "Ready-made checks for the common cases",
          body: (
            <Points
              items={[
                ["Is signed in", "or must be anonymous."],
                ["Has role, has permission", "with permission patterns, so a role holding posts:* covers every posts permission."],
                ["Owns the record", "the owner column equals the caller."],
                ["Signed in with 2FA", "for refunds, exports and other sensitive actions."],
                ["Uses a secret key, key has scope", "for calls from your own servers."],
                ["Organization checks", "keep each customer's people to their own organization's rows."],
              ]}
            />
          ),
        },
        {
          title: "Test it before it matters",
          body: (
            <p>Rules protect your data, so test them like code: act as different people and try what should and shouldn't work. Studio's API Explorer sends real requests as a test user of your app, and Activity shows which rule decided each request. When a request is refused, the error names the rule that refused it and carries a request id you can look up.</p>
          ),
        },
      ]}
      questions={[
        ["Do I write SQL?", "No. Rules are conditions such as owner(\"author_id\") or role(\"staff\"), built in Studio or written in code. Pawabase turns them into filters for you."],
        ["What does a caller see when a rule says no?", "A row they can't read is left out of lists and answers 404 when asked for directly."],
        ["What happens when I change a named rule?", "Every table, bucket, channel and route that uses it follows at once. Test the new version on one low-risk table first."],
      ]}
    />
  );
}
