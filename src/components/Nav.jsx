import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { content } from '../content.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { initials } from '../utils/dates.js';
import { printCv } from '../utils/printCv.js';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav({ mode, onToggleMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(NAV_ITEMS.map((item) => item.id));
  const modeLabel = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => event.key === 'Escape' && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 900 && setMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const links = (onClick) =>
    NAV_ITEMS.map((item) => (
      <li key={item.id}>
        <a
          href={`#${item.id}`}
          aria-current={active === item.id ? 'true' : undefined}
          onClick={onClick}
        >
          {item.label}
        </a>
      </li>
    ));

  return (
    <header className="nav">
      <div className="container nav__inner">
        <a className="nav__brand" href="#top">
          <span className="nav__mark" aria-hidden="true">
            {initials(content.person.name)}
          </span>
          <span>{content.person.name}</span>
        </a>

        <nav aria-label="Main">
          <ul className="nav__links">{links()}</ul>
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleMode}
            aria-label={modeLabel}
            title={modeLabel}
          >
            {mode === 'dark' ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>
          <button type="button" className="btn btn--primary btn--sm nav__cv" onClick={printCv}>
            <Download size={16} aria-hidden="true" />
            CV (PDF)
          </button>
          <button
            type="button"
            className="icon-btn nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="nav__mobile" hidden={!menuOpen}>
        <ul className="container">{links(() => setMenuOpen(false))}</ul>
      </div>
    </header>
  );
}
