import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { brand, navLinks } from '../../constants/content';
import Logo from '../common/Logo';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-wrap">
      <div className="container">
        <div className="navbar">
          <Link
            to="/"
            className="logo-link"
            aria-label={`${brand.name} — Home`}
            onClick={closeMenu}
          >
            <Logo size="md" variant="light" />
          </Link>

          <nav className="nav-desktop" aria-label="Primary navigation">
            <div className="nav-links">
              {navLinks.map((item) => {
                const target = item.hash ? `/${item.hash}` : item.to;
                const isActive = item.hash
                  ? pathname === '/' && hash === item.hash
                  : pathname === item.to;
                return (
                  <Link
                    key={item.label}
                    to={target}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <Link to="/#contact" className="btn btn--dark btn--sm">
              Book a call
            </Link>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>

        <nav
          id="mobile-menu"
          className={`nav-mobile ${menuOpen ? 'is-open' : ''}`}
          aria-label="Mobile navigation"
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.hash ? `/${item.hash}` : item.to}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/#contact" className="btn btn--dark btn--sm" onClick={closeMenu}>
            Book a call
          </Link>
        </nav>
      </div>
    </header>
  );
}
