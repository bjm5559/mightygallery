import React from 'react';
import { Award } from 'lucide-react';

export default function AchievementCard({ achievement, index }) {
  if (!achievement) {
    return (
      <div className="achievement-card achievement-empty">
        <span className="corner-bracket corner-tl">┌</span>
        <span className="corner-bracket corner-tr">┐</span>
        <span className="corner-bracket corner-bl">└</span>
        <span className="corner-bracket corner-br">┘</span>

        <div className="achievement-icon-wrap">
          <Award size={24} />
        </div>
        <div className="achievement-body">
          <span className="achievement-badge">MILESTONE SLOT #{index + 1}</span>
          <h3 className="achievement-title">Achievements will be added here.</h3>
          <p className="achievement-desc">
            Awards, drawing competition results, and certificates will automatically appear once added to <code>src/data/achievements.js</code>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="achievement-card achievement-filled">
      <span className="corner-bracket corner-tl">┌</span>
      <span className="corner-bracket corner-tr">┐</span>
      <span className="corner-bracket corner-bl">└</span>
      <span className="corner-bracket corner-br">┘</span>

      <div className="achievement-icon-wrap">
        <span className="achievement-emoji">{achievement.icon || '🏆'}</span>
      </div>

      <div className="achievement-body">
        <div className="achievement-top-row">
          <span className="achievement-year">{achievement.year}</span>
          <span className="achievement-category">RECOGNITION</span>
        </div>
        <h3 className="achievement-title">{achievement.title}</h3>
        <p className="achievement-desc">{achievement.description}</p>
      </div>
    </div>
  );
}
