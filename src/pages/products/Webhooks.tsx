import { Points, ProductArticle } from "@/components/product/Article";

export default function WebhooksPage() {
  return (
    <ProductArticle
      name="Webhooks"
      title="Webhooks: Inbound Triggers, Signed Outbound Events | Pawabase"
      description="Inbound webhooks that start flows, and signed, retried outbound events with a history of every delivery."
      heading="Talk to other services, both ways"
      lead={<p>Tell other services what happened in your app, and let them tell you. Every delivery is signed, retried when the other side is down, and logged in both directions.</p>}
      docs="/automation/webhooks"
      related={["Flows", "Queues", "Observability"]}
      sections={[
        {
          title: "Out: tell other services what happened",
          body: (
            <>
              <p>An order was paid, a user signed up, a record changed. Pick the events, by exact name or by a pattern such as <code>order.*</code>, give the address, and Pawabase delivers each one.</p>
              <p>Every delivery carries a signature so the receiver can check it came from you, and if the receiver is down it is tried again with a growing wait, up to the number of attempts you choose.</p>
            </>
          ),
        },
        {
          title: "In: let other services tell you",
          body: (
            <>
              <p>An incoming hook is an address a payment provider, a code host or a form tool can call. Each hook checks the caller's signature before anything runs, then starts a flow or raises an event that several flows can react to.</p>
              <Points
                items={[
                  ["HMAC signatures", "SHA-256 or SHA-512, as most providers send them."],
                  ["Timestamped signatures", "to refuse old requests replayed later."],
                  ["A shared token", "for services that can only send a secret header."],
                ]}
              />
            </>
          ),
        },
        {
          title: "Every delivery on the record",
          body: (
            <p>Each attempt, in either direction, is logged with its status and the response that came back. See exactly what was sent and what the other side said, and send a delivery again once the receiver is fixed. Set an alarm on failed deliveries to hear about a broken integration early.</p>
          ),
        },
      ]}
      questions={[
        ["How does the receiver know a webhook came from me?", "Every outgoing delivery is signed. The receiver checks the signature with the secret you share with it."],
        ["What if the receiver is down?", "Pawabase retries with a growing wait, up to the number of attempts you set, and logs every attempt."],
        ["Can a payment provider start a flow?", "Yes. Give it an incoming hook's address; the hook checks its signature and starts the flow."],
      ]}
    />
  );
}
