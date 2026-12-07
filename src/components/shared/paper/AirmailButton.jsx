import { useEffect, useState } from "react";
import { Icon } from "../icons/Icon";
import PaperAction from "./PaperAction";
import "./airmail.css";

// Decorative feedback never delays navigation or claims a form was delivered.
export default function AirmailButton({ className = "", block = false, children, onClick, ...props }) {
  const [postmarked, setPostmarked] = useState(false);
  useEffect(() => {
    if (!postmarked) return;
    const timer = setTimeout(() => setPostmarked(false), 1600);
    return () => clearTimeout(timer);
  }, [postmarked]);

  function handleClick(event) {
    onClick?.(event);
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      setPostmarked(true);
    }
  }

  return (
    <PaperAction
      className={`airmail${block ? " airmail--block" : ""}${postmarked ? " is-postmarked" : ""} ${className}`.trim()}
      onClick={handleClick}
      {...props}
    >
      <span className="airmail__paper">
        <span className="airmail__label">
          <span className="airmail__badge" aria-hidden="true">
            <span className="airmail__tag">BY<br />OTA</span>
            <Icon name="arrow-right" size={20} strokeWidth={1.25} className="airmail__arrow" />
          </span>
          <span className="airmail__text">{children}</span>
        </span>
        <span className="airmail__postmark" aria-hidden="true">OMONIYI<br />PHX · AZ</span>
      </span>
    </PaperAction>
  );
}
