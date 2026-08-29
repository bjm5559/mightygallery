import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Calendar, Tag, FileText } from 'lucide-react';

export default function ArtworkLightbox({ artwork, sketches = [], onClose, onNavigate }) {
  if (!artwork) return null;

  const currentIndex = sketches.findIndex(s => s.id === artwork.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < sketches.length - 1;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onNavigate(sketches[currentIndex - 1]);
      } else if (e.key === 'ArrowRight' && hasNext) {
        onNavigate(sketches[currentIndex + 1]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [artwork, currentIndex, hasPrev, hasNext, onClose, onNavigate, sketches]);

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button 
          className="lightbox-close-btn" 
          onClick={onClose}
          aria-label="Close Lightbox"
        >
          <X size={24} />
        </button>

        {/* Previous Navigation */}
        {hasPrev && (
          <button 
            className="lightbox-nav-btn nav-prev"
            onClick={() => onNavigate(sketches[currentIndex - 1])}
            aria-label="Previous Artwork"
          >
            <ChevronLeft size={28} />
          </button>
        )}

        {/* Next Navigation */}
        {hasNext && (
          <button 
            className="lightbox-nav-btn nav-next"
            onClick={() => onNavigate(sketches[currentIndex + 1])}
            aria-label="Next Artwork"
          >
            <ChevronRight size={28} />
          </button>
        )}

        {/* Content Layout */}
        <div className="lightbox-body">
          <div className="lightbox-image-stage">
            <img 
              src={artwork.image} 
              alt={artwork.title} 
              className="lightbox-img" 
            />
          </div>

          <div className="lightbox-sidebar">
            <div className="lightbox-header-tag">
              <span className="lightbox-num">SKETCH #{currentIndex + 1}</span>
            </div>

            <h2 className="lightbox-title">{artwork.title}</h2>

            <div className="lightbox-meta-pills">
              {artwork.category && (
                <span className="meta-pill">
                  <Tag size={14} /> {artwork.category}
                </span>
              )}
              {artwork.year && (
                <span className="meta-pill">
                  <Calendar size={14} /> {artwork.year}
                </span>
              )}
            </div>

            {artwork.description && (
              <div className="lightbox-desc-box">
                <span className="box-label">
                  <FileText size={14} /> Artist Notes
                </span>
                <p>{artwork.description}</p>
              </div>
            )}

            <div className="lightbox-artist-signature">
              <span className="sig-label">ARTIST</span>
              <span className="sig-name">Biswadip Maity</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
