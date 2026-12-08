import catalog from "./catalog.json" with { type: "json" };

export type Plan = {
  key?: string;
  name: string;
  price: string;
  description: string;
  featured?: boolean;
  features: string[];
  /** "Everything in Starter, plus": the plan below it, when there is one. */
  lead?: string;
  /** One line that sets the plan apart, shown in its own box. */
  highlight?: string;
  /** The same rows, in the same order, on every plan's card: what lines the cards up. */
  rows?: { label: string; value: string; note?: string }[];
};

export type PricingMetric = {
  group?: string;
  label: string;
  note?: string;
  values: string[];
};

/** Pawabase Cloud's price list, as `prices.public` answers it (pawabase-cloud/backend/pawacloud/pricing.py `catalog()`). The website reads
 *  it live from Cloud (hooks/usePlans.ts); catalog.json is a copy of it for when Cloud cannot be reached. Regenerate the copy when the
 *  prices change, in pawabase-cloud/backend:
 *    .venv/bin/python -c "import json; from pawacloud import pricing; c = pricing.catalog(); print(json.dumps({k: c[k] for k in ("currency", "minor_unit", "plans", "assurances", "meters", "servers", "hours_per_month", "database_sizes", "database_prices")}, indent=1))" > ../../pawabase-website/src/components/pricing/catalog.json */
export type CatalogPlan = {
  key: string;
  label: string;
  description: string;
  monthly: number;
  compute_credit: number;
  projects: number;
  environments: number;
  backups: number;
  support: string;
  contact: boolean;
  perks?: string[];
  own_emails: number;
  traffic: number[];
  assurances: string[];
  included: Record<string, number>;
  retention: Record<string, number>;
  listed?: boolean;
  database_storage_gb?: number;
  extra_project?: number;
  database_size?: { code: string; label: string; cpu: number; memory_gb: number };
};
export type CatalogServer = { code: string; name: string; vcpus: number; memory_gb: number; hour: number; month: number };
export type CatalogSize = { code: string; label: string; cpu: number; memory_gb: number };
export type Catalog = {
  minor_unit: number; plans: CatalogPlan[]; assurances: Record<string, string>; servers?: CatalogServer[]; hours_per_month?: number;
  database_sizes?: CatalogSize[]; database_prices?: { cpu_hour: number; memory_gb_hour: number; storage_gb_month: number };
};
/** A project database size and what it costs a month above the smallest (1 vCPU · 1 GB), in naira. */
export type DatabaseSize = { code: string; label: string; cpu: number; memoryGb: number; month: number };

const short = (n: number) => (n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(1)}M` : n >= 1_000 ? `${+(n / 1_000).toFixed(1)}K` : `${n}`);
const size = (gb: number) => (gb >= 1_000 ? `${gb / 1_000} TB` : gb < 1 ? `${gb * 1_000} MB` : `${gb} GB`);
const days = (n: number) => (n >= 365 && n % 365 === 0 ? `${n / 365} ${n === 365 ? "year" : "years"}` : `${n} ${n === 1 ? "day" : "days"}`);
const naira = (minor: number, unit: number) => `₦${Math.round(minor / unit).toLocaleString("en-NG")}`;

type Row = { group: string; label: string; note?: string; value: (p: CatalogPlan, unit: number) => string };

const ROWS: Row[] = [
  { group: "Projects and databases", label: "Projects", value: (p) => (p.projects >= 100 ? "Unlimited" : String(p.projects)) },
  { group: "Projects and databases", label: "Each project's database", note: "Its own PostgreSQL, not shared with anyone.", value: (p) => (p.database_size ? `${p.database_size.cpu} vCPU · ${p.database_size.memory_gb} GB` : "—") },
  { group: "Projects and databases", label: "Database storage / project", value: (p) => (p.database_storage_gb ? size(p.database_storage_gb) : "—") },
  { group: "Projects and databases", label: "Another project / month", value: (p, u) => (p.extra_project ? naira(p.extra_project, u) : "—") },
  { group: "Projects and databases", label: "Bigger databases", note: "Up to 16 vCPU · 32 GB, by the hour.", value: (p) => (p.monthly ? "Included" : "—") },
  { group: "Included each month", label: "API requests / month", value: (p) => short(p.included.requests) },
  { group: "Included each month", label: "Monthly active users", value: (p) => short(p.included.users) },
  { group: "Included each month", label: "File storage", value: (p) => size(p.included.files) },
  { group: "Included each month", label: "Bandwidth / month", value: (p) => size(p.included.bandwidth) },
  { group: "Included each month", label: "Flow runs / month", value: (p) => short(p.included.flow_runs) },
  { group: "Included each month", label: "Realtime messages / month", value: (p) => short(p.included.realtime_messages) },
  { group: "Email", label: "Pawabase mail / month", note: "Sent from Pawabase's own sender, no setup.", value: (p) => short(p.included.emails) },
  { group: "Email", label: "Emails through your provider / month", note: "Your own SMTP or mail service.", value: (p) => short(p.own_emails) },
  { group: "Traffic", label: "Requests / minute", note: "Per API key or address.", value: (p) => short(p.traffic[0]) },
  { group: "Traffic", label: "Realtime connections", note: "Open at once, per project.", value: (p) => short(p.traffic[1]) },
  { group: "Traffic", label: "Realtime channels", value: (p) => short(p.traffic[2]) },
  { group: "Logs and history", label: "Request log history", value: (p) => days(p.retention.request_retention_days) },
  { group: "Logs and history", label: "Flow run history", value: (p) => days(p.retention.flow_run_retention_days) },
  { group: "Logs and history", label: "Audit and sign-in history", value: (p) => days(p.retention.audit_retention_days) },
  { group: "More", label: "Environments / project", value: (p) => String(p.environments) },
  { group: "More", label: "Backups kept", value: (p) => String(p.backups) },
  { group: "Support", label: "Support", value: (p) => p.support },
];

/** The cards and the comparison table, from a catalog: the plans that can be bought here (Enterprise is arranged with the team). */
export type Enterprise = { name: string; description: string; perks: string[] } | null;

/** A dedicated server size: a whole Nobus server for one project, outside the plans. Prices in naira (not minor units). */
export type Dedicated = { code: string; name: string; vcpus: number; memoryGb: number; hour: number; month: number };

export function fromCatalog(source: Catalog): { plans: Plan[]; metrics: PricingMetric[]; enterprise: Enterprise; dedicated: Dedicated[]; sizes: DatabaseSize[] } {
  const unit = source.minor_unit || 100;
  const shown = source.plans.filter((p) => !p.contact && p.listed !== false);
  const plans = shown.map((p, i) => {
    const below = shown[i - 1];
    const db = p.database_size;
    const projects = p.projects >= 100 ? "Unlimited projects" : `${p.projects} project${p.projects === 1 ? "" : "s"}`;
    const features: string[] = [];
    if (!below) {
      features.push(projects, db ? `Its own database: ${db.cpu} vCPU · ${db.memory_gb} GB` : "Its own database", `${size(p.database_storage_gb || 1)} database storage`,
        `${short(p.included.requests)} API requests a month`, `${short(p.included.users)} monthly active users`, "Every feature: auth, storage, realtime, flows, AI", "Community support");
    } else {
      features.push(`${projects}, more at ${naira(p.extra_project || 0, unit)} each`);
      const lower = below.database_size;
      if (db && lower && (db.cpu !== lower.cpu || db.memory_gb !== lower.memory_gb)) features.push(`Each database ${db.cpu} vCPU · ${db.memory_gb} GB`);
      if ((p.database_storage_gb || 0) > (below.database_storage_gb || 0)) features.push(`${size(p.database_storage_gb || 0)} storage per database`);
      if (!below.monthly) features.push("Bigger databases, by the hour");
      features.push(`${short(p.included.requests)} API requests a month`, `${days(p.retention.request_retention_days)} of request logs`, `${p.backups} days of backups`);
      features.push(p.support.startsWith("Priority") ? "Priority support, 4-hour replies" : `Email support, ${p.support.split(", ")[1] ?? "replies in business days"}`);
      for (const key of p.assurances) if (!below.assurances.includes(key) && source.assurances[key]) features.push(source.assurances[key]);
    }
    const rows = [
      { label: "Projects", value: p.projects >= 100 ? "Unlimited" : String(p.projects), note: p.extra_project ? `more at ${naira(p.extra_project, unit)} each` : "" },
      { label: "Database", value: db ? `${db.cpu} vCPU · ${db.memory_gb} GB` : "—", note: p.monthly ? "bigger by the hour" : "" },
      { label: "Database storage", value: size(p.database_storage_gb || 1), note: "per project" },
      { label: "API requests", value: short(p.included.requests), note: "a month" },
      { label: "Active users", value: short(p.included.users), note: "a month" },
      { label: "Request logs", value: days(p.retention.request_retention_days), note: "" },
      { label: "Backups", value: `${p.backups} ${p.backups === 1 ? "day" : "days"}`, note: "" },
      { label: "Support", value: p.support.split(",")[0], note: p.support.split(", ")[1] ?? "" },
    ];
    return {
      rows,
      key: p.key,
      name: p.label,
      price: String(p.monthly / unit),
      description: p.description,
      featured: p.key === "pro",
      lead: below ? `Everything in ${below.label}, plus` : undefined,
      highlight: db ? `Each project's own PostgreSQL: ${db.cpu} vCPU · ${db.memory_gb} GB` : undefined,
      features,
    };
  });
  const ticks: PricingMetric[] = Object.entries(source.assurances)
    .filter(([key]) => key !== "long_history")
    .map(([key, label]) => ({ group: "Support", label, values: shown.map((p) => (p.assurances.includes(key) ? "Included" : "—")) }));
  const metrics = [...ROWS.map((row) => ({ group: row.group, label: row.label, note: row.note, values: shown.map((p) => row.value(p, unit)) })), ...ticks];
  const custom = source.plans.find((p) => p.contact);
  const enterprise = custom ? { name: custom.label, description: custom.description, perks: custom.perks || [] } : null;
  const dedicated = (source.servers || []).map((z) => ({ code: z.code, name: z.name, vcpus: z.vcpus, memoryGb: z.memory_gb, hour: z.hour / unit, month: z.month / unit }));
  const rate = source.database_prices;
  const hours = source.hours_per_month || 730;
  const sizes = (source.database_sizes || []).map((d) => ({
    code: d.code, label: d.label, cpu: d.cpu, memoryGb: d.memory_gb,
    month: rate ? (((d.cpu - 1) * rate.cpu_hour + (d.memory_gb - 1) * rate.memory_gb_hour) * hours) / unit : 0,
  }));
  return { plans, metrics, enterprise, dedicated, sizes };
}

const CATALOG = catalog as Catalog;
const bundled = fromCatalog(CATALOG);
export const PLANS: Plan[] = bundled.plans;
export const PRICING_METRICS: PricingMetric[] = bundled.metrics;
export const ENTERPRISE: Enterprise = bundled.enterprise;
export const DEDICATED: Dedicated[] = bundled.dedicated;
export const SIZES: DatabaseSize[] = bundled.sizes;

