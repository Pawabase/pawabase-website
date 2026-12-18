import { useEffect, useRef } from "react";

import { DOCS, SIGN_UP } from "@/lib/links";

import "./hero-light.css";

/*
 * The home page's opening, light: the words centred on top (headline, one line under it, two buttons), and under them a screen
 * recording of the real Studio (light mode): a table found and opened, a flow, and a request typed to Pawa. It sits in a plain frame
 * that runs off the foot of the section. The recording plays muted on a loop while it is on screen; under reduced motion its first
 * frame stands still.
 */
function Recording() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void el.play().catch(() => undefined);
      else el.pause();
    }, { threshold: 0.2 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <video ref={video} muted loop playsInline preload="metadata" poster="/videos/studio-poster.jpg" width={1600} height={900}
      aria-label="Pawabase Studio: opening the orders table, a flow's blocks, and asking Pawa to add product reviews">
      <source src="/videos/studio.webm" type="video/webm" />
      <source src="/videos/studio.mp4" type="video/mp4" />
    </video>
  );
}

export function HeroLight() {
  return (
    <section className="lh" aria-labelledby="lh-title">
      <div className="lh-copy">
        <h1 id="lh-title">The complete backend<br />for anything you build.</h1>
        <p>Your data, sign-in, files, flows and APIs in one place. You build the app, Pawabase runs the rest.</p>
        <div className="lh-actions">
          <a href={SIGN_UP} className="btn btn-lg">Start free</a>
          <a href={DOCS} className="lh-quiet">Read the docs</a>
        </div>
      </div>
      <div className="lh-shot">
        <Recording />
      </div>
    </section>
  );
}
