import React from 'react';
import { Link } from 'react-router-dom';

const FOOTER_LINKS = {
  Company: [
    { label: 'Home', path: '/home' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact Us', path: '/contact' },
  ],
  Services: [
    { label: 'Chain-Link Fencing', path: '/contact' },
    { label: 'Ornamental Iron', path: '/contact' },
    { label: 'Wooden Fencing', path: '/contact' },
    { label: 'Electric Fencing', path: '/contact' },
    { label: 'Automated Gates', path: '/contact' },
  ],
};

function FenceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ width: 20, height: 20, color: '#fff' }}>
      <path d="M3 9l9-6 9 6v11H3V9z" />
      <path d="M9 22V12h6v10" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="rf-footer" role="contentinfo">
      <div className="rf-footer__inner">
        <div className="rf-footer__grid">
          <div>
            <Link to="/home" className="rf-nav__logo" aria-label="Rathna Fence">
              <div className="rf-nav__logo-icon">
                <FenceIcon />
              </div>
              <span className="rf-nav__logo-text">Rathna Fence</span>
            </Link>
            <p className="rf-footer__brand-text">
              Delivering premium fencing solutions across South India since 2009. Quality craftsmanship, secured boundaries.
            </p>
            <div className="rf-footer__social">
              {['LinkedIn', 'Instagram', 'Facebook'].map((name) => (
                <button
                  key={name}
                  type="button"
                  className="rf-footer__social-link"
                  aria-label={`Rathna Fence on ${name}`}
                  title={name}
                >
                  {name.slice(0, 2).toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="rf-footer__heading">{section}</h4>
              <ul className="rf-footer__links">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="rf-footer__link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="rf-footer__heading">Contact</h4>
            <address style={{ fontStyle: 'normal' }}>
              <div className="rf-footer__contact-item">
                <svg className="rf-footer__contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <span>20/20 Chettiyar Kovil North Street, Kuttalam - 609801</span>
              </div>
              <div className="rf-footer__contact-item">
                <svg className="rf-footer__contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a href="https://wa.me/919842382776" target="_blank" rel="noopener noreferrer" className="rf-footer__link">+91 98423 82776 (WhatsApp)</a>
              </div>
              <div className="rf-footer__contact-item">
                <svg className="rf-footer__contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
                <a href="mailto:kingkesav@yahoo.com" className="rf-footer__link">kingkesav@yahoo.com</a>
              </div>
            </address>
          </div>
        </div>

        <div className="rf-footer__bar">
          <span>&copy; {new Date().getFullYear()} Rathna Fence. All rights reserved.</span>
          <span>Made with care in Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
