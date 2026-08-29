import React from 'react';
import { Mail, MessageSquare, ShieldCheck, Share2 } from 'lucide-react';
import { siteConfig } from '../data/config';

// Inline SVG Icon for Instagram
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

// Inline SVG Icon for YouTube
const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

export default function Contact() {
  const { socials } = siteConfig;

  // Check if any link is provided
  const hasInstagram = Boolean(socials.instagram && socials.instagram.trim() !== '');
  const hasYoutube = Boolean(socials.youtube && socials.youtube.trim() !== '');
  const hasEmail = Boolean(socials.email && socials.email.trim() !== '');
  const hasAnySocial = hasInstagram || hasYoutube || hasEmail;

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        
        <div className="contact-card-box">
          <span className="corner-bracket corner-tl">┌</span>
          <span className="corner-bracket corner-tr">┐</span>
          <span className="corner-bracket corner-bl">└</span>
          <span className="corner-bracket corner-br">┘</span>

          <div className="contact-header">
            <div className="eyebrow-badge center-badge">
              <MessageSquare size={14} />
              <span>LET'S CONNECT</span>
            </div>

            <h2 className="section-title">
              Follow the <span className="serif-italic">artistic journey.</span>
            </h2>

            <p className="section-subtitle">
              Thank you for exploring Biswadip's digital sketchbook. New drawings and milestone updates will be posted here as his art continues to grow.
            </p>
          </div>

          {/* Social Links (only renders buttons with populated URLs) */}
          {hasAnySocial ? (
            <div className="social-buttons-row">
              {hasInstagram && (
                <a 
                  href={socials.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-social"
                >
                  <InstagramIcon />
                  <span>Instagram</span>
                </a>
              )}

              {hasYoutube && (
                <a 
                  href={socials.youtube} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-social"
                >
                  <YoutubeIcon />
                  <span>YouTube</span>
                </a>
              )}

              {hasEmail && (
                <a 
                  href={`mailto:${socials.email}`} 
                  className="btn btn-social"
                >
                  <Mail size={18} />
                  <span>Email Studio</span>
                </a>
              )}
            </div>
          ) : (
            <div className="contact-notice-box">
              <ShieldCheck size={20} className="privacy-shield-icon" />
              <div className="notice-text">
                <span className="notice-title">Privacy & Studio Notice</span>
                <p>
                  Social links and contact channels will be updated here by family in the future.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
