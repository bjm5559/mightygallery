import React from 'react';
import { Pencil, ArrowDownRight, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/config';

export default function Hero({ featuredSketch }) {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const navbarOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        
        {/* Left Column: Text & CTAs */}
        <div className="hero-content">
          <div className="hero-tag-badge">
            <Sparkles className="hero-sparkle-icon" size={14} />
            <span>{siteConfig.tagline}</span>
          </div>

          <h1 className="hero-title">
            <span className="title-line">Biswadip</span>
            <span className="title-line title-serif-italic">Maity</span>
          </h1>

          <p className="hero-description">
            "{siteConfig.heroDescription}"
          </p>

          <div className="hero-actions">
            <a 
              href="#sketches" 
              onClick={(e) => handleScrollTo(e, 'sketches')}
              className="btn btn-primary"
            >
              <span>Explore Sketches</span>
              <ArrowDownRight size={18} />
            </a>

            <a 
              href="#about" 
              onClick={(e) => handleScrollTo(e, 'about')}
              className="btn btn-secondary"
            >
              <span>About Biswadip</span>
            </a>
          </div>

          <div className="hero-meta">
            <div className="meta-item">
              <span className="meta-label">ARTIST AGE</span>
              <span className="meta-value">10 Years Old</span>
            </div>
            <div className="meta-divider" />
            <div className="meta-item">
              <span className="meta-label">MEDIUM</span>
              <span className="meta-value">Pencil & Graphite</span>
            </div>
          </div>
        </div>

        {/* Right Column: Artistic Sketch Frame */}
        <div className="hero-frame-wrapper">
          <div className="sketch-frame hero-sketch-frame">
            {/* Corner Decorative Tick Marks */}
            <span className="corner-bracket corner-tl">┌</span>
            <span className="corner-bracket corner-tr">┐</span>
            <span className="corner-bracket corner-bl">└</span>
            <span className="corner-bracket corner-br">┘</span>

            <div className="frame-header-bar">
              <span className="frame-number">01</span>
              <span className="frame-category-tag">FEATURED SKETCH</span>
            </div>

            {featuredSketch ? (
              <div className="frame-content sketch-filled">
                <img 
                  src={featuredSketch.image} 
                  alt={featuredSketch.title} 
                  className="sketch-image"
                />
                <div className="sketch-overlay-caption">
                  <span className="sketch-caption-title">{featuredSketch.title}</span>
                  <span className="sketch-caption-year">{featuredSketch.year}</span>
                </div>
              </div>
            ) : (
              <div className="frame-content sketch-empty">
                <div className="pencil-icon-circle">
                  <Pencil size={32} className="pencil-drawing-icon" />
                </div>
                <h3 className="empty-frame-title">FEATURED ARTWORK</h3>
                <p className="empty-frame-subtext">
                  Biswadip's artwork will appear here.
                </p>
                <div className="paper-texture-note">
                  <span className="stroke-line" />
                  <span className="note-text">Pencil & Graphite Canvas</span>
                  <span className="stroke-line" />
                </div>
              </div>
            )}

            <div className="frame-footer-bar">
              <span className="frame-status">
                {featuredSketch ? 'STUDIO SKETCH' : 'READY FOR ARTWORK'}
              </span>
              <span className="frame-year">2026</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
