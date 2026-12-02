import { useLayoutEffect, useRef } from "react";
import StampButton from "../shared/paper/StampButton";
import TagButton from "../shared/paper/TagButton";
import { useSpaceTransition } from "../shared/spaceTransitionContext";
import MotionToggle from "../shared/MotionToggle";
import SoundToggle from "../shared/SoundToggle";

const PERSONAS = {
  hiring: {
    eyebrow: "Senior Product Designer",
    title: ["I find clarity", "inside complex", "systems and design", "from there."],
    description:
      "I design clear, thoughtful experiences for systems where the information is dense, the stakes are high, and getting the next step right matters.",
    ctaLabel: "See the case studies",
    ctaTo: "/work",
    secondaryLabel: "Read the résumé",
    secondaryTo: "/resume",
    ps: "I shape products, homes, ideas, relationships, and communities around one purpose: helping people feel more deeply human.",
  },
  building: {
    eyebrow: "Design partner & creator of LaunchKit UI",
    title: ["Bring me the rough idea.", "I’ll turn it into", "something real."],
    description:
      "Bring me the notes, references, conflicting ideas, weird constraints, and ambitious vision. I’ll help make sense of it and turn it into something designed to ship.",
    ctaLabel: "Start a project",
    ctaTo: "/studio",
    ctaTone: "studio",
    secondaryLabel: "Browse LaunchKit UI",
    secondaryTo: "/uikit",
    secondaryTone: "ui",
    ps: "My greatest talent is world building.",
  },
};

export default function HeroContent({ persona }) {
  const copy = PERSONAS[persona];
  const columnRef = useRef(null);
  const actionsRef = useRef(null);
  const { goTo } = useSpaceTransition();

  // Only the "building" persona's CTAs actually cross into another space
  // (Studio, LaunchKit UI) — everything else (case studies, the résumé
  // file) stays a plain link and this is a no-op.
  const handleSpaceClick = (event, to, tone) => {
    if (!tone || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goTo(to, tone);
  };

  // The case-study card on the other side of the grid should bottom out
  // exactly where the action row ends here — not the whole column (which
  // keeps going below, into the dust-pause control).
  useLayoutEffect(() => {
    const column = columnRef.current;
    const actions = actionsRef.current;
    const grid = column?.closest(".desk-surface__grid");
    // The paper card (not the padded text column inside it) is the actual
    // grid item — it shares the work column's grid-row start (align-items:
    // start). Measuring from the paper's own top, rather than from the text
    // column padded inside it, is what keeps the work card's bottom edge
    // landing exactly on the action row's bottom.
    const paper = column?.closest(".desk-surface__paper") || column;
    if (!column || !actions || !grid || !paper) return;
    const measure = () => {
      const top = paper.getBoundingClientRect().top;
      const bottom = actions.getBoundingClientRect().bottom;
      grid.style.setProperty("--work-card-h", `${bottom - top}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(paper);
    observer.observe(actions);
    return () => observer.disconnect();
  }, [persona]);

  return (
    <div className="hero__content desk-surface__text" ref={columnRef}>
      <p className="desk-letterhead">From the desk of Omoniyi</p>

      <p className="hero__eyebrow">
        <span>{copy.eyebrow}</span>
        <span className="hero__eyebrow-star" aria-hidden="true">✦</span>
      </p>

      <h1 className="hero__title">
        {copy.title.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>

      <p className="hero__description">{copy.description}</p>

      <div className="desk-surface__actions" ref={actionsRef}>
        <StampButton to={copy.ctaTo} onClick={(event) => handleSpaceClick(event, copy.ctaTo, copy.ctaTone)}>
          {copy.ctaLabel}
        </StampButton>
        <TagButton to={copy.secondaryTo} onClick={(event) => handleSpaceClick(event, copy.secondaryTo, copy.secondaryTone)}>
          {copy.secondaryLabel}
        </TagButton>
      </div>

      <p className="desk-ps">
        <span className="desk-ps__mark">P.S.</span> {copy.ps}
        <span className="desk-ps__sign">Omoniyi</span>
      </p>

      <div className="desk-surface__motion-controls">
        <MotionToggle className="desk-surface__motion-toggle" />
        <SoundToggle className="desk-surface__motion-toggle" />
      </div>
    </div>
  );
}
