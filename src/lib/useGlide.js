import { useLayoutEffect, useRef } from "react";
import { isMotionReduced } from "./motionPreference";

const still = () => isMotionReduced() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const settle = "cubic-bezier(.2, .7, .2, 1)";

// Cards that glide to their new places when a list is reordered. Call
// `remember()` right before changing the order; after React has moved the
// cards, each one slides over from where it was. With motion reduced they
// are simply in their new places.
export function useGlide(list) {
  const before = useRef(null);

  const remember = () => {
    if (!list.current || still()) return;
    before.current = new Map([...list.current.children].map(card => [card, card.getBoundingClientRect()]));
  };

  useLayoutEffect(() => {
    const places = before.current;
    if (!places || !list.current) return;
    before.current = null;
    for (const card of list.current.children) {
      const from = places.get(card);
      if (!from) {
        card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
        continue;
      }
      const to = card.getBoundingClientRect();
      const x = from.left + from.width / 2 - to.left - to.width / 2;
      const y = from.top + from.height / 2 - to.top - to.height / 2;
      if (Math.abs(x) < 1 && Math.abs(y) < 1) continue;
      card.animate([{ translate: `${x}px ${y}px` }, { translate: "0 0" }], { duration: 560, easing: settle });
    }
  });

  return remember;
}

// The loose-papers arrival plays once per visit, not on every return.
const arrived = new Set();

export function useLoosePapers(list, name) {
  useLayoutEffect(() => {
    if (arrived.has(name) || !list.current) return;
    arrived.add(name);
    if (still()) return;
    const pile = list.current.getBoundingClientRect();
    const pileX = pile.left + pile.width / 2;
    const pileY = Math.min(pile.top + pile.height / 2, window.innerHeight * 0.75);
    const tilts = [-3, 5, -6, 4, -4];
    [...list.current.children].forEach((card, index) => {
      const box = card.getBoundingClientRect();
      if (box.top > window.innerHeight * 1.5) return;
      const x = (pileX - box.left - box.width / 2) * 0.7;
      const y = (pileY - box.top - box.height / 2) * 0.7;
      card.animate(
        [{ translate: `${x}px ${y}px`, rotate: `${tilts[index % tilts.length]}deg` }, { translate: "0 0", rotate: "0deg" }],
        { duration: 760, delay: 90 + index * 55, easing: settle, fill: "backwards" },
      );
    });
  }, [list, name]);
}
