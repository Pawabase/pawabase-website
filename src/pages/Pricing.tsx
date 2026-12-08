import { Arrow, SectionHead } from "@/components/home/Home";
import { CurrencyPicker } from "@/components/pricing/CurrencyPicker";
import { SitePage } from "@/components/site/SitePage";
import { SiteNav } from "@/components/site/SiteNav";
import { usePlans } from "@/hooks/usePlans";
import { useCurrency } from "@/lib/currency";
import { SIGN_UP } from "@/lib/links";
import "./pricing.css";

/*
 * Pricing, its own page, in the order a buyer reads it:
 *   1. the plans as cards (price, who it is for, the button, then what it adds over the plan below it), Enterprise under them;
 *   2. database pricing: a plan's own database next to a dedicated server, then the sizes and prices of each;
 *   3. every limit, compared in grouped tables;
 *   4. questions, then a last call to start.
 * Numbers come from Cloud's price list (usePlans, with the bundled copy in components/pricing/catalog.json).
 */

const SALES = "teams@pawabase.com";
const SALES_LINK = `mailto:${SALES}?subject=${encodeURIComponent("Pawabase Enterprise")}`;

function Check() {
  return (
    <svg className="pp-check" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="pp-hero" aria-labelledby="page-title" data-plain="">
      <SiteNav />
      <div className="pp-hero-copy">
        <span className="pr-mono pp-eyebrow">Pricing</span>
        <h1 id="page-title" data-reveal="up">Every project gets a database of its own.</h1>
        <p data-reveal="up">Start free with one project. Paid plans add projects, bigger databases, longer history and faster support. No locked features on any plan.</p>
        <div className="pp-hero-tools" data-reveal="up">
          <CurrencyPicker />
          <span>Billed monthly in naira through Paystack</span>
        </div>
      </div>
      <Plans />
    </section>
  );
}

function Plans() {
  const { plans, enterprise } = usePlans();
  const { show, currency } = useCurrency();
  const zero = new Intl.NumberFormat("en", { style: "currency", currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(0);
  return (
    <div className="pp-plans-wrap">
      <div className="pp-plans" style={{ "--n": plans.length } as React.CSSProperties} data-reveal="up">
        {plans.map((plan) => {
          const paid = Number(plan.price) > 0;
          return (
            <article key={plan.name} className={`pp-card ${plan.featured ? "is-featured" : ""}`}>
              <header className="pp-card-head">
                <h3>{plan.name}</h3>
                {plan.featured && <span className="pp-badge">Most popular</span>}
              </header>
              <div className="pp-price">
                <b>{paid ? show(Number(plan.price)) : zero}</b>
                <span>/ month</span>
              </div>
              <p className="pp-card-desc">{plan.description}</p>
              <a href={SIGN_UP} className={`btn btn-block ${plan.featured ? "btn-light" : ""}`}>{paid ? `Start with ${plan.name}` : "Start for free"}</a>
              {plan.highlight && <p className="pp-highlight">{plan.highlight}</p>}
              <div className="pp-features">
                {plan.lead && <span className="pr-mono pp-lead">{plan.lead}</span>}
                <ul>
                  {plan.features.map((f) => (
                    <li key={f}><Check />{f}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      {enterprise && (
        <div className="pp-enterprise" data-reveal="up">
          <div>
            <h3>{enterprise.name}</h3>
            <p>{enterprise.description} Custom amounts, a contract and invoices.</p>
          </div>
          <ul>{enterprise.perks.slice(0, 4).map((perk) => <li key={perk}><Check />{perk}</li>)}</ul>
          <a href={SALES_LINK} className="btn">Talk to us <Arrow /></a>
        </div>
      )}
      <ul className="pp-promises" data-reveal="up">
        <li><Check />No card for the Free plan</li>
        <li><Check />Change or cancel your plan any time</li>
        <li><Check />A spend cap is on by default</li>
        <li><Check />Your data is never deleted for a late payment</li>
      </ul>
    </div>
  );
}

const DATABASE_ROWS: [string, string, string][] = [
  ["What it is", "A PostgreSQL database of the project's own", "A whole server for one project's database"],
  ["Size", "Set by the plan, from 1 vCPU · 1 GB", "Nano (1 vCPU · 2 GB) to 16 vCPU · 64 GB"],
  ["Bigger", "Up to 16 vCPU · 32 GB, by the hour, no restart", "Resize, add storage and read replicas"],
  ["Billing", "Included in the plan; bigger sizes by the hour", "By the hour at the size it runs, from credits"],
  ["Counts toward your plan's projects", "Yes", "No: it is a product of its own"],
  ["Who it is for", "Almost every app", "Heavy traffic, large data, strict isolation"],
];

function DatabasePricing() {
  const { sizes, dedicated } = usePlans();
  const { show } = useCurrency();
  return (
    <section id="databases" className="ix-section pr-sec" aria-labelledby="db-title" data-plain="">
      <SectionHead id="db-title" title="Database pricing" lead="Every project has a database of its own on the plan you choose. When a project outgrows it, make it bigger by the hour, or move it to a dedicated server." />
      <div className="pp-table pp-versus" data-reveal="up">
        <table>
          <caption className="sr-only">A plan's database compared with a dedicated server</caption>
          <thead><tr><th scope="col" /><th scope="col">On your plan</th><th scope="col">Dedicated server</th></tr></thead>
          <tbody>
            {DATABASE_ROWS.map(([label, plan, server]) => (
              <tr key={label}><th scope="row">{label}</th><td>{plan}</td><td>{server}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pp-two" data-reveal="up">
        {sizes.length > 0 && (
          <div className="pp-table">
            <div className="pp-table-title"><h3>Project database sizes</h3><p>Charged only for what is above your plan's own size.</p></div>
            <table>
              <thead><tr><th scope="col">Size</th><th scope="col">CPU · memory</th><th scope="col" className="num">A month</th></tr></thead>
              <tbody>
                {sizes.map((d) => (
                  <tr key={d.code}><th scope="row">{d.label}</th><td>{d.cpu} vCPU · {d.memoryGb} GB</td><td className="num">{d.month ? `+${show(d.month)}` : "Included"}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {dedicated.length > 0 && (
          <div id="dedicated" className="pp-table">
            <div className="pp-table-title"><h3>Dedicated servers</h3><p>In Lagos. Any plan can add one. Includes a 30 GB disk, backups and monitoring.</p></div>
            <table>
              <thead><tr><th scope="col">Size</th><th scope="col">CPU · memory</th><th scope="col" className="num">An hour</th><th scope="col" className="num">A month</th></tr></thead>
              <tbody>
                {dedicated.map((z) => (
                  <tr key={z.code}><th scope="row">{z.name}</th><td>{z.vcpus} vCPU · {z.memoryGb} GB</td><td className="num">{show(z.hour)}</td><td className="num">{show(z.month)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

function Compare() {
  const { plans, metrics } = usePlans();
  const { show } = useCurrency();
  const groups: { name: string; rows: typeof metrics }[] = [];
  for (const m of metrics) {
    const name = m.group || "More";
    const last = groups[groups.length - 1];
    if (last && last.name === name) last.rows.push(m);
    else groups.push({ name, rows: [m] });
  }
  return (
    <section id="compare" className="ix-section pr-sec" aria-labelledby="compare-title" data-plain="">
      <SectionHead id="compare-title" title="Compare plans" lead="Every amount and limit, plan by plan." />
      <div className="pp-compare-head" data-reveal="up" aria-hidden="true">
        <span />
        {plans.map((p) => (
          <span key={p.name} className={p.featured ? "is-featured" : ""}><b>{p.name}</b><small>{Number(p.price) ? `${show(Number(p.price))} / month` : "Free"}</small></span>
        ))}
      </div>
      <div className="pp-groups">
        {groups.map((group) => (
          <div key={group.name} className="pp-table pp-compare" data-reveal="up">
            <div className="pp-table-title"><h3>{group.name}</h3></div>
            <table>
              <caption className="sr-only">{group.name}, by plan</caption>
              <colgroup><col className="pp-col-label" />{plans.map((p) => <col key={p.name} />)}</colgroup>
              <thead className="sr-only"><tr><th scope="col">Feature</th>{plans.map((p) => <th key={p.name} scope="col">{p.name}</th>)}</tr></thead>
              <tbody>
                {group.rows.map((metric) => (
                  <tr key={metric.label}>
                    <th scope="row">{metric.label}{metric.note ? <small>{metric.note}</small> : null}</th>
                    {metric.values.map((value, j) => (
                      <td key={`${metric.label}-${plans[j]?.name}`} className={plans[j]?.featured ? "is-featured" : ""}>
                        {value === "Included" ? <span className="pp-yes" aria-label="Included"><Check /></span> : value === "—" ? <span className="pp-no" aria-label="Not included">—</span> : value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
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
    <section className="ix-section pr-sec" aria-labelledby="questions-title" data-plain="">
      <SectionHead id="questions-title" title="Questions" lead={<>Anything else? Write to <a href={`mailto:${SALES}`}>{SALES}</a>.</>} />
      <div className="pr-questions" data-reveal="up">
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
    <section className="ix-section pr-sec" aria-labelledby="start-title" data-plain="">
      <div className="pp-closing" data-reveal="up">
        <h2 id="start-title">Start free, with a database of your own.</h2>
        <p>One project on the Free plan, no card. Move up when your app does.</p>
        <div className="pp-closing-actions">
          <a href={SIGN_UP} className="btn btn-light">Get started <Arrow /></a>
          <a href={SALES_LINK} className="btn">Talk to us</a>
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <SitePage title="Pricing" description="Pawabase Cloud pricing: every project has its own database. Start free, then plans with more projects, bigger databases and longer history. Dedicated servers in Lagos. Billed monthly in naira.">
      <Hero />
      <DatabasePricing />
      <Compare />
      <Questions />
      <Closing />
    </SitePage>
  );
}
