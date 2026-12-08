import catalog from "./catalog.json" with { type: "json" };

export type Plan = {
  name: string;
  price: string;
  description: string;
  featured?: boolean;
  features: string[];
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
export type Catalog = { minor_unit: number; plans: CatalogPlan[]; assurances: Record<string, string>; servers?: CatalogServer[] };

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

export function fromCatalog(source: Catalog): { plans: Plan[]; metrics: PricingMetric[]; enterprise: Enterprise; dedicated: Dedicated[] } {
  const unit = source.minor_unit || 100;
  const shown = source.plans.filter((p) => !p.contact && p.listed !== false);
  const plans = shown.map((p) => ({
    name: p.label,
    price: String(p.monthly / unit),
    description: p.description,
    featured: p.key === "pro",
    features: [
      p.projects >= 100 ? "Unlimited projects" : `${p.projects} project${p.projects === 1 ? "" : "s"}${p.extra_project ? `, more at ${naira(p.extra_project, unit)}/mo` : ""}`,
      p.database_size ? `Each with its own database: ${p.database_size.cpu} vCPU · ${p.database_size.memory_gb} GB` : "Its own database",
      p.monthly ? "Bigger databases by the hour" : "The free monthly allowance, no card",
      `${short(p.included.requests)} API requests a month`,
      p.support === "Community" ? "Community support" : `${p.support.split(",")[0]} support`,
    ],
  }));
  const ticks: PricingMetric[] = Object.entries(source.assurances)
    .filter(([key]) => key !== "long_history")
    .map(([key, label]) => ({ group: "Support", label, values: shown.map((p) => (p.assurances.includes(key) ? "Included" : "—")) }));
  const metrics = [...ROWS.map((row) => ({ group: row.group, label: row.label, note: row.note, values: shown.map((p) => row.value(p, unit)) })), ...ticks];
  const custom = source.plans.find((p) => p.contact);
  const enterprise = custom ? { name: custom.label, description: custom.description, perks: custom.perks || [] } : null;
  const dedicated = (source.servers || []).map((z) => ({ code: z.code, name: z.name, vcpus: z.vcpus, memoryGb: z.memory_gb, hour: z.hour / unit, month: z.month / unit }));
  return { plans, metrics, enterprise, dedicated };
}

const CATALOG = catalog as Catalog;
const bundled = fromCatalog(CATALOG);
export const PLANS: Plan[] = bundled.plans;
export const PRICING_METRICS: PricingMetric[] = bundled.metrics;
export const ENTERPRISE: Enterprise = bundled.enterprise;
export const DEDICATED: Dedicated[] = bundled.dedicated;

