import { useEffect, useRef, useState } from "react";
import useMotionReduced from "../../lib/useMotionReduced";
import { organizations } from "../../data/organizations";
import connector from "./connector.svg";
import ring from "./logo-ring.svg";
import Recommendation from "./Recommendation";

// Four sets fill the widest screens; the row slides by exactly one set and
// starts over, so the loop has no seam.
const COPIES = 4;
// The set that screen readers and the keyboard use. The second one can always
// be brought into view by sliding left; the others are only there to look at.
const MAIN = 1;
const CARD_GAP = 20;
const CLOSE_DELAY = 180;

function Mark({ org }) {
  return (
    <span className="vouched-mark">
      <img className="vouched-mark__ring" src={ring} alt="" />
      <img
        className="vouched-mark__logo"
        src={org.logo}
        alt=""
        style={{ "--logo-w": `${org.size[0] / 16}rem`, "--logo-h": `${org.size[1] / 16}rem` }}
        decoding="async"
      />
    </span>
  );
}

// Company marks on a slow loop. Aretum and the Library of Congress open the
// recommendation written there: point at one, tap it, or press Enter on it.
// The row rests while it is pointed at or focused, and a tap on it stops or
// starts it. Reduce motion, in the footer, turns the movement off for good.
export default function LogoRow({ interactive = true }) {
  const reduced = useMotionReduced();
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(null); // the organization whose card is out
  const [shown, setShown] = useState(null); // stays filled in while the card fades
  const [side, setSide] = useState("right");
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const cardRef = useRef(null);
  const openerRef = useRef(null);
  const closeTimer = useRef(0);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // A tap anywhere else puts the card away.
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!cardRef.current?.contains(event.target) && !openerRef.current?.contains(event.target)) setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const keepOpen = () => clearTimeout(closeTimer.current);
  const close = () => {
    keepOpen();
    setOpen(null);
  };
  const closeSoon = () => {
    keepOpen();
    // someone reading with the keyboard keeps the card, wherever the mouse is
    if (cardRef.current?.contains(document.activeElement)) return;
    closeTimer.current = setTimeout(() => setOpen(null), CLOSE_DELAY);
  };

  // The card comes out beside its logo, on whichever side has room.
  const openFor = (org, tile) => {
    keepOpen();
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;
    const bounds = stage.getBoundingClientRect();
    const mark = tile.getBoundingClientRect();
    const width = card.offsetWidth;
    const right = mark.right - bounds.left + CARD_GAP;
    const fitsRight = right + width <= bounds.width - CARD_GAP;
    const left = fitsRight ? right : mark.left - bounds.left - CARD_GAP - width;
    // no room on either side: it drops below, so the logo stays in view
    card.style.top = fitsRight || left >= CARD_GAP ? "" : `${mark.bottom - bounds.top + 8}px`;
    card.style.left = `${Math.max(CARD_GAP, Math.min(left, bounds.width - width - CARD_GAP))}px`;
    openerRef.current = tile;
    setSide(fitsRight ? "right" : "left");
    setShown(org);
    setOpen(org);
  };

  // Tabbing to a logo that has drifted off screen slides the row to it.
  const bringIntoView = (event) => {
    const tile = event.currentTarget;
    if (reduced || !tile.matches(":focus-visible")) return;
    const track = trackRef.current;
    const drift = track.getAnimations()[0];
    const set = track.offsetWidth / COPIES;
    const from = tile.getBoundingClientRect().left - track.getBoundingClientRect().left;
    const slide = Math.max(0, Math.min(from - stageRef.current.offsetWidth * .3, set - 1));
    // next frame: the row has paused by then, so it stays where it is put
    if (drift) requestAnimationFrame(() => { drift.currentTime = (slide / set) * drift.effect.getTiming().duration; });
  };

  // Fingers can't hover, so a tap on the row itself is their pause.
  const onRowClick = (event) => {
    if (event.nativeEvent.pointerType === "mouse" || event.target.closest(".vouched-row__tile--opens")) return;
    if (open) return; // that tap was putting the card away
    setPaused((value) => !value);
  };

  const onTileClick = (org) => (event) => {
    if (open?.id === org.id && event.detail !== 0) return;
    openFor(org, event.currentTarget);
    // Opened with the keyboard: move into the card so its link is next.
    if (event.detail === 0) requestAnimationFrame(() => cardRef.current?.focus({ preventScroll: true }));
  };

  const onKeyDown = (event) => {
    if (event.key !== "Escape" || !open) return;
    const opener = openerRef.current;
    const inside = cardRef.current?.contains(document.activeElement);
    close();
    if (inside) opener?.focus({ preventScroll: true });
  };

  const renderSet = (copy) => {
    const extra = !reduced && copy !== MAIN;
    return (
      <ul className="vouched-row__set" key={copy} aria-hidden={extra || undefined}>
        {organizations.map((org) => (
          <li key={org.id} className={`vouched-row__item${org.linked ? " is-linked" : ""}`}>
            {org.rec && interactive ? (
              <button
                type="button"
                className="vouched-row__tile vouched-row__tile--opens"
                tabIndex={extra ? -1 : undefined}
                aria-label={`${org.name}: read ${org.rec.name}’s recommendation`}
                aria-expanded={open?.id === org.id}
                onPointerEnter={(event) => event.pointerType === "mouse" && openFor(org, event.currentTarget)}
                onPointerLeave={(event) => event.pointerType === "mouse" && closeSoon()}
                onFocus={bringIntoView}
                onClick={onTileClick(org)}
              >
                <Mark org={org} />
              </button>
            ) : (
              <span className="vouched-row__tile" role="img" aria-label={org.name}><Mark org={org} /></span>
            )}
            {org.linked && <img className="vouched-row__connector" src={connector} alt="" />}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div
      ref={stageRef}
      className={`vouched-row${reduced ? " vouched-row--still" : ""}${paused || open ? " is-paused" : ""}`}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="vouched-row__window" onClick={reduced ? undefined : onRowClick}>
        <div className="vouched-row__track" ref={trackRef} style={{ "--copies": COPIES }}>
          {Array.from({ length: reduced ? 1 : COPIES }, (_, copy) => renderSet(copy))}
        </div>
      </div>

      {interactive && (
        <div
          ref={cardRef}
          className={`vouched-card vouched-row__card${open ? " is-open" : ""}`}
          data-side={side}
          role="group"
          aria-label={shown ? `Recommendation from ${shown.rec.name}` : undefined}
          aria-hidden={!open || undefined}
          tabIndex={-1}
          onPointerEnter={keepOpen}
          onPointerLeave={(event) => event.pointerType === "mouse" && closeSoon()}
        >
          {shown && <Recommendation rec={shown.rec} />}
        </div>
      )}

    </div>
  );
}
