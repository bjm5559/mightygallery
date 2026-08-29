import React from 'react';
import { Pencil, Maximize2 } from 'lucide-react';

export default function ArtworkCard({ artwork, index, onSelect }) {
  if (!artwork) {
    // Elegant Empty State Card UI
    const formattedNumber = String(index + 1).padStart(2, '0');
    return (
      <div className="sketch-card sketch-card-empty">
        <span className="corner-bracket corner-tl">┌</span>
        <span className="corner-bracket corner-tr">┐</span>
        <span className="corner-bracket corner-bl">└</span>
        <span className="corner-bracket corner-br">┘</span>

        <div className="card-empty-top">
          <span className="card-number">{formattedNumber}</span>
          <Pencil size={18} className="card-pencil-icon" />
        </div>

        <div className="card-empty-center">
          <div className="card-empty-icon-ring">
            <Pencil size={24} />
          </div>
          <p className="card-empty-status">{formattedNumber} — Artwork Coming Soon</p>
          <p className="card-empty-hint">Drawing slot ready</p>
        </div>

        <div className="card-empty-bottom">
          <span className="card-empty-tag">PENCIL SKETCH</span>
          <span className="card-empty-year">2026</span>
        </div>
      </div>
    );
  }

  // Real Artwork Card UI
  return (
    <div 
      className="sketch-card sketch-card-filled"
      onClick={() => onSelect(artwork)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(artwork);
        }
      }}
    >
      <span className="corner-bracket corner-tl">┌</span>
      <span className="corner-bracket corner-tr">┐</span>
      <span className="corner-bracket corner-bl">└</span>
      <span className="corner-bracket corner-br">┘</span>

      <div className="card-image-wrap">
        <img 
          src={artwork.image} 
          alt={artwork.title} 
          className="card-image"
          loading="lazy"
        />
        <div className="card-hover-overlay">
          <span className="zoom-btn">
            <Maximize2 size={20} />
            <span>View Detail</span>
          </span>
        </div>
      </div>

      <div className="card-info">
        <div className="card-meta">
          <span className="card-category">{artwork.category || 'Sketch'}</span>
          <span className="card-year">{artwork.year}</span>
        </div>
        <h3 className="card-title">{artwork.title}</h3>
      </div>
    </div>
  );
}
