import { Fragment } from "react";

import { Arrow, SectionHead } from "@/components/home/Home";
import { CurrencyPicker } from "@/components/pricing/CurrencyPicker";
import { SitePage } from "@/components/site/SitePage";
import { SiteNav } from "@/components/site/SiteNav";
import { usePlans } from "@/hooks/usePlans";
import { useCurrency } from "@/lib/currency";
import { SIGN_UP } from "@/lib/links";
import "@/components/home/integrations.css";
import "./pricing.css";

/*
 * Pricing, built from the home page's own parts: the silver section heads, the band, and the grey card material. One surface per
 * part, lines between rows instead of boxes inside boxes:
 *   the plans (a card each on the band, Enterprise across under them), database pricing (one surface: a plan's database next to a
 *   dedicated server, then both size lists), every limit (one table on the band), questions (a plain list), and a last line.
 * Numbers come from Cloud's price list (usePlans, with the bundled copy in components/pricing/catalog.json).
 */

const SALES = "teams@pawabase.com";
const SALES_LINK = `mailto:${SALES}?subject=${encodeURIComponent("Pawabase Enterprise")}`;

function Tick() {
  return (
    <svg className="pp-tick" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="pp-hero" aria-labelledby="page-title" data-plain="">
      <SiteNav />
      <div className="pp-hero-copy">
        <h1 id="page-title" data-reveal="up">Every project gets a database of its own</h1>
        <p data-reveal="up">Start free with one project. Paid plans add projects, bigger databases, longer history and faster support.</p>
        <div className="pp-hero-tools" data-reveal="up">
          <CurrencyPicker />
          <span>Billed monthly in naira</span>
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const { plans, enterprise } = usePlans();
  const { show, currency } = useCurrency();
  const zero = new Intl.NumberFormat("en", { style: "currency", currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(0);
  return (
    <section className="ix-section ix-band ag pp-band" aria-labelledby="plans-title" data-plain="">
      <h2 id="plans-title" className="sr-only">Plans</h2>
      <div className="pp-plans" style={{ "--n": plans.length } as React.CSSProperties} data-reveal="up">
        {plans.map((plan) => {
          const paid = Number(plan.price) > 0;
          return (
            <article key={plan.name} className={`ag-card pp-plan ${plan.featured ? "is-featured" : ""}`}>
              <div className="pp-plan-top">
                <h3>{plan.name}</h3>
                {plan.featured && <span className="ix-caps pp-popular">Most popular</span>}
              </div>
              <p className="pp-plan-desc">{plan.description}</p>
              <div className="pp-price"><b>{paid ? show(Number(plan.price)) : zero}</b><span>/ month</span></div>
              <a href={SIGN_UP} className={`btn btn-block ${plan.featured ? "btn-light" : ""}`}>{paid ? `Choose ${plan.name}` : "Start for free"}</a>
              <dl className="pp-specs">
                {(plan.rows || []).map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd><b>{row.value}</b>{row.note ? <span>{row.note}</span> : null}</dd>
                  </div>
                ))}
              </dl>
            </article>
          );
        })}
      </div>
      {enterprise && (
        <article className="ag-card pp-enterprise" data-reveal="up">
          <div className="pp-enterprise-top">
            <div>
              <h3>{enterprise.name}</h3>
              <p>{enterprise.description} Custom amounts, a contract and invoices.</p>
            </div>
            <a href={SALES_LINK} className="btn">Talk to us <Arrow /></a>
          </div>
          <ul className="pp-enterprise-perks">{enterprise.perks.slice(0, 4).map((perk) => <li key={perk}><Tick />{perk}</li>)}</ul>
        </article>
      )}
      <p className="ag-works pp-promises">No card for Free · Change or cancel any time · A spend cap is on by default · Your data is never deleted for a late payment</p>
    </section>
  );
}

function DatabasePricing() {
  const { sizes, dedicated } = usePlans();
  const { show } = useCurrency();
  return (
    <section id="databases" className="ix-section ix-band ag pp-band" aria-labelledby="db-title" data-plain="">
      <SectionHead id="db-title" title="Database pricing" lead="Each project's database comes with your plan. Make it bigger by the hour when you need to, or give a project a server of its own." />
      <div className="pp-db" data-reveal="up">
        <article className="ag-card pp-db-card">
          <span className="ix-caps">On your plan</span>
          <h3>A database of the project's own</h3>
          <ul className="pp-db-facts">
            <li><Tick />Comes with every plan, sized by the plan</li>
            <li><Tick />Grow it to 16 vCPU · 32 GB without a restart</li>
            <li><Tick />Pay only above your plan's size, by the hour</li>
          </ul>
          <table className="pp-rows pp-db-table">
            <caption className="sr-only">Project database sizes and what each costs above the smallest</caption>
            <colgroup><col style={{ width: "34%" }} /><col /><col style={{ width: "30%" }} /></colgroup>
            <thead><tr><th scope="col">Size</th><th scope="col">CPU · memory</th><th scope="col" className="num">A month</th></tr></thead>
            <tbody>
              {sizes.map((d) => (
                <tr key={d.code}><th scope="row">{d.label}</th><td>{d.cpu} vCPU · {d.memoryGb} GB</td><td className="num">{d.month ? `+${show(d.month)}` : "Included"}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="pp-db-foot">Database storage beyond your plan's: {show(400)} per GB a month</p>
        </article>
        <article id="dedicated" className="ag-card pp-db-card">
          <span className="ix-caps">Dedicated server</span>
          <h3>A whole server for one project</h3>
          <ul className="pp-db-facts">
            <li><Tick />In Lagos, on any plan, outside your plan's projects</li>
            <li><Tick />30 GB disk, backups and monitoring included</li>
            <li><Tick />Resize, add storage and read replicas</li>
          </ul>
          <table className="pp-rows pp-db-table">
            <caption className="sr-only">Dedicated server sizes and prices</caption>
            <colgroup><col style={{ width: "34%" }} /><col /><col style={{ width: "30%" }} /></colgroup>
            <thead><tr><th scope="col">Size</th><th scope="col">CPU · memory</th><th scope="col" className="num">A month</th></tr></thead>
            <tbody>
              {dedicated.slice(0, sizes.length || 7).map((z) => (
                <tr key={z.code}><th scope="row">{z.name}</th><td>{z.vcpus} vCPU · {z.memoryGb} GB</td><td className="num">{show(z.month)}</td></tr>
              ))}
            </tbody>
          </table>
          {dedicated.length > (sizes.length || 7) && (
            <details className="pp-more">
              <summary>{dedicated.length - (sizes.length || 7)} larger sizes, up to {dedicated[dedicated.length - 1].vcpus} vCPU · {dedicated[dedicated.length - 1].memoryGb} GB</summary>
              <table className="pp-rows pp-db-table">
                <tbody>
                  {dedicated.slice(sizes.length || 7).map((z) => (
                    <tr key={z.code}><th scope="row">{z.name}</th><td>{z.vcpus} vCPU · {z.memoryGb} GB</td><td className="num">{show(z.month)}</td></tr>
                  ))}
                </tbody>
              </table>
            </details>
          )}
        </article>
      </div>
    </section>
  );
}

function Compare() {
  const { plans, metrics } = usePlans();
  const { show } = useCurrency();
  return (
    <section id="compare" className="ix-section ix-band ag pp-band" aria-labelledby="compare-title" data-plain="">
      <SectionHead id="compare-title" title="Compare plans" lead="Every amount and limit, plan by plan." />
      <div className="pp-surface pp-compare" data-reveal="up">
        <table className="pp-rows">
          <caption className="sr-only">Pawabase Cloud plans compared</caption>
          <colgroup><col style={{ width: "28%" }} />{plans.map((p) => <col key={p.name} />)}</colgroup>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Feature</span></th>
              {plans.map((p) => (
                <th key={p.name} scope="col" className={p.featured ? "is-featured" : ""}>
                  <b>{p.name}</b><small>{Number(p.price) ? `${show(Number(p.price))} / month` : "Free"}</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metrics.map((metric, i) => (
              <Fragment key={metric.label}>
                {metric.group && metric.group !== metrics[i - 1]?.group && (
                  <tr className="pp-group"><th colSpan={plans.length + 1} scope="colgroup">{metric.group}</th></tr>
                )}
                <tr>
                  <th scope="row">{metric.label}{metric.note ? <small>{metric.note}</small> : null}</th>
                  {metric.values.map((value, j) => (
                    <td key={`${metric.label}-${plans[j]?.name}`}>
                      {value === "Included" ? <span aria-label="Included"><Tick /></span> : value === "—" ? <span className="pp-dash" aria-label="Not included">—</span> : value}
                    </td>
                  ))}
                </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const QUESTIONS: [string, string][] = [
  ["Is my database shared with other customers?", "No. Every project, on every plan, has a PostgreSQL database of its own. Your plan sets its size, and on a paid plan you can make it bigger by the hour."],
  ["What does a bigger database cost?", "Only what is above your plan's own size, for the hours it runs that big. Resizing takes effect at once, without a restart, and you can size back down any time."],
  ["What is a dedicated server?", "A whole server for one project's database, separate from the plans. Any organization can add one; it is charged by the hour at the size it runs, from your credits."],
  ["Can I have more projects than my plan includes?", "Yes, on any paid plan. Each project beyond the plan's is charged by the month at the price on its card, for the days it exists."],
  ["What happens when a project reaches its plan's amounts?", "With the spend cap on (the default), that usage stops until next month or until you move up a plan. With it off, the extra is charged from your credits."],
  ["Do credits expire?", "No. Credits you buy never expire. They pay for bigger databases, extra projects, dedicated servers, and usage beyond your plan when the spend cap is off."],
  ["Can I change plans later?", "Yes. Moving up takes effect when Paystack confirms the payment. Moving to Free keeps your plan until the end of the month you paid for."],
  ["Which currencies can I pay in?", "Plans and credits are charged in naira through Paystack. The currency picker shows the prices in your currency as a guide only."],
];

function Questions() {
  return (
    <section className="ix-section" aria-labelledby="questions-title" data-plain="">
      <SectionHead id="questions-title" title="Questions" lead={<>Anything else? Write to <a href={`mailto:${SALES}`}>{SALES}</a>.</>} />
      <div className="pp-faq" data-reveal="up">
        {QUESTIONS.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="ix-statement pp-closing" aria-labelledby="start-title" data-plain="">
      <span className="ix-glow" aria-hidden="true" />
      <h2 id="start-title" data-reveal="up">Start free, with a database of your own.</h2>
      <div className="pp-closing-actions" data-reveal="up">
        <a href={SIGN_UP} className="btn btn-light">Get started <Arrow /></a>
        <a href={SALES_LINK} className="btn">Talk to us</a>
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <SitePage title="Pricing" description="Pawabase Cloud pricing: every project has its own database. Start free, then plans with more projects, bigger databases and longer history. Dedicated servers in Lagos. Billed monthly in naira.">
      <Hero />
      <Plans />
      <DatabasePricing />
      <Compare />
      <Questions />
      <Closing />
    </SitePage>
  );
}
