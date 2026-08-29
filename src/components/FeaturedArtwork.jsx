import React from 'react';
import { Pencil, Maximize2, Sparkles } from 'lucide-react';

export default function FeaturedArtwork({ featuredSketch, onOpenLightbox }) {
  return (
    <section id="featured" className="featured-section">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="section-eyebrow">
            <Sparkles size={14} /> FEATURED ARTWORK
          </span>
          <h2 className="section-title">
            Something <span className="serif-italic">special</span>
            <br />
            will go here.
          </h2>
          <p className="section-subtitle">
            This space is reserved for one of Biswadip's favourite sketches.
          </p>
        </div>

        {/* Featured Card / Frame */}
        <div className="featured-card-wrapper">
          <div className="featured-artwork-card">
            <span className="corner-bracket corner-tl">┌</span>
            <span className="corner-bracket corner-tr">┐</span>
            <span className="corner-bracket corner-bl">└</span>
            <span className="corner-bracket corner-br">┘</span>

            {featuredSketch ? (
              <div className="featured-content-filled">
                <div className="featured-image-container">
                  <img 
                    src={featuredSketch.image} 
                    alt={featuredSketch.title} 
                    className="featured-image"
                  />
                  <button 
                    className="lightbox-trigger-btn"
                    onClick={() => onOpenLightbox(featuredSketch)}
                    aria-label="View Fullscreen"
                  >
                    <Maximize2 size={20} />
                    <span>View Fullsketch</span>
                  </button>
                </div>
                <div className="featured-details">
                  <span className="featured-category">{featuredSketch.category || 'Pencil Sketch'}</span>
                  <h3 className="featured-sketch-title">{featuredSketch.title}</h3>
                  <p className="featured-sketch-desc">{featuredSketch.description}</p>
                  <div className="featured-sketch-meta">
                    <span>Year: {featuredSketch.year}</span>
                    <span>•</span>
                    <span>Medium: Graphite Pencil</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="featured-content-empty">
                <div className="empty-badge">
                  <Pencil size={28} />
                </div>
                <h3 className="empty-title">SPOTLIGHT FRAME</h3>
                <p className="empty-description">
                  Once a featured drawing is designated in <code>sketches.js</code>, it will be showcased here in full detail.
                </p>
                <div className="sketch-specs-grid">
                  <div className="spec-box">
                    <span className="spec-label">CANVAS</span>
                    <span className="spec-val">Reserved</span>
                  </div>
                  <div className="spec-box">
                    <span className="spec-label">MEDIUM</span>
                    <span className="spec-val">Graphite Pencil</span>
                  </div>
                  <div className="spec-box">
                    <span className="spec-label">STATUS</span>
                    <span className="spec-val">Awaiting Drawing</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
