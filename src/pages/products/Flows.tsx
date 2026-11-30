import { Points, ProductArticle } from "@/components/product/Article";

export default function FlowsPage() {
  return (
    <ProductArticle
      name="Flows"
      title="Visual Workflow Automation with AI Steps | Pawabase"
      description="Build app logic and API endpoints as workflows with many kinds of triggers, branches, loops, retries, AI and agent steps, and a full history of every run."
      heading="The logic behind your app, where you can see it"
      lead={<p>A flow is what happens when a route is called, a payment arrives, a record changes or the clock strikes. Build it from blocks on a canvas, or write the same blocks as code, and read every run step by step.</p>}
      docs="/automation/overview"
      related={["Queues", "Webhooks", "Mail"]}
      sections={[
        {
          title: "What a flow is for",
          body: (
            <>
              <p>Tables, rules and storage cover most of a backend. What's left is the logic that's yours: charge a card and mark the order paid, send a welcome email and add the person to a list, check stock before accepting an order, answer a custom route with exactly the shape your app needs.</p>
              <p>Usually that logic lives in functions or a server you have to deploy, secure and watch. A flow runs on Pawabase's own engine with the rights you give it. There's no server to deploy and no function to package, and a flow can only do what its blocks do.</p>
            </>
          ),
        },
        {
          title: "What starts a flow",
          body: (
            <Points
              items={[
                ["A request", "a custom route you define, such as POST /checkout, answered by the flow."],
                ["An event", "a record created or changed, a user signed up, or an event of your own."],
                ["A schedule", "a cron expression or an interval, in your time zone."],
                ["A webhook", "a call from another service, verified before the flow runs."],
                ["By hand", "from Studio, from the API, or from another flow."],
              ]}
            />
          ),
        },
        {
          title: "What a flow can do",
          body: (
            <>
              <p>Blocks cover the work apps actually do: read, create and change records, run read-only SQL and transactions, call other services over HTTP, send mail from a template, read and write files and create signed links, publish to realtime channels, use a cache, ask an AI model or run an agent, and start another flow now or in the background.</p>
              <p>Branches and loops (if, switch, for each, while) shape the path, and every block can retry, time out, and handle its own error where you choose. Secrets are used by blocks without ever being written into the run history.</p>
            </>
          ),
        },
        {
          title: "Canvas or code, kept in step",
          body: (
            <p>The same flow is a canvas in Studio and a few lines in a .pwa file. Build it visually, or write it in your editor, review it in a pull request and deploy it with the pawabase command. Both are the same definition, so whoever picks it up next can use whichever they prefer.</p>
          ),
        },
        {
          title: "Every run, step by step",
          body: (
            <p>Each run is recorded with what each block received and what it returned. When something goes wrong you don't search logs: you open the run and see the step that failed and why. Try a flow with sample input before it goes live, and run a failed one again once you've fixed the cause.</p>
          ),
        },
      ]}
      questions={[
        ["Do I need to deploy anything?", "No. Flows run on Pawabase. Save one in Studio, or deploy a .pwa file, and it's live."],
        ["Can a flow answer an API request?", "Yes. Give it a route, such as POST /checkout, and its last step returns the response with the status you choose."],
        ["Can flows use AI?", "Yes. A step can ask one of your models or run one of your agents, and its answer feeds the next step."],
      ]}
    />
  );
}
