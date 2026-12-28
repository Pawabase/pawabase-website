// Copies the price list of the Cloud that runs on this machine into src/components/pricing/catalog.json.
//   node scripts/pricing.mjs [http://localhost:8088]
import { writeFileSync } from "node:fs";

const from = process.argv[2] || "http://localhost:8088";
const answer = await fetch(`${from}/rest/v1/x/cloud/prices.public`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
const body = await answer.json();
const all = body.data ?? body;
const pick = (names, thing) => Object.fromEntries(names.map((name) => [name, thing[name]]));
const kept = {
  ...pick(["currency", "minor_unit", "hours_per_month", "plans", "families"], all),
  servers: all.servers.map((s) => pick(["code", "name", "family", "vcpus", "shared_cpu", "memory_gb", "disk_gb"], s)),
  regions: all.regions,
  meters: all.meters.map((m) => pick(["key", "label", "unit", "per", "price"], m)),
};
writeFileSync(new URL("../src/components/pricing/catalog.json", import.meta.url), `${JSON.stringify(kept, null, 1)}\n`);
console.log(`${kept.plans.length} plans, ${kept.servers.length} servers, ${kept.regions.length} regions`);
