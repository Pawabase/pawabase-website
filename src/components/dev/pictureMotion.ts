import { useEffect, type PointerEvent, type RefObject } from "react";

/** The pictures in a row or grid of cards rest while they are off the screen. */
export function useRest(cards: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = cards.current; if (!el) return;
    const io = new IntersectionObserver((seen) => seen.forEach((e) => e.target.classList.toggle("bn-rest", !e.isIntersecting)));
    el.querySelectorAll(".bn-card").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [cards]);
}

/** How much faster a picture runs while its card is pointed at. */
const HURRY = 2.4;
const pace = (card: Element, rate: number) => card.getAnimations({ subtree: true }).forEach((a) => { if (a instanceof CSSAnimation) a.updatePlaybackRate(rate); });
export const point = {
  onPointerEnter: (e: PointerEvent) => pace(e.currentTarget, HURRY),
  onPointerLeave: (e: PointerEvent) => pace(e.currentTarget, 1),
};
