import React from 'react';
import AchievementCard from './AchievementCard';
import { Award } from 'lucide-react';

export default function Achievements({ achievements = [] }) {
  const hasAchievements = achievements && achievements.length > 0;
  const emptyPlaceholders = [0, 1];

  return (
    <section id="achievements" className="achievements-section">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="eyebrow-badge">
            <Award size={14} />
            <span>ACHIEVEMENTS</span>
          </div>
          <h2 className="section-title">
            Little milestones,
            <br />
            <span className="serif-italic">big moments.</span>
          </h2>
          <p className="section-subtitle">
            Celebrating progress, art exhibitions, certificates, and recognition along Biswadip's creative journey.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="achievements-grid">
          {hasAchievements ? (
            achievements.map((item, idx) => (
              <AchievementCard key={item.id || idx} achievement={item} index={idx} />
            ))
          ) : (
            emptyPlaceholders.map((idx) => (
              <AchievementCard key={idx} achievement={null} index={idx} />
            ))
          )}
        </div>

      </div>
    </section>
  );
}
