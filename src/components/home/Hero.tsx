import { useEffect, useRef } from "react";

import { SiteNav } from "@/components/site/SiteNav";
import { DOCS, SIGN_UP } from "@/lib/links";

import "./hero.css";

/*
 * The opening of the home page. The words carry the message; behind them a quiet film plays on the right (scripts/hero-film renders
 * it, 24 s): everything Pawabase runs drifting past as capsules, a shop whose Buy button sets the backend to work, and a prompt that
 * builds a loyalty program. It has no headline of its own, the page dims it and fades it out before the words. It plays only while
 * the hero is on screen; under reduced motion the still stands in.
 */
function Film() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void el.play().catch(() => undefined);
      else el.pause();
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <div className="hx-film" aria-hidden="true">
      <video ref={video} autoPlay loop muted playsInline preload="auto" poster="/videos/hero-poster.jpg">
        <source src="/videos/hero.webm" type="video/webm" />
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

export function Hero() {
  return (
    <header className="hx" aria-labelledby="hero-title">
      <a className="hx-news" href={`${DOCS}/auth/enterprise-sign-in`}>
        New: enterprise sign-in for every organization <span aria-hidden="true">›</span>
      </a>

      <SiteNav />

      <Film />

      <div className="hx-stage">
        <h1 id="hero-title">
          <span className="hx-l1">The complete backend</span>
          <span className="hx-l2">for anything you build.</span>
        </h1>
        <div className="hx-actions" data-reveal="up">
          <a href={SIGN_UP} className="btn btn-light btn-lg">Start free</a>
          <a href={DOCS} className="btn btn-lg">Read the docs</a>
        </div>
      </div>
    </header>
  );
}
