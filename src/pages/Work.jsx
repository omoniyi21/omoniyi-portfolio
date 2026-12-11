import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { morphToCaseStudy } from '../lib/caseStudyTransition';
import { cardTones } from '../data/cardTints';
import { useGlide, useLoosePapers } from '../lib/useGlide';
import TagFilter from '../components/shared/tag/TagFilter';
import './work.css';
import { Icon } from "../components/shared/icons/Icon";

// Product work for teams. Titles are sentence case here; the display face
// sets them in lowercase through CSS. `also` adds a card to another tag's
// filter without printing a second tag on it.
const productCards = [
  {
    slug: 'house', tone: 'lavender', feature: true, tag: '0 → 1 project', also: ['Design systems'],
    title: 'U.S. House of Representatives · Digital voting platform', dates: '2024–2025',
    description: 'Designing a new digital experience for complex legislative workflows, from finding a referral to recording a committee vote, and the 30+ component USWDS design system behind it, with tokens, states, and documentation.',
    image: 'house-votes-by-meeting', alt: 'The Committee Votes by Meeting table in the House committee portal.',
  },
  {
    slug: 'library-of-congress', tone: 'pink', tag: 'Design systems',
    title: 'U.S. Copyright Office · Enterprise design system', dates: 'March 2025 – July 2026',
    description: 'A shared way to search, filter and navigate across a family of federal products, and the process that decides when a shared component is allowed to change.',
    image: 'loc-users', alt: 'A user details list with search and filters. Names are blurred.',
  },
  {
    slug: 'copyright-accounting', tone: 'sky', tag: 'UX research',
    title: 'U.S. Copyright Office · Accounting discovery', dates: 'March 2025 – July 2026',
    description: 'Learning how money actually moves through the Copyright Office before redesigning the screens, and winning accounting its own workspace.',
    image: 'accounting-flow', alt: 'A flow map tracing how card and check payments move through accounting.',
  },
  {
    slug: 'usda', tone: 'peach', tag: 'Design systems',
    title: 'USDA NASS · Enterprise theme', dates: 'December 2022 – August 2023',
    description: 'One accessible theme for a family of internal agency tools, designed and built alongside the lead front-end developer and deployed in six months.',
    image: 'usda-admin', alt: 'A role assignment screen using the shared agency theme.',
  },
  {
    slug: 'athletico', tone: 'butter', tag: 'Healthcare',
    title: 'Athletico · Patient portal', dates: 'October 2021 – January 2023',
    description: 'Building the redesigned patient onboarding and scheduling experience, testing it with about 100 people, and closing the gap between the mockups and the build.',
    image: 'athletico-overview', alt: 'The patient portal sign-in page and upcoming appointments list.',
  },
];

const productTags = [...new Set(productCards.map(card => card.tag))];
const matches = (card, tag) => card.tag === tag || Boolean(card.also?.includes(tag));

// Artwork fills its frame to the edge; screens fade into the card instead.
const studioCards = [
  {
    slug: 'sultry-tips', tone: 'pink', feature: true, art: true, tag: 'Custom lettering',
    title: 'Sultry Tips · Brand identity', dates: '2024',
    description: 'Custom lettering for a licensed nail artist in Carrollton, Texas: a mark that reads as nails through material, not through brushes, drills, or paint.',
    image: 'sultry-logo-large', alt: 'Glossy red three-dimensional lettering that reads Sultry Tips.',
  },
  {
    slug: 'wedding-identity', tone: 'peach', art: true, tag: 'Illustration',
    title: 'Wedding identity · Independent studio work', dates: 'September 2026',
    description: 'An original emblem, keepsakes, and décor for a wedding weekend that brings together Black American and Armenian heritage.',
    image: 'wedding-emblem-cream', alt: 'A red pomegranate emblem drawn inside an arch.',
  },
  {
    slug: 'portfolio-ecosystem', tone: 'lavender', tag: 'Brand architecture',
    title: 'The Stardust System · Self-initiated', dates: 'July 2026 – ongoing',
    description: 'A portfolio, a design studio, and a UI kit practice with distinct identities and shared foundations.',
    image: 'portfolio-hiring', alt: 'The homepage of this portfolio.',
  },
];

// Keep the dot at the end of a line when a title wraps, never at the start.
const holdDot = title => title.replace(' ·', '\u00a0·');

function CardImage({ image, alt, priority = false }) {
  return (
    // a tiny preview sits behind the image until the full one arrives
    <img
      src={`/case-studies/${image}.webp`}
      alt={alt}
      style={{ backgroundImage: `url(/case-studies/previews/${image}.webp)` }}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}

function WorkCard({ card, heading: Heading, priority = false, quiet = false }) {
  const navigate = useNavigate();
  const to = `/${card.slug}`;
  return (
    <Link
      className={`work-card${card.feature ? ' work-card--feature' : ''}${card.art ? ' work-card--art' : ''}${quiet ? ' is-quiet' : ''}`}
      to={to}
      onClick={event => morphToCaseStudy(event, navigate, to)}
      style={cardTones[card.tone]}
    >
      <div className="work-card__head">
        <div>
          <span className="tag">{card.tag}</span>
          <Heading className="work-card__title">{holdDot(card.title)}</Heading>
          <p className="work-card__dates">{card.dates}</p>
        </div>
        <span className="work-card__go" aria-hidden="true"><Icon name="arrow-right" size={18} /></span>
      </div>
      <div className={`work-card__mat work-card__mat--${card.slug}`}>
        <CardImage image={card.image} alt={card.alt} priority={priority} />
      </div>
      <p className="work-card__description">{card.description}</p>
    </Link>
  );
}

export default function Work() {
  const [tag, setTag] = useState(null);
  const bento = useRef(null);
  const remember = useGlide(bento);
  useLoosePapers(bento, 'work');

  // Matching cards move to the front; the rest stay, further back.
  const inFront = tag ? productCards.filter(card => matches(card, tag)) : productCards;
  const behind = tag ? productCards.filter(card => !matches(card, tag)) : [];
  const choose = next => { remember(); setTag(next); };

  return (
    <main className="work-page">
      <header className="work-page__header">
        <div>
          <h1>Systems made navigable</h1>
          <p>I design digital products that make complex work feel clear, useful, and human, and the design systems that keep them consistent.</p>
        </div>
        <TagFilter
          label="Filter projects"
          tags={productTags}
          active={tag}
          onChange={choose}
          summary={tag ? `${inFront.length} ${inFront.length === 1 ? 'project' : 'projects'} in ${tag}, shown first.` : ''}
        />
      </header>
      <section className="work-group" aria-label="Product case studies">
        <div className="work-bento" ref={bento}>
          {[...inFront, ...behind].map(card => (
            <WorkCard card={card} heading="h2" key={card.slug} priority={card.feature} quiet={behind.includes(card)} />
          ))}
        </div>
      </section>
      <section className="work-group" aria-labelledby="work-studio-heading">
        <h2 className="work-group__heading" id="work-studio-heading">Studio and self-initiated work</h2>
        <div className="work-bento work-bento--studio">
          {studioCards.map(card => <WorkCard card={card} heading="h3" key={card.slug} />)}
        </div>
      </section>
      <Link className="work-archive" to="/visual">
        <span>
          <strong>Visual and illustration</strong>
          <span>Illustration, custom lettering, and brand identity</span>
        </span>
        <span className="work-card__go" aria-hidden="true"><Icon name="arrow-right" size={18} /></span>
      </Link>
    </main>
  );
}
