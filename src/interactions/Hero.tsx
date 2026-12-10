import { useState } from "react";
import { navigationLinks } from "../navigation";

const [contactsLabel, contactsId] = navigationLinks[navigationLinks.length - 1];

export function Navigation() {
  const [expanded, setExpanded] = useState(false);
  return (
    <nav className="main-navigation" aria-label="Основная навигация" onKeyDown={event => {
      if (event.key === "Escape") setExpanded(false);
    }}>
      <button className="mobile-menu" type="button" aria-expanded={expanded} aria-controls="page-links"
        onClick={() => setExpanded(value => !value)}>{expanded ? "Закрыть" : "Меню"}</button>
      <div id="page-links" className="page-links" data-expanded={expanded}>
        <div className="section-links">
          {navigationLinks.slice(0, -1).map(([label, id], index) => (
            <span key={id}>
              {index > 0 && <span className="navigation-divider" aria-hidden="true"> / </span>}
              <a href={`#${id}`} onClick={() => setExpanded(false)}>{label}</a>
            </span>
          ))}
        </div>
        <a href={`#${contactsId}`} onClick={() => setExpanded(false)}>{contactsLabel}</a>
      </div>
    </nav>
  );
}
