import { Icon } from "../shared/icons/Icon";
import "./folder-stack.css";

// The folders stacked as cards, each tab resting on the photo of the folder
// above it. Phones see it on the homepage; it also works at any width on its
// own, for a case study's full story. `lead` is an optional card that sits
// above the folders (the homepage puts SD's draft note there).
// A folder with `content` has something filed in it: its tab is a button
// that opens it (`openId`, `onToggle`), and while open its card shows the
// content instead of the photo and the other folders close down to flat
// bars with their label and an arrow. Folders without content keep plain
// labels. When the labels (and the lead) are already on the page nearby,
// pass `decorative` to hide those plain parts from screen readers.
export default function FolderStack({ folders, lead, decorative = false, openId = null, onToggle, className = "" }) {
  const open = folders.some((folder) => folder.id === openId && folder.content);
  const hidden = decorative ? { "aria-hidden": true } : {};
  return (
    <div className={`folder-stack${open ? " folder-stack--open" : ""} ${className}`.trim()}>
      {lead && !open && <div {...hidden}>{lead}</div>}
      <ul className="folder-stack__list" aria-label="Folders">
        {folders.map(({ id, label, image, alt = "", focus, content }, index) => {
          const isOpen = open && id === openId;
          const panelId = `folder-stack-${id}`;
          return (
            <li
              key={id}
              className={`folder-stack__folder folder-stack__folder--${id}${isOpen ? " is-open" : ""}`}
              style={{ "--step": index }}
              {...(content ? {} : hidden)}
            >
              {open && !isOpen ? (
                <span className="folder-stack__bar">
                  {label}
                  <Icon name="arrow-down" size={18} strokeWidth={1.25} />
                </span>
              ) : content ? (
                <button type="button" className="folder-stack__tab" aria-expanded={isOpen} aria-controls={isOpen ? panelId : undefined} onClick={() => onToggle?.(id)}>
                  {label}
                </button>
              ) : (
                <span className="folder-stack__tab">{label}</span>
              )}
              {(isOpen || !open) && (
                <div className="folder-stack__card" id={isOpen ? panelId : undefined}>
                  {isOpen ? content : <img src={image} alt={alt} loading="lazy" decoding="async" style={focus ? { objectPosition: focus } : undefined} />}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
