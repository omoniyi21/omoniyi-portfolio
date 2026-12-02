import { useCallback, useEffect, useRef, useState } from "react";

// Tooltip timing from Craft (Hover Restraint): the first tooltip waits so it
// doesn't pop up while the pointer is only passing through. Once one has been
// shown, the next one within WARM_FOR appears at once, because the visitor
// has already shown they want the labels.
const FIRST_DELAY = 500; // ms, inside Craft's 400 to 700ms range
const WARM_FOR = 400; // ms after a tooltip closes that the next opens instantly
let warmUntil = 0; // shared by every tooltip on the page

export default function useTooltip() {
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);
  const timer = useRef(null);

  const set = useCallback((next) => {
    visibleRef.current = next;
    setVisible(next);
  }, []);

  const show = useCallback(() => {
    clearTimeout(timer.current);
    if (Date.now() < warmUntil) return set(true);
    timer.current = setTimeout(() => set(true), FIRST_DELAY);
  }, [set]);

  const hide = useCallback(() => {
    clearTimeout(timer.current);
    if (visibleRef.current) warmUntil = Date.now() + WARM_FOR;
    set(false);
  }, [set]);

  // Esc dismisses a showing tooltip (WCAG 1.4.13).
  useEffect(() => {
    if (!visible) return undefined;
    const onKey = (event) => { if (event.key === "Escape") hide(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible, hide]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return { visible, show, hide };
}
