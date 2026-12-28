import { useEffect, useState } from "react";

import { at, Box } from "@/components/dev/Art";
import { CELL, Floor, PALE, Pic } from "@/components/dev/BentoArt";
import { DARK, LIGHT } from "@/components/dev/theme";
import { getConsent, OPEN_EVENT, saveConsent } from "@/lib/consent";
import "./consent.css";

type Mode = "hidden" | "banner" | "details";

/** One block for each kind of cookie: a kind that is on stands up, lit; one that is off lies flat. */
function Blocks({ on }: { on: boolean[] }) {
  return (
    <Pic whole box="-150 -78 300 140" label="Three blocks, one for each kind of cookie">
      {() => (
        <>
          <Floor step={30} n={8} />
          {on.map((lit, i) => {
            const x = (i - 1) * 62 - 22, y = -(i - 1) * 62 - 22;
            return (
              <g key={i}>
                <Box x={x} y={y} w={44} d={44} h={lit ? 38 : 8} c={lit ? PALE : CELL} />
                {lit && <circle cx={at(x + 22, y + 22, 38)[0]} cy={at(x + 22, y + 22, 38)[1]} r="5" fill="#3558c8" />}
              </g>
            );
          })}
        </>
      )}
    </Pic>
  );
}

function Toggle({ label, hint, checked, locked, onChange }: { label: string; hint: string; checked: boolean; locked?: boolean; onChange?: (value: boolean) => void }) {
  return (
    <label className={`ck-row${locked ? " is-locked" : ""}`}>
      <span className="ck-row-text">
        <b>{label}</b>
        <small>{hint}</small>
      </span>
      <input type="checkbox" role="switch" checked={checked} disabled={locked} onChange={(event) => onChange?.(event.target.checked)} />
      <span className="ck-switch" aria-hidden="true" />
      {locked ? <span className="sr-only">Always on</span> : null}
    </label>
  );
}

/** The look chosen with the footer's switch: the banner sits outside the page frame, so it reads it for itself. */
function look() {
  try {
    return localStorage.getItem("pawabase.look") === "light" ? LIGHT : DARK;
  } catch {
    return DARK;
  }
}

/**
 * The cookie banner. It asks once, a moment after the page settles; "Accept all" and "Necessary only" answer in one click, and
 * "Customize" opens the choices. The footer's "Cookie settings" link (any `a[href="#cookie-settings"]`) opens it again.
 */
export function CookieConsent() {
  const [mode, setMode] = useState<Mode>("hidden");
  const [analytics, setAnalytics] = useState(false);
  const [preferences, setPreferences] = useState(false);

  useEffect(() => {
    const reopen = () => {
      const saved = getConsent();
      setAnalytics(saved?.analytics ?? false);
      setPreferences(saved?.preferences ?? false);
      setMode("details");
    };
    const first = getConsent() ? 0 : window.setTimeout(() => setMode("banner"), 1400);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href="#cookie-settings"]');
      if (!link) return;
      event.preventDefault();
      reopen();
    };
    window.addEventListener(OPEN_EVENT, reopen);
    document.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener(OPEN_EVENT, reopen);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (mode === "hidden") return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mode === "details") setMode(getConsent() ? "hidden" : "banner");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode]);

  const decide = (choice: { analytics: boolean; preferences: boolean }) => {
    saveConsent(choice);
    setMode("hidden");
  };

  if (mode === "hidden") return null;
  const open = mode === "details";

  return (
    <div className="ck" style={look()} role="dialog" aria-label="Cookie preferences" aria-live="polite">
      <div className="ck-stage">
        <Blocks on={[true, analytics, preferences]} />
      </div>
      <div className="ck-body">
        <h2>Cookies, kept simple</h2>
        <p className="ck-copy">
          A few keep the site working. With your yes, we also see which pages help. Nothing is sold. <a href="/legal/cookies">Cookie Policy</a>
        </p>

        <div className="ck-panel" data-open={open}>
          <div>
            <Toggle label="Necessary" hint="Keeps the site secure and remembers this choice. Always on." checked locked />
            <Toggle label="Analytics" hint="Anonymous page views and speed, so we can improve the site." checked={analytics} onChange={setAnalytics} />
            <Toggle label="Preferences" hint="Remembers things like your currency on the pricing page." checked={preferences} onChange={setPreferences} />
          </div>
        </div>

        <div className="ck-actions">
          {open ? (
            <>
              <button type="button" className="ck-btn is-main" onClick={() => decide({ analytics, preferences })}>Save choices</button>
              <button type="button" className="ck-btn" onClick={() => decide({ analytics: true, preferences: true })}>Accept all</button>
            </>
          ) : (
            <>
              <button type="button" className="ck-btn is-main" onClick={() => decide({ analytics: true, preferences: true })}>Accept all</button>
              <button type="button" className="ck-btn" onClick={() => decide({ analytics: false, preferences: false })}>Necessary only</button>
              <button type="button" className="ck-link" onClick={() => setMode("details")}>Customize</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
