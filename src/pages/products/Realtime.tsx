import { Points, ProductArticle } from "@/components/product/Article";

export default function RealtimePage() {
  return (
    <ProductArticle
      name="Realtime"
      title="Realtime: Live Changes, Channels and Presence | Pawabase"
      description="Live record changes and live queries, channels with rules, presence and message history over WebSockets or server-sent events, under the same access rules as your data."
      heading="One change, on everyone's screen"
      lead={<p>When a record changes through the API, everyone looking at it hears about it in the same moment, without polling and without a socket server of your own. Each person only hears about rows they're allowed to read.</p>}
      docs="/realtime/overview"
      related={["Database", "Access policies", "Flows"]}
      sections={[
        {
          title: "Two ways to keep a screen current",
          body: (
            <>
              <p>Turn on <b>Broadcast changes</b> for a table, then pick by what the screen shows.</p>
              <Points
                items={[
                  ["Record changes", "your app hears each change, one record created, updated or deleted, and applies it to its list. Best for feeds, chats, logs and counters."],
                  ["Live queries", "your app opens an ordinary list query that stays open, and receives the whole result again whenever it changes. Best for dashboards, “my open tasks” and top-ten lists."],
                ]}
              />
              <p>Both send each person only what their list and get rules allow.</p>
            </>
          ),
        },
        {
          title: "Channels and the rules that cover them",
          body: (
            <>
              <p>A channel is a name, such as <code>chat:lobby</code> or <code>order:42</code>, and it exists as soon as someone uses it. A channel rule covers every channel whose name matches its pattern, and decides who may join, who may send, whether presence and history are on, and how much is allowed.</p>
              <p>Patterns can include the caller: <code>user:{"{{ auth.user_id }}"}</code> is a private channel for each person with one rule, and nobody can join someone else's. Studio's New channel asks what the channel is for (a chat room, personal notifications, a broadcast, who's online, a durable log) and fills in the rule to match.</p>
            </>
          ),
        },
        {
          title: "Who's here, kept current",
          body: (
            <p>Presence answers “who is on this channel right now?” Each person attaches a few details when they subscribe, such as a name, an avatar or the page they're on, and everyone sees the list change as people arrive and leave. Details are sent again after every reconnect, and a person on two devices shows once.</p>
          ),
        },
        {
          title: "Latecomers get the conversation so far",
          body: (
            <p>A channel keeps its most recent messages, 50 unless its rule says otherwise. A screen that opens late loads them first and then carries on live, and a client that lost its connection catches up on what it missed. Mark a channel durable and every message is also written to the database and kept for as long as you choose, so it survives a restart.</p>
          ),
        },
        {
          title: "Connect the way your client can",
          body: (
            <>
              <p>WebSockets carry everything both ways and are what the client libraries use. Server-sent events carry messages one way, for dashboards, servers and strict proxies. A server can publish with a plain HTTP call and a secret key, and a flow can publish from any step. Studio's Protocols page also lists MQTT, HTTP streaming and long polling, marked as not yet available.</p>
              <p>Turn off <b>Apps may publish</b> and only your servers and flows can send, while apps keep listening. Studio shows active channels and connections live, and has a playground to join a channel and send messages by hand.</p>
            </>
          ),
        },
      ]}
      questions={[
        ["Do I need my own socket server?", "No. Pawabase runs the connections. Your app subscribes with the client library."],
        ["Can people see changes to rows they can't read?", "No. Every change is checked against the person's read rules before it's sent."],
        ["What if a phone loses its connection?", "When it reconnects, the channel replays what it missed from its history before live messages resume."],
      ]}
    />
  );
}
