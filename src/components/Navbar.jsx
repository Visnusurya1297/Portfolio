import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { portfolioData } from '../data/portfolioData';
import { closeMobileMenu, setActiveSection, toggleMobileMenu } from '../store/portfolioSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const { activeSection, mobileMenuOpen } = useSelector((state) => state.portfolio);

  const handleNavClick = (sectionId) => {
    dispatch(setActiveSection(sectionId));
    dispatch(closeMobileMenu());
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="portfolio-header">
      <div className="container portfolio-container">
        <nav className="portfolio-navbar" aria-label="Primary navigation">
          <a
            href="#home"
            className="brand-wordmark"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
          >
            {portfolioData.profile.brandName}
            <span className="coral-dot">.</span>
          </a>

          {/* Desktop Links */}
          <ul className="nav-links-desktop d-none d-md-flex">
            {portfolioData.navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav-link-item ${activeSection === link.id ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="hamburger-btn d-md-none"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger-line ${mobileMenuOpen ? 'open-top' : ''}`} />
            <span className={`hamburger-line ${mobileMenuOpen ? 'open-mid' : ''}`} />
            <span className={`hamburger-line ${mobileMenuOpen ? 'open-bot' : ''}`} />
          </button>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer d-md-none">
            <ul className="mobile-nav-list">
              {portfolioData.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`mobile-nav-link ${activeSection === link.id ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
