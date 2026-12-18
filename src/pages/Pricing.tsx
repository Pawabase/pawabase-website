import { Fragment, type ReactNode } from "react";
import { Add, ArrowDown2, ArrowRight2, TickCircle } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { CurrencyPicker } from "@/components/pricing/CurrencyPicker";
import { usePlans } from "@/hooks/usePlans";
import { useCurrency } from "@/lib/currency";
import { SIGN_UP } from "@/lib/links";

/*
 * Pricing in the site's bordered layout: no cards and no shadows. Each part is a band between the rails with a line across the
 * window under it, and the plans, the database offers and the questions are cells divided by hairlines. Numbers come from Cloud's
 * price list (usePlans, with the bundled copy in components/pricing/catalog.json).
 */

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";
const SALES = "teams@pawabase.com";
const SALES_LINK = `mailto:${SALES}?subject=${encodeURIComponent("Pawabase Enterprise")}`;

function Band({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className="relative z-[1] border-b border-(--line)">
      <div className={`relative mx-auto w-[1320px] max-w-[calc(100%-32px)] ${className}`}>{children}</div>
    </section>
  );
}
function Head({ title, rest, tight }: { title: string; rest: ReactNode; tight?: boolean }) {
  return (
    <div className={`px-[56px] pt-24 max-lg:px-6 max-lg:pt-16 ${tight ? "pb-6" : "pb-14"}`}>
      <h2 className="m-0 max-w-[760px] text-[36px] font-medium leading-[1.1] tracking-[-0.025em] text-(--ink)">{title} <span className="text-(--soft)">{rest}</span></h2>
    </div>
  );
}
const Tick = () => <TickCircle size={16} color="#2c8a54" variant="Bold" className="shrink-0" />;

function Hero() {
  return (
    <Band className="flex flex-col items-center px-[56px] pb-20 pt-28 text-center max-lg:px-6 max-lg:pt-16">
      <span className="text-[15px] text-(--ink)">Pricing</span>
      <h1 className="m-0 mt-5 max-w-[820px] text-[56px] font-medium leading-[1.04] tracking-[-0.03em] text-(--ink) max-lg:text-[38px]">Every project gets a database of its own.</h1>
      <p className="m-0 mt-6 max-w-[560px] text-[18px] leading-[1.5] text-(--soft)">Start free. Pay for more projects, bigger databases and faster support when you need them.</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <CurrencyPicker />
        <span className="text-[13.5px] text-(--soft)">Billed monthly in naira</span>
      </div>
    </Band>
  );
}

function Plans() {
  const { plans, enterprise } = usePlans();
  const { show, currency } = useCurrency();
  const zero = new Intl.NumberFormat("en", { style: "currency", currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(0);
  return (
    <Band>
      <h2 className="sr-only">Plans</h2>
      <div className="grid border-l border-(--line) max-lg:grid-cols-1" style={{ gridTemplateColumns: `repeat(${plans.length}, minmax(0, 1fr))` }}>
        {plans.map((plan) => {
          const paid = Number(plan.price) > 0;
          return (
            <article key={plan.name} className={`flex flex-col border-r border-(--line) px-7 pb-8 pt-10 max-lg:border-b ${plan.featured ? "bg-(--sunk)" : ""}`}>
              <div className="flex items-center justify-between">
                <h3 className="m-0 text-[18px] font-medium text-(--ink)">{plan.name}</h3>
                {plan.featured && <span className={`${mono} text-[10.5px] uppercase tracking-[0.08em] text-[#3b5bc8]`}>Most popular</span>}
              </div>
              <p className="m-0 mt-2 min-h-[63px] text-[14px] leading-[1.5] text-(--soft)">{plan.description}</p>
              <p className="m-0 mt-6 flex items-baseline gap-1.5">
                <b className="text-[36px] font-medium tracking-[-0.03em] text-(--ink)">{paid ? show(Number(plan.price)) : zero}</b>
                <span className="text-[13px] text-(--soft)">/ month</span>
              </p>
              <a href={SIGN_UP} className={`mt-6 flex h-10 items-center justify-center rounded-[10px] text-[14px] no-underline transition-opacity hover:opacity-90 ${plan.featured ? "bg-(--key) text-(--key-ink)" : "bg-(--tone)/[0.06] text-(--ink)"}`}>
                {paid ? `Choose ${plan.name}` : "Start for free"}
              </a>
              <dl className="m-0 mt-7 flex flex-col">
                {(plan.rows || []).map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-3 py-[7px]">
                    <dt className="text-[13px] text-(--soft)">{row.label}</dt>
                    <dd className="m-0 text-right text-[13px] text-(--ink)">{row.value}{row.note && <span className="block text-[11.5px] text-(--faint)">{row.note}</span>}</dd>
                  </div>
                ))}
              </dl>
            </article>
          );
        })}
      </div>
      {enterprise && (
        <div className="grid grid-cols-[1fr_auto] items-center gap-10 border-l border-r border-t border-(--line) px-7 py-10 max-lg:grid-cols-1">
          <div>
            <h3 className="m-0 text-[18px] font-medium text-(--ink)">{enterprise.name}</h3>
            <p className="m-0 mt-2 max-w-[560px] text-[14px] leading-[1.5] text-(--soft)">{enterprise.description} Custom amounts, a contract and invoices.</p>
            <ul className="m-0 mt-5 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
              {enterprise.perks.slice(0, 4).map((perk) => <li key={perk} className="flex items-center gap-2 text-[13.5px] text-(--ink)"><Tick />{perk}</li>)}
            </ul>
          </div>
          <a href={SALES_LINK} className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-(--tone)/[0.06] px-4 text-[14px] text-(--ink) no-underline">Talk to us <ArrowRight2 size={13} color="currentColor" /></a>
        </div>
      )}
      <p className="m-0 border-l border-r border-t border-(--line) px-7 py-5 text-[13.5px] text-(--soft)">No card for Free · Change or cancel any time · A spend cap is on by default · Your data is never deleted for a late payment</p>
    </Band>
  );
}

function SizeTable({ rows }: { rows: [string, string, string][] }) {
  return (
    <table className="mt-6 w-full border-collapse text-[13.5px]">
      <thead><tr className="text-left text-[12px] text-(--faint)"><th className="pb-2 font-normal">Size</th><th className="pb-2 font-normal">CPU · memory</th><th className="pb-2 text-right font-normal">A month</th></tr></thead>
      <tbody>{rows.map(([a, b, c]) => <tr key={a} className="border-t border-(--line)"><th scope="row" className="py-2.5 text-left font-normal text-(--ink)">{a}</th><td className={`${mono} py-2.5 text-[12.5px] text-(--soft)`}>{b}</td><td className="py-2.5 text-right text-(--ink)">{c}</td></tr>)}</tbody>
    </table>
  );
}
function DatabasePricing() {
  const { sizes, dedicated } = usePlans();
  const { show } = useCurrency();
  const n = sizes.length || 7;
  const cell = "flex flex-col px-[56px] py-12 max-lg:px-6";
  return (
    <Band>
      <div id="databases" />
      <Head title="Database pricing." rest="Each project's database comes with your plan. Grow it by the hour, or give a project a server of its own." />
      <div className="grid grid-cols-2 border-t border-(--line) max-lg:grid-cols-1">
        <div className={`${cell} border-r border-(--line) max-lg:border-b max-lg:border-r-0`}>
          <span className={`${mono} text-[11px] uppercase tracking-[0.08em] text-(--faint)`}>On your plan</span>
          <h3 className="m-0 mt-3 text-[20px] font-medium text-(--ink)">A database of the project's own</h3>
          <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0 text-[14px] text-(--ink)">
            <li className="flex gap-2"><Tick />Comes with every plan, sized by the plan</li>
            <li className="flex gap-2"><Tick />Grow it to 16 vCPU · 32 GB without a restart</li>
            <li className="flex gap-2"><Tick />Pay only above your plan's size, by the hour</li>
          </ul>
          <SizeTable rows={sizes.map((d) => [d.label, `${d.cpu} vCPU · ${d.memoryGb} GB`, d.month ? `+${show(d.month)}` : "Included"])} />
          <p className="m-0 mt-5 text-[13px] text-(--soft)">Database storage beyond your plan's: {show(400)} per GB a month</p>
        </div>
        <div id="dedicated" className={cell}>
          <span className={`${mono} text-[11px] uppercase tracking-[0.08em] text-(--faint)`}>Dedicated server</span>
          <h3 className="m-0 mt-3 text-[20px] font-medium text-(--ink)">A whole server for one project</h3>
          <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0 text-[14px] text-(--ink)">
            <li className="flex gap-2"><Tick />In Lagos, on any plan, outside your plan's projects</li>
            <li className="flex gap-2"><Tick />30 GB disk, backups and monitoring included</li>
            <li className="flex gap-2"><Tick />Resize, add storage and read replicas</li>
          </ul>
          <SizeTable rows={dedicated.slice(0, n).map((z) => [z.name, `${z.vcpus} vCPU · ${z.memoryGb} GB`, show(z.month)])} />
          {dedicated.length > n && (
            <details className="group mt-4">
              <summary className="flex cursor-pointer list-none items-center gap-1.5 text-[13px] text-(--soft) hover:text-(--ink)"><Add size={14} color="currentColor" className="transition-transform group-open:rotate-45" />{dedicated.length - n} larger sizes, up to {dedicated[dedicated.length - 1].vcpus} vCPU · {dedicated[dedicated.length - 1].memoryGb} GB</summary>
              <SizeTable rows={dedicated.slice(n).map((z) => [z.name, `${z.vcpus} vCPU · ${z.memoryGb} GB`, show(z.month)])} />
            </details>
          )}
        </div>
      </div>
    </Band>
  );
}

const GROUP_LINES: Record<string, string> = {
  "Projects and databases": "What each project gets, and what more of it costs.",
  "Included each month": "Usage your plan covers before anything else is charged.",
  Email: "Mail from Pawabase's own sender, or through your provider.",
  Traffic: "How much each project handles at once.",
  "Logs and history": "How long records are kept for you to look back on.",
  More: "Environments and backups.",
  Support: "How we help, and how fast.",
};

function Value({ v }: { v: string }) {
  if (v === "—") return <span aria-label="Not included" className="text-(--faint)">—</span>;
  if (v === "Included") return <span className="flex items-center gap-2"><Tick /><span className="sr-only">Included</span></span>;
  return <span className="flex items-center gap-2"><Tick />{v}</span>;
}

function Compare() {
  const { plans, metrics } = usePlans();
  const { show } = useCurrency();
  const cols = `minmax(0,1.35fr) repeat(${plans.length}, minmax(0,1fr))`;
  return (
    <section id="compare" className="relative z-[1] border-b border-(--line)" aria-labelledby="compare-title">
      <div className="relative mx-auto w-[1320px] max-w-[calc(100%-32px)] max-lg:overflow-x-auto">
        <div className="min-w-[900px]">
          {/* the header stays in view while the rows scroll under it */}
          <div className="sticky top-14 z-[3] grid border-b border-(--line) bg-(--page) lg:top-14" style={{ gridTemplateColumns: cols }}>
            <div className="flex flex-col justify-end px-[56px] pb-6 pt-16 max-lg:px-6">
              <h2 id="compare-title" className="m-0 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-(--ink)">Compare plans</h2>
              <span className="mt-1 text-[14.5px] text-(--soft)">Every amount and limit, plan by plan.</span>
            </div>
            {plans.map((p) => (
              <div key={p.name} className={`flex flex-col justify-end border-l border-(--line) px-5 pb-6 pt-16 ${p.featured ? "bg-(--sunk)" : ""}`}>
                <b className="text-[16px] font-medium text-(--ink)">{p.name}</b>
                <span className="text-[13px] text-(--soft)">{Number(p.price) ? `${show(Number(p.price))} / month` : "Free"}</span>
                <a href={SIGN_UP} className={`mt-4 flex h-9 items-center justify-center rounded-[9px] text-[13.5px] no-underline transition-opacity hover:opacity-90 ${p.featured ? "bg-(--key) text-(--key-ink)" : "bg-(--tone)/[0.06] text-(--ink)"}`}>
                  {Number(p.price) ? `Choose ${p.name}` : "Start free"}
                </a>
              </div>
            ))}
          </div>
          {metrics.map((m, i) => (
            <Fragment key={m.label}>
              {m.group && m.group !== metrics[i - 1]?.group && (
                <div className="grid border-b border-(--line)" style={{ gridTemplateColumns: cols }}>
                  <div className="px-[56px] pb-4 pt-12 max-lg:px-6">
                    <p className="m-0 text-[17px] font-medium text-(--ink)">{m.group}</p>
                    {GROUP_LINES[m.group] && <p className="m-0 mt-1 text-[13.5px] text-(--soft)">{GROUP_LINES[m.group]}</p>}
                  </div>
                  {plans.map((p) => <div key={p.name} className={`border-l border-(--line) ${p.featured ? "bg-(--sunk)" : ""}`} />)}
                </div>
              )}
              <div className="grid border-b border-(--line) text-[14px] last:border-b-0" style={{ gridTemplateColumns: cols }}>
                <div className="px-[56px] py-4 max-lg:px-6">
                  <span className="text-(--ink)">{m.label}</span>
                  {m.note && <span className="mt-0.5 block text-[12.5px] text-(--faint)">{m.note}</span>}
                </div>
                {m.values.map((v, j) => (
                  <div key={`${m.label}-${plans[j]?.name}`} className={`flex items-center border-l border-(--line) px-5 py-4 text-(--ink) ${plans[j]?.featured ? "bg-(--sunk)" : ""}`}><Value v={v} /></div>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <Band className="flex flex-col items-center px-[56px] py-24 text-center max-lg:px-6 max-lg:py-16">
      {/* NOTE: the quote's second sentence was drafted for Honour; get his sign-off on the wording before this goes live */}
      <img src="/people/honour.png" alt="Honour" width={88} height={88} className="size-[88px] rounded-full bg-(--panel-2) object-cover in-data-[theme=dark]:bg-[#e9eaed]" />
      <p className="m-0 mt-8 max-w-[760px] text-[26px] font-medium leading-[1.3] tracking-[-0.015em] text-(--ink) max-lg:text-[21px]">
        “I'm super bullish on Pawabase. It already does what used to take a whole backend team, and it's only getting started.”
      </p>
      <p className="m-0 mt-6 text-[14px] text-(--ink)">Honour</p>
      <p className="m-0 mt-0.5 text-[13px] text-(--soft)">CEO, Pxxl</p>
    </Band>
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
    <section className="relative z-[1] border-b border-(--line)" aria-labelledby="faq-title">
      <div className="relative mx-auto grid w-[1320px] max-w-[calc(100%-32px)] grid-cols-[360px_1fr] max-lg:grid-cols-1">
        <div className="border-r border-(--line) px-[56px] py-24 max-lg:border-b max-lg:border-r-0 max-lg:px-6 max-lg:py-16">
          <h2 id="faq-title" className="m-0 text-[32px] font-medium leading-[1.1] tracking-[-0.02em] text-(--ink)">Frequently asked questions</h2>
          <p className="m-0 mt-4 text-[14.5px] leading-[1.55] text-(--soft)">Anything else? Write to <a href={`mailto:${SALES}`} className="text-(--ink) underline underline-offset-4">{SALES}</a>.</p>
        </div>
        <div className="px-[56px] py-20 max-lg:px-6 max-lg:py-10">
          {QUESTIONS.map(([q, a]) => (
            <details key={q} className="group border-b border-(--line) py-5 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[16px] text-(--ink)">
                {q}<ArrowDown2 size={16} color="var(--soft)" className="shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="m-0 mt-3 max-w-[680px] text-[15px] leading-[1.6] text-(--soft)">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <Shell title="Pricing | Pawabase" description="Pawabase Cloud pricing: every project has its own database. Start free, then plans with more projects, bigger databases and longer history. Dedicated servers in Lagos. Billed monthly in naira.">
      <Hero />
      <Plans />
      <DatabasePricing />
      <Compare />
      <Quote />
      <Questions />
    </Shell>
  );
}
