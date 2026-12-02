import { X } from "lucide-react";
import alimi from "../../../assets/branding/marks/alimi.svg";

// The menu button's face: a plum wax seal with the alimi mark pressed in.
// It overhangs the right end of the pill, as if it seals the strip shut.
// When the menu is open, the mark becomes a close cross.
export default function WaxSeal({ open }) {
  return (
    <span className="wax-seal" aria-hidden="true">
      <span className="wax-seal__drip" />
      <span className="wax-seal__body" />
      <span className="wax-seal__press" />
      {open
        ? <X className="wax-seal__mark wax-seal__mark--close" strokeWidth={2.2} />
        : <img className="wax-seal__mark" src={alimi} alt="" />}
    </span>
  );
}
