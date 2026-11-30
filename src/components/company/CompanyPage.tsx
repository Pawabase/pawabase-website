import type { ReactNode } from "react";

import { Icon, type IconName } from "@/components/Icon";
import { Rule } from "@/components/home/Home";
import { PageHero, SitePage } from "@/components/site/SitePage";

/*
 * The company pages (about, careers, contact, blog) in the home page's system: the product pages' hero with the site
 * navigation, bands of content between the rails, and a closing call.
 */

export const COMPANY_EMAIL = "teams@pawabase.com";

export function CompanyShell({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <SitePage title={title} description={description} closing={false}>
      {children}
    </SitePage>
  );
}

/** The opening: a two-part headline (the second part quiet), a line and actions. ``label`` and ``icon`` are kept for callers but not shown. */
export function CompanyHero({
  title,
  quiet,
  description,
  picture,
  children,
}: {
  label?: string;
  title: string;
  quiet?: string;
  description: string;
  icon?: IconName;
  picture?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <PageHero title={title} quiet={quiet} line={description} picture={picture}>
      {children}
    </PageHero>
  );
}

export function CompanySection({ children, className = "", labelledBy }: { children: ReactNode; className?: string; labelledBy?: string }) {
  return (
    <section className="ix-section" aria-labelledby={labelledBy} data-plain="">
      <Rule />
      <div className={`sp-band ${className}`}>{children}</div>
    </section>
  );
}

/** A section's heading and its line. ``label`` is kept for callers but not shown: headings stand on their own. */
export function SectionHeading({ id, title, description }: { id: string; label?: string; title: string; description?: string }) {
  return (
    <div>
      <h2 id={id}>{title}</h2>
      {description ? <p className="sp-lead" style={{ marginTop: 18 }}>{description}</p> : null}
    </div>
  );
}

export function ArrowLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="sp-link">
      {children}
      <Icon name="arrowRight" size={16} />
    </a>
  );
}

/** The closing call, in the home page's closing manner: the silver line, a quiet second line, one action. */
export function CompanyCta({ title, description, href, label }: { title: string; description: string; href: string; label: string }) {
  return (
    <section className="ix-section ix-closing" aria-label={title} data-plain="">
      <h2 data-reveal="up">{title}</h2>
      <p className="sp-cta-line" data-reveal="up">{description}</p>
      <div className="ix-closing-actions" data-reveal="up">
        <a href={href} className="btn btn-light btn-lg">
          {label} <Icon name="arrowRight" size={16} />
        </a>
      </div>
    </section>
  );
}
