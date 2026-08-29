import React from 'react';
import ProfilePhoto from './ProfilePhoto';
import { Pencil, Sparkles, Heart, Compass, Target } from 'lucide-react';
import { siteConfig } from '../data/config';

export default function About() {
  const { bioDetails } = siteConfig;

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        
        <div className="about-grid">
          
          {/* Left: Profile Photo Frame */}
          <div className="about-col-photo">
            <ProfilePhoto />
          </div>

          {/* Right: Personal Bio Content */}
          <div className="about-col-content">
            <div className="eyebrow-badge">
              <Pencil size={14} />
              <span>ABOUT THE ARTIST</span>
            </div>

            <h2 className="section-title">
              Meet <span className="serif-italic">Biswadip.</span>
            </h2>

            <p className="about-lead-intro">
              "{siteConfig.bioIntro}"
            </p>

            {/* Quick Fact Grid */}
            <div className="about-facts-strip">
              <div className="fact-item">
                <span className="fact-label">NAME</span>
                <span className="fact-val">{siteConfig.name}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">AGE</span>
                <span className="fact-val">{siteConfig.age} Years Old</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">ART FORM</span>
                <span className="fact-val">{bioDetails.artForm}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">PASSION</span>
                <span className="fact-val">{bioDetails.passion}</span>
              </div>
            </div>

            {/* Detailed Cards Grid */}
            <div className="about-cards-grid">
              
              <div className="about-card">
                <div className="card-header-icon">
                  <Compass size={18} />
                  <span>INSPIRATION</span>
                </div>
                <h4>What Inspires Him</h4>
                <p>{bioDetails.inspirations}</p>
              </div>

              <div className="about-card">
                <div className="card-header-icon">
                  <Heart size={18} />
                  <span>FAVOURITES</span>
                </div>
                <h4>Favourite Subjects</h4>
                <p>{bioDetails.favouriteSubjects}</p>
              </div>

              <div className="about-card">
                <div className="card-header-icon">
                  <Sparkles size={18} />
                  <span>ART TOOLS</span>
                </div>
                <h4>Medium & Practice</h4>
                <p>Graphite pencils (HB, 2B, 4B, 6B), sketchbooks, eraser blending, and natural daylight.</p>
              </div>

              <div className="about-card">
                <div className="card-header-icon">
                  <Target size={18} />
                  <span>ASPIRATIONS</span>
                </div>
                <h4>Future Dreams</h4>
                <p>{bioDetails.futureDreams}</p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
