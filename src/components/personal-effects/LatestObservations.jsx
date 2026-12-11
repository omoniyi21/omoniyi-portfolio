import PenLink from "../shared/paper/PenLink";
import { getPublishedObservations } from "../../data/observations";
import { FeaturePost, PostSheet, SubscribeSlip } from "../observations/PostSheets";
import MovieSD from "../../assets/branding/sd-variants/sd-watching-a-movie.webp";
import "./personal-effects.css";

// Personal effects opens with the notebook: the latest post large, the two
// before it beside it, and the slip for getting the next one.
export default function LatestObservations() {
  const [latest, ...earlier] = getPublishedObservations().slice(0, 3);
  return (
    <section className="effects" id="personal-effects" aria-labelledby="observations-title">
      <header className="effects__head">
        <div>
          <p className="effects__eyebrow">personal effects</p>
          <h2 id="observations-title" className="effects__title">observations</h2>
          <p className="effects__sub">Things I notice. Things I’m still figuring out.</p>
          <PenLink className="effects__link" to="/observations">see all observations</PenLink>
        </div>
        <div className="effects__aside">
          <img className="effects__sd" src={MovieSD} alt="Stardust watching a movie with popcorn" loading="lazy" decoding="async" />
          <span className="effects__note" aria-hidden="true">
            <svg viewBox="0 0 54 51" fill="none"><path d="M52 3C34 4 18 18 8 46M8 46C7 40 5 36 2 33M8 46C12 42 16 40 21 39" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            always looking a little closer
          </span>
        </div>
      </header>
      {latest && (
        <div className="effects__posts" id="observations">
          <FeaturePost post={latest} />
          <div className="effects__earlier">
            {earlier.map((post, i) => (
              <PostSheet key={post.slug} post={post} tone={i % 2 ? "butter" : "pink"} clip={i % 2 ? "left" : "right"} />
            ))}
          </div>
        </div>
      )}
      <SubscribeSlip />
    </section>
  );
}
