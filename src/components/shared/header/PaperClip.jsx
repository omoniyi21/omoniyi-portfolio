// A paper clip gripping the top edge of the header pill, holding the active
// reading-mode slip down. Above the pill's edge the whole clip shows; below
// it, the inner wire is behind the paper, so only the front loop is drawn.
// The clip-path below cuts the inner wire off at the pill's edge (the clip
// always sits 33% above the edge; see .paper-clip in header.css).
const OUTER = "M5 10 V27 a4 4 0 0 0 8 0 V6 a3.2 3.2 0 0 0 -6.4 0";
const INNER = "M6.6 6 V24 a1.3 1.3 0 0 0 2.6 0 V10";

export default function PaperClip({ side }) {
  const id = `paper-clip-edge-${side}`;
  return (
    <svg className={`paper-clip paper-clip--${side}`} viewBox="0 0 18 36" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id}><rect x="-4" y="-4" width="26" height="15.9" /></clipPath>
      </defs>
      <path className="paper-clip__back" d={INNER} clipPath={`url(#${id})`} />
      <path className="paper-clip__wire" d={OUTER} />
      <path className="paper-clip__shine" d={OUTER} transform="translate(-.4 -.4)" />
    </svg>
  );
}
