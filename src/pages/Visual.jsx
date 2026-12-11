import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/shared/icons/Icon";
import PenLink from "../components/shared/paper/PenLink";
import TagFilter from "../components/shared/tag/TagFilter";
import { cardTones, toneFor } from "../data/cardTints";
import { visualWork } from "../data/visualWork";
import { useGlide } from "../lib/useGlide";
import "./visual.css";

const src = name => `/case-studies/${name}.webp`;
const preview = name => ({ backgroundImage: `url(/case-studies/previews/${name}.webp)` });

// The archive as one list, each piece knowing its group. `wide` pieces take
// two columns; `also` files a piece under a second group's filter.
const wide = new Set(["visual-omdesigns-hallway", "visual-all-surgeons-day-2025"]);
const also = { "visual-omdesigns-hallway": "Lettering & identity" };
const order = ["visual-omdesigns-hallway", "visual-breakfast-lettering", "visual-facades", "visual-paneled-room", "visual-zeta-omicron", "visual-all-surgeons-day-2025", "visual-porch-swing"];
const tones = ["sky", "pink", "peach", "butter", "lavender", "sky", "peach"];
const archive = visualWork.groups
  .flatMap(group => group.pieces.map(piece => ({ ...piece, group: group.label })))
  .sort((a, b) => order.indexOf(a.image) - order.indexOf(b.image))
  .map((piece, index) => ({ ...piece, tone: tones[index % tones.length] }));

function Caption({ heading: Heading, kind, title, body }) {
  return (
    <div className="visual-tile__caption">
      <p className="visual-tile__kind">{kind}</p>
      <Heading>{title}</Heading>
      <p>{body}</p>
    </div>
  );
}

function ProjectTile({ project }) {
  return (
    <Link className={`visual-tile${project.feature ? " visual-tile--feature" : ""} visual-tile--${project.slug}`} to={`/${project.slug}`} style={toneFor(project.slug)}>
      <span className="visual-tile__art" style={preview(project.image)}>
        <img src={src(project.image)} alt={project.alt} decoding="async" fetchPriority={project.feature ? "high" : "auto"} />
      </span>
      <Caption heading="h2" {...project} />
      <span className="visual-tile__more"><span>See the case study</span><Icon name="arrow-right" size={18} /></span>
    </Link>
  );
}

function ArchiveTile({ piece, quiet }) {
  const pictures = piece.set || [piece];
  return (
    <figure className={`visual-tile${wide.has(piece.image) ? " visual-tile--wide" : ""}${piece.set ? " visual-tile--set" : ""}${quiet ? " is-quiet" : ""}`} style={cardTones[piece.tone]}>
      <div className="visual-tile__pictures">
        {pictures.map(({ image, title, kind }) => (
          <a key={image} className="visual-tile__art" href={src(image)} target="_blank" rel="noopener noreferrer" aria-label={`View full size: ${title}`} style={preview(image)}>
            <img src={src(image)} alt={`${title}: ${kind.toLowerCase()}`} loading="lazy" decoding="async" />
            <span className="visual-tile__zoom" aria-hidden="true"><Icon name="arrow-up-right" size={18} /></span>
          </a>
        ))}
      </div>
      <figcaption><Caption heading="h3" {...piece} /></figcaption>
    </figure>
  );
}

export default function Visual() {
  const [group, setGroup] = useState(null);
  const bento = useRef(null);
  const remember = useGlide(bento);
  const matches = piece => !group || piece.group === group || also[piece.image] === group;
  const found = archive.filter(matches);

  return (
    <main className="visual-page">
      <p className="visual-back"><Link to="/work"><Icon name="arrow-left" size={18} /><span>All work</span></Link></p>
      <header className="visual-hero">
        <h1>{visualWork.title}</h1>
        <p>{visualWork.summary}</p>
      </header>

      <section className="visual-bento visual-bento--projects" aria-label="Brand projects">
        {visualWork.projects.map(project => <ProjectTile key={project.slug} project={project} />)}
      </section>

      <section className="visual-archive" aria-labelledby="visual-archive-title">
        <div className="visual-archive__head">
          <h2 id="visual-archive-title">The OMDesigns archive</h2>
          <TagFilter
            label="Filter the archive"
            tags={visualWork.groups.map(({ label }) => label)}
            active={group}
            onChange={next => { remember(); setGroup(next); }}
            summary={group ? `${found.length} pieces in ${group}, shown first.` : ""}
          />
        </div>
        <div className="visual-bento" ref={bento}>
          {[...found, ...archive.filter(piece => !matches(piece))].map(piece => (
            <ArchiveTile key={piece.image} piece={piece} quiet={!matches(piece)} />
          ))}
        </div>
      </section>

      <section className="visual-outro" aria-labelledby="visual-outro-heading">
        <h2 id="visual-outro-heading">The same instincts run through the product work: hierarchy, restraint, and one idea you can read at a glance.</h2>
        <PenLink to="/studio">work with me at Omoniyi Studio</PenLink>
      </section>
    </main>
  );
}
