import { useEffect, useState } from "react";

import { BUNDLED, fromCatalog, type Catalog, type Prices } from "@/components/pricing/plans";

/** Where Pawabase Cloud's backend answers. Unset: the bundled copy of its price list (components/pricing/catalog.json). */
const CLOUD_URL = (import.meta.env.VITE_CLOUD_URL as string | undefined)?.replace(/\/$/, "");

let pending: Promise<Catalog | null> | null = null;
/** One request however many components ask. A Cloud that still has the price list of before does not count. */
function loadCatalog(): Promise<Catalog | null> {
  pending ??= fetch(`${CLOUD_URL}/rest/v1/x/cloud/prices.public`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" })
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
    .then((body) => {
      const found = (body?.data ?? body) as Catalog;
      return found?.regions?.length && found.plans?.some((p) => p.listed && p.yearly) ? found : null;
    })
    .catch(() => null);
  return pending;
}

/** The plans from Pawabase Cloud; the bundled copy until they arrive, or if they cannot. */
export function usePlans(): Prices {
  const [state, setState] = useState<Prices>(BUNDLED);
  useEffect(() => {
    if (!CLOUD_URL) return;
    let alive = true;
    loadCatalog().then((found) => {
      if (alive && found) setState(fromCatalog(found));
    });
    return () => {
      alive = false;
    };
  }, []);
  return state;
}
