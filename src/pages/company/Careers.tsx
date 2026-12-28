import { ArrowLink, COMPANY_EMAIL, Cells, CompanyHero, CompanySection, CompanyShell, SectionHeading } from "@/components/company/CompanyPage";

const VALUES: [string, string][] = [
  ["Own the whole outcome", "We care about the experience, not the edge of a job description."],
  ["Write it down", "Decisions, trade-offs and context should be easy to find."],
  ["Keep it legible", "Understandable designs, and code left easier to reason about."],
  ["Stay close to builders", "The fastest way to a better product is watching people use it."],
];

const MAIL = `mailto:${COMPANY_EMAIL}?subject=Working%20with%20Pawabase`;

export default function CareersPage() {
  return (
    <CompanyShell title="Careers" description="Work with Pawabase: a small team building data, identity, automation and AI as one product." closing={false}>
      <CompanyHero label="Careers" title="Small team." quiet="Wide surface." description="We build data, identity, automation and AI as one product. That takes people who like deep work and simple results.">
        <ArrowLink href={MAIL}>Introduce yourself</ArrowLink>
      </CompanyHero>

      <CompanySection labelledBy="careers-how" flush>
        <div className="px-[56px] pb-14 pt-24 max-lg:px-6 max-lg:pt-16"><SectionHeading id="careers-how" title="How we work." /></div>
        <Cells items={VALUES} />
      </CompanySection>

      <CompanySection labelledBy="careers-roles" flush>
        <div className="grid grid-cols-[1.2fr_1fr] max-lg:grid-cols-1">
          <div className="border-r border-(--line) px-[56px] py-24 max-lg:border-b max-lg:border-r-0 max-lg:px-6 max-lg:py-16">
            <SectionHeading id="careers-roles" title="No role fits neatly yet." description="We aren't listing openings right now, but thoughtful introductions are always welcome." />
            <p className="m-0 mt-6 max-w-[520px] text-[14px] leading-[1.6] text-(--soft)">Tell us what you're unusually good at, and show us work you care about.</p>
          </div>
          <a href={MAIL} className="group flex flex-col justify-between bg-(--sunk) px-[56px] py-24 no-underline max-lg:px-6 max-lg:py-16">
            <span className="text-[12.5px] text-(--soft)">Start a conversation</span>
            <span className="mt-10 text-[21px] font-normal tracking-[-0.02em] text-(--ink) underline-offset-[6px] group-hover:underline">{COMPANY_EMAIL}</span>
          </a>
        </div>
      </CompanySection>
    </CompanyShell>
  );
}
