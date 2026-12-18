import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Activity, ArrowRight2, Book1, Code1, Command, Data, DocumentCode, Flash, FolderOpen, Hierarchy, Key, Magicpen, MessageText1,
  People, Profile2User, Refresh2, Routing2, ShieldTick, Sms, TaskSquare, Wallet3, type Icon,
} from "iconsax-react";

import { DOCS, SIGN_IN, SIGN_UP } from "@/lib/links";
import { usePageMeta } from "@/hooks/usePageMeta";

import { Cta, Footer, type Theme } from "./Footer";
import { DARK, LIGHT } from "./theme";

/*
 * The frame every page shares: the theme (light or dark, remembered in this browser), the column's outer rails, the nav with
 * the Products menu, and the footer. The Products menu opens on hover (after a short pause, so passing over it does nothing) or
 * on click, and closes on leaving it, Escape or a click elsewhere. A soft highlight slides to whichever item the pointer is on,
 * and the right-hand pane shows that product.
 */

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";

export type Product = { label: string; href: string; line: string; icon: Icon; tint: string };
export const PRODUCT_GROUPS: { title: string; items: Product[] }[] = [
  {
    title: "Data",
    items: [
      { label: "Database", href: "/products/database", line: "Postgres tables with an API from day one", icon: Data, tint: "#3b5bc8" },
      { label: "Data API", href: "/products/data-api", line: "Filters, relations and pages over REST", icon: Code1, tint: "#0e7490" },
      { label: "Storage", href: "/products/storage", line: "Files, images and share links", icon: FolderOpen, tint: "#b5781c" },
      { label: "Realtime", href: "/products/realtime", line: "Live changes, channels and presence", icon: Routing2, tint: "#7c3aed" },
    ],
  },
  {
    title: "Identity & security",
    items: [
      { label: "Authentication", href: "/products/authentication", line: "Users, organizations and sign-in", icon: Profile2User, tint: "#2c8a54" },
      { label: "Access policies", href: "/products/policies", line: "Write a rule once, use it everywhere", icon: ShieldTick, tint: "#3b5bc8" },
      { label: "API security", href: "/products/api-security", line: "Scoped keys, limits and an audit log", icon: Key, tint: "#cf4141" },
    ],
  },
  {
    title: "Automation",
    items: [
      { label: "Flows", href: "/products/flows", line: "Logic on any trigger, canvas or code", icon: Flash, tint: "#0f7b4f" },
      { label: "Queues", href: "/products/queues", line: "Background jobs, retries, schedules", icon: TaskSquare, tint: "#b5591c" },
      { label: "Mail", href: "/products/mail", line: "Branded email from templates", icon: Sms, tint: "#c2410c" },
      { label: "Webhooks", href: "/products/webhooks", line: "Signed events in and out", icon: Hierarchy, tint: "#7c3aed" },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Environments", href: "/products/releases", line: "Development to production, reviewed", icon: Refresh2, tint: "#0e7490" },
      { label: "Observability", href: "/products/observability", line: "Requests, traces, alarms, status", icon: Activity, tint: "#2c8a54" },
    ],
  },
];
const ALL = PRODUCT_GROUPS.flatMap((g) => g.items);

const MORE: [string, string, Icon][] = [
  ["Docs", DOCS, Book1], ["Quickstarts", `${DOCS}/quickstarts/javascript`, DocumentCode], ["MCP for agents", `${DOCS}/mcp/overview`, Magicpen],
  ["CLI", "https://github.com/Pawabase/pawabase-cli", Command], ["Pricing", "/pricing", Wallet3], ["Blog", "/blog", MessageText1], ["Company", "/company", People],
];

function Chevron({ open }: { open?: boolean }) {
  return <svg viewBox="0 0 10 10" fill="none" className={`size-2.5 opacity-80 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true"><path d="M2.5 3.75 5 6.25l2.5-2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ProductsMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [hot, setHot] = useState<Product>(ALL[0]);
  return (
    <div
      className={`absolute inset-x-0 top-full z-50 origin-top transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
    >
      <div className="mx-auto w-[860px] max-w-[calc(100%-32px)] pt-2">
        <div className="rounded-[20px] bg-(--page) p-3 border border-(--line)">
          <div>
            <div className="grid grid-cols-4 gap-x-6 p-4">
              {PRODUCT_GROUPS.map((g) => (
                <div key={g.title} className="flex flex-col">
                  <p className="m-0 pb-3 text-[12px] text-(--faint)">{g.title}</p>
                  {g.items.map((p) => (
                    <a key={p.label} href={p.href} onMouseEnter={() => setHot(p)} onFocus={() => setHot(p)} onClick={onClose}
                      className={`-mx-2 rounded-[8px] px-2 py-[7px] text-[15px] no-underline transition-colors ${hot === p ? "bg-(--tone)/[0.05] text-(--ink)" : "text-(--soft) hover:text-(--ink)"}`}>
                      {p.label}
                    </a>
                  ))}
                </div>
              ))}
            </div>
            <div className="mx-2 mt-2 flex flex-wrap items-center gap-x-1 gap-y-1 border-t border-(--line) pt-3">
              {MORE.map(([t, h]) => (
                <a key={t} href={h} onClick={onClose} className="flex h-8 items-center rounded-[8px] px-2.5 text-[13.5px] text-(--soft) no-underline transition-colors hover:bg-(--tone)/[0.05] hover:text-(--ink)">{t}</a>
              ))}
              <a href={`${DOCS}/guides/import-from-supabase/`} onClick={onClose} className="ml-auto flex h-8 items-center gap-1.5 rounded-[8px] px-2.5 text-[13px] text-(--ink) no-underline">
                <span className="rounded-[6px] bg-[#3b5bc8] px-1.5 py-px text-[11px] text-[#ffffff]">New</span>Import from Supabase or Appwrite <ArrowRight2 size={12} color="currentColor" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Nav({ dark }: { dark: boolean }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLElement>(null);
  const timer = useRef<number>(0);
  const later = (v: boolean, ms: number) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(v), ms); };
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const click = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", key); window.addEventListener("mousedown", click);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("mousedown", click); };
  }, []);
  return (
    <nav ref={wrap} aria-label="Main" className="sticky top-0 z-40 h-14 bg-(--page)/90 backdrop-blur-md" onMouseLeave={() => later(false, 180)}>
      <div className="relative mx-auto flex h-full w-[1320px] max-w-[calc(100%-32px)] items-center gap-9 px-6">
        <a href="/" aria-label="Pawabase home" className="flex items-center">
          <img src={dark ? "/brand/horizontal-white.svg" : "/brand/horizontal-black.svg"} width={112} height={18} alt="Pawabase" className="block h-auto w-[112px]" />
        </a>
        <div className="flex items-center gap-7 text-[15px] text-(--ink) max-lg:hidden">
          <button type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)} onMouseEnter={() => later(true, 120)}
            className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-[inherit] text-[15px] text-(--ink) transition-opacity hover:opacity-70">
            Products <Chevron open={open} />
          </button>
          <a href="/pricing" onMouseEnter={() => later(false, 120)} className="transition-opacity hover:opacity-70">Pricing</a>
          <a href={DOCS} onMouseEnter={() => later(false, 120)} className="transition-opacity hover:opacity-70">Docs</a>
        </div>
        <div className="ml-auto flex items-center gap-3 text-[15px]" onMouseEnter={() => later(false, 120)}>
          <a href={SIGN_IN} className="inline-flex h-9 items-center gap-2 px-2 text-(--soft) transition-colors hover:text-(--ink)">Login <kbd className={`${mono} grid size-5 place-items-center rounded-[5px] bg-(--tone)/[0.06] text-[11px] text-(--faint)`}>L</kbd></a>
          <a href={SIGN_UP} className="inline-flex h-9 items-center gap-2.5 rounded-[10px] bg-(--tone)/[0.06] pl-3.5 pr-2 text-(--ink) transition-colors hover:bg-(--tone)/[0.1]">Sign up <kbd className={`${mono} grid size-5 place-items-center rounded-[5px] bg-(--tone)/[0.08] text-[11px] text-(--soft)`}>S</kbd></a>
        </div>
      </div>
      <div onMouseEnter={() => window.clearTimeout(timer.current)}><ProductsMenu open={open} onClose={() => setOpen(false)} /></div>
    </nav>
  );
}

/** The page frame. `cta` adds the shared call to start above the footer. */
export function Shell({ children, cta = true, title, description }: { children: ReactNode; cta?: boolean; title?: string; description?: string }) {
  usePageMeta(title ?? "Pawabase", description ?? "One platform for your whole backend.");
  const [theme, setThemeState] = useState<Theme>("light");
  useEffect(() => { try { if (localStorage.getItem("pawabase.theme") === "dark") setThemeState("dark"); } catch { /* no storage */ } }, []);
  const setTheme = (t: Theme) => { setThemeState(t); try { localStorage.setItem("pawabase.theme", t); } catch { /* no storage */ } };
  const dark = theme === "dark";
  // L opens sign-in, S opens sign-up, as the hints in the nav say (not while typing in a field)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.metaKey || e.ctrlKey || e.altKey || (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))) return;
      if (e.key === "l" || e.key === "L") window.location.href = SIGN_IN;
      if (e.key === "s" || e.key === "S") window.location.href = SIGN_UP;
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <div data-theme={theme} style={dark ? DARK : LIGHT}
      className="relative min-h-screen bg-(--page) font-['Inter',-apple-system,system-ui,sans-serif] font-medium text-(--text) antialiased transition-colors duration-500 [font-optical-sizing:auto] motion-reduce:[&_*]:!animate-none motion-reduce:[&_*]:!transition-none">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-14 z-0" aria-hidden="true">
        <span className="absolute inset-y-0 left-[max(16px,calc(50%-660px))] w-px bg-(--line)" />
        <span className="absolute inset-y-0 right-[max(16px,calc(50%-660px))] w-px bg-(--line)" />
      </div>
      <Nav dark={dark} />
      {children}
      {cta && <Cta />}
      <Footer theme={theme} setTheme={setTheme} />
    </div>
  );
}
