import { useEffect, useRef, useState } from "react";
import { Icon } from "../shared/icons/Icon";
import { recommendations } from "../../data/recommendations";
import { isMotionReduced } from "../../lib/motionPreference";
import ring from "./logo-ring.svg";
import "./vouched-for.css";

// Sets the listed phrases in bold and leaves the rest of the quote as is.
// Splitting on a pattern with a capture group keeps the matches in the
// list, at the odd positions.
function emphasize(text, phrases = []) {
  if (!phrases.length) return text;
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`)).map((part, i) =>
    i % 2 ? <strong key={i}>{part}</strong> : part,
  );
}

// Desktop shows the recommendations side by side as business cards.
// Below that, one shows at a time: swipe (or use the arrows) and it loops,
// so going past the last one brings back the first.
const WIDE = "(min-width: 960px)";

function useIsWide() {
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(WIDE).matches);
  useEffect(() => {
    const query = window.matchMedia(WIDE);
    const update = () => setWide(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

function Recommendation({ rec }) {
  return (
    <>
      <figure className="vouched-card__figure">
        <figcaption className="vouched-card__from">
          <span className="vouched-card__mark" aria-hidden="true">
            <img className="vouched-card__ring" src={ring} alt="" width="57" height="55" />
            <img
              className="vouched-card__logo"
              src={rec.logo}
              alt=""
              width={rec.logoSize[0]}
              height={rec.logoSize[1]}
              loading="lazy"
              decoding="async"
            />
          </span>
          <span className="vouched-card__who">
            <strong className="vouched-card__name">{rec.name}</strong>
            <span className="vouched-card__role">{rec.title}</span>
            <span className="vouched-card__role">{rec.relationship}</span>
          </span>
        </figcaption>
        <blockquote className="vouched-card__quote">
          <p>“{emphasize(rec.systems, rec.highlights)}”</p>
        </blockquote>
      </figure>
      <a className="vouched-card__link" href={rec.source} target="_blank" rel="noopener noreferrer">
        read on Linkedin
        <span className="vouched-card__sr"> (opens in a new tab)</span>
        <Icon name="arrow-right" size={16} strokeWidth={1.5} />
      </a>
    </>
  );
}

function Arrow({ direction, onClick, disabled = false }) {
  return (
    <button
      type="button"
      className={`vouched__arrow vouched__arrow--${direction < 0 ? "prev" : "next"}`}
      aria-label={direction < 0 ? "Previous recommendation" : "Next recommendation"}
      onClick={() => !disabled && onClick()}
      // aria-disabled, not disabled, so keyboard focus stays on the button
      aria-disabled={disabled || undefined}
    >
      <Icon name={direction < 0 ? "arrow-left" : "arrow-right"} size={16} strokeWidth={1.5} />
    </button>
  );
}

// One at a time, looping. A swipe is a sideways drag of 40px or more;
// mostly-vertical drags are ignored so the page still scrolls normally.
function SingleView() {
  const [index, setIndex] = useState(0);
  // On phones the arrows stay out of sight until someone touches the
  // quote (or tabs into the section), so the swipe is the first way in.
  const [touched, setTouched] = useState(false);
  const start = useRef(null);
  const total = recommendations.length;
  const rec = recommendations[index];
  // % (remainder) wraps the count: one past the last is 0, one before 0 is the last.
  const go = (step) => setIndex((i) => (i + step + total) % total);

  const onPointerDown = (event) => {
    setTouched(true);
    start.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event) => {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  return (
    <div className="vouched__single" aria-roledescription="carousel" aria-label="Recommendations">
      <div
        className="vouched__swipe"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (start.current = null)}
      >
        <div key={rec.name} className="vouched-card vouched-card--single" aria-live="polite">
          <Recommendation rec={rec} />
        </div>
      </div>
      {/* Swiping needs a tap alternative (WCAG 2.5.1). These loop too. */}
      {total > 1 && (
        <div className={`vouched__controls${touched ? " is-shown" : ""}`}>
          <Arrow direction={-1} onClick={() => go(-1)} />
          <Arrow direction={1} onClick={() => go(1)} />
        </div>
      )}
    </div>
  );
}

// Side by side. Arrows only exist when some cards are out of view: the
// row is measured on load and again whenever it changes size.
function RowView() {
  const trackRef = useRef(null);
  const [overflows, setOverflows] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // scrollWidth is the whole row, clientWidth is the part you can see.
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
    <div className={`vouched__row${overflows ? " vouched__row--scrolls" : ""}`}>
      {overflows && <Arrow direction={-1} onClick={() => go(-1)} disabled={atStart} />}
      <ul
        ref={trackRef}
        className="vouched__track"
        tabIndex={overflows ? 0 : undefined}
        aria-label={overflows ? "Recommendations, scrolls sideways" : undefined}
      >
        {recommendations.map((rec) => (
          <li key={rec.name} className="vouched-card">
            <Recommendation rec={rec} />
          </li>
        ))}
      </ul>
      {overflows && <Arrow direction={1} onClick={() => go(1)} disabled={atEnd} />}
    </div>
  );
}

export default function VouchedFor() {
  const wide = useIsWide();
  return (
    <section className="vouched" aria-labelledby="vouched-title">
      <header className="vouched__header">
        <h2 id="vouched-title" className="vouched__title">Vouched For</h2>
        <p className="vouched__subtitle">What people said after working with me.</p>
      </header>
      {wide ? <RowView /> : <SingleView />}
    </section>
  );
}
