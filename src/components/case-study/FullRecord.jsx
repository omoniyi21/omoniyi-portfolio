import { Icon } from "../shared/icons/Icon";
import { useRef, useState, useSyncExternalStore } from "react";

const PHONE = "(max-width: 600px)";
const subscribe = onChange => {
  const query = window.matchMedia(PHONE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const isPhone = () => window.matchMedia(PHONE).matches;

const tabId = phase => `record-tab-${phase.toLowerCase()}`;
const panelId = phase => `record-panel-${phase.toLowerCase()}`;

function Sheet({ note, points }) {
  return (
    <>
      {note ? <p className="casefile-record__note">{note}</p> : null}
      <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
    </>
  );
}

// Everything done on the project, filed by phase. Wider screens show one
// sheet at a time behind folder tabs, and "Open all" lays every sheet out in
// order. Phones stack the phases with only the first one open.
export default function FullRecord({ record }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState([0]);
  // The build-time copy (src/entry-server.jsx) lays every phase out in full.
  const [openAll, setOpenAll] = useState(typeof window === "undefined");
  const phone = useSyncExternalStore(subscribe, isPhone, () => false);
  const tabs = useRef([]);
  const everyOpen = phone ? open.length === record.length : openAll;
  const toggleAll = () => {
    setOpen(everyOpen ? [0] : record.map((_, index) => index));
    setOpenAll(!everyOpen);
  };
  const toggle = index => setOpen(now => (now.includes(index) ? now.filter(i => i !== index) : [...now, index]));

  const onKeyDown = event => {
    const last = record.length - 1;
    const target = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActive(target);
    tabs.current[target]?.focus();
  };

  return (
    <section className="casefile__section casefile-record" id="full-record" aria-labelledby="full-record-heading">
      <header className="casefile-record__header">
        <div>
          <h2 id="full-record-heading">The full record</h2>
          <p>Everything I did on this project, filed by phase.</p>
        </div>
        <button type="button" className="casefile-record__toggle" onClick={toggleAll}>
          {everyOpen ? "Show one at a time" : "Open all"}
        </button>
      </header>

      {phone ? (
        record.map(({ phase, tone, ...sheet }, index) => (
          <article className={`casefile-record__file casefile-record__file--${tone}`} key={phase}>
            <h3 className="casefile-record__heading">
              <button type="button" className="casefile-record__tab" aria-expanded={open.includes(index)} aria-controls={panelId(phase)} onClick={() => toggle(index)}>
                {phase}<Icon name="arrow-down" size={18} />
              </button>
            </h3>
            <div className="casefile-record__sheet" id={panelId(phase)} hidden={!open.includes(index)}><Sheet {...sheet} /></div>
          </article>
        ))
      ) : openAll ? (
        record.map(({ phase, tone, ...sheet }) => (
          <article className={`casefile-record__file casefile-record__file--${tone}`} key={phase}>
            <h3 className="casefile-record__tab">{phase}</h3>
            <div className="casefile-record__sheet"><Sheet {...sheet} /></div>
          </article>
        ))
      ) : (
        <div className={`casefile-record__file casefile-record__file--${record[active].tone}`}>
          <div className="casefile-record__tabs" role="tablist" aria-label="Project phases">
            {record.map(({ phase, tone }, index) => (
              <button
                key={phase}
                ref={node => { tabs.current[index] = node; }}
                type="button"
                role="tab"
                id={tabId(phase)}
                className={`casefile-record__tab casefile-record__file--${tone}`}
                aria-selected={index === active}
                aria-controls={panelId(phase)}
                tabIndex={index === active ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={onKeyDown}
              >
                {phase}
              </button>
            ))}
          </div>
          {record.map(({ phase, note, points }, index) => (
            <div
              key={phase}
              className="casefile-record__sheet"
              role="tabpanel"
              id={panelId(phase)}
              aria-labelledby={tabId(phase)}
              tabIndex={0}
              hidden={index !== active}
            >
              <Sheet note={note} points={points} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
