import PenLink from "../shared/paper/PenLink";
import { Icon } from "../shared/icons/Icon";
import Stardust from "./Stardust";
import FolderStack from "./FolderStack";
import egg from "./art/sketch-egg.svg";
import round from "./art/sketch-round.svg";
import squat from "./art/sketch-squat.svg";
import pickCircle from "./art/pick-circle.svg";
import sdFinal from "./art/sd-final.webp";
import photoTv from "./art/photo-tv.webp";
import photoFirePit from "./art/photo-fire-pit.webp";
import photoGreenJuice from "./art/photo-green-juice.webp";
import photoBar from "./art/photo-bar.webp";
import stripTv from "./art/strip-tv.webp";
import stripFirePit from "./art/strip-fire-pit.webp";
import stripGreenJuice from "./art/strip-green-juice.webp";
import stripBar from "./art/strip-bar.webp";
import "./show-your-work.css";

const ORIGIN_STORY = "https://www.figma.com/design/ZdQgGWYa2JVXtn57IIMShQ/Stardust---Dust---Notebook-%E2%80%94-Theme-History---Foundations";

// The folders at rest. They don't open yet, so the tabs are plain labels,
// not buttons. Wider screens fan them out with a tall slice of each photo;
// phones stack them as cards with a wide strip (FolderStack).
const FOLDERS = [
  { id: "discover", label: "Discover", tall: photoTv, strip: stripTv },
  { id: "design", label: "Design", tall: photoFirePit, strip: stripFirePit },
  { id: "develop", label: "Develop", tall: photoGreenJuice, strip: stripGreenJuice },
  { id: "deliver", label: "Deliver", tall: photoBar, strip: stripBar },
];

// The sheet on the front folder: how SD was drawn before she was SD.
function DraftSheet() {
  return (
    <div className="syw-cover">
      <div className="syw-cover__sheet">
        <p className="syw-cover__title">Stardust, before she was SD</p>
        <p className="syw-cover__sub">rocks, faces, several no’s</p>
        <div className="syw-cover__sketches" aria-hidden="true">
          <img src={egg} alt="" width="100" height="106" />
          <img src={round} alt="" width="77" height="91" />
          <img src={squat} alt="" width="100" height="106" />
        </div>
        <div className="syw-cover__pick">
          <span className="syw-cover__circled" aria-hidden="true">
            <img src={sdFinal} alt="" />
            <img src={pickCircle} alt="" />
          </span>
          <p className="syw-cover__why">this one, because she already looks like she’s judging you</p>
        </div>
        <p className="syw-cover__rule">my design mind + taste. AI follows, and I call the shots.</p>
      </div>
    </div>
  );
}

// On phones the draft sheet folds down to a note above the stacked folders.
function SdNote() {
  return (
    <div className="syw-note">
      <img src={sdFinal} alt="" />
      <p className="syw-note__title">Stardust, before she was SD</p>
      <p className="syw-note__rule">my design mind + taste. AI follows, and I call the shots.</p>
    </div>
  );
}

export default function ShowYourWork() {
  return (
    <section className="syw" aria-labelledby="syw-title">
      <div className="syw__panel">
        <div className="syw__opening">
          <h2 id="syw-title" className="syw__title"><span>show </span><span>your </span><span>work</span></h2>
          <div className="syw__sd">
            <a className="syw__bubble" href={ORIGIN_STORY} target="_blank" rel="noopener noreferrer">
              peek into figma <Icon name="arrow-up-right" size={14} strokeWidth={1.25} />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <Stardust className="syw__sd-art" />
          </div>
        </div>
        <ul className="syw__key" aria-label="The four folders">
          {FOLDERS.map(({ id, label }) => <li key={id}>{label}</li>)}
        </ul>
        <p className="syw__body">
          Meet Stardust, SD for short. She holds the story of how this site was made. Give SD a nudge to learn more about how I used AI for my portfolio.
        </p>
        <PenLink className="syw__link" href={ORIGIN_STORY} target="_blank" rel="noopener noreferrer">
          see my website’s origin story
          <span className="visually-hidden"> (opens in a new tab)</span>
        </PenLink>
      </div>

      <div className="syw__stage">
        <DraftSheet />
        {/* the key above already names the four folders */}
        {FOLDERS.map(({ id, label, tall }) => (
          <div key={id} className={`syw-folder syw-folder--${id}`} aria-hidden="true">
            <picture className="syw-folder__photo">
              <img src={tall} alt="" loading="lazy" decoding="async" />
            </picture>
            <span className="syw-folder__spine" />
            <span className="syw-folder__tab"><span>{label}</span></span>
          </div>
        ))}
      </div>

      <FolderStack
        className="syw__stack"
        decorative
        folders={FOLDERS.map(({ id, label, strip }) => ({ id, label, image: strip }))}
        lead={<SdNote />}
      />
    </section>
  );
}
