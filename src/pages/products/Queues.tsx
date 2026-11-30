import { Points, ProductArticle } from "@/components/product/Article";

export default function QueuesPage() {
  return (
    <ProductArticle
      name="Queues"
      title="Background Jobs and Queues with Retries | Pawabase"
      description="Background jobs with durable retries and schedules, plus failed jobs you can see, inspect and run again."
      heading="Work that happens after the request"
      lead={<p>Some work shouldn't make people wait: sending mail, calling a slow service, building a report. Hand it to a background job, answer at once, and let Pawabase run it, retry it and keep it if it fails.</p>}
      docs="/automation/jobs"
      related={["Flows", "Webhooks", "Observability"]}
      sections={[
        {
          title: "Background jobs",
          body: (
            <p>Any flow can start another flow as a background job, now or after a delay, with one step. The job runs on its own and the request that started it answers straight away. There is no queue to set up and no worker to deploy: Pawabase runs the workers.</p>
          ),
        },
        {
          title: "Retries that give a service room",
          body: (
            <p>When a job fails it is tried again, waiting a little longer after each failure, so a struggling service gets room to recover instead of being hammered. Retries survive restarts, and every attempt is in the run history with its error.</p>
          ),
        },
        {
          title: "Nothing fails quietly",
          body: (
            <p>A job that runs out of attempts isn't lost. It waits in the failed list with the reason it failed. Read the error, fix the cause, then run it again: one job, or every job that failed for the same reason. You can also set an alarm on failed jobs, so someone hears about it before a customer does.</p>
          ),
        },
        {
          title: "Schedules",
          body: (
            <>
              <p>Schedules start work on their own: every night at 01:00 in your time zone, every five minutes, the first of the month.</p>
              <Points
                items={[
                  ["Cron or an interval", "each schedule reads its cron expression in the time zone you give it."],
                  ["No overlap", "skip a run while the previous one is still working."],
                  ["Catch up", "run once for a time that was missed while nothing was running."],
                  ["Run now", "start a scheduled flow by hand from Studio to try it."],
                ]}
              />
            </>
          ),
        },
      ]}
      questions={[
        ["What happens when a job fails?", "It's retried with a growing wait. If it keeps failing it waits in the failed list with its error, ready to run again."],
        ["Can a schedule use my time zone?", "Yes. Each schedule reads its cron expression in the time zone you give it."],
        ["How do I start a job?", "From any flow, with one step that runs another flow in the background, now or after a delay."],
      ]}
    />
  );
}
