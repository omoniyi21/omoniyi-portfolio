import { useRef, useState } from "react";
import Button from "../components/shared/button/Button";
import TagFilter from "../components/shared/tag/TagFilter";
import { topicIcon } from "../components/shared/icons/topics";
import { FeaturePost, PostSheet, SubscribeSlip } from "../components/observations/PostSheets";
import { getPublishedObservations } from "../data/observations";
import { useGlide } from "../lib/useGlide";

const PAGE = 9;
const tones = ["pink", "butter", "sky", "peach"];

// The latest post large, then every other post three across.
export default function Observations() {
  const posts = getPublishedObservations();
  const [tag, setTag] = useState(null);
  const [shown, setShown] = useState(PAGE);
  const grid = useRef(null);
  const remember = useGlide(grid);

  const [latest, ...rest] = posts;
  const matches = post => !tag || post.category === tag;
  // Matching posts move to the front; the rest stay, further back. The paper
  // color and clip belong to the post, so they travel with it.
  const sheets = rest.map((post, index) => ({ post, tone: tones[index % tones.length], clip: index % 2 ? "left" : "right" }));
  const ordered = [...sheets.filter(({ post }) => matches(post)), ...sheets.filter(({ post }) => !matches(post))];
  const count = posts.filter(matches).length;

  return (
    <main className="obs-page">
      <header className="obs-page__header">
        <div>
          <h1>Things I’m noticing.</h1>
          <p>Notes on systems, stories, design, and everything that makes a life feel more considered.</p>
        </div>
        <TagFilter
          label="Filter observations"
          tags={[...new Set(posts.map(post => post.category))]}
          active={tag}
          onChange={next => { remember(); setTag(next); }}
          iconFor={topicIcon}
          summary={tag ? `${count} ${count === 1 ? "post" : "posts"} in ${tag}, shown first.` : ""}
        />
      </header>

      {latest && <div className={`obs-page__feature${matches(latest) ? "" : " is-quiet"}`}><FeaturePost post={latest} as="h2" priority /></div>}

      <div className="obs-page__grid" ref={grid}>
        {ordered.slice(0, shown).map(({ post, tone, clip }) => (
          <div className={`obs-page__cell${matches(post) ? "" : " is-quiet"}`} key={post.slug}>
            <PostSheet post={post} tone={tone} clip={clip} cover as="h2" />
          </div>
        ))}
      </div>
      {rest.length > shown && (
        <p className="obs-page__more">
          <Button appearance="portfolio" variant="secondary" icon="arrow-down" onClick={() => setShown(now => now + PAGE)}>Load more</Button>
        </p>
      )}

      <SubscribeSlip as="h2" />
    </main>
  );
}
