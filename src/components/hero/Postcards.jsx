import { COPY, ORDER, caseCaption } from "./heroContent";
import {
  AirmailLink,
  CanyonStamp,
  CardPaper,
  HeroPenLink,
  HeroPostmark,
  PictureStack,
  PostScript,
  SeeAllLink,
  Squiggle,
  StackArrows,
} from "./HeroParts";

// The two postcard layouts. Both are drawn at one fixed size (landscape
// 1248x740, portrait 744x1064) and scaled as a whole by Hero.jsx, like a
// real card seen from further away, so nothing inside reflows.
// Only the card on top is real to a screen reader: the one under it is
// aria-hidden and inert, and its headline isn't a heading.

export function LandscapePostcard({ persona, onTop, top, onPick }) {
  const copy = COPY[persona];
  const order = ORDER[persona];
  const Headline = onTop ? "h1" : "p";
  return (
    <article className={`postcard postcard--landscape postcard--${persona}`} aria-hidden={!onTop} inert={!onTop}>
      <CardPaper />

      <p className="postcard__title">{copy.title}</p>
      <div className="postcard__name">
        <p>Omoniyi Alimi</p>
        <Squiggle />
      </div>

      <span className="postcard__divider" aria-hidden="true" />
      <p className="postcard__caption" aria-hidden="true">{caseCaption(order[top])}</p>

      <div className="postcard__message">
        <Headline className="postcard__headline">{copy.headline}</Headline>
        <p className="postcard__subtitle">{copy.subtitle}</p>
        <div className="postcard__actions">
          <AirmailLink action={copy.primary} track="hero_postcard" />
          <HeroPenLink action={copy.secondary} track="hero_postcard" />
        </div>
        <PostScript persona={persona} text={copy.ps} className="postcard__ps" />
      </div>

      <CanyonStamp className="postcard__stamp" />
      <HeroPostmark id={`pm-land-${persona}`} className="postcard__postmark" />

      <div className="postcard__address">
        <Addressee text={copy.addressee} />
        <p className="postcard__see-all"><SeeAllLink /></p>
      </div>

      <PictureStack order={order} top={top} onPick={onPick} layout="pile" sizes="(min-width: 1600px) 600px, 432px" className="postcard__stack" />
      <StackArrows order={order} top={top} onPick={onPick} className="postcard__arrows" />
    </article>
  );
}

export function PortraitPostcard({ persona, onTop, top, onPick }) {
  const copy = COPY[persona];
  const order = ORDER[persona];
  const Headline = onTop ? "h1" : "p";
  return (
    <article className={`postcard postcard--portrait postcard--${persona}`} aria-hidden={!onTop} inert={!onTop}>
      <CardPaper />
      <CanyonStamp className="postcard__stamp" />
      <HeroPostmark id={`pm-port-${persona}`} className="postcard__postmark" />

      <p className="postcard__title">{copy.title}</p>
      <div className="postcard__name">
        <p>Omoniyi Alimi</p>
        <Squiggle />
      </div>

      <Headline className="postcard__headline">{copy.headline}</Headline>
      <p className="postcard__subtitle">{copy.subtitle}</p>
      <div className="postcard__actions">
        <AirmailLink action={copy.primary} track="hero_postcard" />
        <HeroPenLink action={copy.secondary} track="hero_postcard" />
      </div>

      <div className="postcard__rule">
        <span aria-hidden="true" />
        <p>{caseCaption(order[top])}</p>
        <span aria-hidden="true" />
      </div>

      <StackArrows order={order} top={top} onPick={onPick} className="postcard__arrows">
        <PictureStack order={order} top={top} onPick={onPick} layout="fan" sizes="300px" className="postcard__stack" />
      </StackArrows>

      <div className="postcard__foot">
        <PostScript persona={persona} text={copy.ps} className="postcard__ps" />
        <div className="postcard__address">
          <Addressee text={copy.addressee} />
          <p className="postcard__see-all"><SeeAllLink /></p>
        </div>
      </div>
    </article>
  );
}

// "To:" is handwritten; the name after it is printed.
function Addressee({ text }) {
  const rest = text.replace(/^To:\s*/, "");
  return (
    <p className="postcard__to">
      <span className="postcard__to-label">To:</span>
      {rest}
    </p>
  );
}
