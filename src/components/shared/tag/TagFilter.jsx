import { Icon } from "../icons/Icon";
import "./tag.css";

// Tags that act as a filter. Pressing the active one lets it go again.
export default function TagFilter({ label, tags, active, onChange, summary, iconFor }) {
  return (
    <div className="tag-filter">
      <div className="tag-list" role="group" aria-label={label}>
        {tags.map(tag => {
          const icon = iconFor?.(tag);
          return (
            <button key={tag} type="button" className="tag" aria-pressed={active === tag} onClick={() => onChange(active === tag ? null : tag)}>
              {icon && <Icon name={icon} size={18} />}{tag}
            </button>
          );
        })}
      </div>
      <p className="visually-hidden" role="status">{summary}</p>
    </div>
  );
}
