import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../shared/icons/Icon";
import { useSpaceTransition } from "../shared/spaceTransitionContext";
import { WORK } from "./heroContent";
import canyonPhoto from "../../assets/images/hero/antelope-canyon-stamp.webp";

// Small pieces shared by the three hero layouts (landscape postcard,
// portrait postcard, phone).

// ---------- links ----------

// The building persona's links cross into Studio or LaunchKit, through the
// space transition. A modified click (new tab, etc.) stays a plain link.
function useSpaceClick(to, tone) {
  const { goTo } = useSpaceTransition();
  if (!tone) return undefined;
  return (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goTo(to, tone);
  };
}

const Arrow = () => <Icon name="arrow-right" size={17} strokeWidth={1.5} className="hero-arrow" />;

// Primary action: an airmail label. Lilac and peach stripes, a small
// "BY OTA" tag. Lifts and straightens on hover, sinks flat when pressed.
export function AirmailLink({ action, block = false, track }) {
  const onClick = useSpaceClick(action.to, action.tone);
  return (
    <Link
      to={action.to}
      onClick={onClick}
      className={`airmail${block ? " airmail--block" : ""}`}
      data-track="hero_cta_click"
      data-label={action.label}
      data-location={track}
    >
      <span className="airmail__paper">
        <span className="airmail__label">
          <span className="airmail__tag" aria-hidden="true">BY<br />OTA</span>
          {action.label}
          <Arrow />
        </span>
      </span>
    </Link>
  );
}

// Secondary action: a pen link. A faint hand-drawn line rests under it; a
// darker stroke draws over it on hover and focus.
export function HeroPenLink({ action, className = "", track }) {
  const onClick = useSpaceClick(action.to, action.tone);
  return (
    <Link
      to={action.to}
      onClick={onClick}
      className={`hero-pen ${className}`.trim()}
      data-track="hero_secondary_click"
      data-label={action.label}
      data-location={track}
    >
      {action.label}
      <Icon name="arrow-right" size={16} strokeWidth={1.5} className="hero-arrow" />
      <svg className="hero-pen__line" viewBox="0 0 160 8" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="hero-pen__pencil" d="M2 5 C 30 2, 60 7, 90 4 S 140 3, 158 5" />
        <path className="hero-pen__ink" pathLength="1" d="M2 5 C 30 2, 60 7, 90 4 S 140 3, 158 5" />
      </svg>
    </Link>
  );
}

export function SeeAllLink({ className = "" }) {
  return (
    <Link to="/work" className={`hero-see-all ${className}`.trim()} data-track="hero_see_all_click">
      wish you were there? see all the work
      <Icon name="arrow-right" size={16} strokeWidth={1.5} className="hero-arrow" />
    </Link>
  );
}

// ---------- printed and hand-drawn marks ----------

// Her squiggle under the name: violet loop, pink underline, yellow dot.
export function Squiggle({ className = "" }) {
  return (
    <svg className={`hero-squiggle ${className}`.trim()} viewBox="0 0 170 34" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 14 C 30 6, 62 20, 92 12 C 110 7, 122 4, 128 9 C 135 15, 124 24, 116 20 C 108 16, 118 6, 134 8 C 148 10, 156 16, 166 13" stroke="#5B3FFF" strokeWidth="1.8" />
      <path d="M10 24 C 40 19, 70 27, 104 22" stroke="#FF3D7F" strokeWidth="1.4" strokeOpacity=".8" />
      <circle cx="160" cy="24" r="2.2" fill="#F5B400" />
    </svg>
  );
}

// The postage stamp: a flat vector of Antelope Canyon on a plain white
// perforated edge. Sized by its parent (.hero-stamp sets width/height).
// The stamp: a vector Antelope Canyon over her own photograph of it. On
// load the illustration fades up over the photo; hover, focus or a tap
// lifts the illustration away so the real photo shows. Sized by its parent
// (.hero-stamp sets width/height).
export function CanyonStamp({ className = "" }) {
  const [inspecting, setInspecting] = useState(false);
  // "is-live" plays the fade-up once on arrival, then comes off so hovering
  // or tapping later never replays it.
  const [live, setLive] = useState(true);
  return (
    <button
      type="button"
      className={`hero-stamp${live ? " is-live" : ""}${inspecting ? " is-inspecting" : ""} ${className}`.trim()}
      aria-label="Inspect Antelope Canyon photograph"
      aria-pressed={inspecting}
      onClick={() => setInspecting((on) => !on)}
    >
      <span className="hero-stamp__inner">
        <svg viewBox="0 0 80 96" preserveAspectRatio="xMidYMid slice" focusable="false" aria-hidden="true">
          <image href={canyonPhoto} x="0" y="0" width="80" height="96" preserveAspectRatio="xMidYMid slice" />
          <g className="hero-stamp__vector" onAnimationEnd={() => setLive(false)}>
            <rect width="80" height="96" fill="var(--canyon-shadow)" />
            <path d="M34 0 C 36 14, 44 22, 40 40 C 38 48, 46 52, 44 60 L 48 60 C 50 50, 44 44, 48 30 C 52 16, 50 8, 52 0 Z" fill="var(--canyon-sky)" />
            <path d="M41 42 C 37 56, 31 72, 27 96 L 59 96 C 55 74, 51 58, 47 50 Z" fill="var(--canyon-light)" />
            <path d="M44 58 C 41 70, 38 82, 36 96 L 50 96 C 49 82, 48 70, 46 58 Z" fill="var(--canyon-sun)" />
            <path d="M0 0 H34 C 36 14, 44 22, 40 40 C 34 58, 22 72, 26 96 H0 Z" fill="var(--canyon-wall)" />
            <path d="M0 18 C 14 14, 28 22, 34 34 C 30 52, 18 66, 20 96 H0 Z" fill="var(--canyon-coral)" />
            <path d="M0 40 C 10 36, 22 44, 26 54 C 20 66, 12 78, 14 96 H0 Z" fill="var(--canyon-orange)" />
            <path d="M0 64 C 8 62, 14 70, 16 78 C 12 84, 8 90, 8 96 H0 Z" fill="var(--canyon-gold)" />
            <path d="M52 0 H80 V96 H58 C 54 74, 62 60, 56 48 C 50 38, 54 20, 52 0 Z" fill="var(--canyon-wall-right)" />
            <path d="M80 10 C 68 14, 58 26, 60 40 C 66 54, 60 72, 64 96 H80 Z" fill="var(--canyon-coral-right)" />
            <path d="M80 34 C 72 38, 66 48, 70 58 C 74 70, 70 84, 72 96 H80 Z" fill="var(--canyon-orange-right)" />
            <path d="M80 60 C 76 66, 76 80, 78 96 H80 Z" fill="var(--canyon-light)" />
            <path d="M0 0 H27 C 23 8, 12 13, 0 15 Z" fill="var(--canyon-deep)" />
            <path d="M80 0 H55 C 60 7, 70 8, 80 5 Z" fill="var(--canyon-deep)" />
            <g fill="none" stroke="var(--canyon-contour)" strokeOpacity=".55" strokeWidth=".6" strokeLinecap="round">
              <path d="M2 26 C 14 22, 24 30, 31 40" /><path d="M2 31 C 12 28, 22 35, 28 44" /><path d="M2 50 C 10 47, 18 53, 22 61" /><path d="M2 55 C 9 53, 15 58, 19 65" /><path d="M3 76 C 8 74, 12 79, 13 86" />
              <path d="M78 20 C 68 24, 62 32, 63 42" /><path d="M78 25 C 70 29, 65 36, 66 45" /><path d="M78 46 C 72 50, 68 58, 70 66" /><path d="M78 51 C 73 55, 70 62, 72 70" /><path d="M79 70 C 77 76, 77 84, 78 90" />
            </g>
          </g>
          <text x="5" y="90" className="hero-stamp__az">AZ</text>
        </svg>
      </span>
    </button>
  );
}

// Her existing site postmark, dated the day you visit. The ✦ here is the
// one exception to the sitewide star removal.
const TODAY = new Date();
const DAY = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit" }).format(TODAY).toUpperCase();
const YEAR = TODAY.getFullYear();

export function HeroPostmark({ id, className = "" }) {
  return (
    <span className={`hero-postmark ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 100 100" focusable="false">
        <defs><path id={id} d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" /></defs>
        <circle cx="50" cy="50" r="46" />
        <circle cx="50" cy="50" r="27" />
        <text className="hero-postmark__ring"><textPath href={`#${id}`} textLength="224" lengthAdjust="spacing">PHOENIX AZ ✦ OMONIYI ALIMI ✦</textPath></text>
      </svg>
      <span className="hero-postmark__date">{DAY}<br />{YEAR}</span>
    </span>
  );
}

// The postcard's paper: grain, sheen, printed dashed frame, browned edges
// and the real cardstock scan. Purely decorative.
export function CardPaper() {
  return (
    <>
      <span className="card-paper__sheen" aria-hidden="true" />
      <span className="card-paper__frame" aria-hidden="true" />
      <span className="card-paper__burn" aria-hidden="true" />
      <span className="card-paper__stock" aria-hidden="true" />
    </>
  );
}

export function PostScript({ persona, text, className = "", children }) {
  return (
    <div className={`hero-ps hero-ps--${persona} ${className}`.trim()}>
      <p className="hero-ps__mark">P.S.</p>
      <p className="hero-ps__text">{text}</p>
      {children}
    </div>
  );
}

// ---------- picture cards ----------

// One project's face. On the top card (`live`), it also plays its one
// arrival moment: product screens get their key components "placed on the
// page", Sultry Tips drops in like a gummy, the wedding emblem draws itself,
// the illustration's lamp flickers on. Each plays once per arrival.
export function CardFace({ id, sizes, live = false }) {
  const work = WORK[id];
  if (id === "wedding") return <WeddingFace work={work} live={live} />;
  return (
    <span className={`card-face card-face--${id}${live ? " is-live" : ""}`}>
      <img
        src={work.large}
        srcSet={`${work.small} 640w, ${work.large} 1200w`}
        sizes={sizes}
        alt={work.alt}
        draggable="false"
      />
      {live && work.pieces?.map((piece) => <PlacedPiece key={piece.at.join()} piece={piece} image={work.large} />)}
      {id === "visual" && (
        <>
          <span className="card-face__dim" aria-hidden="true" />
          <span className="card-face__lamp" aria-hidden="true" />
        </>
      )}
    </span>
  );
}

const box = ([left, top, width, height]) => ({ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` });

// The slot is a patch in the screen's own color, a touch larger than the
// component, so the image underneath shows an empty space. The piece is the
// same image cropped to the component, and drops into the slot.
function PlacedPiece({ piece, image }) {
  const [left, top, width, height] = piece.at;
  return (
    <>
      <span className="placed-slot" aria-hidden="true" style={{ ...box(piece.slot), background: piece.fill, borderRadius: piece.radius }} />
      <span
        className="placed-piece"
        aria-hidden="true"
        style={{
          ...box(piece.at),
          borderRadius: piece.radius,
          backgroundImage: `url(${image})`,
          backgroundSize: `${(100 / width) * 100}% auto`,
          backgroundPosition: `${(left / (100 - width)) * 100}% ${(top / (100 - height)) * 100}%`,
          animationDelay: `${piece.delay}ms`,
        }}
      />
    </>
  );
}

// The emblem is the real vector (585 paths). On the top card it's inlined so
// each path can trace its outline and then fill, from the center outward
// (the delays live on the paths). It's large, so it loads only when needed;
// until then, and under other cards, it's a plain image.
let emblemMarkup = null;
function WeddingFace({ work, live }) {
  const [markup, setMarkup] = useState(emblemMarkup);
  useEffect(() => {
    if (!live || markup) return undefined;
    let cancelled = false;
    import("./wedding-emblem.svg?raw").then((module) => {
      emblemMarkup = module.default;
      if (!cancelled) setMarkup(module.default);
    });
    return () => { cancelled = true; };
  }, [live, markup]);

  return (
    <span className="card-face card-face--wedding">
      {live && markup
        ? <span className="card-face__emblem card-face__emblem--live" role="img" aria-label={work.alt} dangerouslySetInnerHTML={{ __html: markup }} />
        : <img src={work.large} alt={work.alt} className="card-face__emblem" draggable="false" />}
    </span>
  );
}

// The stack of three picture cards. The top one opens its case study; the
// two under it come forward when you click their edges (or use the arrows).
// `layout` is "pile" (landscape postcard: tucked under) or "fan" (portrait
// and phone: spread to the sides).
export function PictureStack({ order, top, onPick, layout, sizes, className = "" }) {
  // The cards are dealt once, when the hero first appears. After that,
  // cards moving around the stack don't re-deal.
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setArrived(true), 1600);
    return () => clearTimeout(timer);
  }, []);
  const stack = order.slice(top).concat(order.slice(0, top));
  const [topId, nextId, lastId] = stack;
  const work = WORK[topId];
  return (
    <div className={`picture-stack picture-stack--${layout}${arrived ? " has-arrived" : ""} ${className}`.trim()}>
      {layout === "pile" && <span className="picture-stack__blank" aria-hidden="true" />}
      {[lastId, nextId].map((id, i) => (
        <button
          key={id}
          type="button"
          className={`picture-stack__under picture-stack__under--${i === 0 ? "back" : "mid"}`}
          style={{ "--card-bg": WORK[id].bg }}
          onClick={() => onPick(order.indexOf(id))}
          aria-label={`Bring forward: ${WORK[id].label}`}
          data-track="hero_card_forward"
          data-label={WORK[id].label}
        >
          <CardFace id={id} sizes={sizes} />
        </button>
      ))}
      <div className="picture-stack__top">
        <PaperClipBack />
        <Link
          to={work.to}
          className="picture-stack__link"
          style={{ "--card-bg": work.bg }}
          aria-label={`Open case study: ${work.label}`}
          data-track="hero_card_click"
          data-label={work.label}
        >
          <CardFace key={topId} id={topId} sizes={sizes} live />
          <span className="picture-stack__outline" aria-hidden="true" />
        </Link>
        <PaperClipMark />
        <span className="picture-stack__note" aria-hidden="true">{work.note}</span>
      </div>
    </div>
  );
}

function PaperClipMark() {
  return (
    <svg className="picture-stack__clip" viewBox="0 0 18 48" aria-hidden="true" focusable="false">
      <path className="picture-stack__clip-wire" d="M5 39 V6 a4 4 0 0 1 8 0 V30 M13 39 a4 4 0 0 1 -8 0" />
      <path className="picture-stack__clip-shine" d="M5 39 V6 a4 4 0 0 1 8 0 V30 M13 39 a4 4 0 0 1 -8 0" transform="translate(-.4 -.4)" />
    </svg>
  );
}

// The clip's back leg, drawn behind the photo so the clip reads as threaded
// through the paper.
function PaperClipBack() {
  return (
    <svg className="picture-stack__clip picture-stack__clip--rear" viewBox="0 0 18 48" aria-hidden="true" focusable="false">
      <path className="picture-stack__clip-back" d="M13 39 V10" />
    </svg>
  );
}

// Previous / next. The visible count is gone; screen readers hear where
// they are through the live region.
export function StackArrows({ order, top, onPick, className = "", children }) {
  const count = order.length;
  const work = WORK[order[top]];
  return (
    <div className={`stack-arrows ${className}`.trim()}>
      <button type="button" className="stack-arrows__btn stack-arrows__btn--prev" onClick={() => onPick((top + count - 1) % count)} aria-label="Previous project" data-track="hero_arrow_click" data-label="previous">
        <Icon name="arrow-left" size={18} strokeWidth={1.5} />
      </button>
      {children}
      <button type="button" className="stack-arrows__btn stack-arrows__btn--next" onClick={() => onPick((top + 1) % count)} aria-label="Next project" data-track="hero_arrow_click" data-label="next">
        <Icon name="arrow-right" size={18} strokeWidth={1.5} />
      </button>
      <p className="hero-sr-only" aria-live="polite">{`${work.label}, ${top + 1} of ${count}`}</p>
    </div>
  );
}
