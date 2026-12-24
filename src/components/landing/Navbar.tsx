import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { brand, navLinks, primaryCtaLabel } from '../../constants/content';
import Logo from '../common/Logo';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/14 bg-beige/84 backdrop-blur-[14px]">
      <div className="site-container">
        <div className="flex items-center justify-between gap-5 py-3.5">
          <Link
            to="/"
            className="inline-flex items-center rounded-[10px]"
            aria-label={`${brand.name} — Home`}
            onClick={closeMenu}
          >
            <Logo size="md" variant="light" />
          </Link>

          <nav className="hidden items-center gap-7 min-[721px]:flex" aria-label="Primary navigation">
            <div className="flex items-center gap-6">
              {navLinks.map((item) => {
                const target = item.hash ? `/${item.hash}` : item.to;
                const isActive = item.hash
                  ? pathname === '/' && hash === item.hash
                  : pathname === item.to;
                return (
                  <Link
                    key={item.label}
                    to={target}
                    className={`nav-underline relative py-1 text-[0.92rem] font-medium transition-colors duration-200 hover:text-ink ${
                      isActive ? 'active text-ink' : 'text-ink/72'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <Link to="/contact" className="group inline-flex rounded-full">
              <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-[18px] py-[9px] text-[0.88rem] font-semibold text-sand transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
                {primaryCtaLabel}
              </span>
            </Link>
          </nav>

          <button
            type="button"
            className="grid h-[42px] w-[42px] cursor-pointer place-items-center rounded-[10px] border border-ink/14 bg-sand min-[721px]:hidden"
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
          className={`${
            menuOpen ? 'grid' : 'hidden'
          } gap-3 border-t border-ink/14 pb-5 pt-2 min-[721px]:hidden`}
          aria-label="Mobile navigation"
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.hash ? `/${item.hash}` : item.to}
              className="px-1 py-2 font-medium text-ink"
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="group inline-flex w-full rounded-full"
            onClick={closeMenu}
          >
            <span className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-[18px] py-[9px] text-[0.88rem] font-semibold text-sand transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
              {primaryCtaLabel}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
