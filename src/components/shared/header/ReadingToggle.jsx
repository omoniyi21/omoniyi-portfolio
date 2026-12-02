import PaperClip from "./PaperClip";
import { usePersona } from "../../../lib/personaContext";
import { playSnap } from "../../../lib/sound";

// "reading this as:" — the homepage's reading mode, in the header pill.
// The active mode is a white slip of paper held by the paper clip: on the
// left end for "someone hiring", the right end for "someone building".
const MODES = [
  { key: "hiring", full: "someone hiring", short: "hiring", side: "left" },
  { key: "building", full: "someone building", short: "building", side: "right" },
];

export default function ReadingToggle() {
  const { persona, setPersona } = usePersona();

  const choose = (key) => {
    if (key === persona) return;
    playSnap();
    setPersona(key);
  };

  return (
    <div className="reading-toggle" role="group" aria-label="Read this page as">
      <span className="reading-toggle__label" aria-hidden="true">reading this as</span>
      {MODES.map((mode) => {
        const active = persona === mode.key;
        return (
          <span className="reading-toggle__option" key={mode.key}>
            <button
              type="button"
              className={`reading-toggle__slip${active ? " is-active" : ""}`}
              aria-pressed={active}
              onClick={() => choose(mode.key)}
            >
              <span className="reading-toggle__full">{mode.full}</span>
              <span className="reading-toggle__short">{mode.short}</span>
            </button>
            {active && <PaperClip side={mode.side} />}
          </span>
        );
      })}
    </div>
  );
}
