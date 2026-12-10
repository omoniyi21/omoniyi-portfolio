import { Link, useNavigate } from 'react-router-dom';
import { morphToCaseStudy } from '../lib/caseStudyTransition';
import { cardTones } from '../data/cardTints';
import './work.css';
import { Icon } from "../components/shared/icons/Icon";

// Product work for teams. Titles are sentence case here; the display face
// sets them in lowercase through CSS.
const productCards = [
  {
    slug: 'house', tone: 'lavender', feature: true, tag: '0 → 1 project',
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
    slug: 'copyright-accounting', tone: 'sky', tag: 'Discovery',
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

// Artwork fills its frame to the edge; screens fade into the card instead.
const studioCards = [
  {
    slug: 'sultry-tips', tone: 'pink', feature: true, art: true, tag: 'Custom lettering',
    title: 'Sultry Tips · Brand identity', dates: '2024',
    description: 'Custom lettering for a licensed nail artist in Carrollton, Texas: a mark that reads as nails through material, not through brushes, drills, or paint.',
    image: 'sultry-hero', alt: 'Glossy red three-dimensional lettering that reads Sultry Tips.',
    extras: [
      { image: 'sultry-drip', alt: 'An earlier version of the lettering, drawn like dripping polish.' },
      { image: 'sultry-flat', alt: 'The final lettering as flat extruded shapes, before the glossy material.' },
    ],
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

function WorkCard({ card, heading: Heading, priority = false }) {
  const navigate = useNavigate();
  const to = `/${card.slug}`;
  return (
    <Link
      className={`work-card${card.feature ? ' work-card--feature' : ''}${card.art ? ' work-card--art' : ''}`}
      to={to}
      onClick={event => morphToCaseStudy(event, navigate, to)}
      style={cardTones[card.tone]}
    >
      <div className="work-card__head">
        <div>
          <span className="work-card__tag">{card.tag}</span>
          <Heading className="work-card__title">{holdDot(card.title)}</Heading>
          <p className="work-card__dates">{card.dates}</p>
        </div>
        <span className="work-card__go" aria-hidden="true"><Icon name="arrow-right" size={18} /></span>
      </div>
      <div className={`work-card__mat work-card__mat--${card.slug}`}>
        <CardImage image={card.image} alt={card.alt} priority={priority} />
      </div>
      {card.extras ? (
        <div className="work-card__extras">
          {card.extras.map(extra => <div className="work-card__mat" key={extra.image}><CardImage {...extra} /></div>)}
        </div>
      ) : null}
      <p className="work-card__description">{card.description}</p>
    </Link>
  );
}

export default function Work() {
  return (
    <main className="work-page">
      <header className="work-page__header">
        <h1>Systems made navigable</h1>
        <p>I design digital products that make complex work feel clear, useful, and human, and the design systems that keep them consistent.</p>
      </header>
      <section className="work-group" aria-label="Product case studies">
        <div className="work-bento">
          {productCards.map((card, index) => <WorkCard card={card} heading="h2" key={card.slug} priority={index === 0} />)}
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
