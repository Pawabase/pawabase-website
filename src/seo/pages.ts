import found from "../content/blog.json" with { type: "json" };
import notes from "../content/release-names.json" with { type: "json" };
import { clip } from "../lib/release-notes.ts";
import { absolute } from "./site.ts";

/**
 * Every page of the site, once. The browser reads it to keep the tab title, canonical address and share tags right as people
 * navigate; the build reads it to write each page's own HTML, the sitemap, the share images and llms.txt.
 *
 * Titles stay within about 60 characters and descriptions within 160, which is what search results show before cutting. The
 * build fails when one doesn't.
 */

export type Page = {
  path: string;
  /** The tab title and search result headline. */
  title: string;
  /** The search result snippet and the text under a shared link. */
  description: string;
  kind: "home" | "product" | "pricing" | "company" | "legal" | "blog" | "post" | "release";
  /** The page's own name: breadcrumbs and link text. */
  name: string;
  /** The file that holds the page, for the sitemap's last-modified date. */
  source: string;
  priority: number;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  /** Kept out of search results, still reachable. */
  noindex?: boolean;
  /** For the product index in llms.txt and the breadcrumb trail. */
  group?: string;
  /** The route file, when the address isn't the file's own path (/blog/$slug serves every post). */
  route?: string;
  /** More build chunks the page needs at once (a post's own MDX module), preloaded with it. */
  chunks?: string[];
  /** Its own share image instead of the site's. */
  image?: string;
  /** When it last changed, for the sitemap; otherwise the source file's last commit. */
  modified?: string;
  /** A blog post: what search engines and link previews read as an article. */
  article?: { published: string; modified: string; authors: string[]; tags: string[]; section?: string; words: number; minutes: number; slug: string };
};

// ── the blog's pages, from src/content/blog.json (scripts/blog/collect.mjs) ──

type BlogPost = { slug: string; title: string; description: string; date: string; updated?: string | null; cover?: string | null; authors: string[]; tags: string[]; category?: string | null; readingTime: number; words: number; source: string };
/** Typed here, because a file without posts says nothing about what a post is. */
const blog = found as unknown as { posts: BlogPost[]; tags: { slug: string; name: string; count: number }[]; authors: Record<string, { name: string }>; perPage: number };
const BLOG_TITLE = "Pawabase Blog | Product updates and engineering notes";
const BLOG_DESCRIPTION = "Product updates, engineering notes and guides from the people building Pawabase, the complete backend for anything you build.";
const blogPages = Math.max(1, Math.ceil(Math.max(0, blog.posts.length - 1) / blog.perPage));

/** A post's title in results: with the site's name when it still fits, without it when it would be cut. */
const postTitle = (title: string) => (`${title} | Pawabase`.length <= 62 ? `${title} | Pawabase` : title);

const blogIndexPages: Page[] = Array.from({ length: blogPages }, (_, i) => {
  const n = i + 1;
  return {
    path: n === 1 ? "/blog" : `/blog/page/${n}`,
    title: n === 1 ? BLOG_TITLE : `Pawabase Blog, page ${n} | Updates and engineering notes`,
    description: n === 1 ? BLOG_DESCRIPTION : `${BLOG_DESCRIPTION.replace(/\.$/, "")}. Page ${n} of ${blogPages}.`,
    kind: "blog",
    name: n === 1 ? "Blog" : `Blog, page ${n}`,
    source: "src/pages/blog/BlogList.tsx",
    route: n === 1 ? "src/routes/blog/index.tsx" : "src/routes/blog/page.$page.tsx",
    priority: n === 1 ? 0.7 : 0.4,
    changefreq: "weekly",
    // nothing to show until the first post is published
    noindex: blog.posts.length === 0,
    modified: blog.posts[0]?.updated ?? blog.posts[0]?.date,
  };
});

const blogTagPages: Page[] = blog.tags.map((t) => ({
  path: `/blog/tag/${t.slug}`,
  title: `${t.name} posts | Pawabase Blog`,
  description: `Everything the Pawabase team has written about ${t.name}: product updates, engineering notes and guides, newest first.`,
  kind: "blog",
  name: t.name,
  source: "src/pages/blog/BlogList.tsx",
  route: "src/routes/blog/tag.$tag.tsx",
  priority: 0.3,
  changefreq: "weekly",
  // a topic with a single post is thin: reachable, not in results
  noindex: t.count < 2,
}));

const postPage = (post: BlogPost): Page => ({
  path: `/blog/${post.slug}`,
  title: postTitle(post.title),
  description: post.description,
  kind: "post",
  name: post.title,
  source: post.source,
  route: "src/routes/blog/$slug.tsx",
  chunks: [post.source],
  priority: 0.6,
  changefreq: "monthly",
  image: `/blog/${post.slug}/og.png`,
  modified: post.updated ?? post.date,
  article: {
    published: post.date,
    modified: post.updated ?? post.date,
    authors: post.authors.map((id) => (blog.authors as Record<string, { name: string }>)[id]?.name ?? id),
    tags: post.tags,
    section: post.category ?? undefined,
    words: post.words,
    minutes: post.readingTime,
    slug: post.slug,
  },
});

// ── the changelog, from the releases on GitHub (scripts/releases/collect.mjs) ──

/** The build copies it from the release (scripts/seo/postbuild.mjs). */
const releaseCard = (r: { version: string; share: string | null }) => (r.share ? { image: `/og/releases/${r.version}.jpg` } : {});

const releasePages: Page[] = [
  {
    path: "/changelog",
    title: "Changelog | What's new in Pawabase",
    description: "Every release of Pawabase, newest first: what is new, what was fixed, and how to get it on your own server or on Pawabase Cloud.",
    kind: "release",
    name: "Changelog",
    source: "src/pages/changelog/Changelog.tsx",
    route: "src/routes/changelog/index.tsx",
    priority: 0.6,
    changefreq: "weekly",
    ...releaseCard(notes.releases[0]!),
    modified: notes.releases[0]!.date,
  },
  ...notes.releases.map((r): Page => ({
    path: `/changelog/${r.version}`,
    title: clip(`Pawabase ${r.version}: ${r.title}`, 65),
    description: clip(`What is new in Pawabase ${r.version}, released on ${r.date}. ${r.summary}`, 165),
    kind: "release",
    name: `Pawabase ${r.version}`,
    source: "src/pages/changelog/Release.tsx",
    route: "src/routes/changelog/$version.tsx",
    priority: 0.3,
    changefreq: "yearly",
    ...releaseCard(r),
    modified: r.date,
  })),
];

const product = (
  slug: string,
  name: string,
  group: string,
  title: string,
  description: string,
  file: string,
): Page => ({
  path: `/products/${slug}`,
  title,
  description,
  kind: "product",
  name,
  source: `src/pages/products/${file}.tsx`,
  priority: 0.8,
  changefreq: "monthly",
  group,
});

const legal = (slug: string, name: string, description: string, file: string): Page => ({
  path: `/legal/${slug}`,
  title: `${name} | Pawabase`,
  description,
  kind: "legal",
  name,
  source: `src/pages/legal/${file}.tsx`,
  priority: 0.3,
  changefreq: "yearly",
});

export const PAGES: Page[] = [
  {
    path: "/",
    title: "Pawabase | Open source backend: database, auth, files and code",
    description: "The open source backend you don't have to build: sign-in, a Postgres database with its API, files, live updates and your own code, on day one.",
    kind: "home",
    name: "Pawabase",
    source: "src/pages/Landing.tsx",
    priority: 1,
    changefreq: "weekly",
  },
  {
    path: "/pricing",
    title: "Pricing | Pawabase: free and open source, or from $10 a month",
    description: "Run Pawabase yourself for free, or on Pawabase Cloud from $10 a month. Every plan comes with credit for servers, and a year costs ten months.",
    kind: "pricing",
    name: "Pricing",
    source: "src/pages/Pricing.tsx",
    priority: 0.9,
    changefreq: "monthly",
  },

  product("database", "Database", "Data", "Postgres Database with an Instant API | Pawabase", "Build your app's backend on Postgres tables with an API from day one: access rules, a visual editor, relations, vector search and safe schema changes.", "Database"),
  product("data-api", "Data API", "Data", "REST Data API for Every Table | Pawabase", "Build an API without writing one: a REST API for every table with filters, relations, full-text search, pagination, batches and types made from your tables.", "DataApi"),
  product("storage", "Storage", "Data", "File Storage with Access Rules and Share Links | Pawabase", "File storage with per-action access rules, share links that expire, on-the-fly image resizing, folders and S3-compatible backends.", "Storage"),
  product("realtime", "Realtime", "Data", "Realtime: Live Changes, Channels and Presence | Pawabase", "Live table changes, channels, presence and durable message history over WebSockets or server-sent events, under the same access rules as the rest of your data.", "Realtime"),

  product("authentication", "Authentication", "Identity & security", "Authentication: Passkeys, Social Login, MFA and Teams | Pawabase", "Sign-in that is already finished: passwords, passkeys, magic links, Google and GitHub, two-step verification, organizations, roles and sessions.", "Authentication"),
  product("policies", "Access policies", "Identity & security", "Access Policies for Tables, Files and Live Updates | Pawabase", "Say who may do what once, and every table, file, channel and function follows it, enforced on the server so it can't be skipped.", "Policies"),
  product("api-security", "API security", "Identity & security", "API Security: Scoped Keys, Rate Limits and Audit Log | Pawabase", "Publishable and secret keys, keys scoped to routes and addresses, expiring keys, rate limits and an audit log of who did what.", "ApiSecurity"),

  product("functions", "Functions", "Your code", "TypeScript Functions Beside Your Data | Pawabase", "Write your own TypeScript beside your data and run it on a call, an event, a schedule or a webhook, with a queue, retries and every version kept.", "Functions"),
  product("queues", "Queues", "Your code", "Background Jobs and Queues with Retries | Pawabase", "Background jobs with durable retries and schedules, plus failed jobs you can see, inspect and run again.", "Queues"),
  product("mail", "Mail", "Your code", "Transactional Email with a Visual Template Editor | Pawabase", "Transactional email with a visual template editor, sign-in emails already written, a delivery log and retries, through the provider you already use.", "Mail"),
  product("webhooks", "Webhooks", "Your code", "Webhooks: Signed Events In and Out | Pawabase", "Hear from Stripe, Paystack, GitHub, Shopify and Slack with signatures checked, and send signed, retried events with a history of every delivery.", "Webhooks"),

  product("observability", "Observability", "Run it", "Observability: Requests, Logs, Errors and Status | Pawabase", "Every request on record, logs and metrics, errors counted together, an audit log and a public status page for everything your app does.", "Observability"),
  product("open-source", "Open source", "Run it", "Open Source Backend You Can Host Yourself | Pawabase", "Pawabase is open source under the MIT license. Every feature is in the free version, and it runs as one program and one Postgres on your own server.", "OpenSource"),

  {
    path: "/company",
    title: "About Pawabase: we build the system | Pawabase",
    description: "Pawabase gives developers one place to build the data, sign-in, files and code that their apps and their team all use.",
    kind: "company",
    name: "About",
    source: "src/pages/company/About.tsx",
    priority: 0.5,
    changefreq: "monthly",
  },
  {
    path: "/company/careers",
    title: "Careers at Pawabase: a small team building one product",
    description: "Work with Pawabase: a small team building an open source backend for everyone. No open roles listed yet, but thoughtful introductions are welcome.",
    kind: "company",
    name: "Careers",
    source: "src/pages/company/Careers.tsx",
    priority: 0.4,
    changefreq: "monthly",
  },
  {
    path: "/company/contact",
    title: "Contact Pawabase | Product, partnerships and press",
    description: "Contact the Pawabase team about the product, partnerships, press, or working together. A person will read it.",
    kind: "company",
    name: "Contact",
    source: "src/pages/company/Contact.tsx",
    priority: 0.4,
    changefreq: "yearly",
  },
  ...blogIndexPages,
  ...blog.posts.map(postPage),
  ...blogTagPages,
  ...releasePages,

  legal("privacy", "Privacy Policy", "How Pawabase collects, uses, and protects your personal information when you use our website, products, and services.", "Privacy"),
  legal("terms", "Terms of Service", "The terms and conditions governing your use of Pawabase's website, products, and services.", "Terms"),
  legal("cookies", "Cookie Policy", "How Pawabase uses cookies and similar tracking technologies on our website.", "Cookies"),
  legal("refund", "Refund Policy", "How refunds work for Pawabase plans and the credits you buy: monthly and yearly plans through Paystack, and unused credits.", "Refund"),
  legal("dpa", "Data Processing Addendum", "Terms governing the processing of personal data in accordance with applicable data protection laws, including GDPR.", "Dpa"),
  legal("acceptable-use", "Acceptable Use Policy", "Guidelines for appropriate and safe use of Pawabase's services and platform.", "AcceptableUse"),
];

export const pageAt = (path: string): Page | undefined => {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return PAGES.find((p) => p.path === clean);
};

/**
 * Each page's share image, made by scripts/seo/og.mjs: its own headline and picture. A blog post has its own card; the home and
 * legal pages use /og.png.
 */
const sharedImage = (page: Page) => {
  if (page.kind === "product") return `/og/${page.path.split("/").pop()}.png`;
  if (page.kind === "pricing" || page.kind === "company" || page.kind === "blog") return `/og/${page.kind}.png`;
  return "/og.png";
};
export const ogImagePath = (page?: Page) => (page ? (page.image ?? sharedImage(page)) : "/og.png");
export const ogImage = (page: Page) => absolute(ogImagePath(page));
export const canonical = (page: Page) => absolute(page.path === "/" ? "/" : page.path);
