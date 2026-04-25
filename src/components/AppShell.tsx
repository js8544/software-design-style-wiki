import { Link, NavLink } from 'react-router-dom';
import { stylesCatalog } from '../data/styles';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/styles', label: 'Style Index' },
  { to: '/about', label: 'Method' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-frame">
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="brand-mark">
            <span className="brand-mark__eyebrow">Software design study</span>
            <strong>Style Atlas</strong>
          </Link>
          <nav className="site-nav" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="site-header__meta">
            <span>{stylesCatalog.length} styles</span>
            <span>Agentation-ready</span>
          </div>
        </div>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <div>
          <strong>Style Atlas</strong>
          <p>A learning-oriented wiki for recurring software interface styles.</p>
        </div>
        <div>
          <p>Built as one maintainable system with shared content models and themed detail pages.</p>
        </div>
      </footer>
    </div>
  );
}
