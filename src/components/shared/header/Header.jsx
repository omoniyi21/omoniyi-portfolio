import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";

import Navigation from "./Navigation";
import ReadingToggle from "./ReadingToggle";
import { SpaceLink } from "../SpaceTransition";
import { usePersona } from "../../../lib/personaContext";
import PaperTape from "./PaperTape";
import WaxSeal from "./WaxSeal";
import useTooltip from "../../../lib/useTooltip";
import useMediaQuery from "../../../lib/useMediaQuery";
import wordmark from "../../../assets/branding/marks/omoniyi..svg";
import monogram from "../../../assets/branding/marks/alimi.svg";

// The header is one strip of paper taped to the page: the wordmark, the
// homepage's reading-mode toggle, and the menu, sealed with wax.
// It lies flat until hovered (then it lifts and the tape curls back).
// Once you scroll down a screen, it slims, keeping a smaller wordmark, and
// the page's graph paper fades out (see body::before in globals.css). On wide
// screens it also moves to the top-right corner on glass, and the menu
// unrolls left out of the seal in one row. Tablets in portrait and phones
// keep the pill centered with the vertical menu.
//
// Only the homepage and case studies get that travelling pill (`sticky`).
// Every other page has a masthead: the same strip of paper, set at the top
// of the page, that scrolls away with it and never slims. On wide screens
// the masthead is long, with the menu always laid out in one row and no
// seal to open it; tablets and phones keep the seal and the vertical menu.
//
// In the corner the reading toggle gives its place to two shortcuts, picked
// by who is reading: the work and the résumé for someone hiring, the visual
// work, Studio and LaunchKit for someone building. The hero has one button,
// so these are how the résumé and LaunchKit stay one click away. They step aside while the full menu
// is unrolled, since the row already lists them.
const SHORTCUTS = {
  hiring: [["/work", "Work"], ["/resume", "Résumé"]],
  building: [["/visual", "Visual"], ["/studio", "Studio", "studio"], ["/uikit", "LaunchKit", "ui"]],
};
const SLIM_AFTER = 0.6; // fraction of the window height
const CORNER_QUERY = "(min-width: 981px)"; // matches the tablet breakpoint in header.css

export default function Header({ sticky = true }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [radius, setRadius] = useState(29);
  const menuId = useId();
  const headerRef = useRef(null);
  const triggerRef = useRef(null);
  const tip = useTooltip();
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const { persona } = usePersona();
  const wide = useMediaQuery(CORNER_QUERY);
  const slim = scrolled && sticky;
  const corner = slim && wide;
  const row = !sticky && wide;

  // The menu changes shape when the pill moves (vertical panel vs one row),
  // so close it instead of morphing an open menu mid-scroll.
  const shape = row ? "row" : corner ? "corner" : "panel";
  const [menuShape, setMenuShape] = useState(shape);
  if (menuShape !== shape) {
    setMenuShape(shape);
    setOpen(false);
  }

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Slim down after the first part of the page. setScrolled only re-renders
  // when the answer actually changes, so scrolling stays cheap.
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > window.innerHeight * SLIM_AFTER);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  // Tell the page the header has slimmed, so the graph paper can fade out
  // (globals.css).
  useEffect(() => {
    document.documentElement.dataset.header = slim ? "slim" : "resting";
  }, [slim]);

  // The tape's paper impression follows the pill's rounded end, so it
  // needs the pill's real height (it changes with the screen size).
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const measure = () => setRadius(header.clientHeight / 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      className={`paper-pill${slim ? " is-slim" : ""}${corner ? " is-corner" : ""}${open ? " is-open" : ""}${onHome && !corner ? " has-toggle" : ""}${sticky ? "" : " is-masthead"}${row ? " is-row" : ""}`}
    >
      <span className="paper-pill__grain" aria-hidden="true" />
      {!slim && <PaperTape radius={radius} />}

      <Link className="paper-pill__brand" to="/" aria-label="Omoniyi Alimi, portfolio home">
        <img className="paper-pill__wordmark" src={wordmark} width="139" height="36" alt="" />
        <img className="paper-pill__monogram" src={monogram} width="49" height="36" alt="" />
      </Link>

      {onHome && !corner && <ReadingToggle />}

      {corner && !open && (
        <nav className="paper-pill__shortcuts" aria-label="Shortcuts">
          {(SHORTCUTS[persona] ?? SHORTCUTS.hiring).map(([to, label, tone]) => (
            tone
              ? <SpaceLink key={to} to={to} tone={tone}>{label}</SpaceLink>
              : <Link key={to} to={to}>{label}</Link>
          ))}
        </nav>
      )}

      {!row && <button
        ref={triggerRef}
        className="paper-pill__menu"
        type="button"
        onClick={() => {
          tip.hide();
          setOpen((isOpen) => !isOpen);
        }}
        // The seal has no visible label, so a tooltip names it: on hover
        // (not on touch, where it would stick) and on keyboard focus.
        onPointerEnter={(event) => { if (event.pointerType !== "touch") tip.show(); }}
        onPointerLeave={tip.hide}
        onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) tip.show(); }}
        onBlur={tip.hide}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      >
        <WaxSeal open={open} />
        {/* Hidden from screen readers: the aria-label already names the button.
            "Close" only shows in the corner, where the menu is a row inside the
            pill; under the vertical panel it would cover the first link. */}
        <span className={`paper-pill__tip${tip.visible && (!open || corner) ? " is-visible" : ""}`} aria-hidden="true">
          {open ? "Close" : "Menu"}
        </span>
      </button>}

      <Navigation id={menuId} open={open || row} onNavigate={() => setOpen(false)} />
    </header>
  );
}
