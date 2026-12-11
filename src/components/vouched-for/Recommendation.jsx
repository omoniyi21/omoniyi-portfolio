import PenLink from "../shared/paper/PenLink";
import ring from "./logo-ring.svg";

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

export default function Recommendation({ rec }) {
  return (
    <>
      <figure className="vouched-card__figure">
        <figcaption className="vouched-card__from">
          <span className="vouched-mark" aria-hidden="true">
            <img className="vouched-mark__ring" src={ring} alt="" />
            <img
              className="vouched-mark__logo"
              src={rec.logo}
              alt=""
              style={{ "--logo-w": `${rec.logoSize[0] / 16}rem`, "--logo-h": `${rec.logoSize[1] / 16}rem` }}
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
      <PenLink className="vouched-card__link" href={rec.source} target="_blank" rel="noopener noreferrer">
        Read on LinkedIn
        <span className="visually-hidden"> (opens in a new tab)</span>
      </PenLink>
    </>
  );
}
