/** The home page's questions and answers: search engines get them as FAQ structured data. */
export const QUESTIONS: { q: string; a: string }[] = [
  {
    q: "What is Pawabase?",
    a: "An open source backend you don't have to build. Sign-in, a Postgres database with its API, files, live updates, email and your own code, in one program.",
  },
  {
    q: "Is Pawabase really free?",
    a: "Yes. It is open source under the MIT license, and every feature is in the version you run on your own server.",
  },
  {
    q: "How do I run it myself?",
    a: "You need Docker. Clone the repository, run setup.sh, and start it with docker compose. Studio, the dashboard, comes with it.",
  },
  {
    q: "Is there a hosted version?",
    a: "Yes. Pawabase Cloud runs Pawabase for you, on a server of its own for every project.",
  },
  {
    q: "How do policies work?",
    a: "Say who may do what once. The API, files and live updates all follow it, and the server checks every request.",
  },
  {
    q: "Can I write my own code?",
    a: "Yes. Functions are TypeScript that runs beside your data when someone calls, when something happens or on a schedule. Slow work goes to a queue.",
  },
  {
    q: "What can connect to it?",
    a: "Anything that speaks HTTP. There is a JavaScript client, @pawabase/client, and a REST API for everything else.",
  },
  {
    q: "Is my data locked in?",
    a: "No. It is in plain Postgres tables, so you can read it with SQL and take it anywhere.",
  },
];
