import PenLink from "../shared/paper/PenLink";
import { Icon } from "../shared/icons/Icon";
import sdFinal from "./art/sd-final.webp";
import "../shared/button/icon-button.css";
import "./discover.css";

// The Discover folder, open. Its page (DiscoverSheet) holds the artifacts;
// the story beside it (DiscoverStory) holds SD's note, the brief and the
// pins. Wider screens put the page in the folder stage and the story in the
// panel; phones put both in the folder card, one under the other.

// Each artifact is the way into one pin.
const VISUALS = [
  { id: "payment", pin: 1 },
  { id: "legacy", pin: 2 },
  { id: "workspace", pin: 3 },
];

// Accounting payment type, splitting three ways.
function PaymentDiagram() {
  return (
    <svg className="dsc-payment" viewBox="0 0 380 210" aria-hidden="true">
      <defs>
        {[["pink", "#d6618f"], ["blue", "#2a9fc6"], ["lav", "#7a68e0"]].map(([id, color]) => (
          <marker key={id} id={`dsc-arrow-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1 1 9 5 1 9" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          </marker>
        ))}
      </defs>
      <g fill="none" strokeWidth="1.5" strokeLinecap="round">
        <path d="M70 44 C66 6 118 4 120 28 C122 52 140 50 196 50" stroke="#d6618f" markerEnd="url(#dsc-arrow-pink)" />
        <path d="M146 108 H306" stroke="#2a9fc6" markerEnd="url(#dsc-arrow-blue)" />
        <path d="M72 170 C80 200 154 202 150 176 C147 156 124 160 130 172 C134 180 150 178 236 178" stroke="#7a68e0" markerEnd="url(#dsc-arrow-lav)" />
      </g>
      <circle cx="80" cy="108" r="64" fill="#ecebfd" stroke="#7a68e0" strokeWidth="4" />
      <circle cx="232" cy="50" r="33" fill="#fde5ee" stroke="#d6618f" strokeWidth="4" />
      <circle cx="342" cy="108" r="33" fill="#e3f4fb" stroke="#2a9fc6" strokeWidth="4" />
      <circle cx="272" cy="178" r="33" fill="#fbe7da" stroke="#bf7b4f" strokeWidth="4" />
      <g className="dsc-payment__words" textAnchor="middle">
        <text x="80" y="88">Accounting</text>
        <text x="80" y="113">Payment</text>
        <text x="80" y="138">Type</text>
        <text x="232" y="55" className="dsc-payment__small">Currency</text>
        <text x="342" y="104" className="dsc-payment__small">Credit</text>
        <text x="342" y="120" className="dsc-payment__small">Card</text>
        <text x="272" y="183" className="dsc-payment__small">Checks</text>
      </g>
    </svg>
  );
}

// The accounting workspace as a hub that links out to the other portals.
function WorkspaceDiagram() {
  return (
    <span className="dsc-hub" aria-hidden="true">
      <span className="dsc-hub__tag">Concept, not shipped</span>
      <span className="dsc-hub__map">
        <span className="dsc-hub__home">Accounting workspace</span>
        <span className="dsc-hub__portals">
          {["Registration", "Recordation", "Licensing"].map((name) => (
            <span key={name} className="dsc-hub__portal">{name} <Icon name="arrow-up-right" size={12} strokeWidth={1.5} /></span>
          ))}
          <span className="dsc-hub__portal dsc-hub__more">+5 more</span>
        </span>
      </span>
    </span>
  );
}

function Visual({ id, legacy }) {
  if (id === "payment") return <PaymentDiagram />;
  if (id === "workspace") return <WorkspaceDiagram />;
  return (
    <span className="dsc-legacy">
      <img src={legacy.src} alt="" width="2044" height="620" loading="lazy" decoding="async" />
    </span>
  );
}

function Pin({ number }) {
  return <span className="dsc-pin" aria-hidden="true">{number}</span>;
}

// A loop drawn in pen around the pinned artifact. It overshoots where it
// meets itself at the top, and draws itself on when a pin is picked.
function PenRing() {
  return (
    <svg className="dsc-ring" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
      <path
        pathLength="1"
        d="M226 7 C 330 4 397 52 394 106 C 391 160 306 195 196 194 C 84 193 4 156 6 100 C 8 46 92 9 190 11 C 262 12 312 20 352 38"
      />
    </svg>
  );
}

// The Library of Congress mark inside a hand-drawn circle.
function LogoBadge({ src }) {
  return (
    <span className="dsc-logo" aria-hidden="true">
      <svg viewBox="0 0 59 56">
        <path d="M31 3 C 46 3 56 14 56 28 C 56 42 45 53 30 53 C 15 53 3 43 3 28 C 3 14 14 4 28 3 C 33 3 37 4 40 6" />
      </svg>
      <img src={src} alt="" width="388" height="80" />
    </span>
  );
}

// The folder's page. On wider screens (`wide`) every artifact stays on the
// page once a pin is picked, and the pinned one is ringed; on phones only
// the pinned artifact shows. Each artifact is a button into its pin.
export function DiscoverSheet({ folder, step, onStep, wide = false }) {
  const current = folder.steps[step];
  const last = folder.steps.length - 1;
  const intro = (wide && current.sheetIntro) || current.intro;
  const shown = wide && step > 0 ? VISUALS : VISUALS.filter(({ id }) => id === current.visual);
  const captionAfter = (wide && current.captionAfter) || current.visual;
  return (
    <div className="dsc-sheet">
      {wide && folder.logo && <LogoBadge src={folder.logo} />}
      <p className="dsc-sheet__title">{folder.title}</p>
      <p className="dsc-sheet__intro">
        {intro.lead && <strong>{intro.lead} </strong>}
        {intro.text}
      </p>
      {shown.map(({ id, pin }) => {
        const active = step > 0 && id === current.visual;
        const heading = folder.steps[pin].pin.heading;
        return (
          <div key={id} className={`dsc-visual dsc-visual--${id}${active ? " is-active" : ""}`}>
            <button
              type="button"
              className="dsc-visual__hit"
              aria-pressed={active}
              aria-label={`Pin ${pin} of ${last}: ${heading}`}
              onClick={() => onStep(pin)}
            >
              {active && <Pin number={pin} />}
              {active && wide && <PenRing key={step} />}
              <Visual id={id} legacy={folder.legacy} />
            </button>
            {step > 0 && id === captionAfter && current.caption && <p className="dsc-sheet__caption">{current.caption}</p>}
          </div>
        );
      })}
    </div>
  );
}

// SD's note, the client, and the brief or the current pin, with arrows to
// step through the pins.
export function DiscoverStory({ folder, step, onStep }) {
  const current = folder.steps[step];
  const last = folder.steps.length - 1;
  return (
    <div className="dsc-story">
      <div className="dsc-story__sd">
        <img src={sdFinal} alt="" width="240" height="212" />
        <p className="dsc-bubble">
          <span className="dsc-bubble__title">{current.note.title}</span>
          {current.note.text}
        </p>
      </div>

      <div className="dsc-story__head">
        <p className="dsc-story__eyebrow">{folder.eyebrow}</p>
        <h3 className="dsc-story__client">{folder.client}</h3>
      </div>

      {current.sections?.map(({ heading, text }) => (
        <div key={heading} className="dsc-story__section">
          <h4 className="dsc-story__label">{heading}</h4>
          <p className="dsc-story__text">{text}</p>
        </div>
      ))}

      {current.pin && (
        <div className="dsc-story__pin">
          <Pin number={step} />
          <div>
            <h4 className="dsc-story__label">{current.pin.heading}</h4>
            <p className="dsc-story__text">{current.pin.text}</p>
          </div>
        </div>
      )}

      <p className="visually-hidden" aria-live="polite">
        {step === 0 ? "The brief and the work" : `Pin ${step} of ${last}: ${current.pin.heading}`}
      </p>
      <div className="dsc-story__arrows">
        <button type="button" className="icon-button icon-button--prev" aria-label="Previous pin" disabled={step === 0} onClick={() => onStep((s) => Math.max(0, s - 1))}>
          <Icon name="arrow-left" size={18} strokeWidth={1.25} />
        </button>
        <button type="button" className="icon-button icon-button--next" aria-label="Next pin" disabled={step === last} onClick={() => onStep((s) => Math.min(last, s + 1))}>
          <Icon name="arrow-right" size={18} strokeWidth={1.25} />
        </button>
      </div>

      {current.proof && (
        <div className="dsc-story__section">
          <h4 className="dsc-story__label">The proof</h4>
          <p className="dsc-story__text">{current.proof}</p>
        </div>
      )}

      <PenLink className="dsc-story__link" to={folder.link.to}>{folder.link.label}</PenLink>
    </div>
  );
}
