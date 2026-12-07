import { Icon } from "../icons/Icon";
import PaperAction from "./PaperAction";
import "./paper-actions.css";

// A typed, underlined link. The shared style keeps secondary actions
// consistent; Caveat belongs to notes, not navigation.
// Arrows follow one rule across the site: right for pages here, up-right
// for other sites, left (before the words) for going back.
export default function PenLink({ back = false, icon, className = "", children, ...props }) {
  const name = icon || (back ? "arrow-left" : /^https?:/.test(props.href || "") ? "arrow-up-right" : "arrow-right");
  const arrow = <Icon name={name} size={18} strokeWidth={1.25} className="pen-link__icon" />;
  return (
    <PaperAction className={`pen-link${back ? " pen-link--back" : ""} ${className}`.trim()} {...props}>
      {back && arrow}
      <span className="pen-link__text">
        {children}
      </span>
      {!back && arrow}
    </PaperAction>
  );
}
