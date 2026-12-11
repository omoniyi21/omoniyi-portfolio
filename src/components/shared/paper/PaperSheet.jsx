import tape from "./tape.webp";
import clip from "./paperclip.svg";
import "./paper-sheet.css";

// A sheet of tinted, slightly crumpled paper with burned edges. Used for
// Observations posts, the newsletter slip and What's on my mind.
//   tone: lavender, pink, butter, peach or sky
//   pins: what holds it down, e.g. [["clip", "left"], ["tape", "center"]]
export default function PaperSheet({ as: Tag = "div", tone = "butter", pins = [], className = "", children, ...props }) {
  return (
    <Tag className={`sheet sheet--${tone} ${className}`.trim()} {...props}>
      {children}
      {pins.map(([kind, place]) => (
        <img key={kind + place} className={`sheet__pin sheet__pin--${kind} is-${place}`} src={kind === "tape" ? tape : clip} alt="" />
      ))}
    </Tag>
  );
}
