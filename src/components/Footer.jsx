import React from 'react';
import { Pencil, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Sketches', href: '#sketches' },
    { name: 'Featured', href: '#featured' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'About', href: '#about' },
    { name: 'Journey', href: '#journey' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.getElementById(href.substring(1));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        {/* Top Footer Section */}
        <div className="footer-top-row">
          <div className="footer-brand">
            <div className="brand-logo">
              <span className="logo-icon-wrap">
                <Pencil size={18} />
              </span>
              <span className="logo-text">BISWADIP MAITY</span>
            </div>
            <p className="footer-tagline">
              Creating one sketch at a time.
            </p>
          </div>

          <div className="footer-links">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="footer-link"
              >
                {link.name}
              </a>
            ))}
          </div>

          <button 
            onClick={scrollToTop} 
            className="back-to-top-btn"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
            <span>Top</span>
          </button>
        </div>

        <div className="footer-divider" />

        {/* Bottom Copyright Row */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            © 2026 Biswadip Maity. All rights reserved.
          </p>
          <p className="footer-craft-text">
            Young Artist Portfolio • Pencil & Graphite Art
          </p>
        </div>

      </div>
    </footer>
  );
}
