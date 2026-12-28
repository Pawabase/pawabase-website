import { useEffect, useState } from "react";
import { SOURCE } from "@/lib/links";

/*
 * GitHub's mark with how many stars Pawabase has. The number is asked for once every few hours for each browser and remembered in
 * between; when GitHub does not answer, the mark stands alone.
 */

const KEPT = "pawabase.stars", HOURS = 6;

export const GithubMark = ({ className = "size-[18px]" }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.71 1.23 1.87.87 2.33.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.19c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" /></svg>
);

const short = (n: number) => (n < 1000 ? String(n) : `${(n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, "")}k`);

export function useStars(): string | null {
  const [stars, setStars] = useState<number | null>(null);
  useEffect(() => {
    let gone = false;
    try {
      const kept = JSON.parse(localStorage.getItem(KEPT) ?? "null") as { n: number; at: number } | null;
      if (kept && typeof kept.n === "number") {
        setStars(kept.n);
        if (Date.now() - kept.at < HOURS * 3_600_000) return;
      }
    } catch { /* no storage */ }
    fetch(SOURCE.replace("https://github.com/", "https://api.github.com/repos/"))
      .then((r) => (r.ok ? r.json() : null))
      .then((repo: { stargazers_count?: number } | null) => {
        const n = repo?.stargazers_count;
        if (gone || typeof n !== "number") return;
        setStars(n);
        try { localStorage.setItem(KEPT, JSON.stringify({ n, at: Date.now() })); } catch { /* no storage */ }
      })
      .catch(() => { /* the mark stands alone */ });
    return () => { gone = true; };
  }, []);
  return stars === null ? null : short(stars);
}

export function GithubStars() {
  const stars = useStars();
  return (
    <a href={SOURCE} target="_blank" rel="noreferrer" aria-label={stars ? `Pawabase on GitHub, ${stars} stars` : "Pawabase on GitHub"}
      className="inline-flex h-9 items-center gap-1.5 px-2 text-[12.5px] tabular-nums text-(--soft) no-underline transition-colors hover:text-(--ink)">
      <GithubMark />{stars}
    </a>
  );
}
