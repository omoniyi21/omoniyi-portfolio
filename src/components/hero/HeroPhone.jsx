import { COPY, ORDER, WORK } from "./heroContent";
import {
  AirmailLink,
  CanyonStamp,
  CardPaper,
  HeroPenLink,
  HeroPostmark,
  PictureStack,
  PostScript,
  Squiggle,
  StackArrows,
} from "./HeroParts";

// Phones get no postcard: the page itself, the fan of case studies, the
// headline and the airmail button, all within the first screen. The P.S.,
// stamp and secondary link follow on a small note card. The subtitle is
// left out here because the cards already name the clients.
export default function HeroPhone({ persona, top, onPick }) {
  const copy = COPY[persona];
  const order = ORDER[persona];
  const work = WORK[order[top]];
  return (
    <div className={`hero-phone hero-phone--${persona}`}>
      <p className="hero-phone__title">{copy.title}</p>
      <Squiggle className="hero-phone__squiggle" />

      <PictureStack order={order} top={top} onPick={onPick} layout="fan" sizes="236px" className="hero-phone__stack" />

      <StackArrows order={order} top={top} onPick={onPick} className="hero-phone__arrows">
        <p className="hero-phone__case">{work.title}</p>
      </StackArrows>
      <span className="hero-phone__rule" aria-hidden="true" />
      {work.years && <p className="hero-phone__years">{work.years}</p>}

      <h1 className="hero-phone__headline">{copy.headline}</h1>
      <AirmailLink action={copy.primary} block track="hero_phone" />

      <div className="hero-phone__note">
        <CardPaper />
        <CanyonStamp className="hero-phone__stamp" />
        <HeroPostmark id={`pm-phone-${persona}`} className="hero-phone__postmark" />
        <PostScript persona={persona} text={copy.ps} className="hero-phone__ps">
          <HeroPenLink action={copy.secondary} className="hero-phone__secondary" track="hero_phone" />
        </PostScript>
      </div>
    </div>
  );
}
