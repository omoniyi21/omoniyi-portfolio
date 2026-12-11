import { flushSync } from "react-dom";
import { isMotionReduced } from "./motionPreference";

const HEROES = ".casefile__hero, .study-hero";

// Case studies load on demand, so the page can paint a beat after the route
// changes. The browser takes its "after" picture when this resolves: wait for
// the header to exist, but never hold the page longer than 600ms.
const heroOnPage = () => new Promise(resolve => {
  const started = performance.now();
  const look = () => {
    if (document.querySelector(HEROES) || performance.now() - started > 600) resolve();
    else setTimeout(look, 16);
  };
  look();
});

// Morphs the clicked work card into the case-study header using the
// browser's View Transitions API. Falls back to a normal link click when the
// API is missing, motion is reduced, or the click is modified (new tab etc.).
export function morphToCaseStudy(event, navigate, to) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (typeof document === "undefined" || !document.startViewTransition || isMotionReduced()) return;
  event.preventDefault();
  const card = event.currentTarget;
  card.style.viewTransitionName = "case-card";
  document.startViewTransition(async () => {
    card.style.viewTransitionName = "";
    flushSync(() => navigate(to));
    await heroOnPage();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });
}
