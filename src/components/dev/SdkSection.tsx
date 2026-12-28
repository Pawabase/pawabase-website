import { useState, type ReactNode } from "react";
import { ArrowRight2 } from "iconsax-react";
import { DOCS } from "@/lib/links";

/*
 * Ways to connect, inside the page's rails. The words sit on top; under them, folder tabs (Python, JavaScript, cURL) open a
 * panel that holds an editor window in the VS Code manner: activity bar, file tree, an open file with line numbers, a status
 * bar. Switching tab swaps the project in the editor. Every snippet is lifted from the docs' quickstarts.
 */

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";

type Lang = { name: string; logo: ReactNode; tree: string[]; file: string; kind: string; code: string; href: string };
const PY_LOGO = <img src="/brand/langs/python.svg" alt="" className="size-4" />;
const JS_LOGO = <svg viewBox="0 0 16 16" className="size-4 rounded-[3px]" aria-hidden><rect width="16" height="16" fill="#F7DF1E" /><text x="15" y="14.2" textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="Inter,Arial,sans-serif" fill="#000">JS</text></svg>;
const CURL_LOGO = <img src="/brand/langs/curl.svg" alt="" className="h-3.5 w-auto in-data-[theme=light]:invert" />;

const LANGS: Lang[] = [
  {
    name: "Python", logo: PY_LOGO, kind: "Python", href: `${DOCS}/quickstarts/python`,
    tree: ["app.py", "jobs.py", "requirements.txt", ".env"], file: "app.py",
    code: `from pawabase import Pawabase

pb = Pawabase(
    "https://YOUR-SERVICE-URL",
    "pb_sk_…",
    project="YOUR-PROJECT-ID",
)

task = pb.from_("tasks").create(title="Write the docs", done=False)
pb.from_("tasks").update(task["id"], done=True)`,
  },
  {
    name: "JavaScript", logo: JS_LOGO, kind: "TypeScript", href: `${DOCS}/quickstarts/javascript`,
    tree: ["src/pawabase.ts", "src/orders.ts", "src/main.ts", "package.json"], file: "src/pawabase.ts",
    code: `import { createClient } from "@pawabase/client";

export const pawabase = createClient({
  url: "https://YOUR-SERVICE-URL",
  project: "YOUR-PROJECT-ID",
  apiKey: "pb_pk_…",
});

const { data } = await pawabase.from("orders").order("created_at", "desc");`,
  },
  {
    name: "cURL", logo: CURL_LOGO, kind: "Shell", href: `${DOCS}/database/rest-api`,
    tree: ["orders.sh", "create-order.sh", ".env"], file: "orders.sh",
    code: `# Paid orders, newest first
curl "$URL/rest/v1/orders?filter[status]=eq.paid&sort=-created_at&per_page=50" \\
  -H "apikey: $PAWABASE_KEY" \\
  -H "x-project-id: $PAWABASE_PROJECT" \\
  -H "Authorization: Bearer $ACCESS_TOKEN"`,
  },
];

/** A small highlighter for the snippets above: strings, comments, keywords, variables, calls. */
const KW = /^(import|from|export|const|await|return|function|async|def|with|as|new|True|False)$/;
export function Line({ text }: { text: string }) {
  const out: [string, string][] = [];
  const re = /("[^"]*"?|'[^']*'?|\/\/.*$|#.*$|\$[A-Z_]+|\$|\b[A-Za-z_][\w]*\b|[^\s\w"'#$]+|\s+)/g;
  for (const m of text.matchAll(re)) {
    const s = m[0], next = text[(m.index ?? 0) + s.length];
    let c = "var(--c-text)";
    if (s.startsWith("//") || s.startsWith("#")) c = "var(--c-cm)";
    else if (s.startsWith('"') || s.startsWith("'")) c = "var(--c-str)";
    else if (s.startsWith("$")) c = "var(--c-var)";
    else if (KW.test(s)) c = "var(--c-kw)";
    else if (/^\w/.test(s) && next === "(") c = "var(--c-fn)";
    else if (/^[A-Z]/.test(s)) c = "var(--c-type)";
    else if (/^[^\w\s]/.test(s)) c = "var(--c-punct)";
    out.push([s, c]);
  }
  return <>{out.map(([s, c], i) => <span key={i} style={{ color: c }}>{s}</span>)}</>;
}

/** A folder tab: a flat top, then a slanted right edge running down into the panel. */
function Tab({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" role="tab" aria-selected={on} onClick={onClick} className={`group relative -mr-6 h-[52px] w-[250px] cursor-pointer border-0 bg-transparent p-0 text-left max-md:w-[150px] ${on ? "z-[2]" : "z-[1]"}`}>
      <svg viewBox="0 0 250 52" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        <path d="M0.5 52V10.5Q0.5 0.5 10.5 0.5H186Q192 0.5 196 4L247 51.5" fill={on ? "var(--tab-on)" : "var(--tab)"} stroke="var(--line)" />
        {on && <rect x="1" y="50" width="246" height="3" fill="var(--tab-on)" />}
      </svg>
      <span className={`relative flex items-center gap-2.5 pl-6 [&>span]:gap-2.5 text-[13px] transition-colors ${on ? "font-normal" : "text-(--faint) group-hover:text-(--soft)"}`} style={on ? { color: "var(--ink)" } : undefined}>
        <span className={`flex transition-[filter,opacity] ${on ? "" : "opacity-60 grayscale"}`}>{children}</span>
      </span>
    </button>
  );
}

export function SdkSection() {
  const [on, setOn] = useState(1);
  const lang = LANGS[on];
  const lines = lang.code.split("\n");

  return (
    <section className="relative z-[1] border-b border-(--line)">
      <div className="relative mx-auto w-[1320px] max-w-[calc(100%-32px)] px-8 pb-24 pt-24 max-lg:px-0 max-lg:pb-16 max-lg:pt-16">
        {/* words */}
        <div className="flex items-end justify-between gap-10 max-md:flex-col max-md:items-start">
          <div>
            <h2 className="m-0 max-w-[720px] text-[24px] font-[350] leading-[1.2] tracking-[-0.03em] max-lg:text-[21px]" style={{ color: "var(--ink)" }}>
              Connect from any stack
            </h2>
            <p className="m-0 mt-3 max-w-[520px] text-[14px] leading-[1.5]" style={{ color: "var(--soft)" }}>
              Typed clients for Python and JavaScript, and a REST API for everything else. Sign-in, refresh and retries are handled for you.
            </p>
          </div>
          <a href={lang.href} className="flex h-[36px] shrink-0 items-center gap-1.5 rounded-[6px] bg-(--key) px-4 text-[12.5px] font-normal text-(--key-ink) no-underline">
            Read the {lang.name} guide <ArrowRight2 size={13} color="currentColor" />
          </a>
        </div>

        {/* tabs */}
        <div role="tablist" className="mt-14 flex">
          {LANGS.map((l, i) => <Tab key={l.name} on={i === on} onClick={() => setOn(i)}>{l.logo}<span>{l.name}</span></Tab>)}
        </div>

        {/* the panel, holding the editor */}
        <div className="relative -mt-px rounded-b-[8px] rounded-tr-[8px] border border-(--line) bg-(--tab-on) p-10 max-md:p-3">
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle,var(--dotc)_1px,transparent_1.3px)] bg-[length:14px_14px] mask-radial-[80%_70%] mask-radial-at-bottom mask-radial-from-0% mask-radial-to-100%" />
          
          <pre key={on} className={`${mono} relative m-0 h-[300px] overflow-x-auto overflow-y-hidden py-2 text-[13px] leading-[1.85] [scrollbar-width:none] max-md:h-[300px] max-md:text-[11.5px]`}>
            {lines.map((l, i) => (
              <div key={i} className="flex animate-[word-in_.45s_cubic-bezier(.22,1,.36,1)_both] whitespace-pre" style={{ animationDelay: `${i * 30}ms` }}>
                <span className="w-16 shrink-0 select-none pr-7 text-right text-(--c-ln)">{i + 1}</span>
                <span className="pr-8">{l ? <Line text={l} /> : " "}</span>
              </div>
            ))}
          </pre>
        </div>
      </div>
    </section>
  );
}
