import useMotionReduced from "../../lib/useMotionReduced";
import PenLink from "../shared/paper/PenLink";
import PaperSheet from "../shared/paper/PaperSheet";
import { Icon } from "../shared/icons/Icon";
import reading from "../../assets/images/on-my-mind/reading.webp";
import movie from "../../assets/images/on-my-mind/movie.webp";
import movieStill from "../../assets/images/on-my-mind/movie-still.webp";
import podcast from "../../assets/images/on-my-mind/podcast.webp";
import "./personal-effects.css";

// A book, a movie and a podcast. The rest lives in the design dossier.
export default function OnMyMind() {
  const reduced = useMotionReduced();
  return (
    <section className="effects effects--mind" aria-labelledby="mind-title">
      <header className="effects__head">
        <div>
          <h2 id="mind-title" className="effects__title effects__title--small">what’s on my mind?</h2>
          <p className="effects__sub">A few things currently shaping how I think :)</p>
          <PenLink className="effects__link" to="/about">design dossier</PenLink>
        </div>
      </header>
      <div className="mind">
        <PaperSheet as="article" tone="peach" pins={[["clip", "left"]]} className="mind__paper">
          <img className="sheet__photo mind__photo" src={reading} alt="The Golden Gate Bridge running into fog" loading="lazy" decoding="async" />
          <p className="effects__eyebrow">Currently reading <Icon name="star" size={18} /></p>
          <h3 className="mind__title">The Artist’s Way</h3>
          <p className="mind__detail">Julia Cameron</p>
        </PaperSheet>
        <PaperSheet as="article" tone="pink" pins={[["tape", "center"]]} className="mind__paper">
          <img className="sheet__photo mind__photo" src={reduced ? movieStill : movie} alt="Two people holding each other in the ocean surf" loading="lazy" decoding="async" />
          <p className="effects__eyebrow">Current movie obsession</p>
          <p className="mind__detail">Theater 02 · Row D · Seat 07</p>
          <h3 className="mind__title">If I Go Will They Miss Me</h3>
          <p className="mind__note">the movie that lives in my head rent free.</p>
        </PaperSheet>
        <PaperSheet as="article" tone="sky" pins={[["clip", "right"]]} className="mind__paper">
          <img className="sheet__photo mind__photo mind__photo--logo" src={podcast} alt="Good Noticings podcast logo" loading="lazy" decoding="async" />
          <p className="effects__eyebrow">Podcast rec <Icon name="play" size={18} /></p>
          <h3 className="mind__title">Good Noticings</h3>
          <p className="mind__detail">with Ashley &amp; Claire</p>
        </PaperSheet>
      </div>
    </section>
  );
}
