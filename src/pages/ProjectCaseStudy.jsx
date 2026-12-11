import { Link } from "react-router-dom";
import { caseStudies, portfolioStudies } from "../data/caseStudies";
import { toneFor } from "../data/cardTints";
import Button from "../components/shared/button/Button";
import { Icon } from "../components/shared/icons/Icon";
import PenMark from "../components/shared/pen-mark/PenMark";
import PrototypeEmbed from "../components/case-study/PrototypeEmbed";
import MotionClip from "../components/case-study/MotionClip";
import "../components/shared/tag/tag.css";
import "../components/case-study/case-study-template.css";
import "./project-case-study.css";

// Studio and self-initiated projects. The sections come from the study's own
// data; the look comes from the shared case-study styles.
const chapters = ["Snapshot", "Problem", "Understanding the System", "What I Learned", "Decisions That Shaped the Product", "The Experience", "The System Behind the Product", "Outcome & Reflection"];
const imagePath = name => `/case-studies/${name}.webp`;
const sectionId = index => (index === 0 ? "snapshot" : `chapter-${index + 1}`);
const number = index => String(index + 1).padStart(2, "0");

function Figure({ image, caption }) {
  return (
    <figure className="casefile-figure">
      <a href={imagePath(image)} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge: ${caption}`}>
        <img src={imagePath(image)} alt={caption} loading="lazy" decoding="async" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Evidence({ image, caption }) {
  return (
    <figure className="casefile-evidence">
      <a className="casefile-evidence__card" href={imagePath(image)} target="_blank" rel="noopener noreferrer" aria-label={`View detail: ${caption}`}>
        <img className="casefile-evidence__image" src={imagePath(image)} alt={caption} decoding="async" />
        <span className="casefile-evidence__detail">View detail <Icon name="arrow-up-right" size={14} /></span>
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Table({ table }) {
  return (
    <div className="study-table-wrap">
      <table className="study-table">
        <caption>{table.caption}</caption>
        <thead><tr>{table.head.map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
        <tbody>
          {table.rows.map(row => (
            <tr key={row[0]}>{row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Routes pass a key rather than the study itself, so the case-study text
// loads with this page instead of in the main bundle.
export default function ProjectCaseStudy({ studyKey, study: studyProp }) {
  const study = studyProp ?? caseStudies[studyKey];
  const index = portfolioStudies.findIndex(s => s.slug === study.slug);
  const next = portfolioStudies[(index + 1) % portfolioStudies.length];
  const chapterNames = study.chapters || chapters;

  return (
    <main className={`casefile casefile--project casefile--${study.slug}`} style={toneFor(study.slug)}>
      <p className="casefile__back"><Link to="/work"><Icon name="arrow-left" size={18} />All work</Link></p>

      <header className="casefile__hero">
        <div>
          <ul className="tag-list casefile__tags">{study.tags.map(tag => <li className="tag" key={tag}>{tag}</li>)}</ul>
          <p className="casefile__context">{study.client}</p>
          <h1>{study.title}</h1>
          <p className="casefile__summary">{study.summary}</p>
          <div className="casefile__actions">
            <Button appearance="portfolio" href="#snapshot" icon={false}>Explore the story</Button>
            {study.figma ? <Button appearance="portfolio" variant="secondary" href={study.figma}>View Figma</Button> : null}
          </div>
        </div>
        <section className="casefile__anatomy" aria-labelledby="anatomy-heading">
          <h2 id="anatomy-heading">Anatomy of the project</h2>
          {study.hero.map(([image, caption]) => <Evidence key={image} image={image} caption={caption} />)}
        </section>
      </header>

      <nav className="casefile__contents" aria-label="Case study sections">
        {chapterNames.map((chapter, i) => <a key={chapter} href={`#${sectionId(i)}`}><span>{number(i)}</span>{chapter}</a>)}
      </nav>

      {study.sections.map((s, i) => (
        <section className="casefile__section" id={sectionId(i)} key={s.title} aria-labelledby={`heading-${i}`}>
          <p className="project-kicker">{number(i)} / {chapterNames[i]}</p>
          <div className="casefile__intro">
            <h2 id={`heading-${i}`}>{s.title}</h2>
            {s.body ? <div className="casefile__prose"><p>{s.body}</p></div> : null}
          </div>
          {i === 0 ? <>
            <dl className="casefile__overview">{study.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <ul className="casefile__proof">{study.proof.map(([value, label]) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}</ul>
          </> : null}
          {s.items ? <div className="project-items">
            {s.items.map(item => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.image ? <Figure image={item.image} caption={item.caption} /> : null}
              </article>
            ))}
          </div> : null}
          {s.images ? <div className={`project-gallery${s.images.length === 1 ? " project-gallery--single" : ""}`}>
            {s.images.map(([image, caption]) => <Figure key={image} image={image} caption={caption} />)}
          </div> : null}
          {s.prototype?.url ? <PrototypeEmbed url={s.prototype.url} poster={imagePath(s.prototype.poster)} title={s.prototype.title} caption={s.prototype.caption} /> : null}
          {s.clips ? <div className="project-gallery">{s.clips.map(clip => <MotionClip key={clip.caption} {...clip} />)}</div> : null}
          {s.table ? <Table table={s.table} /> : null}
          {s.quote ? <blockquote><span className="study-quote-text">{s.quote}<PenMark color="var(--color-peach-400)" /></span></blockquote> : null}
        </section>
      ))}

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
