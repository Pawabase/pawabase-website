import { useState } from "react";

import { COMPANY_EMAIL, CompanyShell } from "@/components/company/CompanyPage";
import { SiteNav } from "@/components/site/SiteNav";
import { DOCS } from "@/lib/links";

import "@/components/company/contact.css";

/*
 * The contact page, after pxxl's: a title and one line, two ways to reach us side by side, then the questions people ask before
 * writing. Nothing else.
 */

function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="ct-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          window.setTimeout(() => setDone(false), 1500);
        } catch {
          /* the text is still there to select */
        }
      }}
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}

export default function ContactPage() {
  return (
    <CompanyShell title="Contact" description="Contact the Pawabase team by email at teams@pawabase.com, or on X at @getpawabase.">
      <div className="ct">
        <SiteNav />
        <div className="ct-main">
          <header className="ct-head">
            <h1>Get in touch</h1>
            <p>A question about Pawabase, your project or your bill? Want to work with us? Write to us and a person will answer.</p>
          </header>

          <div className="ct-ways">
            <div className="ct-way">
              <h2>Email</h2>
              <div className="ct-value">
                <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
                <Copy text={COMPANY_EMAIL} />
              </div>
              <p>For questions, billing, partnerships, press and security reports.</p>
            </div>
            <div className="ct-way">
              <h2>X</h2>
              <div className="ct-value">
                <a href="https://x.com/getpawabase" target="_blank" rel="noreferrer">@getpawabase</a>
              </div>
              <p>For updates and quick questions.</p>
            </div>
          </div>

          <section className="ct-faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Questions</h2>
            <dl>
              <div>
                <dt>Where do I get help with my project?</dt>
                <dd>The <a href={DOCS} target="_blank" rel="noreferrer">docs</a> answer most questions. If you're stuck, email us with the project and environment names and what you were doing.</dd>
              </div>
              <div>
                <dt>How do I report a security issue?</dt>
                <dd>Email us with the subject “Security report”, say what you found and how to see it happen, and keep it private until it's fixed.</dd>
              </div>
              <div>
                <dt>Can we talk before I sign up?</dt>
                <dd>Yes. Tell us what you're building and we'll answer, or set up a call if that's quicker.</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </CompanyShell>
  );
}
