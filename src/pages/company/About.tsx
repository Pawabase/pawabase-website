import { ArrowLink, Cells, CompanyHero, CompanySection, CompanyShell, SectionHeading } from "@/components/company/CompanyPage";
import { PRODUCT_GROUPS } from "@/components/dev/Shell";

const PRINCIPLES: [string, string][] = [
  ["Make it visible", "Clear states and useful errors beat magic that disappears when something breaks."],
  ["Complete, then composable", "The parts work together from day one and stay clear enough to extend."],
  ["Built for small teams", "A small team should ship ambitious software without becoming an infrastructure department."],
];

export default function AboutPage() {
  return (
    <CompanyShell title="About" description="Pawabase gives developers one place to build the data, rules, flows and agents their apps, teams and AI use.">
      <CompanyHero label="About" title="We build the system teams run on." quiet="Data, rules, flows and agents, in one place." description="Pawabase gives developers one place to build what their apps, their team and their AI all use.">
        <ArrowLink href="/products/database">Explore the products</ArrowLink>
      </CompanyHero>

      <CompanySection labelledBy="about-why" flush>
        <div className="grid grid-cols-2 max-lg:grid-cols-1">
          <div className="border-r border-(--line) px-[56px] py-24 max-lg:border-b max-lg:border-r-0 max-lg:px-6 max-lg:py-16">
            <SectionHeading id="about-why" title="Why Pawabase." />
            <p className="m-0 mt-8 max-w-[520px] text-[17px] leading-[1.65] text-(--soft)">Every product ends up needing the same parts: data, sign-in, files, background work, email and now AI. Teams usually stitch them together from separate services, then spend their time keeping them in step.</p>
            <p className="m-0 mt-4 max-w-[520px] text-[17px] leading-[1.65] text-(--soft)">Pawabase puts them in one system, with one set of users and one set of rules, so developers build it once and everyone else can work from it.</p>
          </div>
          <div className="grid grid-cols-2 bg-(--sunk)">
            {PRODUCT_GROUPS.flatMap((g) => g.items).slice(0, 12).map((p, i) => (
              <a key={p.label} href={p.href} className={`flex items-center px-8 py-5 text-[15px] text-(--ink) no-underline transition-colors hover:bg-(--tone)/[0.03] ${i % 2 === 0 ? "border-r border-(--line)" : ""} ${i < 10 ? "border-b border-(--line)" : ""}`}>{p.label}</a>
            ))}
          </div>
        </div>
      </CompanySection>

      <CompanySection labelledBy="about-how" flush>
        <div className="px-[56px] pb-14 pt-24 max-lg:px-6 max-lg:pt-16"><SectionHeading id="about-how" title="How we build." description="Three things we hold to." /></div>
        <Cells items={PRINCIPLES} />
      </CompanySection>
    </CompanyShell>
  );
}
