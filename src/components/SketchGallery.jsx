import React, { useState } from 'react';
import ArtworkCard from './ArtworkCard';
import { Pencil } from 'lucide-react';

export default function SketchGallery({ sketches = [], onSelectArtwork }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Extract categories if artwork exists
  const categories = ['All', ...new Set(sketches.map(s => s.category).filter(Boolean))];

  const filteredSketches = selectedCategory === 'All' 
    ? sketches 
    : sketches.filter(s => s.category === selectedCategory);

  const hasSketches = sketches && sketches.length > 0;

  // Render 4 empty placeholder cards if zero artwork exists
  const emptyPlaceholders = [0, 1, 2, 3];

  return (
    <section id="sketches" className="sketches-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <div className="eyebrow-badge">
            <Pencil size={14} />
            <span>THE SKETCHBOOK</span>
          </div>
          <h2 className="section-title">
            Pencil strokes.
            <br />
            <span className="serif-italic">Big imagination.</span>
          </h2>
          <p className="section-subtitle">
            A collection of Biswadip's sketches will live here. The blank page is where every drawing begins.
          </p>

          {/* Filter Pills (only shown if artwork exists) */}
          {hasSketches && categories.length > 2 && (
            <div className="category-filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${selectedCategory === cat ? 'filter-active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {hasSketches ? (
            filteredSketches.map((sketch, idx) => (
              <ArtworkCard 
                key={sketch.id || idx} 
                artwork={sketch} 
                index={idx}
                onSelect={onSelectArtwork} 
              />
            ))
          ) : (
            emptyPlaceholders.map((idx) => (
              <ArtworkCard 
                key={idx} 
                artwork={null} 
                index={idx}
              />
            ))
          )}
        </div>

        {/* Studio Note / Empty Gallery Banner */}
        <div className="gallery-banner">
          <div className="banner-content">
            <span className="banner-icon">✏️</span>
            <div className="banner-text">
              <h4>Digital Studio Portfolio</h4>
              <p>
                {hasSketches 
                  ? `Displaying ${filteredSketches.length} sketch${filteredSketches.length === 1 ? '' : 'es'} by Biswadip Maity.` 
                  : "All sketch slots are prepared. Add images to public/images/sketches/ and update src/data/sketches.js to populate."
                }
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
