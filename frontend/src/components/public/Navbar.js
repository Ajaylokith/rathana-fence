import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../styles/public.css';

const NAV_LINKS = [
  { label: 'Home', path: '/home' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'Login', path: '/login', isLogin: true },
];

function FenceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-6 9 6v11H3V9z" />
      <path d="M9 22V12h6v10" />
      <path d="M3 9h18" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const isHome = location.pathname === '/home';
  const navClass = scrolled || !isHome ? 'rf-nav rf-nav--solid' : 'rf-nav rf-nav--transparent';

  return (
    <>
      <a href="#main-content" className="public-skip-link">Skip to main content</a>

      <nav id="main-navbar" className={navClass} aria-label="Main navigation">
        <div className="rf-nav__inner">
          <Link to="/home" className="rf-nav__logo" aria-label="Rathna Fence — Home">
            <div className="rf-nav__logo-icon">
              <FenceIcon />
            </div>
            <div>
              <div className="rf-nav__logo-text">Rathna Fence</div>
              <div className="rf-nav__logo-tagline">Premium Fencing</div>
            </div>
          </Link>

          <div className="rf-nav__links">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.path;
              const className = [
                'rf-nav__link',
                active && !link.isLogin ? 'rf-nav__link--active' : '',
                link.isLogin ? 'rf-nav__link--cta' : '',
              ].filter(Boolean).join(' ');

              return (
                <Link key={link.path} to={link.path} className={className}>
                  {link.label}
                </Link>
              );
            })}
          </div>

          <button
            id="nav-hamburger"
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className={`rf-nav__hamburger${menuOpen ? ' rf-nav__hamburger--open' : ''}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="rf-nav__mobile-menu" role="dialog" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`rf-nav__mobile-link${active ? ' rf-nav__mobile-link--active' : ''}`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
