import { useState } from "react";

import { COMPANY_EMAIL, CompanyHero, CompanySection, CompanyShell } from "@/components/company/CompanyPage";
import { DOCS } from "@/lib/links";

/* The contact page: a headline, two ways to reach us side by side as bordered cells, then the questions people ask before writing. */

function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="h-8 cursor-pointer rounded-[8px] border-0 border border-(--line) px-3 text-[12px] text-(--ink)"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setDone(true); window.setTimeout(() => setDone(false), 1500); } catch { /* the text is still there to select */ }
      }}>
      {done ? "Copied" : "Copy"}
    </button>
  );
}

const QUESTIONS: [string, React.ReactNode][] = [
  ["Where do I get help with my project?", <>The <a href={DOCS} target="_blank" rel="noreferrer" className="text-(--ink) underline underline-offset-4">docs</a> answer most questions. If you're stuck, email us with the name of your project and what you were doing.</>],
  ["How do I report a security issue?", "Email us with the subject “Security report”, say what you found and how to see it happen, and keep it private until it's fixed."],
  ["Can we talk before I sign up?", "Yes. Tell us what you're building and we'll answer, or set up a call if that's quicker."],
];

export default function ContactPage() {
  return (
    <CompanyShell title="Contact" description="Contact the Pawabase team by email at teams@pawabase.com, or on X at @getpawabase." closing={false}>
      <CompanyHero label="Contact" title="Get in touch." quiet="A person will answer." description="A question about Pawabase, your project or your bill? Want to work with us? Write to us." />

      <CompanySection flush>
        <div className="grid grid-cols-2 max-md:grid-cols-1">
          <div className="border-r border-(--line) px-[56px] py-16 max-md:border-b max-md:border-r-0 max-lg:px-6">
            <p className="m-0 text-[12.5px] text-(--soft)">Email</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a href={`mailto:${COMPANY_EMAIL}`} className="text-[21px] font-normal tracking-[-0.02em] text-(--ink) no-underline hover:underline">{COMPANY_EMAIL}</a>
              <Copy text={COMPANY_EMAIL} />
            </div>
            <p className="m-0 mt-4 text-[13px] text-(--soft)">For questions, billing, partnerships, press and security reports.</p>
          </div>
          <div className="px-[56px] py-16 max-lg:px-6">
            <p className="m-0 text-[12.5px] text-(--soft)">X</p>
            <a href="https://x.com/getpawabase" target="_blank" rel="noreferrer" className="mt-4 inline-block text-[21px] font-normal tracking-[-0.02em] text-(--ink) no-underline hover:underline">@getpawabase</a>
            <p className="m-0 mt-4 text-[13px] text-(--soft)">For updates and quick questions.</p>
          </div>
        </div>
      </CompanySection>

      <CompanySection labelledBy="faq-title" flush>
        <h2 id="faq-title" className="m-0 px-[56px] pb-10 pt-20 text-[28px] font-normal tracking-[-0.025em] text-(--ink) max-lg:px-6">Questions.</h2>
        <dl className="m-0 grid grid-cols-3 border-t border-(--line) max-lg:grid-cols-1">
          {QUESTIONS.map(([q, a], i) => (
            <div key={q} className={`px-[56px] py-10 max-lg:px-6 ${i < 2 ? "border-r border-(--line) max-lg:border-b max-lg:border-r-0" : ""}`}>
              <dt className="text-[14.5px] text-(--ink)">{q}</dt>
              <dd className="m-0 mt-3 text-[13px] leading-[1.6] text-(--soft)">{a}</dd>
            </div>
          ))}
        </dl>
      </CompanySection>
    </CompanyShell>
  );
}
