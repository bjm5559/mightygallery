import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedArtwork from './components/FeaturedArtwork';
import SketchGallery from './components/SketchGallery';
import ArtworkLightbox from './components/ArtworkLightbox';
import Achievements from './components/Achievements';
import About from './components/About';
import JourneyTimeline from './components/JourneyTimeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Data imports
import sketches from './data/sketches';
import achievements from './data/achievements';

import './App.css';

export default function App() {
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  // Determine featured sketch if sketches exist
  const featuredSketch = sketches.find(s => s.featured) || sketches[0] || null;

  return (
    <div className="portfolio-root">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero featuredSketch={featuredSketch} />

        {/* Sketchbook Gallery */}
        <SketchGallery 
          sketches={sketches} 
          onSelectArtwork={(artwork) => setSelectedArtwork(artwork)} 
        />

        {/* Featured Artwork Spotlight */}
        <FeaturedArtwork 
          featuredSketch={featuredSketch} 
          onOpenLightbox={(artwork) => setSelectedArtwork(artwork)} 
        />

        {/* Achievements Section */}
        <Achievements achievements={achievements} />

        {/* About Section */}
        <About />

        {/* Artistic Journey Timeline */}
        <JourneyTimeline />

        {/* Contact & Social Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Artwork Lightbox Modal (Only opens if artwork exists) */}
      {selectedArtwork && (
        <ArtworkLightbox 
          artwork={selectedArtwork}
          sketches={sketches}
          onClose={() => setSelectedArtwork(null)}
          onNavigate={(nextSketch) => setSelectedArtwork(nextSketch)}
        />
      )}
    </div>
  );
}
