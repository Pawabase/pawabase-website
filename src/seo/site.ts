/** Who the site is and where it lives. Shared by the app and the build scripts, so nothing here may import from "@/…" or touch the DOM. */

type Env = Record<string, string | undefined>;
const viteEnv = (import.meta as unknown as { env?: Env }).env;
const nodeEnv = (globalThis as unknown as { process?: { env?: Env } }).process?.env;

/** The public address, without a trailing slash. Set VITE_SITE_URL to build for another domain (a preview, a staging site). */
export const SITE_URL = (viteEnv?.VITE_SITE_URL || nodeEnv?.VITE_SITE_URL || "https://pawabase.com").replace(/\/+$/, "");

export const SITE = {
  name: "Pawabase",
  legalName: "Pawabase",
  url: SITE_URL,
  tagline: "Your entire application stack, ready to ship",
  description:
    "Pawabase is an open source backend as a service: sign-in, a Postgres database with a REST API for every table, access policies, functions, live updates, files and email, in one program you can run yourself.",
  locale: "en_US",
  language: "en",
  themeColor: "#111214",
  /** Profiles that exist. */
  sameAs: ["https://github.com/Pawabase", "https://x.com/getpawabase", "https://www.linkedin.com/company/pawabase/"],
  dashboard: "https://dashboard.pawabase.com",
  docs: "https://docs.pawabase.com",
  logo: "/icon-512.png",
} as const;

/** An absolute address on this site. */
export const absolute = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
