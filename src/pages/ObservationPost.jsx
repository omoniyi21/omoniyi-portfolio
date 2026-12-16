import { Fragment, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/shared/button/Button";
import { isMotionReduced } from "../lib/motionPreference";
import { Icon } from "../components/shared/icons/Icon";
import { topicIcon } from "../components/shared/icons/topics";

import { getPublishedObservations } from "../data/observations";
import { SubscribeSlip } from "../components/observations/PostSheets";
import NotFound from "./NotFound";
import ObservationCover from "../components/observations/ObservationCover";
import CoverHotspot from "../components/observations/CoverHotspot";
import useMotionReduced from "../lib/useMotionReduced";

function InlineLinks({ text }) {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith("***") && part.endsWith("***")) return <strong key={index}><em>{part.slice(3, -3)}</em></strong>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    return match ? <a key={index} href={match[2]}><InlineLinks text={match[1]} /></a> : part;
  });
}

export default function ObservationPost() {
 const { slug } = useParams();
 const post = getPublishedObservations().find(post => post.slug === slug);
 const titleRef = useRef(null);
 const reduced = useMotionReduced();

 // Back to the top of the essay: scroll up (gently, unless motion is
 // reduced) and move keyboard focus to the title so the next Tab starts
 // from the top too.
 const backToTop = () => {
   window.scrollTo({ top: 0, behavior: isMotionReduced() ? "auto" : "smooth" });
   titleRef.current?.focus({ preventScroll: true });
 };
 if (!post) return <NotFound />;
 const { paragraphs = [], notes = {} } = post;
  return (
    <main className="observation-post">
      <p className="observation-post__back"><Link to="/observations"><Icon name="arrow-left" size={18} /><span>All observations</span></Link></p>

      <article>
        <header className="observation-post__header">
          <p className="observation-post__meta">
            <span>OBS. {post.number} · {post.dateLabel}</span>
            <span className="tag">{topicIcon(post.category) && <Icon name={topicIcon(post.category)} size={18} />}{post.category}</span>
          </p>
          <h1 ref={titleRef} tabIndex={-1}>{post.title}</h1>
          <p className="observation-post__dek">{post.subtitle && <><em>{post.subtitle}</em><br /></>}{post.excerptItalic ? <em>{post.excerpt}</em> : post.excerpt}</p>
          <p className="observation-post__byline">Words by Omoniyi Alimi</p>
          {post.cardImage && <figure className="observation-post__cover" style={{ "--cover-y": post.cardImageFocus }}>{post.coverHotspot
            ? <CoverHotspot {...post.coverHotspot}><ObservationCover post={post} priority /></CoverHotspot>
            : <ObservationCover post={post} priority />}</figure>}
        </header>

        <div className="observation-post__reading">
          {post.blocks?.map((block, index) => block.type === "heading"
            ? <h2 key={index}>{block.text}</h2>
            : block.type === "entry"
            ? <h2 className="observation-post__entry" key={index}>{block.text}</h2>
            : block.type === "pair"
            // Two loops side by side. Each one grows by its own shape
            // (width / height), so both land on the same height uncropped.
            ? <div className="observation-post__pair" key={index}>{block.images.map(image => <img key={image.src} src={reduced && image.stillSrc ? image.stillSrc : image.src} alt={image.alt} width={image.width} height={image.height} style={{ "--shape": image.width / image.height }} loading="lazy" />)}</div>
            : block.type === "image"
            // `full` stretches a loop to the reading column; otherwise it stays at its own size.
            ? <figure className={`observation-post__media${block.full ? " observation-post__media--full" : ""}`} key={index}><img src={reduced && block.stillSrc ? block.stillSrc : block.src} alt={block.alt} width={block.width} height={block.height} style={block.full ? undefined : { maxWidth: `min(100%, ${block.width}px)` }} loading="lazy" />{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
            : <p key={index}><InlineLinks text={block.text} /></p>)}
          {paragraphs.map((paragraph, index) => (
            <Fragment key={paragraph}>
              <p>{paragraph}</p>
              {notes[index] && <aside>{notes[index]}</aside>}
            </Fragment>
          ))}
        </div>
        <footer className="observation-post__footer">
          <Button appearance="portfolio" variant="secondary" to="/observations">More observations</Button>
          <Button appearance="portfolio" variant="secondary" icon="arrow-up" onClick={backToTop}>Back to top</Button>
        </footer>
      </article>

      <SubscribeSlip as="h2" />
    </main>
  );
}
