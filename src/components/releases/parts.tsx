import { useState, type ReactNode } from "react";

import { Grain } from "@/components/dev/BentoArt";
import type { Block, Shown } from "@/lib/releases";

import { ART } from "./art";

/** Bold, code and links inside a line of a release note. */
export function Line({ children }: { children: string }): ReactNode {
  return children.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((piece, i) => {
    const link = piece.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={i} href={link[2]} className="text-(--ink) underline decoration-(--faint) underline-offset-4 transition-colors hover:decoration-(--ink)">{link[1]}</a>;
    if (piece.startsWith("**")) return <strong key={i} className="font-medium text-(--ink)">{piece.slice(2, -2)}</strong>;
    if (piece.startsWith("`")) return <code key={i} className="rounded-[4px] bg-(--panel-2) px-1.5 py-0.5 font-['JetBrains_Mono',ui-monospace,monospace] text-[0.88em] text-(--ink)">{piece.slice(1, -1)}</code>;
    return piece;
  });
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="grid gap-4 text-[15px] leading-[1.6] text-(--soft)">
      {blocks.map((b, i) =>
        b.list ? <ul key={i} className="m-0 grid list-none gap-2.5 p-0">{b.list.map((l) => <li key={l} className="relative pl-5 before:absolute before:left-0 before:top-[0.62em] before:size-1.5 before:rounded-[2px] before:bg-(--blue)"><Line>{l}</Line></li>)}</ul>
        : b.code ? <Command key={i}>{b.code}</Command>
        : <p key={i} className="m-0"><Line>{b.text!}</Line></p>)}
    </div>
  );
}

/** A release's picture on its ground: drawn here when it is one of ours, so it takes the page's colours, or else the one on GitHub. */
export function Picture({ shown, className = "" }: { shown: Shown; className?: string }) {
  const Art = ART[shown.art ?? ""] ?? (shown.src ? undefined : ART.version);
  if (!Art) return <img src={shown.src} alt={shown.alt} loading="lazy" className={`block w-full rounded-[10px] object-cover [background:var(--art)] ${className}`} />;
  return (
    <div className={`rl-still relative overflow-hidden rounded-[10px] [background:var(--art)] ${className}`}>
      <div className="absolute inset-x-[4%] inset-y-[5%]"><Art {...shown.given} /></div>
      <Grain soft />
    </div>
  );
}

/** A command, with a button that copies it. */
export function Command({ children }: { children: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => void navigator.clipboard.writeText(children).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }, () => {});
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-[8px] border border-(--line) py-1.5 pl-4 pr-1.5 font-['JetBrains_Mono',ui-monospace,monospace] text-[13px] text-(--ink)">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre py-1.5 [scrollbar-width:none]">{children}</code>
      <button type="button" onClick={copy} className="shrink-0 cursor-pointer rounded-[5px] border-0 bg-transparent px-3 py-1.5 font-[inherit] text-[12.5px] text-(--soft) transition-colors hover:bg-(--tone)/[0.08] hover:text-(--ink)"><span aria-live="polite">{copied ? "Copied" : "Copy"}</span></button>
    </div>
  );
}
