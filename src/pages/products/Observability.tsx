import { Points, ProductArticle } from "@/components/product/Article";

export default function ObservabilityPage() {
  return (
    <ProductArticle
      name="Observability"
      title="Observability: Logs, Traces, Metrics and Alarms | Pawabase"
      description="Request logs, traces, metrics, alarms, an audit log and a public status page for everything your system does."
      heading="See what your backend is doing"
      lead={<p>Every request, every flow run and every change is recorded where you can read it. Set alarms so the right people hear about problems first, and give your users a status page that keeps itself up to date.</p>}
      docs="/activity/overview"
      related={["Environments", "Flows", "API security"]}
      sections={[
        {
          title: "Every request, with its whole path",
          body: (
            <p>Each request to your environment is recorded: who made it, which key, how long it took, and every step it went through, from the rules it passed to the flows and events it started. When a customer says something went wrong, search for their request, or quote the request id from an error, and you see the whole path in one place.</p>
          ),
        },
        {
          title: "Logs and metrics, side by side",
          body: (
            <>
              <p>Logs written by your flows and by Pawabase are searchable by level and category. Metrics chart what your system does over time.</p>
              <Points
                items={[
                  ["Traffic", "requests, errors and latency."],
                  ["Background work", "jobs, failed jobs and flow runs."],
                  ["Delivery", "mail sent and failed, webhook deliveries."],
                ]}
              />
            </>
          ),
        },
        {
          title: "Alarms that tell the right people",
          body: (
            <p>Put an alarm on any metric: error rate, latency, failed jobs, failed mail, failed deliveries. It checks every minute, emails the people you name when the line is crossed, can remind them while it stays bad, and tells them again when it recovers. Mute an alarm during planned work, and test it before you rely on it.</p>
          ),
        },
        {
          title: "A status page for your users",
          body: (
            <p>A public status page shows whether each part of your service is working, with components that follow what Pawabase sees, such as the gateway, sign-in, realtime and background workers. Your users check it before they write to you.</p>
          ),
        },
        {
          title: "An audit log for your team",
          body: (
            <p>Every change to definitions, keys and settings is recorded with who made it, whether a person in Studio, a deploy from code, or an AI agent with a key. When something changed that shouldn't have, the audit log says what, who and when.</p>
          ),
        },
      ]}
      questions={[
        ["Do I need a separate logging service?", "No. Requests, logs, metrics and alarms are part of every environment."],
        ["How do I find one user's failed request?", "Search Activity by the request id from the error, or filter by status and path."],
        ["Who gets alerted?", "The people you name on each alarm, by email, when it crosses its line and again when it recovers."],
      ]}
    />
  );
}
