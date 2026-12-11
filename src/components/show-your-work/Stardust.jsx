import { useEffect, useRef } from "react";
import stardust from "../../assets/branding/celestial/stardust-asteroid.webp";
import useMotionReduced from "../../lib/useMotionReduced";

// How far a pupil can travel, in the drawing's own units (1200 wide).
const REACH_X = 17;
const REACH_Y = 9;

// SD, with eyes that follow the cursor. Scrolling moves her under a still
// cursor, so her gaze shifts then too; with no cursor (touch) she watches
// the middle of the screen go by. Her pupils are redrawn over the artwork
// and tucked under her lids. With motion reduced she looks straight ahead.
export default function Stardust({ className }) {
  const root = useRef(null);
  const reduced = useMotionReduced();

  useEffect(() => {
    const svg = root.current;
    const systemReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!svg || reduced || systemReduced.matches) return undefined;
    let pointer = null;
    let frame = 0;

    const look = () => {
      frame = 0;
      const box = svg.getBoundingClientRect();
      const target = pointer || { x: box.left + box.width / 2, y: window.innerHeight / 2 };
      const dx = target.x - (box.left + box.width * 0.6);
      const dy = target.y - (box.top + box.height * 0.45);
      const ease = (distance, range) => Math.max(-1, Math.min(1, distance / range));
      svg.style.setProperty("--look-x", `${ease(dx, 320) * REACH_X}px`);
      svg.style.setProperty("--look-y", `${ease(dy, 260) * REACH_Y}px`);
    };
    const queue = () => { frame ||= requestAnimationFrame(look); };
    const onPointer = (event) => {
      if (event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      queue();
    };

    // Only listen while she is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      const toggle = entry.isIntersecting ? "addEventListener" : "removeEventListener";
      window[toggle]("pointermove", onPointer, { passive: true });
      window[toggle]("scroll", queue, { passive: true });
      if (entry.isIntersecting) queue();
    });
    observer.observe(svg);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", queue);
      svg.style.removeProperty("--look-x");
      svg.style.removeProperty("--look-y");
    };
  }, [reduced]);

  return (
    <svg ref={root} className={`stardust-eyes ${className}`} viewBox="0 0 1200 1060" role="img" aria-label="Stardust, a small asteroid with a skeptical face">
      <defs>
        <clipPath id="sd-lid-left"><path d="M440 543C500 528 545 502 590 492C615 487 640 490 690 492V620H440Z" /></clipPath>
        <clipPath id="sd-lid-right"><path d="M765 483C820 455 860 436 900 430C920 427 940 428 975 430V560H765Z" /></clipPath>
      </defs>
      <image href={stardust} width="1200" height="1060" />
      <g clipPath="url(#sd-lid-left)">
        <ellipse className="stardust-eyes__skin" cx="564" cy="518" rx="52" ry="52" />
        <g className="stardust-eyes__pupil"><circle cx="563" cy="519" r="42" /><circle className="stardust-eyes__glint" cx="540" cy="524" r="7" /></g>
      </g>
      <path className="stardust-eyes__lid" d="M490 527C530 513 560 499 590 493C615 489 625 490 640 491" />
      <g clipPath="url(#sd-lid-right)">
        <ellipse className="stardust-eyes__skin" cx="862" cy="455" rx="51" ry="51" />
        <g className="stardust-eyes__pupil"><circle cx="862" cy="456" r="41" /><circle className="stardust-eyes__glint" cx="839" cy="463" r="7" /></g>
      </g>
      <path className="stardust-eyes__lid" d="M806 462C840 446 870 436 900 431C915 429 925 429 938 429" />
    </svg>
  );
}
