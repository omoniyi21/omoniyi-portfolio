import { contrast } from "../../lib/contrast";

// A color you can press to copy. The label on the color switches between
// dark and light so it always reads.
export default function Swatch({ hex, label, title, detail, note, copied, onCopy }) {
  const ink = contrast(hex, "#171717") >= contrast(hex, "#FFFFFF") ? "#171717" : "#FFFFFF";
  return (
    <button type="button" className="swatch" onClick={() => onCopy(hex)} aria-label={`Copy ${title}, ${hex}`}>
      <span className="swatch__color" style={{ background: hex, color: ink }}>
        <span className="swatch__step" aria-hidden="true">{copied ? "copied" : label}</span>
      </span>
      <span className="swatch__words">
        <span className="swatch__title">{title}</span>
        <span className="swatch__hex">{hex}</span>
        {detail && <span className="swatch__detail">{detail}</span>}
        {note && <span className="swatch__detail">{note}</span>}
      </span>
    </button>
  );
}
