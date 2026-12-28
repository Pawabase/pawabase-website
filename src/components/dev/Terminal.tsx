import { Fragment, useState, type ReactNode } from "react";

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";

export const RUN_IT = `git clone https://github.com/Pawabase/pawabase && cd pawabase
./setup.sh
IMAGE=pawabase/pawabase:2.1.1 docker compose up -d`;

/** What is typed: the program in blue, addresses and names in green, the rest plain. */
const Typed = ({ line }: { line: string }) => (
  <>{line.split(" ").map((w, i) => <Fragment key={i}>{i ? " " : ""}<span className={/^(git|cd|docker|\.\/setup\.sh)$/.test(w) ? "text-(--c-fn)" : /^https/.test(w) ? "text-(--c-str) underline decoration-(--faint) underline-offset-4" : /^[A-Z]+=/.test(w) ? "text-(--c-kw)" : w === "&&" ? "text-(--c-punct)" : ""}>{w}</span></Fragment>)}</>
);
const Prompt = ({ at, children }: { at?: boolean; children?: ReactNode }) => (
  <div className="mt-3 first:mt-0"><span className="select-none"><span className="text-(--c-type)">{at ? "~/pawabase" : "~"}</span>{at && <span className="text-(--c-kw)"> main</span>}<span className="text-(--t-ok)"> ❯ </span></span>{children}</div>
);
const Said = ({ children }: { children: ReactNode }) => <div className="text-(--soft)">{children}</div>;
const Up = ({ name, how }: { name: string; how: string }) => <Said><span className="text-(--t-ok)"> ✔ </span>Container {name}<span className="ml-6 text-(--t-ok)">{how}</span></Said>;

/**
 * A terminal in which Pawabase has just been started: the three commands with what they print, and a cursor waiting for the next one.
 * `flush` lets it stand on the line below it: no bottom edge, and it fills the height it is given.
 */
export function Terminal({ flush }: { flush?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(RUN_IT); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { /* no clipboard: the text can be selected */ }
  };
  const [clone, setup, start] = RUN_IT.split("\n");
  return (
    <div className={`flex flex-col overflow-hidden border border-(--line) bg-(--screen) text-(--ink) ${flush ? "h-full rounded-t-[12px] border-b-0" : "rounded-[12px]"}`}>
      <div className="relative flex h-11 shrink-0 items-center justify-between border-b border-(--line) bg-(--card) pl-4 pr-2">
        <span aria-hidden className="flex gap-2"><i className="size-3 rounded-full bg-[#ec6a5e]" /><i className="size-3 rounded-full bg-[#f4bf4f]" /><i className="size-3 rounded-full bg-[#61c554]" /></span>
        <span className="pointer-events-none absolute inset-x-0 text-center text-[12.5px] text-(--soft)">pawabase — zsh</span>
        <button type="button" onClick={copy} className="relative h-7 cursor-pointer rounded-[7px] border-0 bg-transparent px-2.5 font-[inherit] text-[12px] text-(--soft) transition-colors hover:text-(--ink)">{copied ? "Copied" : "Copy"}</button>
      </div>
      <pre className={`${mono} m-0 flex-1 overflow-x-auto px-5 pb-8 pt-5 text-[12.5px] leading-[1.85] [scrollbar-width:none] max-md:text-[11.5px]`}>
        <Prompt><Typed line={clone} /></Prompt>
        <Said>Cloning into 'pawabase'...</Said>
        <Prompt at><Typed line={setup} /></Prompt>
        <Said>Wrote .env. Start with: docker compose up -d</Said>
        <Prompt at><Typed line={start} /></Prompt>
        <Up name="pawabase-core-postgres-1" how="Healthy" />
        <Up name="pawabase-core-pawabase-1" how="Started" />
        <Prompt at><i aria-hidden className="inline-block h-[1.25em] w-[0.6em] translate-y-[0.25em] animate-[caret_1.1s_steps(1)_infinite] bg-(--ink)" /></Prompt>
      </pre>
    </div>
  );
}
