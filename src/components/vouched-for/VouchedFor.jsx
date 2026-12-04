import { useEffect, useRef, useState } from "react";
import { Icon } from "../shared/icons/Icon";
import { recommendations } from "../../data/recommendations";
import { isMotionReduced } from "../../lib/motionPreference";
import "./vouched-for.css";

// Recommendations as business cards lying flat on the desk, right after
// the hero. The cards sit in one row that scrolls sideways. The arrows only
// exist when some cards are out of view: the row is measured on load and
// again whenever it changes size, and if everything fits the arrows aren't
// rendered at all.
export default function VouchedFor() {
  const trackRef = useRef(null);
  const [overflows, setOverflows] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // scrollWidth is the whole row, clientWidth is the part you can see.
    // The 1px allowance absorbs sub-pixel rounding.
    const measure = () => {
      const max = track.scrollWidth - track.clientWidth;
      setOverflows(max > 1);
      setAtStart(track.scrollLeft <= 1);
      setAtEnd(track.scrollLeft >= max - 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, []);

  // Move by one card (its width plus the gap between cards).
  const go = (direction) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: isMotionReduced() ? "auto" : "smooth",
    });
  };

  return (
    <section className="vouched" aria-labelledby="vouched-title">
      <header className="vouched__header">
        <h2 id="vouched-title" className="vouched__title">Vouched For</h2>
        <p className="vouched__subtitle">What people said after working with me.</p>
      </header>

      <div className={`vouched__row${overflows ? " vouched__row--scrolls" : ""}`}>
        {overflows && (
          <button
            type="button"
            className="vouched__arrow vouched__arrow--prev"
            aria-label="Previous recommendation"
            onClick={() => !atStart && go(-1)}
            // aria-disabled, not disabled, so keyboard focus stays on the
            // button when you reach the end of the row
            aria-disabled={atStart}
          >
            <Icon name="arrow-left" size={16} strokeWidth={1.5} />
          </button>
        )}

        <ul
          ref={trackRef}
          className="vouched__track"
          // When cards are out of view, the row itself takes keyboard focus
          // so arrow keys can scroll it too.
          tabIndex={overflows ? 0 : undefined}
          aria-label={overflows ? "Recommendations, scrolls sideways" : undefined}
        >
          {recommendations.map((rec) => (
            <li key={rec.name} className="vouched-card">
              <figure className="vouched-card__figure">
                <figcaption className="vouched-card__from">
                  <span className="vouched-card__mark" aria-hidden="true">
                    {rec.logo ? <img src={rec.logo} alt="" width="44" height="44" loading="lazy" decoding="async" /> : rec.org?.[0]}
                  </span>
                  <span className="vouched-card__who">
                    <strong className="vouched-card__name">{rec.name}</strong>
                    <span className="vouched-card__role">{rec.title}</span>
                    <span className="vouched-card__role">{rec.relationship}</span>
                  </span>
                </figcaption>
                <blockquote className="vouched-card__quote">
                  <p>“{rec.systems}”</p>
                </blockquote>
              </figure>
              <a className="vouched-card__link" href={rec.source} target="_blank" rel="noopener noreferrer">
                read on linkedin
                <span className="vouched-card__sr"> (opens in a new tab)</span>
                <Icon name="arrow-up-right" size={14} strokeWidth={1.5} />
              </a>
            </li>
          ))}
        </ul>

        {overflows && (
          <button
            type="button"
            className="vouched__arrow vouched__arrow--next"
            aria-label="Next recommendation"
            onClick={() => !atEnd && go(1)}
            aria-disabled={atEnd}
          >
            <Icon name="arrow-right" size={16} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </section>
  );
}
