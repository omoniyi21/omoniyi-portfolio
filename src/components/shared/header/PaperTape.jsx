// The strip of tape pinning the header pill to the page (top-left end).
//
// It is see-through, with torn ends. Where it crosses the pill's edge it
// carries the paper's impression: a soft dark line just outside the pill's
// real outline and a light line just inside it (the round end, then the
// straight top). On hover the right end curls back: the folded part is
// solid and shows no impression, because that is the sticky side.
//
// `radius` is the pill's inner corner radius in px. The tape sits at
// left -12px, top -2px, turned -9deg around its left middle, so the group
// transform below maps the pill's own coordinates onto the tape.

const BASE = "M3 0 H37 V19 H2 L4 16.5 L1.2 13.6 L3.4 10.8 L.4 7.6 L3 4.6 L1 2 Z";
const FLAP = "M0 0 H21.6 L23.8 2.6 L21 5.8 L23.6 9 L20.8 12.4 L23.4 15.8 L21.8 19 H0 Z";
const TO_TAPE = "translate(0 9.5) rotate(9) translate(12 -7.5)";

function outline(radius, offset) {
  const r = radius + offset;
  return `M${radius} ${radius + r} A${r} ${r} 0 0 1 ${radius} ${radius - r} H${radius + 220}`;
}

function Impression({ radius, shift = 0 }) {
  return (
    <g transform={`${shift ? `translate(${shift} 0) ` : ""}${TO_TAPE}`}>
      <path className="paper-tape__ridge" d={outline(radius, 1.3)} />
      <path className="paper-tape__press" d={outline(radius, -0.7)} />
    </g>
  );
}

export default function PaperTape({ radius = 29 }) {
  return (
    <span className="paper-tape" aria-hidden="true">
      <svg className="paper-tape__base" width="37" height="19" viewBox="0 0 37 19">
        <defs>
          <linearGradient id="paper-tape-bend" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" style={{ stopColor: "var(--color-peach-200)" }} stopOpacity=".62" />
            <stop offset=".26" style={{ stopColor: "var(--color-peach-200)" }} stopOpacity=".66" />
            <stop offset=".34" style={{ stopColor: "var(--color-peach-400)" }} stopOpacity=".9" />
            <stop offset=".44" style={{ stopColor: "var(--color-peach-300)" }} stopOpacity=".78" />
            <stop offset="1" style={{ stopColor: "var(--color-peach-300)" }} stopOpacity=".74" />
          </linearGradient>
          <linearGradient id="paper-tape-gloss" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".38" />
            <stop offset=".45" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <clipPath id="paper-tape-base-shape"><path d={BASE} /></clipPath>
          <clipPath id="paper-tape-flap-shape"><path d={FLAP} /></clipPath>
        </defs>
        <path d={BASE} fill="url(#paper-tape-bend)" />
        <path d={BASE} fill="url(#paper-tape-gloss)" />
        <g clipPath="url(#paper-tape-base-shape)"><Impression radius={radius} /></g>
      </svg>
      <span className="paper-tape__curl" />
      <span className="paper-tape__flap">
        <svg width="24" height="19" viewBox="0 0 24 19">
          <path className="paper-tape__flap-fill" d={FLAP} />
          <path d={FLAP} fill="url(#paper-tape-gloss)" />
          <g className="paper-tape__flap-impression" clipPath="url(#paper-tape-flap-shape)"><Impression radius={radius} shift={-36} /></g>
        </svg>
      </span>
    </span>
  );
}
