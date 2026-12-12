import { useEffect, useRef, useState } from "react";
import PenLink from "../shared/paper/PenLink";
import FolderStack from "./FolderStack";
import { DiscoverSheet, DiscoverStory } from "./Discover";
import useMediaQuery from "../../lib/useMediaQuery";
import { usePersona } from "../../lib/personaContext";
import { discoverFolder } from "../../data/showYourWork";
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
const STORY_ID = "syw-discover";

// The four folders. Only Discover has its story filed so far, so only it
// opens; the others keep plain labels until theirs are ready. Wider screens
// fan them out with a tall slice of each photo; phones stack them as cards
// with a wide strip (FolderStack), cropped to keep each subject in view.
const FOLDERS = [
  { id: "discover", label: "Discover", tall: photoTv, strip: stripTv, focus: "50% 80%" },
  { id: "design", label: "Design", tall: photoFirePit, strip: stripFirePit, focus: "50% 60%" },
  { id: "develop", label: "Develop", tall: photoGreenJuice, strip: stripGreenJuice, focus: "30% 40%" },
  { id: "deliver", label: "Deliver", tall: photoBar, strip: stripBar, focus: "50% 70%" },
];

// The sheet on the front folder: how SD was drawn before she was SD.
function DraftSheet() {
  return (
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
  const { persona } = usePersona();
  const phone = useMediaQuery("(max-width: 600px)");
  const desktop = useMediaQuery("(min-width: 981px)");
  // Someone hiring on a desktop finds Discover already open, so client work
  // is on the page without a click. Someone building, and anyone on a tablet
  // or phone, starts with the folders closed. Switching the reading mode (or
  // crossing the desktop width) resets to that start.
  const startsOpen = persona === "hiring" && desktop;
  const [open, setOpen] = useState(startsOpen);
  const [step, setStep] = useState(0);
  const [start, setStart] = useState(startsOpen);
  if (start !== startsOpen) {
    setStart(startsOpen);
    setOpen(startsOpen);
    setStep(0);
  }
  const section = useRef(null);
  const toggle = () => {
    setOpen((was) => !was);
    setStep(0);
  };
  // the key word goes away once the folder opens, so focus moves to its tab
  const openFromKey = () => {
    toggle();
    requestAnimationFrame(() => section.current?.querySelector(".syw-discover-tab")?.focus());
  };

  // Escape closes the folder and hands focus back to the tab that opened it.
  useEffect(() => {
    if (!open) return undefined;
    const root = section.current;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setStep(0);
      root?.querySelector(phone ? ".folder-stack__tab[aria-expanded]" : ".syw-discover-tab")?.focus();
    };
    root?.addEventListener("keydown", onKey);
    return () => root?.removeEventListener("keydown", onKey);
  }, [open, phone]);

  const sheet = <DiscoverSheet folder={discoverFolder} step={step} onStep={setStep} wide={!phone} />;
  const story = <DiscoverStory folder={discoverFolder} step={step} onStep={setStep} />;

  return (
    <section ref={section} className={`syw${open ? " syw--open" : ""}`} aria-labelledby="syw-title">
      <div className="syw__panel">
        {!open && <p className="syw__eyebrow">Pick a tab</p>}
        <h2 id="syw-title" className="syw__title"><span>show </span><span>your </span><span>work</span></h2>
        {open ? (
          !phone && <div id={STORY_ID}>{story}</div>
        ) : (
          <>
            <ul className="syw__key" aria-label="The four folders">
              {FOLDERS.map(({ id, label }) => (
                <li key={id}>
                  {id === "discover" ? (
                    <button type="button" className="syw__key-open" aria-expanded={false} onClick={openFromKey}>{label}</button>
                  ) : label}
                </li>
              ))}
            </ul>
            <p className="syw__body">
              Meet Stardust, SD for short. She holds the story of how this site was made. Give SD a nudge to learn more about how I used AI for my portfolio or pick a folder to see the calls I made and why.
            </p>
            <PenLink className="syw__link" href={ORIGIN_STORY} target="_blank" rel="noopener noreferrer">
              see my website’s origin story
              <span className="visually-hidden"> (opens in a new tab)</span>
            </PenLink>
            {persona === "building" && (
              <p className="syw__mood">
                I shot the photos on these folders myself and picked one as the mood for each phase. I’d rather show you my eye than a stock image.
              </p>
            )}
          </>
        )}
      </div>

      <div className="syw__stage">
        <div className="syw-cover">
          {open && !phone ? sheet : <DraftSheet />}
          <span className="syw-flap-stitch" aria-hidden="true" />
        </div>
        <button
          type="button"
          className="syw-folder__tab syw-discover-tab"
          aria-expanded={open}
          aria-controls={open ? STORY_ID : undefined}
          onClick={toggle}
        >
          <span>Discover</span>
        </button>
        {/* the key above already names the four folders */}
        {FOLDERS.map(({ id, label, tall }) => (
          <div key={id} className={`syw-folder syw-folder--${id}`} aria-hidden="true">
            <picture className="syw-folder__photo">
              <img src={tall} alt="" loading="lazy" decoding="async" />
            </picture>
            <span className="syw-folder__spine">
              {id === "design" && <span className="syw-folder__mark">show your work</span>}
            </span>
            {id !== "discover" && <span className="syw-folder__tab"><span>{label}</span></span>}
          </div>
        ))}
      </div>

      <FolderStack
        className="syw__stack"
        decorative
        openId={open ? "discover" : null}
        onToggle={toggle}
        folders={FOLDERS.map(({ id, label, strip, focus }) => ({
          id,
          label,
          image: strip,
          focus,
          content: id === "discover" ? <div className="dsc-card">{sheet}{story}</div> : undefined,
        }))}
        lead={<SdNote />}
      />
    </section>
  );
}
