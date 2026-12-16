import { Link } from "react-router-dom";
import { Icon } from "../shared/icons/Icon";
import { topicIcon } from "../shared/icons/topics";
import PaperSheet from "../shared/paper/PaperSheet";
import ObservationCover from "./ObservationCover";
import { playPageTurn } from "../../lib/sound";
import BeehiivEmbed from "./BeehiivEmbed";
import "../shared/tag/tag.css";
import "./post-sheets.css";

// The whole sheet is the link: the title's link is stretched over it.
function TopicTag({ category }) {
  const icon = topicIcon(category);
  return <span className="tag">{icon && <Icon name={icon} size={18} />}{category}</span>;
}

const Read = () => (
  <span className="post-sheet__read" aria-hidden="true"><span>Read Observation</span> <Icon name="arrow-right" size={18} strokeWidth={1.25} /></span>
);

// The latest post, the same large card on the homepage and on Observations.
export function FeaturePost({ post, as: Heading = "h3", priority = false }) {
  return (
    <PaperSheet as="article" tone="lavender" pins={[["tape", "left"], ["tape", "right"]]} className="post-sheet post-sheet--feature">
      <div className="post-sheet__meta">
        <span className="post-sheet__number">Latest Observation · OBS. {post.number}</span>
        <TopicTag category={post.category} />
      </div>
      <Heading className="post-sheet__title"><Link to={`/observations/${post.slug}`} onClick={playPageTurn}>{post.title}</Link></Heading>
      <p className="post-sheet__excerpt">{post.excerpt}</p>
      {post.cardImage && <div className="post-sheet__cover sheet__photo" style={{ "--cover-y": post.cardImageFocus }}><ObservationCover post={post} priority={priority} /></div>}
      <div className="post-sheet__foot"><span>{post.dateLabel}</span><Read /></div>
    </PaperSheet>
  );
}

export function PostSheet({ post, tone, clip = "left", cover = false, as: Heading = "h3" }) {
  return (
    <PaperSheet as="article" tone={tone} pins={[["clip", clip]]} className="post-sheet">
      {cover && post.cardImage && <div className="post-sheet__cover sheet__photo" style={{ "--cover-y": post.cardImageFocus }}><ObservationCover post={post} /></div>}
      <div className="post-sheet__meta post-sheet__meta--stacked">
        <span className="post-sheet__number">OBS. {post.number} · {post.dateLabel}</span>
        <TopicTag category={post.category} />
      </div>
      <Heading className="post-sheet__title"><Link to={`/observations/${post.slug}`} onClick={playPageTurn}>{post.title}</Link></Heading>
      <Read />
    </PaperSheet>
  );
}

// The newsletter slip, the same everywhere it appears.
export function SubscribeSlip({ as: Heading = "h3" }) {
  return (
    <PaperSheet as="aside" tone="peach" pins={[["clip", "right"]]} className="subscribe-slip" aria-label="Get the next Observation">
      <div className="subscribe-slip__note">
        <p className="post-sheet__number">A note for you</p>
        <Heading className="subscribe-slip__title">Let me send you the next one?</Heading>
        <p className="subscribe-slip__body">Design, culture, things I’m building, and whatever has my attention this week.</p>
      </div>
      <BeehiivEmbed className="subscribe-slip__form" />
      <span className="subscribe-slip__signature">Omoniyi ♡</span>
    </PaperSheet>
  );
}
