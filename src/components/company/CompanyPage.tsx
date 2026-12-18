import type { ReactNode } from "react";
import { ArrowRight2 } from "iconsax-react";

import { Band, PageHero, SitePage } from "@/components/site/SitePage";

/*
 * The company pages (about, careers, contact) in the site's bordered layout: the shared shell, a headline block, bands with a line
 * across the window under each, and cells divided by hairlines. Flat: no cards with shadows.
 */

export const COMPANY_EMAIL = "teams@pawabase.com";

export function CompanyShell({ title, description, children, closing = true }: { title: string; description: string; children: ReactNode; closing?: boolean }) {
  return <SitePage title={title} description={description} closing={closing}>{children}</SitePage>;
}

export function CompanyHero({ label, title, quiet, description, children }: { label?: string; title: string; quiet?: string; description: string; children?: ReactNode }) {
  return <PageHero label={label} title={title} quiet={quiet} line={description}>{children}</PageHero>;
}

export function CompanySection({ children, labelledBy, flush }: { children: ReactNode; labelledBy?: string; flush?: boolean }) {
  return <Band labelledBy={labelledBy} flush={flush}>{children}</Band>;
}

export function SectionHeading({ id, title, description }: { id: string; title: string; description?: string }) {
  return (
    <h2 id={id} className="m-0 max-w-[720px] text-[36px] font-medium leading-[1.1] tracking-[-0.025em] text-(--ink)">
      {title}{description && <> <span className="text-(--soft)">{description}</span></>}
    </h2>
  );
}

/** Numbered cells across the column, divided by hairlines. */
export function Cells({ items }: { items: [string, string][] }) {
  return (
    <ol className="m-0 grid list-none border-t border-(--line) p-0 max-lg:grid-cols-1" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map(([t, p], i) => (
        <li key={t} className={`flex min-h-[260px] flex-col px-[56px] py-10 max-lg:min-h-0 max-lg:px-6 ${i < items.length - 1 ? "border-r border-(--line) max-lg:border-b max-lg:border-r-0" : ""}`}>
          <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] text-(--faint)">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="m-0 mt-auto pt-16 text-[19px] font-medium text-(--ink)">{t}</h3>
          <p className="m-0 mt-2 text-[15px] leading-[1.55] text-(--soft)">{p}</p>
        </li>
      ))}
    </ol>
  );
}

export function ArrowLink({ href, children, external, dark = true }: { href: string; children: ReactNode; external?: boolean; dark?: boolean }) {
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`inline-flex h-10 items-center gap-1.5 rounded-[10px] px-4 text-[14.5px] no-underline transition-opacity hover:opacity-90 ${dark ? "bg-(--key) text-(--key-ink)" : "bg-(--tone)/[0.06] text-(--ink)"}`}>
      {children} <ArrowRight2 size={13} color="currentColor" />
    </a>
  );
}
