import { Fragment, useState, type ReactNode } from "react";
import { ArrowDown2, TickCircle } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { CurrencyPicker } from "@/components/pricing/CurrencyPicker";
import type { Plan } from "@/components/pricing/plans";
import { usePlans } from "@/hooks/usePlans";
import { useCurrency } from "@/lib/currency";
import { SIGN_UP, SOURCE } from "@/lib/links";

/*
 * Pricing in the site's bordered layout: no cards and no shadows. Each part is a band between the rails with a line across the
 * window under it, and the plans and the questions are cells divided by hairlines. Numbers come from Cloud's price list (usePlans,
 * with the bundled copy in components/pricing/catalog.json).
 */

const SALES = "teams@pawabase.com";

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
      <h2 className="m-0 max-w-[760px] text-balance text-[28px] font-[350] leading-[1.1] tracking-[-0.025em] text-(--ink)">{title} <span className="text-(--soft)">{rest}</span></h2>
    </div>
  );
}
const Tick = () => <TickCircle size={16} color="#6cc392" variant="Bold" className="shrink-0" />;

/** One of a few choices, in a single quiet control. */
function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: [T, ReactNode][]; value: T; onChange: (next: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-[10px] border border-(--line) bg-(--panel) p-[3px] max-lg:flex-wrap">
      {options.map(([code, text]) => (
        <button key={code} type="button" role="radio" aria-checked={code === value} onClick={() => onChange(code)}
          className={`h-8 rounded-[8px] px-3.5 text-[12px] transition-colors ${code === value ? "bg-(--key) text-(--key-ink) [&_span]:text-[#17713f]" : "text-(--soft) hover:text-(--ink) [&_span]:text-(--t-ok)"}`}>
          {text}
        </button>
      ))}
    </div>
  );
}

function Hero({ yearly, setYearly }: { yearly: boolean; setYearly: (next: boolean) => void }) {
  return (
    <Band className="flex flex-col items-center px-[56px] pb-16 pt-24 text-center max-lg:px-6 max-lg:pt-14">
      <h1 className="m-0 max-w-[820px] text-balance text-[45px] font-[350] leading-[1.04] tracking-[-0.03em] text-(--ink) max-lg:text-[30px]">Run it yourself for free. Or let us run it.</h1>
      <p className="m-0 mt-5 max-w-[540px] text-balance text-[15px] leading-[1.5] text-(--soft)">Every plan comes with credit for servers, so your first project is already paid for.</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Choice label="How often you pay" value={yearly ? "year" : "month"} onChange={(next) => setYearly(next === "year")}
          options={[["month", "Monthly"], ["year", <>Yearly <span>2 months free</span></>]]} />
        <CurrencyPicker />
      </div>
    </Band>
  );
}

const button = "flex h-10 items-center justify-center rounded-[10px] text-[12.5px] no-underline transition-opacity hover:opacity-90";

function Cell({ name, about, price, under, action, featured, children }: { name: string; about: string; price: string; under: string; action: ReactNode; featured?: boolean; children: ReactNode }) {
  return (
    <article className={`flex flex-col border-r border-(--line) px-7 pb-8 pt-10 max-lg:border-b ${featured ? "bg-(--sunk)" : ""}`}>
      <h3 className="m-0 text-[15px] font-[350] text-(--ink)">{name}</h3>
      <p className="m-0 mt-2 min-h-[42px] text-[12.5px] leading-[1.5] text-(--soft)">{about}</p>
      <p className="m-0 mt-6 flex items-baseline gap-1.5">
        <b className="text-[28px] font-normal tracking-[-0.03em] text-(--ink)">{price}</b>
        {under !== "" && <span className="text-[12px] text-(--soft)">/ month</span>}
      </p>
      <p className="m-0 mt-1 min-h-[20px] text-[12px] text-(--soft)">{under}</p>
      <div className="mt-5">{action}</div>
      <dl className="m-0 mt-6 flex flex-col">{children}</dl>
    </article>
  );
}
function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-[7px]">
      <dt className="text-[12px] text-(--soft)">{label}</dt>
      <dd className="m-0 text-right text-[12px] text-(--ink)">{value}</dd>
    </div>
  );
}

function Plans({ yearly }: { yearly: boolean }) {
  const { plans } = usePlans();
  const { show, zero } = useCurrency();
  const priceOf = (plan: Plan) => show(yearly ? plan.yearly / 12 : Number(plan.price));
  return (
    <Band>
      <h2 className="sr-only">Plans</h2>
      <div className="grid border-l border-(--line) max-lg:!grid-cols-1" style={{ gridTemplateColumns: `repeat(${plans.length + 1}, minmax(0, 1fr))` }}>
        <Cell name="Open source" about="The whole of Pawabase, on a server you run." price={zero} under=""
          action={<a href={SOURCE} className={`${button} border border-(--line) text-(--ink)`}>Get the code</a>}>
          <Line label="Server" value="Your own" />
          <Line label="Features" value="All of them" />
          <Line label="Limits" value="Set by you" />
          <Line label="Backups" value="Run by you" />
          <Line label="Support" value="Community" />
        </Cell>
        {plans.map((plan) => (
          <Cell key={plan.key} name={plan.name} about={plan.description} price={priceOf(plan)} featured={plan.featured}
            under={yearly ? `${show(plan.yearly)} paid once a year` : "Paid every month"}
            action={<a href={SIGN_UP} className={`${button} ${plan.featured ? "bg-(--key) text-(--key-ink)" : "border border-(--line) text-(--ink)"}`}>Choose {plan.name}</a>}>
            {plan.rows.map((row) => <Line key={row.label} label={row.label} value={row.naira == null ? row.value : `${show(row.naira)} a month`} />)}
          </Cell>
        ))}
      </div>
      <p className="m-0 border-l border-r border-t border-(--line) px-7 py-5 text-[12.5px] text-(--soft)">
        Cards are charged in naira, at one fixed rate. Need more than Enterprise? <a href={`mailto:${SALES}`} className="text-(--ink) underline underline-offset-4">Write to us</a>.
      </p>
    </Band>
  );
}

const gb = (n: number) => (n < 1 ? `${n * 1_024} MB` : `${n} GB`);
const country = (code: string) => { try { return new Intl.DisplayNames("en", { type: "region" }).of(code) || code; } catch { return code; } };

/** What a server costs, in each region: the plan's credit pays for these. */
function Servers() {
  const { catalog } = usePlans();
  const { show } = useCurrency();
  const [code, setCode] = useState((catalog.regions.find((r) => r.open) || catalog.regions[0]).code);
  const [asked, setAsked] = useState("everyday");
  const region = catalog.regions.find((r) => r.code === code) || catalog.regions[0];
  const sold = catalog.servers.filter((s) => region.hours[s.code]);
  const families = catalog.families.filter((f) => sold.some((s) => s.family === f.key));
  const family = families.find((f) => f.key === asked) || families[0];
  const servers = sold.filter((s) => s.family === family.key);
  const head = "pb-3 font-normal";
  return (
    <Band>
      <div id="servers" />
      <Head title="Servers." rest="Each project runs on one of its own, charged by the hour. Your plan's credit pays first." tight />
      <div className="px-[56px] pb-20 max-lg:px-6 max-lg:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Choice label="Kind of server" value={family.key} onChange={setAsked} options={families.map((f) => [f.key, f.label])} />
          <label className="relative inline-flex items-center">
            <span className="sr-only">Region</span>
            <select value={region.code} onChange={(event) => setCode(event.target.value)}
              className="h-9 cursor-pointer appearance-none rounded-[8px] border border-(--line) bg-transparent pl-3.5 pr-9 text-[12px] text-(--ink) outline-offset-2">
              {catalog.regions.map((r) => <option key={r.code} value={r.code} disabled={!r.open}>{r.name === country(r.country) ? r.name : `${r.name}, ${country(r.country)}`}</option>)}
            </select>
            <ArrowDown2 size={13} color="currentColor" className="pointer-events-none absolute right-3 text-(--soft)" />
          </label>
        </div>
        <p className="m-0 mt-5 text-[12.5px] text-(--soft)">{family.summary}.</p>
        <div className="overflow-x-auto">
          <table className="mt-6 w-full min-w-[560px] border-collapse text-[12.5px]">
            <thead><tr className="text-left text-[12px] text-(--faint)"><th className={head}>Size</th><th className={head}>Memory</th><th className={head}>CPU</th><th className={head}>Disk</th><th className={`${head} text-right`}>An hour</th><th className={`${head} text-right`}>A month</th></tr></thead>
            <tbody>{servers.map((s) => (
              <tr key={s.code} className="border-t border-(--line) tabular-nums">
                <th scope="row" className="py-3 text-left font-normal text-(--ink)">{s.name}</th>
                <td className="py-3 text-(--soft)">{gb(s.memory_gb)}</td>
                <td className="py-3 text-(--soft)">{s.shared_cpu ? "Shared" : `${s.vcpus} vCPU`}</td>
                <td className="py-3 text-(--soft)">{s.disk_gb} GB</td>
                <td className="py-3 text-right text-(--soft)">{show(region.hours[s.code] / catalog.minor_unit, 4)}</td>
                <td className="py-3 text-right text-(--ink)">{show((region.hours[s.code] / catalog.minor_unit) * catalog.hours_per_month)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p className="m-0 mt-6 text-[12.5px] text-(--soft)">A bigger disk is {show(region.disk_gb_month / catalog.minor_unit)} per GB a month.</p>
      </div>
    </Band>
  );
}

const UNIT: Record<string, string> = { GB: "per GB", "GB-month": "per GB a month", users: "per user", messages: "messages" };

/** What goes past a plan's amounts. */
function Beyond() {
  const { catalog } = usePlans();
  const { show } = useCurrency();
  const meters = catalog.meters.filter((m) => m.price > 0 && m.key !== "builder_extra");
  return (
    <Band>
      <Head title="Past your plan's amounts." rest="Usage stops there. Turn the spend cap off to keep going at these prices." tight />
      <dl className="m-0 px-[56px] pb-20 max-lg:px-6 max-lg:pb-14">
        {meters.map((m) => (
          <div key={m.key} className="flex items-baseline justify-between gap-6 border-t border-(--line) py-3 text-[12.5px]">
            <dt className="text-(--ink)">{m.label}{m.key === "bandwidth" && <span className="text-(--faint)"> (always charged)</span>}</dt>
            <dd className="m-0 text-right tabular-nums text-(--soft)">{show(m.price / catalog.minor_unit, 4)} {m.per === 1 ? UNIT[m.unit] || m.unit : `per ${m.per / 1_000_000} million ${m.unit}`}</dd>
          </div>
        ))}
      </dl>
    </Band>
  );
}

const GROUP_LINES: Record<string, string> = {
  Servers: "What each project runs on, and how it is kept safe.",
  "Included each month": "Usage your plan covers before anything else is charged.",
  "Logs and analytics": "How far back you can look.",
  Security: "For your team and the people who use your app.",
  Support: "How we help.",
};

function Value({ v }: { v: string }) {
  if (v === "—") return <span aria-label="Not included" className="text-(--faint)">—</span>;
  if (v === "Included") return <span className="flex items-center gap-2"><Tick /><span className="sr-only">Included</span></span>;
  return <span className="flex items-center gap-2"><Tick />{v}</span>;
}

function Compare({ yearly }: { yearly: boolean }) {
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
              <h2 id="compare-title" className="m-0 text-[22px] font-normal leading-[1.15] tracking-[-0.02em] text-(--ink)">Compare plans</h2>
              <span className="mt-1 text-[13px] text-(--soft)">Every amount and limit on Pawabase Cloud.</span>
            </div>
            {plans.map((p) => (
              <div key={p.name} className={`flex flex-col justify-end border-l border-(--line) px-5 pb-6 pt-16 ${p.featured ? "bg-(--sunk)" : ""}`}>
                <b className="text-[14px] font-normal text-(--ink)">{p.name}</b>
                <span className="text-[12px] text-(--soft)">{show(yearly ? p.yearly / 12 : Number(p.price))} / month</span>
                <a href={SIGN_UP} className={`mt-4 flex h-9 items-center justify-center rounded-[9px] text-[12.5px] no-underline transition-opacity hover:opacity-90 ${p.featured ? "bg-(--key) text-(--key-ink)" : "border border-(--line) text-(--ink)"}`}>
                  Choose {p.name}
                </a>
              </div>
            ))}
          </div>
          {metrics.map((m, i) => (
            <Fragment key={m.label}>
              {m.group && m.group !== metrics[i - 1]?.group && (
                <div className="grid border-b border-(--line)" style={{ gridTemplateColumns: cols }}>
                  <div className="px-[56px] pb-4 pt-12 max-lg:px-6">
                    <p className="m-0 text-[14.5px] font-normal text-(--ink)">{m.group}</p>
                    {GROUP_LINES[m.group] && <p className="m-0 mt-1 text-[12.5px] text-(--soft)">{GROUP_LINES[m.group]}</p>}
                  </div>
                  {plans.map((p) => <div key={p.name} className={`border-l border-(--line) ${p.featured ? "bg-(--sunk)" : ""}`} />)}
                </div>
              )}
              <div className="grid border-b border-(--line) text-[12.5px] last:border-b-0" style={{ gridTemplateColumns: cols }}>
                <div className="px-[56px] py-4 max-lg:px-6">
                  <span className="text-(--ink)">{m.label}</span>
                  {m.note && <span className="mt-0.5 block text-[12px] text-(--faint)">{m.note}</span>}
                </div>
                {m.values.map((v, j) => (
                  <div key={`${m.label}-${plans[j]?.name}`} className={`flex items-center border-l border-(--line) px-5 py-4 text-(--ink) ${plans[j]?.featured ? "bg-(--sunk)" : ""}`}><Value v={m.naira ? show(m.naira[j]) : v} /></div>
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
      <img src="/people/honour.png" alt="Honour" width={88} height={88} className="size-[88px] rounded-full bg-(--panel-2) object-cover" />
      <p className="m-0 mt-8 max-w-[760px] text-[21px] font-normal leading-[1.3] tracking-[-0.015em] text-(--ink) max-lg:text-[17px]">
        “I'm super bullish on Pawabase. It already does what used to take a whole backend team, and it's only getting started.”
      </p>
      <p className="m-0 mt-6 text-[12.5px] text-(--ink)">Honour</p>
      <p className="m-0 mt-0.5 text-[12px] text-(--soft)">CEO, Pxxl</p>
    </Band>
  );
}

const QUESTIONS: [string, string][] = [
  ["Is Pawabase really free?", "Yes, when you run it yourself. The code is open source, with every feature in it. You pay only for the server you put it on. Pawabase Cloud is the paid version, where we run it for you."],
  ["What does the credit pay for?", "Servers and their disks. The credit on Base keeps one Nano project running all month in most regions. When it is used up, servers use credits you buy."],
  ["How does paying yearly work?", "You pay for ten months and get twelve. Your credit still arrives every month. If you change plans before the year is over, what is unused of it goes to your credits."],
  ["Can I have more than one project?", "Yes, on every plan. Each one runs on a server of its own, so each one uses credit while it runs."],
  ["What happens when I reach my plan's amounts?", "With the spend cap on, which is how you start, that usage stops until next month. With it off, the extra is charged from your credits. Traffic is always charged."],
  ["Do credits expire?", "Credits you buy never expire. Credit from your plan is for the month, and what is left carries over once."],
  ["Can I cancel?", "Any time. Your plan stays until the end of the month or year you paid for."],
  ["Which currency do I pay in?", "Cards are charged in naira through Paystack, and your bank converts it. The prices in dollars use one fixed rate."],
];

function Questions() {
  return (
    <section className="relative z-[1] border-b border-(--line)" aria-labelledby="faq-title">
      <div className="relative mx-auto grid w-[1320px] max-w-[calc(100%-32px)] grid-cols-[360px_1fr] max-lg:grid-cols-1">
        <div className="border-r border-(--line) px-[56px] py-24 max-lg:border-b max-lg:border-r-0 max-lg:px-6 max-lg:py-16">
          <h2 id="faq-title" className="m-0 text-[26px] font-normal leading-[1.1] tracking-[-0.02em] text-(--ink)">Frequently asked questions</h2>
          <p className="m-0 mt-4 text-[13px] leading-[1.55] text-(--soft)">Anything else? Write to <a href={`mailto:${SALES}`} className="text-(--ink) underline underline-offset-4">{SALES}</a>.</p>
        </div>
        <div className="px-[56px] py-20 max-lg:px-6 max-lg:py-10">
          {QUESTIONS.map(([q, a]) => (
            <details key={q} className="group border-b border-(--line) py-5 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[14px] text-(--ink)">
                {q}<ArrowDown2 size={16} color="var(--soft)" className="shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="m-0 mt-3 max-w-[680px] text-[13px] leading-[1.6] text-(--soft)">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  return (
    <Shell title="Pricing | Pawabase" description="Run Pawabase yourself for free, or on Pawabase Cloud from $10 a month. Every plan comes with credit for servers, and a year costs ten months.">
      <Hero yearly={yearly} setYearly={setYearly} />
      <Plans yearly={yearly} />
      <Servers />
      <Beyond />
      <Compare yearly={yearly} />
      <Quote />
      <Questions />
    </Shell>
  );
}
