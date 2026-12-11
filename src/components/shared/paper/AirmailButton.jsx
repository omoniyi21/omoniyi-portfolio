import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { isMotionReduced } from "../../../lib/motionPreference";
import { Icon } from "../icons/Icon";
import PaperAction from "./PaperAction";
import "./airmail.css";

// One press, start to finish: BY OTA folds away and the arrow slides in, the
// postmark lands, holds about a second, fades, and the label goes back to rest.
const INK_OUT_MS = 1500;
const REST_MS = 1760;
// Over the next page it is quicker, so it never sits on what someone came to read.
const CARRY_MS = 1150;
const CARRY_FADE_MS = 320;
const MOVING_PARTS = [".airmail__tag", ".airmail__text", ".airmail__arrow", ".airmail__postmark"];

// A link leaves the page the moment it's clicked, and the postmark must never
// hold that up. So when the label is taken away mid-press, a copy stays where
// it was, finishes the press over the new page, and fades. Purely a picture:
// it can't be clicked, focused or read aloud.
function finishOverNextPage(label, spot) {
  const copy = label.cloneNode(true);
  const now = MOVING_PARTS.map((part) => {
    const { opacity, transform } = getComputedStyle(label.querySelector(part));
    return { part: copy.querySelector(part), opacity, transform };
  });
  const holder = document.createElement("div");
  holder.className = "airmail-carry";
  holder.setAttribute("aria-hidden", "true");
  holder.inert = true;
  const { width, height } = spot;
  Object.assign(holder.style, {
    top: `${spot.top}px`,
    left: `${spot.left}px`,
    width: `${width}px`,
    height: `${height}px`,
    transform: `scale(${spot.scale})`,
  });
  copy.classList.remove("is-sent", "is-postmarked");
  // pick up exactly where the press had got to
  now.forEach(({ part, opacity, transform }) => Object.assign(part.style, { opacity, transform }));
  holder.append(copy);
  document.body.append(holder);
  void holder.offsetWidth;
  now.forEach(({ part }) => part.removeAttribute("style"));
  copy.classList.add("is-sent", "is-postmarked");
  setTimeout(() => holder.classList.add("is-leaving"), CARRY_MS - CARRY_FADE_MS);
  setTimeout(() => holder.remove(), CARRY_MS);
}

// Decorative feedback never delays navigation or claims a form was delivered.
export default function AirmailButton({ className = "", block = false, children, onClick, ...props }) {
  const [phase, setPhase] = useState("rest");
  const label = useRef(null);
  const sent = useRef(null);

  useEffect(() => {
    if (phase === "rest") return undefined;
    const timer = phase === "postmarked"
      ? setTimeout(() => setPhase("drying"), INK_OUT_MS)
      : setTimeout(() => setPhase("rest"), REST_MS - INK_OUT_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  useLayoutEffect(() => {
    const node = label.current;
    return () => {
      const spot = sent.current;
      sent.current = null;
      if (spot && performance.now() - spot.at < REST_MS && !isMotionReduced()) finishOverNextPage(node, spot);
    };
  }, []);

  function handleClick(event) {
    onClick?.(event);
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setPhase("postmarked");
    // The Studio and LaunchKit curtain holds the page itself, so nothing to carry.
    if (event.defaultPrevented) return;
    const { offsetWidth: width, offsetHeight: height } = label.current;
    const box = label.current.getBoundingClientRect();
    sent.current = {
      at: performance.now(),
      width,
      height,
      scale: box.width / width,
      // the holder scales from its center
      top: box.top + (box.height - height) / 2,
      left: box.left + (box.width - width) / 2,
    };
  }

  const state = { rest: "", postmarked: " is-sent is-postmarked", drying: " is-sent" }[phase];
  return (
    <PaperAction
      ref={label}
      className={`airmail${block ? " airmail--block" : ""}${state} ${className}`.trim()}
      onClick={handleClick}
      {...props}
    >
      <span className="airmail__paper">
        <span className="airmail__label">
          <span className="airmail__tag" aria-hidden="true">BY<br />OTA</span>
          <span className="airmail__text">
            {children}
            <Icon name="arrow-right" size={20} strokeWidth={1.25} className="airmail__arrow" />
          </span>
        </span>
        <span className="airmail__postmark" aria-hidden="true"><span>OMONIYI<br /><small>PHX · AZ</small></span></span>
      </span>
    </PaperAction>
  );
}
