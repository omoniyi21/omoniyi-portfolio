import { useRef, useState } from "react";
import { Icon } from "../shared/icons/Icon";
import useMediaQuery from "../../lib/useMediaQuery";
import { recommendations } from "../../data/recommendations";
import LogoRow from "./LogoRow";
import Recommendation from "./Recommendation";
import "../shared/button/icon-button.css";
import "./vouched-for.css";

// Phones: one recommendation at a time, with no card behind it. Swipe or use
// the arrows; past the last one comes the first. A swipe is a sideways drag
// of 40px or more, so up-and-down drags still scroll the page.
function SingleView() {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const total = recommendations.length;
  // % (remainder) wraps the count: one past the last is 0, one before 0 is the last.
  const go = (step) => setIndex((i) => (i + step + total) % total);

  const onPointerUp = (event) => {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  return (
    <div className="vouched__single" role="group" aria-roledescription="carousel" aria-label="Recommendations">
      <div
        className="vouched__swipe"
        aria-live="polite"
        onPointerDown={(event) => { start.current = { x: event.clientX, y: event.clientY }; }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { start.current = null; }}
      >
        {/* every recommendation shares one grid cell, so the arrows never move */}
        {recommendations.map((rec, i) => (
          <div key={rec.name} className={`vouched__slide${i === index ? " is-current" : ""}`} aria-hidden={i !== index || undefined}>
            <Recommendation rec={rec} />
          </div>
        ))}
      </div>
      {/* Swiping needs a tap alternative (WCAG 2.5.1). These loop too. */}
      {total > 1 && (
        <div className="vouched__controls">
          <button type="button" className="icon-button icon-button--prev" aria-label="Previous recommendation" onClick={() => go(-1)}>
            <Icon name="arrow-left" size={18} />
          </button>
          <button type="button" className="icon-button icon-button--next" aria-label="Next recommendation" onClick={() => go(1)}>
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function VouchedFor() {
  const phone = useMediaQuery("(max-width: 600px)");
  return (
    <section className="vouched" aria-labelledby="vouched-title">
      <h2 id="vouched-title" className="vouched__title">vouched for</h2>
      <p className="vouched__intro">The teams and agencies I’ve designed for + some of them left a note</p>
      <LogoRow interactive={!phone} />
      {phone && <SingleView />}
    </section>
  );
}
