import type { ReactNode } from "react";

import { Footer } from "@/components/landing/Footer";
import { PRODUCTS, SiteNav } from "@/components/site/SiteNav";
import { usePageMeta } from "@/hooks/usePageMeta";
import { DOCS, SIGN_UP } from "@/lib/links";

import "./article.css";

/*
 * A product page, written like a blog post: one centred column of text. The name and its group, the headline, a lead, two links,
 * then sections of plain prose, the questions people ask, and where to read next. No pictures of interfaces, no diagrams, no
 * motion: the words carry it.
 */

export type ArticleSection = { title: string; body: ReactNode };

export function ProductArticle({
  name,
  title,
  description,
  heading,
  lead,
  docs,
  sections,
  questions = [],
  related = [],
}: {
  name: string;
  title: string;
  description: string;
  heading: string;
  lead: ReactNode;
  docs: string;
  sections: ArticleSection[];
  questions?: [string, ReactNode][];
  related?: string[];
}) {
  usePageMeta(title, description);
  const group = PRODUCTS.find((g) => g.items.some((i) => i.label === name))?.title;
  const links = PRODUCTS.flatMap((g) => g.items).filter((i) => related.includes(i.label));
  return (
    <div className="pa">
      <SiteNav />
      <main>
        <article className="pa-article">
          <header className="pa-head">
            <p className="pa-crumb">Products{group ? ` · ${group}` : ""} · {name}</p>
            <h1>{heading}</h1>
            <div className="pa-lead">{lead}</div>
            <div className="pa-actions">
              <a className="btn btn-light" href={SIGN_UP}>Start building</a>
              <a className="btn" href={`${DOCS}${docs}`} target="_blank" rel="noreferrer">Read the docs</a>
            </div>
          </header>

          {sections.map((s) => (
            <section key={s.title} className="pa-sec">
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}

          {questions.length > 0 && (
            <section className="pa-sec">
              <h2>Questions</h2>
              <dl className="pa-faq">
                {questions.map(([q, a]) => (
                  <div key={q}>
                    <dt>{q}</dt>
                    <dd>{a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {links.length > 0 && (
            <nav className="pa-sec pa-next" aria-label="Read next">
              <h2>Read next</h2>
              <ul>
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                    <span>{l.line}</span>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <footer className="pa-end">
            <p>Pawabase is open source: free on your own server, or from $10 a month on Pawabase Cloud.</p>
            <div className="pa-actions">
              <a className="btn btn-light" href={SIGN_UP}>Start building</a>
              <a className="btn" href={`${DOCS}${docs}`} target="_blank" rel="noreferrer">Read the docs</a>
            </div>
          </footer>
        </article>
      </main>
      <Footer />
    </div>
  );
}

/** A list of named points: the name in bold, then what it means. */
export function Points({ items }: { items: [string, ReactNode][] }) {
  return (
    <ul className="pa-points">
      {items.map(([t, d]) => (
        <li key={t}><b>{t}.</b> {d}</li>
      ))}
    </ul>
  );
}
