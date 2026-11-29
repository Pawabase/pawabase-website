import { useState } from "react";

import { Icon, type IconName } from "@/components/Icon";
import { COMPANY_EMAIL, CompanyHero, CompanyShell } from "@/components/company/CompanyPage";
import { Band, Questions } from "@/components/product/ProductFrame";
import { DOCS } from "@/lib/links";

import "@/components/company/contact.css";

/*
 * The contact page, after pxxl's: the ways to reach us side by side in one ruled card (each with the address in a mono field you
 * can copy), then the conversations we have, each a row that opens a written email, then a few questions. In the product pages'
 * frame, so it reads like the rest of the site.
 */

const mailto = (subject: string) => `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}`;

type Channel = { icon: IconName | "x" | "linkedin"; title: string; tag: string; value: string; copy?: string; href: string; line: string };

const CHANNELS: Channel[] = [
  { icon: "mail", title: "Email", tag: "Every topic", value: COMPANY_EMAIL, copy: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}`, line: "The surest way to reach us. A person on the team reads every message and answers it." },
  { icon: "x", title: "X", tag: "Updates", value: "@getpawabase", copy: "@getpawabase", href: "https://x.com/getpawabase", line: "Releases and what we're working on. Mention us for a quick question." },
  { icon: "linkedin", title: "LinkedIn", tag: "Company", value: "company/pawabase", href: "https://www.linkedin.com/company/pawabase/", line: "News about the company, the team, and roles when we're hiring." },
];

const TOPICS: { icon: IconName; title: string; line: string; subject: string }[] = [
  { icon: "sparkle", title: "Using Pawabase", line: "A question about building with it, or running a project on Pawabase Cloud.", subject: "Pawabase question" },
  { icon: "chart", title: "Billing and your balance", line: "Paying for Cloud, top-ups, receipts and refunds.", subject: "Pawabase billing" },
  { icon: "users", title: "Partnerships", line: "An integration, a collaboration, or something we could build together.", subject: "Pawabase partnership" },
  { icon: "document", title: "Press and speaking", line: "Interviews, events, podcasts, and stories about how software gets built.", subject: "Pawabase press enquiry" },
  { icon: "lock", title: "Security", line: "Found a vulnerability? Tell us privately before anyone else.", subject: "Security report" },
  { icon: "send", title: "Feedback", line: "A bug, a rough edge, or a feature you need. Say what happened and in which project.", subject: "Pawabase feedback" },
];

function Glyph({ name }: { name: Channel["icon"] }) {
  if (name === "x") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.34l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.82 2.67 4.82 6.13v6.43h-4v-5.7c0-1.36-.03-3.11-1.9-3.11-1.9 0-2.19 1.48-2.19 3.01v5.8h-4V9.75Z" />
      </svg>
    );
  }
  return <Icon name={name} size={18} variant="Linear" />;
}

/** The address in a mono field, with a button that copies it. */
function Field({ value, copy }: { value: string; copy?: string }) {
  const [copied, setCopied] = useState(false);
  const write = async () => {
    if (!copy) return;
    try {
      await navigator.clipboard.writeText(copy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* no clipboard (an old browser, a denied permission): the address is still there to select */
    }
  };
  return (
    <div className="ct-field">
      <code>{value}</code>
      {copy && (
        <button type="button" onClick={write} aria-label={copied ? "Copied" : `Copy ${value}`}>
          <Icon name={copied ? "verified" : "copy"} size={15} variant="Linear" />
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      )}
    </div>
  );
}

/** The hero's picture: a note being written to us, on the bento's paper. */
function Note() {
  return (
    <div className="ct-note" aria-hidden="true">
      <div className="ct-note-bar">
        <span className="ct-dots"><i /><i /><i /></span>
        <span>New message</span>
      </div>
      <dl>
        <div><dt>To</dt><dd><b>{COMPANY_EMAIL}</b></dd></div>
        <div><dt>Subject</dt><dd>Moving our backend to Pawabase</dd></div>
      </dl>
      <div className="ct-note-body">
        <p>Hi Pawabase team,</p>
        <p>We run a delivery app in Lagos and Accra, about forty thousand orders a week. We'd like to move our auth and orders over before…</p>
        <i /><i className="s" />
      </div>
      <div className="ct-note-foot">
        <span className="ct-send">Send <Icon name="send" size={13} variant="Linear" /></span>
        <span className="ct-reply"><i />A person replies</span>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <CompanyShell title="Contact" description="Contact the Pawabase team about the product, Cloud and billing, partnerships, press or a security report.">
      <CompanyHero
        title="Talk to a person,"
        quiet="not a ticket queue."
        description="Testing an idea, moving a live system, or want to work with us? Write a few lines. Someone who builds Pawabase reads them."
        picture={<Note />}
      >
        <a href={`mailto:${COMPANY_EMAIL}`} className="btn btn-light btn-lg">
          Email us <Icon name="arrowRight" size={16} />
        </a>
        <a href={DOCS} className="btn btn-lg" target="_blank" rel="noreferrer">Read the docs</a>
      </CompanyHero>

      <Band label="Where to reach us" title="Where to reach us" lead="One inbox for everything, and two places to follow along." className="ct-channels">
        {CHANNELS.map((c) => (
          <div key={c.title} className="ct-channel">
            <div className="ct-channel-head">
              <span className="ct-tile"><Glyph name={c.icon} /></span>
              <h3>{c.title}</h3>
              <span className="ct-tag">{c.tag}</span>
            </div>
            <Field value={c.value} copy={c.copy} />
            <p>{c.line}</p>
            <a className="ct-open" href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
              {c.href.startsWith("mailto") ? "Write an email" : `Open ${c.title}`} <Icon name="arrowRight" size={14} />
            </a>
          </div>
        ))}
      </Band>

      <Band label="What it's about" title="What it's about" lead="Pick a row and your email opens with the subject filled in, so it reaches the right person sooner." band className="ct-topics">
        <ul>
          {TOPICS.map((t) => (
            <li key={t.title}>
              <a href={mailto(t.subject)}>
                <span className="ct-tile"><Icon name={t.icon} size={17} variant="Linear" /></span>
                <span className="ct-topic">
                  <b>{t.title}</b>
                  <span>{t.line}</span>
                </span>
                <span className="ct-go">Write to us <Icon name="arrowRight" size={14} /></span>
              </a>
            </li>
          ))}
        </ul>
      </Band>

      <Questions
        title="Before you write"
        items={[
          ["Where do I get help with my project?", <>The <a href={DOCS} target="_blank" rel="noreferrer">docs</a> answer most questions, from your first table to custom domains. If you're stuck, email us with the project and environment names and what you were doing, and we'll look at it with you.</>],
          ["How do I report a security issue?", <>Email <a href={mailto("Security report")}>{COMPANY_EMAIL}</a> with the subject <b>Security report</b>, and don't post it publicly until we've fixed it. Tell us what you found and how to see it happen; we'll confirm we got it and keep you told.</>],
          ["Can I talk to someone before I sign up?", <>Yes. Write about what you're building and where you are with it, and we'll reply, or set up a call if a conversation is quicker.</>],
          ["What should I put in my message?", <>Who you are, what you're building, and what you need from us. For a problem: the project, what you did, what you expected and what happened instead. Screenshots help.</>],
        ]}
      />
    </CompanyShell>
  );
}
