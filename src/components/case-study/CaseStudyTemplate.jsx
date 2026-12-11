import { Link } from "react-router-dom";
import { toneFor } from "../../data/cardTints";
import { portfolioStudies } from "../../data/caseStudies";
import Button from "../shared/button/Button";
import { Icon } from "../shared/icons/Icon";
import FullRecord from "./FullRecord";
import PrototypeEmbed from "./PrototypeEmbed";
import "../../pages/project-case-study.css";
import "../shared/tag/tag.css";
import "./case-study-template.css";

// The query keeps browsers from showing an older, unblurred copy.
const isRedacted = name => name.startsWith("payments-");
const imagePath = name => `/case-studies/${name}.webp${isRedacted(name) ? "?redacted=2" : ""}`;
const cropAt = focus => (focus ? { objectPosition: focus } : undefined);
const paragraphs = body => [].concat(body).map(text => <p key={text}>{text}</p>);

const sectionsFor = ({ prototype, system }) => [
  ["decisions", "Three decisions"],
  ...(prototype ? [["prototype", "The prototype"]] : []),
  ["system", system.label],
  ["outcome", "Outcome"],
  ["full-record", "The full record"],
];

const decisionRows = [
  ["What I decided", "decided"],
  ["Why", "why"],
  ["Trade-off", "tradeoff"],
  ["How I checked it", "checked"],
];

function Caption({ image, children }) {
  return <figcaption>{children}{isRedacted(image) ? " Data blurred for confidentiality." : null}</figcaption>;
}

// A cropped screenshot that opens the whole image in a new tab.
// `full` names a larger image to open when the one shown is only part of it.
// `strip` shows a very wide, short screenshot whole instead of cropping it.
function Figure({ image, full = image, alt, caption, focus, strip }) {
  return (
    <figure className={`casefile-figure${strip ? " casefile-figure--strip" : ""}`}>
      <a href={imagePath(full)} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge: ${alt}`}>
        <img src={imagePath(image)} alt={alt} loading="lazy" decoding="async" style={cropAt(focus)} />
      </a>
      <Caption image={image}>{caption}</Caption>
    </figure>
  );
}

function Evidence({ image, full = image, alt, caption, focus }) {
  return (
    <figure className="casefile-evidence">
      <a className="casefile-evidence__card" href={imagePath(full)} target="_blank" rel="noopener noreferrer" aria-label={`View detail: ${alt}`}>
        <img className={`casefile-evidence__image casefile-evidence__image--${image}`} src={imagePath(image)} alt={alt} decoding="async" style={cropAt(focus)} />
        <span className="casefile-evidence__detail">View detail <Icon name="arrow-up-right" size={14} /></span>
      </a>
      <Caption image={image}>{caption}</Caption>
    </figure>
  );
}

// For work that has no picture that can be shared.
function TextCard({ text, caption }) {
  return (
    <figure className="casefile-evidence">
      <p className="casefile-evidence__card casefile-evidence__text">{text}</p>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function TallyChart({ tally: { title, rows }, caption }) {
  const longest = rows[0][1];
  return (
    <figure className="casefile-evidence">
      <div className="casefile-evidence__card">
        <div className="casefile-chart">
          <p id="tally-chart-title">{title}</p>
          <dl aria-labelledby="tally-chart-title">
            {rows.map(([label, share]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><span className="casefile-chart__bar" style={{ "--share": share / longest }} aria-hidden="true" />{share}%</dd>
              </div>
            ))}
          </dl>
        </div>
        <a className="casefile-evidence__detail" href="#tally-sheet" aria-label="View detail: the decision this comparison led to">View detail <Icon name="arrow-down" size={14} /></a>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function AnatomyCard(card) {
  if (card.tally) return <TallyChart {...card} />;
  return card.image ? <Evidence {...card} /> : <TextCard {...card} />;
}

function SectionIntro({ id, title, children }) {
  return (
    <div className="casefile__intro">
      <h2 id={id}>{title}</h2>
      <div className="casefile__prose">{paragraphs(children)}</div>
    </div>
  );
}

export default function CaseStudyTemplate({ study }) {
  const { anatomy, decisions, prototype, system, outcome } = study;
  const next = portfolioStudies[(portfolioStudies.indexOf(study) + 1) % portfolioStudies.length];

  return (
    <main className="casefile" style={toneFor(study.slug)}>
      <p className="casefile__back"><Link to="/work"><Icon name="arrow-left" size={18} />All work</Link></p>

      <header className="casefile__hero">
        <div>
          <ul className="tag-list casefile__tags">{study.tags.map(tag => <li className="tag" key={tag}>{tag}</li>)}</ul>
          <p className="casefile__context">{study.context}</p>
          <h1>{study.title}</h1>
          <p className="casefile__summary">{study.summary}</p>
          <div className="casefile__actions">
            <Button appearance="portfolio" href="#decisions" icon={false}>Explore the story</Button>
            {study.figma ? <Button appearance="portfolio" variant="secondary" href={study.figma}>View Figma</Button> : null}
          </div>
          <dl className="casefile__overview">
            {study.overview.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <ul className="casefile__proof">
            {study.proof.map(([value, label]) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}
          </ul>
        </div>
        <section className="casefile__anatomy" aria-labelledby="anatomy-heading">
          <h2 id="anatomy-heading">Anatomy of the project</h2>
          {anatomy.map(card => <AnatomyCard key={card.caption} {...card} />)}
        </section>
      </header>

      <nav className="casefile__contents" aria-label="Case study sections">
        {sectionsFor(study).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <section className="casefile__section" id="decisions" aria-labelledby="decisions-heading">
        <SectionIntro id="decisions-heading" title={decisions.title}>{decisions.body}</SectionIntro>
        {decisions.items.map(decision => (
          <article className={`casefile-decision${decision.strip ? " casefile-decision--strip" : ""}`} id={decision.id} key={decision.title}>
            <div>
              <h3>{decision.title}</h3>
              <dl>
                {decisionRows.map(([label, key]) => <div key={key}><dt>{label}</dt><dd>{decision[key]}</dd></div>)}
              </dl>
            </div>
            <Figure {...decision} />
          </article>
        ))}
      </section>

      {prototype ? <section className="casefile__section" id="prototype" aria-labelledby="prototype-heading">
        <SectionIntro id="prototype-heading" title={prototype.title}>{prototype.body}</SectionIntro>
        <PrototypeEmbed url={prototype.url} poster={imagePath(prototype.poster)} title={prototype.name} caption={prototype.caption} />
      </section> : null}

      <section className="casefile__section" id="system" aria-labelledby="system-heading">
        <SectionIntro id="system-heading" title={system.title}>{system.body}</SectionIntro>
        <div className={`casefile__system${system.image && !system.strip ? "" : " casefile__system--stacked"}`}>
          {system.image ? <Figure {...system} /> : null}
          <article className="casefile__story">
            <h3>{system.story.title}</h3>
            <ul>{system.story.criteria.map(line => <li key={line}>{line}</li>)}</ul>
          </article>
        </div>
      </section>

      <section className="casefile__section" id="outcome" aria-labelledby="outcome-heading">
        <SectionIntro id="outcome-heading" title={outcome.title}>{outcome.body}</SectionIntro>
        <div className="casefile__intro casefile__differently">
          <h3>{outcome.reflectionTitle ?? "What I’d do differently"}</h3>
          <div className="casefile__prose">{paragraphs(outcome.reflection)}</div>
        </div>
      </section>

      <FullRecord record={study.record} />

      <nav className="casefile__next" aria-label="More case studies">
        <Button appearance="portfolio" variant="secondary" to="/work" icon={false}>All case studies</Button>
        <div>
          <p>Next: {next.client}</p>
          <Link to={`/${next.slug}`}>{next.title} <Icon name="arrow-right" size={18} /></Link>
        </div>
      </nav>
    </main>
  );
}
