import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ProcessSection from "../process/ProcessSection";
import VouchedFor from "../vouched-for/VouchedFor";
import useMediaQuery from "../../lib/useMediaQuery";
import HeroPhone from "./HeroPhone";
import { LandscapePostcard, PortraitPostcard } from "./Postcards";
import "../../styles/pages/hero-journal.css";
import "../shared/button/icon-button.css";
import "./hero.css";

// The hero is a stack of real postcard backs, one per reader. The card for
// the current reader (the header's reading toggle) is on top; the other one
// peeks out underneath, with a blank sheet below both.
//   981px and up: the landscape card, scaled to the width; it may run past the fold
//   601 to 980px: the portrait card (tablets held upright)
//   600px and down: no card, see HeroPhone
const CARDS = {
  landscape: { width: 1248, height: 740, Card: LandscapePostcard },
  portrait: { width: 744, height: 1064, Card: PortraitPostcard },
};
const PERSONAS = ["hiring", "building"];
export default function Hero({ persona }) {
  const phone = useMediaQuery("(max-width: 600px)");
  const wide = useMediaQuery("(min-width: 981px)");
  // Which picture card is on top, remembered per reader.
  const [tops, setTops] = useState({ hiring: 0, building: 0 });
  const pick = (who) => (index) => setTops((current) => ({ ...current, [who]: index }));

  // Motion rests while the hero is off screen.
  const sectionRef = useRef(null);
  const [offscreen, setOffscreen] = useState(false);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`hero hero-postcards${offscreen ? " is-offscreen" : ""}`} aria-label="Introduction">
      {phone
        ? <HeroPhone persona={persona} top={tops[persona]} onPick={pick(persona)} />
        : <CardStack shape={wide ? "landscape" : "portrait"} persona={persona} tops={tops} pick={pick} />}
      {/* Recommendations sit before How I Think, except on phones,
          where they follow it. Rendered in place (not reordered with CSS)
          so reading and tab order match what's on screen. */}
      {!phone && <VouchedFor />}
      <ProcessSection />
      {phone && <VouchedFor />}
    </section>
  );
}

function CardStack({ shape, persona, tops, pick }) {
  const { width, height, Card } = CARDS[shape];
  const frameRef = useRef(null);
  const [scale, setScale] = useState(1);

  // Fit the card to the column width. The card may run past the fold;
  // normal scrolling is intentional. It never shrinks below 55% and never
  // grows past 140% (portrait: 100%).
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;
    const measure = () => {
      const byWidth = (frame.clientWidth - 24) / width;
      setScale(Math.max(0.55, Math.min(byWidth, shape === "portrait" ? 1 : 1.4)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [shape, width, height]);

  // The reader's card goes last in the DOM so it paints on top.
  const order = PERSONAS.filter((who) => who !== persona).concat(persona);

  // Flipping the reading toggle pulls the bottom card out to the side and
  // deals it on top (~640ms, silent: the pill's snap is the only sound).
  // Two alternating class names let the animation restart on every flip.
  const [flips, setFlips] = useState(0);
  const [shownFor, setShownFor] = useState(persona);
  if (shownFor !== persona) {
    setShownFor(persona);
    setFlips((count) => count + 1);
  }
  const shuffle = (onTop) => {
    if (flips === 0) return "";
    return ` is-${onTop ? "rising" : "sinking"}-${flips % 2 ? "a" : "b"}`;
  };

  return (
    <div ref={frameRef} className={`postcard-frame postcard-frame--${shape}`} style={{ height: `${Math.round((height + 56) * scale)}px` }}>
      <div className="postcard-stack" style={{ width: `${width}px`, height: `${height}px`, transform: `translateX(-50%) scale(${scale})` }}>
        <span className="postcard-stack__sheet" aria-hidden="true">
          <span className="card-paper__sheen" />
          <span className="card-paper__frame" />
          <span className="card-paper__stock" />
        </span>
        {order.map((who) => (
          <div key={who} className={`postcard-stack__card${who === persona ? " is-top" : " is-under"}${shuffle(who === persona)}`}>
            <Card persona={who} onTop={who === persona} top={tops[who]} onPick={pick(who)} />
          </div>
        ))}
      </div>
    </div>
  );
}
