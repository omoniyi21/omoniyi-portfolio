import { useEffect, useRef, useState } from "react";
import "./cover-hotspot.css";

// A callout that rides on the cursor over a post's cover, like the product
// tags in a video: a dot where the pointer is, a line drawn out from it,
// and a short note in plain text at the end of the line. It flips to the
// left near the right edge and below the dot near the top.
//
// Touch screens have no cursor, so there it rests at (`x`, `y`), in
// percent of the cover's box, and shows once the cover is fully on screen;
// a tap moves it to the tapped spot.
export default function CoverHotspot({ note, tag, x = 50, y = 60, children }) {
  const wrap = useRef(null);
  const callout = useRef(null);
  const frame = useRef(0);
  const [shown, setShown] = useState(false);

  const moveTo = (left, top) => {
    const box = wrap.current, el = callout.current;
    if (!box || !el) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      el.dataset.flipX = left > box.clientWidth * 0.55 ? "true" : "false";
      el.dataset.flipY = top < 90 ? "true" : "false";
    });
  };

  const fromEvent = (event) => {
    const rect = wrap.current.getBoundingClientRect();
    moveTo(event.clientX - rect.left, event.clientY - rect.top);
  };

  useEffect(() => {
    const box = wrap.current;
    if (!box) return undefined;
    // Start at the resting spot so the first frame isn't in the corner.
    moveTo(box.clientWidth * x / 100, box.clientHeight * y / 100);
    if (window.matchMedia("(hover: hover)").matches) return () => cancelAnimationFrame(frame.current);
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); seen.disconnect(); }
    }, { threshold: 0.9 });
    seen.observe(box);
    return () => { seen.disconnect(); cancelAnimationFrame(frame.current); };
  }, [x, y]);

  return (
    <div
      className="cover-hotspot"
      ref={wrap}
      onPointerEnter={event => { if (event.pointerType === "mouse") { fromEvent(event); setShown(true); } }}
      onPointerMove={event => { if (event.pointerType === "mouse") fromEvent(event); }}
      onPointerLeave={event => { if (event.pointerType === "mouse") setShown(false); }}
      onPointerDown={event => { if (event.pointerType !== "mouse") { fromEvent(event); setShown(true); } }}
    >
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
