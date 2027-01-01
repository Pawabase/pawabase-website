import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Activity, ArrowRight2, Book1, Briefcase, Code, Code1, Data, DocumentCode, FolderOpen, Hierarchy, Key, Magicpen, MessageText1,
  Book, People, Profile2User, Routing2, ShieldTick, Sms, TaskSquare, Wallet3, type Icon,
} from "iconsax-react";

import { DOCS, SIGN_IN, SIGN_UP, SOURCE } from "@/lib/links";
import { usePageMeta } from "@/hooks/usePageMeta";

import { ArtCore, ArtMany, ArtSmall, ArtTwo } from "./Art";
import { Cta, Footer } from "./Footer";
import { GithubStars } from "./GithubStars";
import { DARK, LIGHT, type Theme } from "./theme";

/*
 * The frame every page shares: the theme (light or dark, remembered in this browser), the column's outer rails, the nav with
 * the Products menu, and the footer. The Products menu opens on hover (after a short pause, so passing over it does nothing) or
 * on click, and closes on leaving it, Escape or a click elsewhere. It is as wide as the page: the products in their groups, and
 * beside them a picture that changes with the group the pointer is on.
 */

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";

export type Product = { label: string; href: string; icon: Icon };
export const PRODUCT_GROUPS: { title: string; items: Product[] }[] = [
  {
    title: "Data",
    items: [
      { label: "Database", href: "/products/database", icon: Data },
      { label: "Data API", href: "/products/data-api", icon: Code1 },
      { label: "Storage", href: "/products/storage", icon: FolderOpen },
      { label: "Realtime", href: "/products/realtime", icon: Routing2 },
    ],
  },
  {
    title: "Identity & security",
    items: [
      { label: "Authentication", href: "/products/authentication", icon: Profile2User },
      { label: "Access policies", href: "/products/policies", icon: ShieldTick },
      { label: "API security", href: "/products/api-security", icon: Key },
    ],
  },
  {
    title: "Your code",
    items: [
      { label: "Functions", href: "/products/functions", icon: Code },
      { label: "Queues", href: "/products/queues", icon: TaskSquare },
      { label: "Mail", href: "/products/mail", icon: Sms },
      { label: "Webhooks", href: "/products/webhooks", icon: Hierarchy },
    ],
  },
  {
    title: "Run it",
    items: [
      { label: "Observability", href: "/products/observability", icon: Activity },
      { label: "Open source", href: "/products/open-source", icon: Book },
    ],
  },
];
const ALL = PRODUCT_GROUPS.flatMap((g) => g.items);

const MORE: [string, string, Icon][] = [
  ["Docs", DOCS, Book1], ["Quickstarts", `${DOCS}/connect/javascript`, DocumentCode], ["MCP for agents", `${DOCS}/agents/overview`, Magicpen],
  ["Pricing", "/pricing", Wallet3],
];

const COMPANY: { title: string; items: (Product & { line: string })[] }[] = [
  {
    title: "Company",
    items: [
      { label: "About", href: "/company", icon: People, line: "What we build, and why" },
      { label: "Careers", href: "/company/careers", icon: Briefcase, line: "Work with us" },
      { label: "Contact", href: "/company/contact", icon: Sms, line: "A person will answer" },
    ],
  },
  {
    title: "Read",
    items: [
      { label: "Blog", href: "/blog", icon: MessageText1, line: "Stories from building Pawabase" },
      { label: "Changelog", href: "/changelog", icon: DocumentCode, line: "What is new in each release" },
    ],
  },
];

function Chevron({ open }: { open?: boolean }) {
  return <svg viewBox="0 0 10 10" fill="none" className={`size-2.5 opacity-80 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true"><path d="M2.5 3.75 5 6.25l2.5-2.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

/** The picture beside the list: one for each group, with the product under the pointer named below it. */
const ARTS = [ArtTwo, ArtSmall, ArtCore, ArtMany];

const panel = (open: boolean) => `absolute inset-x-0 top-full z-50 border-y border-(--line) bg-(--page) transition-[opacity,visibility,clip-path] duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)] max-lg:hidden ${open ? "visible opacity-100 [clip-path:inset(0_0_0_0)]" : "invisible opacity-0 [clip-path:inset(0_0_100%_0)]"}`;

function ProductsMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [hot, setHot] = useState<Product>(ALL[0]);
  const group = PRODUCT_GROUPS.findIndex((g) => g.items.includes(hot));
  // drawn the first time the menu opens, then kept
  const [drawn, setDrawn] = useState(false);
  useEffect(() => { if (open) setDrawn(true); }, [open]);
  return (
    <div
      className={panel(open)}
    >
      <div className="mx-auto grid w-[1320px] max-w-[calc(100%-32px)] grid-cols-[1fr_340px] border-x border-(--line)">
        <div className="flex flex-col">
          <div className="grid flex-1 grid-cols-4">
            {PRODUCT_GROUPS.map((g, gi) => (
              <div key={g.title} className={`px-3 pb-8 pt-7 ${gi ? "border-l border-(--line)" : ""}`}>
                <p className="m-0 px-3 pb-3 text-[12px] text-(--faint)">{g.title}</p>
                {g.items.map((p, i) => {
                  const Ic = p.icon, on = hot === p;
                  return (
                    <a key={p.label} href={p.href} onMouseEnter={() => setHot(p)} onFocus={() => setHot(p)} onClick={onClose}
                      className={`flex h-11 items-center gap-3 rounded-[8px] px-3 text-[15px] no-underline transition-[background-color,color,opacity,transform] duration-500 ${on ? "bg-(--tone)/[0.06] text-(--ink)" : "text-(--soft)"} ${open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
                      style={{ transitionDelay: open ? `0ms, 0ms, ${60 + gi * 40 + i * 35}ms, ${60 + gi * 40 + i * 35}ms` : "0ms" }}>
                      <Ic size={18} color={on ? "var(--t-info)" : "var(--faint)"} variant="TwoTone" className="shrink-0" />{p.label}
                    </a>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-x-1 border-t border-(--line) px-3 py-2.5">
            {MORE.map(([t, h]) => (
              <a key={t} href={h} onClick={onClose} className="flex h-8 items-center rounded-[6px] px-3 text-[12.5px] text-(--soft) no-underline transition-colors hover:text-(--ink)">{t}</a>
            ))}
            <a href={`${SOURCE}#your-backend-five-minutes-from-now`} onClick={onClose} className="ml-auto flex h-8 items-center gap-1.5 px-3 text-[12.5px] text-(--ink) no-underline">
              Run it on your own server <ArrowRight2 size={12} color="currentColor" />
            </a>
          </div>
        </div>
        <a href={hot.href} onClick={onClose} className="group flex flex-col border-l border-(--line) no-underline">
          <span className="relative block min-h-[240px] flex-1 overflow-hidden">
            {drawn && ARTS.map((Art, i) => <span key={i} className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${i === group ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}><Art /></span>)}
          </span>
          <span className="flex h-[53px] items-center justify-between gap-4 border-t border-(--line) px-6">
            <span className="text-[15px] text-(--ink)">{hot.label}</span>
            <ArrowRight2 size={14} color="var(--ink)" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </div>
  );
}

/** The company's pages, and a picture beside them. */
function CompanyMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => { if (open) setDrawn(true); }, [open]);
  return (
    <div className={panel(open)}>
      <div className="mx-auto grid w-[1320px] max-w-[calc(100%-32px)] grid-cols-[1fr_1fr_1.15fr] border-x border-(--line)">
        {COMPANY.map((g) => (
          <div key={g.title} className="border-r border-(--line) px-3 pb-8 pt-7">
            <p className="m-0 px-3 pb-3 text-[12px] text-(--faint)">{g.title}</p>
            {g.items.map((p) => {
              const Ic = p.icon;
              return (
                <a key={p.label} href={p.href} onClick={onClose} className="flex items-center gap-3.5 rounded-[8px] px-3 py-2.5 no-underline transition-colors duration-300 hover:bg-(--tone)/[0.06]">
                  <Ic size={18} color="var(--faint)" variant="TwoTone" className="shrink-0" />
                  <span><span className="block text-[15px] leading-[1.35] text-(--ink)">{p.label}</span><span className="block text-[12.5px] leading-[1.45] text-(--faint)">{p.line}</span></span>
                </a>
              );
            })}
          </div>
        ))}
        <div className="relative min-h-[264px] overflow-hidden" aria-hidden="true">{drawn && <div className="absolute inset-0"><ArtMany /></div>}</div>
      </div>
    </div>
  );
}

/** Pxxl, electric: the letters stay still while arcs crackle along their edges, drawn behind them. */
function PxxlLink({ onMouseEnter }: { onMouseEnter: () => void }) {
  const word = (stroke: string, width: number) => <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" stroke={stroke} strokeWidth={width} fill="none">Pxxl</text>;
  return (
    <a href="https://pxxl.app" target="_blank" rel="noopener" onMouseEnter={onMouseEnter} className="pxxl-link px-1 font-semibold no-underline">
      <span className="relative z-10 text-[#f3e8ff] in-data-[theme=light]:text-[#581c87]">Pxxl</span>
      <svg className="pxxl-arc" aria-hidden="true">
        <filter id="pxxl-shake" x="-30%" y="-60%" width="160%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="3" seed="1" result="noise">
            <animate attributeName="seed" values="1;7;3;11;5;13;2;9" dur="0.6s" calcMode="discrete" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <g filter="url(#pxxl-shake)">
          {word("#9333ea", 2.6)}
          {word("#c084fc", 0.8)}
        </g>
      </svg>
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState<"products" | "company" | null>(null);
  const wrap = useRef<HTMLElement>(null);
  const timer = useRef<number>(0);
  const later = (v: "products" | "company" | null, ms: number) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(v), ms); };
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    const click = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(null); };
    window.addEventListener("keydown", key); window.addEventListener("mousedown", click);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("mousedown", click); };
  }, []);
  const menu = (id: "products" | "company", name: string) => (
    <button type="button" aria-expanded={open === id} aria-haspopup="true" onClick={() => { window.clearTimeout(timer.current); setOpen((o) => (o === id ? null : id)); }} onMouseEnter={() => later(id, 120)}
      className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-[inherit] text-[15px] text-(--ink) transition-opacity hover:opacity-70">
      {name} <Chevron open={open === id} />
    </button>
  );
  return (
    <nav ref={wrap} aria-label="Main" className="relative z-40 h-[72px]" onMouseLeave={() => later(null, 180)}>
      <div className="relative mx-auto flex h-full w-[1320px] max-w-[calc(100%-32px)] items-center gap-9 px-6 max-md:gap-3 max-md:px-2">
        <a href="/" aria-label="Pawabase home" className="flex items-center">
          <img src="/brand/mark-white.svg" width={38} height={38} alt="Pawabase" className="in-data-[theme=light]:invert block size-[38px] object-contain" />
        </a>
        <div className="flex items-center gap-7 text-[15px] text-(--ink) max-lg:hidden">
          {menu("products", "Products")}
          <a href="/pricing" onMouseEnter={() => later(null, 120)} className="transition-opacity hover:opacity-70">Pricing</a>
          <a href={DOCS} onMouseEnter={() => later(null, 120)} className="transition-opacity hover:opacity-70">Docs</a>
          {menu("company", "Company")}
          <PxxlLink onMouseEnter={() => later(null, 120)} />
        </div>
        <div className="ml-auto flex items-center gap-3 text-[15px] max-md:gap-1.5" onMouseEnter={() => later(null, 120)}>
          <GithubStars />
          <a href={SIGN_IN} className="inline-flex h-10 items-center gap-2 px-2 text-(--soft) transition-colors hover:text-(--ink)">Login <kbd className={`${mono} max-md:hidden grid size-5 place-items-center rounded-[5px] bg-(--tone)/[0.06] text-[11px] text-(--faint)`}>L</kbd></a>
          <a href={SIGN_UP} className="inline-flex h-10 items-center gap-2.5 rounded-[6px] whitespace-nowrap bg-(--key) pl-3.5 pr-2 text-(--key-ink) transition-opacity hover:opacity-90 max-md:pr-3.5">Sign up <kbd className={`${mono} max-md:hidden grid size-5 place-items-center rounded-[5px] bg-(--page)/15 text-[11px] text-(--key-ink)/70`}>S</kbd></a>
        </div>
      </div>
      <div onMouseEnter={() => window.clearTimeout(timer.current)}><ProductsMenu open={open === "products"} onClose={() => setOpen(null)} /><CompanyMenu open={open === "company"} onClose={() => setOpen(null)} /></div>
    </nav>
  );
}

/** The page frame. `cta` adds the shared call to start above the footer. `rails` are the column's side lines: off where a page is only text. */
export function Shell({ children, cta = true, rails = true, title, description }: { children: ReactNode; cta?: boolean; rails?: boolean; title?: string; description?: string }) {
  usePageMeta(title ?? "Pawabase", description ?? "The open source backend you don't have to build.");
  const [theme, setThemeState] = useState<Theme>("dark");
  useEffect(() => { try { if (localStorage.getItem("pawabase.look") === "light") setThemeState("light"); } catch { /* no storage */ } }, []);
  const setTheme = (t: Theme) => { setThemeState(t); try { localStorage.setItem("pawabase.look", t); } catch { /* no storage */ } };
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
    <div data-theme={theme} style={theme === "dark" ? DARK : LIGHT}
      className="relative min-h-screen overflow-x-clip bg-(--page) font-['Timeless_Sans',system-ui,sans-serif] font-normal text-(--text) antialiased transition-colors duration-500 [font-optical-sizing:auto] motion-reduce:[&_*]:!animate-none motion-reduce:[&_*]:!transition-none">
      {rails && <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[72px] z-0" aria-hidden="true">
        <span className="absolute inset-y-0 left-[max(16px,calc(50%-660px))] w-px bg-(--line)" />
        <span className="absolute inset-y-0 right-[max(16px,calc(50%-660px))] w-px bg-(--line)" />
      </div>}
      <Nav />
      {children}
      {cta && <Cta />}
      <Footer theme={theme} setTheme={setTheme} />
    </div>
  );
}
