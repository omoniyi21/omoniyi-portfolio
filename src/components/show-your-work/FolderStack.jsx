import "./folder-stack.css";

// The four folders stacked as cards, each tab resting on the photo of the
// folder above it. Phones see it on the homepage; it also works at any width
// on its own, for a case study's full story. `lead` is an optional card that
// sits above the folders (the homepage puts SD's draft note there).
// Folders don't open yet, so the tabs are plain labels. When the same labels
// are already listed nearby, pass `decorative` to hide the stack from screen
// readers.
export default function FolderStack({ folders, lead, decorative = false, className = "" }) {
  return (
    <div className={`folder-stack ${className}`.trim()} {...(decorative ? { "aria-hidden": true } : {})}>
      {lead}
      <ul className="folder-stack__list" {...(decorative ? {} : { "aria-label": "Folders" })}>
        {folders.map(({ id, label, image, alt = "" }, index) => (
          <li key={id} className={`folder-stack__folder folder-stack__folder--${id}`} style={{ "--step": index }}>
            <span className="folder-stack__tab">{label}</span>
            <span className="folder-stack__card">
              <img src={image} alt={alt} loading="lazy" decoding="async" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
