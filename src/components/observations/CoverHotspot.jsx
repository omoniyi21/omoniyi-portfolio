import { useEffect, useRef, useState } from "react";
import "./cover-hotspot.css";

// A callout that rides on the cursor over a post's cover, like the product
// tags in a video: a dot where the pointer is, a line drawn out from it,
// and a short note in plain text at the end of the line. It flips to the
// left near the right edge and below the dot near the top.
//
// On the post cards the whole sheet is a link laid over the image, so the
// pointer is followed on the card (the nearest article) and the callout
// shows while it is inside the image.
//
// Touch screens have no cursor, so on the post page it rests at (`x`, `y`), in
// percent of the cover's box, and shows once the cover is fully on screen;
// a tap moves it to the tapped spot.
export default function CoverHotspot({ note, tag, x = 50, y = 60, children }) {
  const wrap = useRef(null);
  const callout = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const box = wrap.current, el = callout.current;
    if (!box || !el) return undefined;
    const host = box.closest("article") || box;
    // On the cards (homepage, Observations) it is a desktop hover only:
    // phones get the plain cover there, and the callout on the post itself.
    const onCard = Boolean(box.closest(".post-sheet"));
    const canHover = window.matchMedia("(hover: hover)").matches;
    let frame = 0;

    const moveTo = (left, top) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.left = `${left}px`;
        el.style.top = `${top}px`;
        el.dataset.flipX = left > box.clientWidth * 0.55 ? "true" : "false";
        el.dataset.flipY = top < 90 ? "true" : "false";
      });
    };
    // The pointer's spot inside the image, or null when it is outside it.
    const inside = (event) => {
      const rect = box.getBoundingClientRect();
      const left = event.clientX - rect.left, top = event.clientY - rect.top;
      return left >= 0 && top >= 0 && left <= rect.width && top <= rect.height ? [left, top] : null;
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const spot = inside(event);
      box.dataset.callout = spot ? "on" : "off";
      setShown(Boolean(spot));
      if (spot) moveTo(...spot);
    };
    const onLeave = () => { box.dataset.callout = "off"; setShown(false); };
    const onDown = (event) => {
      if (event.pointerType === "mouse" || onCard) return;
      const spot = inside(event);
      if (spot) { moveTo(...spot); setShown(true); }
    };

    // Start at the resting spot so the first frame isn't in the corner.
    moveTo(box.clientWidth * x / 100, box.clientHeight * y / 100);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);

    let seen;
    if (!canHover && !onCard) {
      seen = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { setShown(true); seen.disconnect(); }
      }, { threshold: 0.9 });
      seen.observe(box);
    }
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      seen?.disconnect();
    };
  }, [x, y]);

  return (
    <div className="cover-hotspot" ref={wrap}>
      {children}
      <div className="cover-hotspot__callout" ref={callout} data-shown={shown} aria-hidden="true">
        <span className="cover-hotspot__dot" />
        <span className="cover-hotspot__line" />
        <span className="cover-hotspot__note">{note}{tag && <span className="cover-hotspot__tag">{tag}</span>}</span>
      </div>
      {/* The callout follows a cursor, so its words are also here for screen readers. */}
      <p className="visually-hidden">{note} {tag}</p>
    </div>
  );
}
