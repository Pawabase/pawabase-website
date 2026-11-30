import { Points, ProductArticle } from "@/components/product/Article";

export default function ReleasesPage() {
  return (
    <ProductArticle
      name="Environments"
      title="Dev, Staging and Production Environments | Pawabase"
      description="Separate development, staging and production environments, reviewed promotion, short-lived previews, side-by-side API versions and code deploys with history."
      heading="Change production without crossing your fingers"
      lead={<p>Build in development, try it in staging, then promote what you've checked. Every environment is fully separate, every change is reviewed before it moves, and every deploy can be undone.</p>}
      docs="/environments/overview"
      related={["Observability", "Data API", "Database"]}
      sections={[
        {
          title: "Environments that don't share anything by accident",
          body: (
            <p>A project has as many environments as you need: development, staging, production and more. Each has its own tables, data, users, keys, files and settings. A user in production doesn't exist in development, and a key for staging can't touch production, so testing never leaks into what real people use.</p>
          ),
        },
        {
          title: "Promote what you've checked",
          body: (
            <>
              <p>When something works in staging, Pawabase compares the two environments and shows every difference: table by table, rule by rule, flow by flow. Pick the changes you want, read what each one will do in production, and move them across.</p>
              <p>Promotion moves definitions (tables, rules, flows and settings), never the rows in your tables. Data stays where it belongs.</p>
            </>
          ),
        },
        {
          title: "The next API, beside the current one",
          body: (
            <p>When a change would break apps already in people's hands, release it as a new API version instead. <code>/rest/v2</code> is served next to <code>/rest/v1</code> over the same tables, older apps keep calling the version they know, and you retire the old one when nothing uses it any more.</p>
          ),
        },
        {
          title: "The whole environment as code",
          body: (
            <>
              <p>Every environment can also be written as .pwa files: tables, rules, flows, routes, schedules and settings. Keep them in git, review changes in pull requests, and deploy from your terminal or a pipeline with the pawabase command.</p>
              <Points
                items={[
                  ["Plan", "see exactly what a deploy would change before it runs."],
                  ["Deploy", "apply it, with a confirmation for anything destructive."],
                  ["History", "every deploy and promotion, with what it changed."],
                  ["Roll back", "put an environment back to an earlier deploy."],
                ]}
              />
            </>
          ),
        },
        {
          title: "Previews",
          body: (
            <p>Need somewhere to try a change without disturbing anyone? Create a short-lived preview environment, try it, and throw it away when you're done.</p>
          ),
        },
      ]}
      questions={[
        ["Does promoting copy my data?", "No. Promotion moves definitions (tables, rules, flows, settings), never the rows in your tables."],
        ["How do I avoid breaking old apps?", "Publish the change as a new API version; older apps keep calling the one they know."],
        ["Can I deploy from CI?", "Yes. Write the environment as .pwa files and deploy them with the pawabase command after reviewing the plan."],
      ]}
    />
  );
}
