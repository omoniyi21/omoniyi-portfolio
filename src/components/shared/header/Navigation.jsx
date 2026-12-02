import { Link, NavLink } from "react-router-dom";
import { SpaceLink } from "../SpaceTransition";
import { Icon } from "../icons/Icon";
import { PERSONAL_ORIGIN, isStudioHost } from "../../../lib/siteHost";

// The portfolio menu. One list, two layouts (see header.css):
// a vertical panel under the pill, or, once the pill has moved to the
// top-right corner, one row that unrolls left out of the wax seal.
// Home isn't listed: the wordmark and monogram already link home.
const PAGES = [
  ["/work", "Work"],
  ["/visual", "Visual"],
  ["/resume", "Résumé"],
  ["/about", "About"],
  ["/observations", "Observations"],
];

export default function Navigation({ id, open, onNavigate }) {
  const onStudioDomain = isStudioHost();

  return (
    <nav
      id={id}
      aria-label="Primary navigation"
      aria-hidden={!open}
      inert={!open}
      className="site-menu"
    >
      <div className="site-menu__inner">
        <ul className="site-menu__pages">
          {PAGES.map(([to, label]) => (
            <li key={to}>
              <NavLink to={to} onClick={onNavigate}>{label}</NavLink>
            </li>
          ))}
          <li>
            <Link to={{ pathname: "/", hash: "#contact" }} onClick={onNavigate}>Contact</Link>
          </li>
        </ul>

        {/* The other two spaces, each with its own mark. */}
        <ul className="site-menu__spaces" aria-label="Other spaces">
          <li>
            <SpaceLink to="/studio" tone="studio" onClick={onNavigate}>
              <Icon name="studio" size={16} className="site-menu__icon" />
              Studio
            </SpaceLink>
          </li>
          <li>
            {onStudioDomain ? (
              // On the Studio domain, "/" is Studio, so LaunchKit links to the portfolio's domain.
              <a href={`${PERSONAL_ORIGIN}/uikit`} onClick={onNavigate}>
                <Icon name="uikit" size={16} className="site-menu__icon" />
                LaunchKit
              </a>
            ) : (
              <SpaceLink to="/uikit" tone="ui" onClick={onNavigate}>
                <Icon name="uikit" size={16} className="site-menu__icon" />
                LaunchKit
              </SpaceLink>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}
