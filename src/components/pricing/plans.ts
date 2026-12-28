import catalog from "./catalog.json" with { type: "json" };

/** Pawabase Cloud's price list, as `prices.public` answers it (`catalog()` in pawabase-cloud/api/src/billing/pricing.rs). The website reads
 *  it live from Cloud (hooks/usePlans.ts); catalog.json is a copy of it for when Cloud cannot be reached. Make the copy again when the
 *  prices change, with a Cloud running on this machine:
 *    node scripts/pricing.mjs */
export type CatalogPlan = {
  key: string;
  label: string;
  description: string;
  monthly: number;
  yearly: number;
  compute_credit: number;
  included: Record<string, number>;
  perks: string[];
  recovery_days: number;
  backup_days: number;
  log_days: number;
  analytics_days: number;
  own_emails: number;
  traffic: number[];
  support: string;
  without: string[];
  caps: Record<string, number>;
  listed: boolean;
};
export type CatalogServer = { code: string; name: string; family: string; vcpus: number; shared_cpu: boolean; memory_gb: number; disk_gb: number };
export type CatalogRegion = { code: string; name: string; country: string; open: boolean; disk_gb_month: number; hours: Record<string, number> };
export type CatalogMeter = { key: string; label: string; unit: string; per: number; price: number };
export type Catalog = {
  minor_unit: number;
  hours_per_month: number;
  plans: CatalogPlan[];
  servers: CatalogServer[];
  regions: CatalogRegion[];
  families: { key: string; label: string; summary: string }[];
  meters: CatalogMeter[];
};

export type Row = { label: string; value: string; note?: string; /** Naira: shown in the visitor's currency in place of `value`. */ naira?: number };
export type Plan = {
  key: string;
  name: string;
  /** Naira. */
  price: string;
  yearly: number;
  credit: number;
  description: string;
  featured?: boolean;
  features: string[];
  /** The same rows, in the same order, on every plan's card: what lines the cards up. */
  rows: Row[];
};
export type PricingMetric = { group?: string; label: string; note?: string; values: string[]; naira?: number[] };

/** A dollar in naira, as the prices are made: `USD_NAIRA` in Cloud's pricing.rs. */
export const NAIRA_FOR_A_DOLLAR = 1_400;
export const dollars = (naira: number) => `$${+(naira / NAIRA_FOR_A_DOLLAR).toFixed(2)}`;

const short = (n: number) => (n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(1)}M` : n >= 1_000 ? `${+(n / 1_000).toFixed(1)}K` : `${n}`);
const size = (gb: number) => (gb >= 1_000 ? `${gb / 1_000} TB` : `${gb} GB`);
const bytes = (n: number) => (n >= 1024 ** 3 ? `${n / 1024 ** 3} GB` : `${Math.round(n / 1024 ** 2)} MB`);
const days = (n: number) => (!n ? "—" : n >= 365 && n % 365 === 0 ? `${n / 365} ${n === 365 ? "year" : "years"}` : `${n} ${n === 1 ? "day" : "days"}`);
const has = (part: string) => (p: CatalogPlan) => (p.without.includes(part) ? "—" : "Included");

const ROWS: { group: string; label: string; note?: string; value: (p: CatalogPlan) => string }[] = [
  { group: "Servers", label: "Projects", note: "Each runs on a server of its own.", value: () => "Unlimited" },
  { group: "Servers", label: "Daily backups", value: (p) => (p.backup_days ? `Kept ${days(p.backup_days)}` : "—") },
  { group: "Servers", label: "Go back to any minute", note: "Of your database.", value: (p) => (p.recovery_days ? `Last ${days(p.recovery_days)}` : "—") },
  { group: "Included each month", label: "API requests", value: () => "Unlimited" },
  { group: "Included each month", label: "Traffic", value: (p) => size(p.included.bandwidth) },
  { group: "Included each month", label: "File storage", value: (p) => size(p.included.files) },
  { group: "Included each month", label: "Largest file", value: (p) => bytes(p.caps.max_upload_bytes) },
  { group: "Included each month", label: "Active users", value: (p) => short(p.included.users) },
  { group: "Included each month", label: "Realtime messages", value: (p) => short(p.included.realtime_messages) },
  { group: "Included each month", label: "Emails through your provider", value: (p) => short(p.own_emails) },
  { group: "Logs and analytics", label: "Log history", value: (p) => days(p.log_days) },
  { group: "Logs and analytics", label: "Analytics history", value: (p) => days(p.analytics_days) },
  { group: "Security", label: "Your own domain", value: has("domains") },
  { group: "Security", label: "Audit log", value: has("audit") },
  { group: "Support", label: "Support", value: (p) => p.support },
];

export type Prices = { plans: Plan[]; metrics: PricingMetric[]; catalog: Catalog };

/** The cards and the comparison table, from a catalog. */
export function fromCatalog(source: Catalog): Prices {
  const unit = source.minor_unit;
  const shown = source.plans.filter((p) => p.listed);
  const plans = shown.map((p): Plan => ({
    key: p.key,
    name: p.label,
    price: String(p.monthly / unit),
    yearly: p.yearly / unit,
    credit: p.compute_credit / unit,
    description: p.description,
    featured: p.key === "pro",
    features: p.perks.filter((perk) => perk !== "Alerts"), // Pawabase does not send alerts yet
    rows: [
      { label: "Credit for servers", value: "", naira: p.compute_credit / unit, note: "every month" },
      { label: "Traffic", value: size(p.included.bandwidth) },
      { label: "File storage", value: size(p.included.files) },
      { label: "Active users", value: short(p.included.users) },
      { label: "Daily backups", value: `Kept ${days(p.backup_days)}` },
      { label: "Go back to any minute", value: p.recovery_days ? `Last ${days(p.recovery_days)}` : "—" },
      { label: "Support", value: p.support },
    ],
  }));
  const credit = shown.map((p) => p.compute_credit / unit);
  const metrics: PricingMetric[] = [
    { group: "Servers", label: "Credit for servers", note: "Every month, also when you pay yearly.", values: credit.map(dollars), naira: credit },
    ...ROWS.map((row) => ({ group: row.group, label: row.label, note: row.note, values: shown.map(row.value) })),
  ];
  return { plans, metrics, catalog: source };
}

export const BUNDLED: Prices = fromCatalog(catalog as unknown as Catalog);
export const PLANS: Plan[] = BUNDLED.plans;
export const PRICING_METRICS: PricingMetric[] = BUNDLED.metrics;
