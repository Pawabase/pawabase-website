import type { ReactNode } from "react";

import { SitePage } from "@/components/site/SitePage";
import { Link } from "@tanstack/react-router";

/* The legal pages as plain documents: the navigation, a quiet title, then the documents on the left (kept in view) and the text. */

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Service", href: "/legal/terms" },
  { label: "Cookie Policy", href: "/legal/cookies" },
  { label: "Refund Policy", href: "/legal/refund" },
  { label: "Data Processing Addendum", href: "/legal/dpa" },
  { label: "Acceptable Use Policy", href: "/legal/acceptable-use" },
];

export function LegalShell({
  title,
  description,
  lastUpdated,
  children,
  activeHref,
}: {
  title: string;
  description: string;
  lastUpdated?: string;
  children: ReactNode;
  activeHref: string;
}) {
  return (
    <SitePage title={title} description={description} closing={false}>
      <section className="relative z-[1] border-b border-(--line)" aria-labelledby="page-title">
        <div className="relative mx-auto w-[1320px] max-w-[calc(100%-32px)] px-[56px] pb-16 pt-28 max-lg:px-6 max-lg:pt-16">
          <span className="text-[15px] text-(--ink)">Legal</span>
          <h1 id="page-title" className="m-0 mt-5 text-[48px] font-medium leading-[1.06] tracking-[-0.025em] text-(--ink) max-lg:text-[34px]">{title}</h1>
          <p className="m-0 mt-5 max-w-[640px] text-[17px] leading-[1.55] text-(--soft)">{description}</p>
          {lastUpdated && <p className="m-0 mt-4 font-['JetBrains_Mono',ui-monospace,monospace] text-[12px] text-(--faint)">Last updated {lastUpdated}</p>}
        </div>
      </section>
      <section className="relative z-[1] border-b border-(--line)" aria-label={title}>
        <div className="relative mx-auto grid w-[1320px] max-w-[calc(100%-32px)] grid-cols-[320px_1fr] max-lg:grid-cols-1">
          <aside className="sticky top-14 self-start border-r border-(--line) bg-(--sunk) pt-16 max-lg:static max-lg:border-b max-lg:border-r-0 max-lg:py-6" style={{ minHeight: "calc(100vh - 56px)" }}>
            <nav aria-label="Legal documents" className="flex flex-col">
              {LEGAL_LINKS.map((link) => {
                const on = link.href === activeHref;
                return (
                  <Link key={link.href} to={link.href} aria-current={on ? "page" : undefined}
                    className={`relative flex h-[38px] items-center pl-8 pr-5 text-[16px] no-underline transition-colors ${on ? "text-(--ink)" : "text-(--faint) hover:text-(--soft)"}`}>
                    {on && <span className="absolute -left-px top-1 h-[30px] w-0.5 rounded-full bg-[#709ff5]" />}
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </aside>
          <article className="min-w-0 max-w-[820px] px-[56px] pb-24 pt-14 text-[16px] leading-[1.75] text-(--soft) max-lg:px-6
            [&_a]:text-(--ink) [&_a]:underline [&_a]:underline-offset-4 [&_b]:font-medium [&_b]:text-(--ink) [&_strong]:font-medium [&_strong]:text-(--ink)
            [&_h2]:m-0 [&_h2]:mb-4 [&_h2]:text-[24px] [&_h2]:font-medium [&_h2]:leading-[1.25] [&_h2]:tracking-[-0.015em] [&_h2]:text-(--ink)
            [&_h3]:mb-3 [&_h3]:mt-6 [&_h3]:text-[18px] [&_h3]:font-medium [&_h3]:text-(--ink) [&_p]:m-0 [&_p]:mb-4
            [&_ul]:m-0 [&_ul]:mb-4 [&_ul]:flex [&_ul]:list-none [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:p-0
            [&_ul>li]:relative [&_ul>li]:pl-5 [&_ul>li]:before:absolute [&_ul>li]:before:left-0.5 [&_ul>li]:before:top-[0.72em] [&_ul>li]:before:size-1.5 [&_ul>li]:before:rounded-full [&_ul>li]:before:bg-(--faint)
            [&_ol]:mb-4 [&_ol]:pl-5 [&_table]:mb-4 [&_table]:w-full [&_table]:border-collapse [&_table]:text-[14px] [&_td]:border-t [&_td]:border-(--line) [&_td]:py-2 [&_td]:pr-4 [&_th]:py-2 [&_th]:pr-4 [&_th]:text-left [&_th]:font-medium [&_th]:text-(--ink)
            [&>section+section]:mt-10 [&>section+section]:border-t [&>section+section]:border-(--line) [&>section+section]:pt-10">
            {children}
          </article>
        </div>
      </section>
    </SitePage>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ items }: { items: (string | ReactNode)[] }) {
  return (
    <ul>
      {items.map((item, idx) => (
        <li key={idx}>{item}</li>
      ))}
    </ul>
  );
}
