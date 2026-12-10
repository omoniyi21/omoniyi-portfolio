import { Link } from "react-router-dom";
import { portfolioStudies } from "../../data/caseStudies";
import Button from "../shared/button/Button";
import { Icon } from "../shared/icons/Icon";
import FullRecord from "./FullRecord";
import PrototypeEmbed from "./PrototypeEmbed";
import "../../pages/project-case-study.css";
import "./case-study-template.css";

const imagePath = name => `/case-studies/${name}.webp`;

const sections = [
  ["decisions", "Three decisions"],
  ["prototype", "The prototype"],
  ["system", "The system behind it"],
  ["outcome", "Outcome"],
  ["full-record", "The full record"],
];

const decisionRows = [
  ["What I decided", "decided"],
  ["Why", "why"],
  ["Trade-off", "tradeoff"],
  ["How I checked it", "checked"],
];

// A cropped screenshot that opens the whole image in a new tab.
function Figure({ image, alt, caption, focus }) {
  return (
    <figure className="casefile-figure">
      <a href={imagePath(image)} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge: ${alt}`}>
        <img src={imagePath(image)} alt={alt} loading="lazy" decoding="async" style={focus ? { objectPosition: focus } : undefined} />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Evidence({ image, alt, caption }) {
  return (
    <figure className="casefile-evidence">
      <a className="casefile-evidence__card" href={imagePath(image)} target="_blank" rel="noopener noreferrer" aria-label={`View detail: ${alt}`}>
        <img className={`casefile-evidence__image casefile-evidence__image--${image}`} src={imagePath(image)} alt={alt} decoding="async" />
        <span className="casefile-evidence__detail">View detail <Icon name="arrow-up-right" size={14} /></span>
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function TallyChart({ title, rows, caption }) {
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

function SectionIntro({ id, title, children }) {
  return (
    <div className="casefile__intro">
      <h2 id={id}>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

export default function CaseStudyTemplate({ study }) {
  const { anatomy, decisions, prototype, system, outcome } = study;
  const next = portfolioStudies[(portfolioStudies.indexOf(study) + 1) % portfolioStudies.length];

  return (
    <main className="casefile">
      <p className="casefile__back"><Link to="/work"><Icon name="arrow-left" size={18} />All work</Link></p>

      <header className="casefile__hero">
        <div>
          <ul className="casefile__tags">{study.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <p className="casefile__context">{study.context}</p>
          <h1>{study.title}</h1>
          <p className="casefile__summary">{study.summary}</p>
          <div className="casefile__actions">
            <Button appearance="portfolio" href="#decisions" icon={false}>Explore the story</Button>
            <Button appearance="portfolio" variant="secondary" href={study.figma}>View Figma</Button>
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
          <TallyChart {...anatomy.tallies} />
          <Evidence {...anatomy.brief} />
          <Evidence {...anatomy.components} />
        </section>
      </header>

      <nav className="casefile__contents" aria-label="Case study sections">
        {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <section className="casefile__section" id="decisions" aria-labelledby="decisions-heading">
        <SectionIntro id="decisions-heading" title={decisions.title}>{decisions.body}</SectionIntro>
        {decisions.items.map(decision => (
          <article className="casefile-decision" id={decision.id} key={decision.title}>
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

      <section className="casefile__section" id="prototype" aria-labelledby="prototype-heading">
        <SectionIntro id="prototype-heading" title={prototype.title}>{prototype.body}</SectionIntro>
        <PrototypeEmbed url={prototype.url} poster={imagePath(prototype.poster)} title={prototype.name} caption={prototype.caption} />
      </section>

      <section className="casefile__section" id="system" aria-labelledby="system-heading">
        <SectionIntro id="system-heading" title={system.title}>{system.body}</SectionIntro>
        <div className="casefile__system">
          <Figure image={system.image} alt={system.alt} caption={system.caption} />
          <article className="casefile__story">
            <h3>{system.story.title}</h3>
            <ul>{system.story.criteria.map(line => <li key={line}>{line}</li>)}</ul>
          </article>
        </div>
      </section>

      <section className="casefile__section" id="outcome" aria-labelledby="outcome-heading">
        <SectionIntro id="outcome-heading" title={outcome.title}>{outcome.body}</SectionIntro>
        <div className="casefile__intro casefile__differently">
          <h3>What I’d do differently</h3>
          <p>{outcome.differently}</p>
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
