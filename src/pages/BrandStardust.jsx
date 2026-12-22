import { useState } from "react";
import BrandPage from "../components/brand/BrandPage";
import { ProfessionalMark } from "../components/shared/BrandMarks";
import Button from "../components/shared/button/Button";
import { Icon } from "../components/shared/icons/Icon";
import AirmailButton from "../components/shared/paper/AirmailButton";
import PaperSheet from "../components/shared/paper/PaperSheet";
import PenLink from "../components/shared/paper/PenLink";
import TagFilter from "../components/shared/tag/TagFilter";
import brand from "../data/brands/stardust";
import floating from "../assets/branding/celestial/stardust-asteroid.webp";
import thinking from "../assets/branding/sd-variants/sd-thinking.webp";
import movie from "../assets/branding/sd-variants/sd-watching-a-movie.webp";
import sleeping from "../assets/branding/sd-variants/sd-sleeping.webp";
import exploring from "../assets/branding/sd-variants/sd-exploring.webp";
import lost from "../assets/branding/stardust-creature-kit/png/1024/lost-confused.webp";
import egg from "../components/show-your-work/art/sketch-egg.svg";
import round from "../components/show-your-work/art/sketch-round.svg";
import squat from "../components/show-your-work/art/sketch-squat.svg";
import pickCircle from "../components/show-your-work/art/pick-circle.svg";
import wordmark from "../assets/branding/marks/omoniyi..svg";
import note from "../assets/branding/marks/alimi.svg";
import icon from "../assets/branding/marks/portfolio-favicon.svg";
import "../components/shared/button/icon-button.css";
import "./brand-stardust.css";

const MOODS = [
  { name: "floating", where: "Show your work, on the homepage", src: floating, alt: "SD with a half-lidded, skeptical look." },
  { name: "thinking", where: "Write me", src: thinking, alt: "SD glancing sideways with a thought bubble." },
  { name: "movie time", where: "Personal effects", src: movie, alt: "SD watching a film with popcorn." },
  { name: "sleeping", where: "The footer, at the end of the page", src: sleeping, alt: "SD asleep on a pink pillow." },
  { name: "lost", where: "The 404 page", src: lost, alt: "A small round moon shrugging under two question marks." },
  { name: "exploring", where: "Waiting for her spot", src: exploring, alt: "SD with a satchel, looking through a telescope." },
];
const PAPER = ["butter", "lavender", "pink", "peach", "sky"];
const FILTERS = ["Design / culture", "Work / practice"];

// The path from sketch to SD, on one taped sheet.
function DraftSheet() {
  return (
    <PaperSheet tone="butter" pins={[["tape", "left"], ["tape", "right"]]} className="sd-draft">
      <ol className="sd-draft__path">
        {[egg, round, squat].map((src) => <li key={src} aria-hidden="true"><img src={src} alt="" /></li>)}
        <li className="sd-draft__pick">
          <span><img src={floating} alt="The drawing that became SD, circled." width="1200" height="1060" /><img src={pickCircle} alt="" /></span>
        </li>
      </ol>
      <p className="sd-draft__why">{brand.story.pick}</p>
      <p className="sd-draft__rule">{brand.story.rule}</p>
    </PaperSheet>
  );
}

function Mark() {
  return (
    <div className="sd-marks">
      <figure><div className="sd-marks__tile"><ProfessionalMark variant="bare" /></div><figcaption>on paper</figcaption></figure>
      <figure><div className="sd-marks__tile sd-marks__tile--dark"><ProfessionalMark variant="dark" /></div><figcaption>on ink</figcaption></figure>
      <figure><div className="sd-marks__tile"><img src={icon} alt="The round browser icon." width="72" height="72" /></div><figcaption>when it’s tiny</figcaption></figure>
    </div>
  );
}

function Moods() {
  return (
    <ul className="sd-moods">
      {MOODS.map(({ name, where, src, alt }) => (
        <li key={name}>
          <img src={src} alt={alt} loading="lazy" decoding="async" />
          <h3>{name}</h3>
          <p>{where}</p>
        </li>
      ))}
    </ul>
  );
}

function Controls() {
  const [tag, setTag] = useState(FILTERS[0]);
  return (
    <>
      <dl className="brand-card sd-controls">
        <div><dt>The hero gets the airmail label</dt><dd><AirmailButton>send it</AirmailButton></dd></div>
        <div><dt>Everywhere else</dt><dd><Button appearance="portfolio">Start a project</Button><Button appearance="portfolio" variant="secondary">See the work</Button><Button appearance="portfolio" disabled>Not yet</Button></dd></div>
        <div><dt>Links and arrows</dt><dd><PenLink to="/work">see all the work</PenLink><button type="button" className="icon-button icon-button--prev" aria-label="Previous, example"><Icon name="arrow-left" size={18} /></button><button type="button" className="icon-button icon-button--next" aria-label="Next, example"><Icon name="arrow-right" size={18} /></button></dd></div>
        <div><dt>Tags are outlined, never filled</dt><dd><TagFilter label="Example tags" tags={FILTERS} active={tag} onChange={setTag} /></dd></div>
      </dl>
      <ul className="sd-paper" aria-label="Paper tones">
        {PAPER.map((tone) => <PaperSheet as="li" key={tone} tone={tone} pins={tone === "lavender" ? [["clip", "left"]] : tone === "peach" ? [["tape", "center"]] : []}>{tone}</PaperSheet>)}
      </ul>
    </>
  );
}

const files = `/brand/${brand.slug}/${brand.slug}`;
const DOWNLOADS = [
  { name: "Brand notes for AI", detail: "The rules on this page, as one .md file", href: `${files}-brand.md`, file: "stardust-brand.md" },
  { name: "Colors and type", detail: "Every scale, as CSS variables", href: `${files}-colors.css`, file: "stardust-colors.css" },
  { name: "Wordmark", detail: "omoniyi., SVG", href: wordmark, file: "omoniyi-wordmark.svg" },
  { name: "Margin note", detail: "alimi, SVG", href: note, file: "alimi-note.svg" },
  { name: "Round icon", detail: "SVG", href: icon, file: "omoniyi-icon.svg" },
];

export default function BrandStardust() {
  return (
    <BrandPage
      brand={brand}
      portrait={<img className="sd-portrait" src={floating} alt="Stardust, a small asteroid with a skeptical face." width="1200" height="1060" fetchPriority="high" />}
      story={<DraftSheet />}
      mark={<Mark />}
      character={<Moods />}
      controls={<Controls />}
      downloads={DOWNLOADS}
    />
  );
}
