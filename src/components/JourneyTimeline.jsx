import React from 'react';
import { Sparkles, Circle } from 'lucide-react';
import timelineData from '../data/timeline';

export default function JourneyTimeline() {
  return (
    <section id="journey" className="journey-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header text-center">
          <div className="eyebrow-badge center-badge">
            <Sparkles size={14} />
            <span>THE JOURNEY</span>
          </div>
          <h2 className="section-title">
            Growing <span className="serif-italic">one stroke</span>
            <br />
            at a time.
          </h2>
          <p className="section-subtitle">
            Every artist starts with curiosity. Here is a look at Biswadip's evolving passion for pencil sketching.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="timeline-wrapper">
          <div className="timeline-line" />

          <div className="timeline-items">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={item.id || index} 
                  className={`timeline-item ${isEven ? 'item-left' : 'item-right'}`}
                >
                  <div className="timeline-node">
                    <Circle className="node-icon" size={14} />
                  </div>

                  <div className="timeline-card">
                    <span className="corner-bracket corner-tl">┌</span>
                    <span className="corner-bracket corner-tr">┐</span>
                    <span className="corner-bracket corner-bl">└</span>
                    <span className="corner-bracket corner-br">┘</span>

                    <div className="card-phase-row">
                      <span className="phase-number">PHASE {item.phase}</span>
                      <span className="phase-period">{item.period}</span>
                    </div>

                    <h3 className="timeline-item-title">{item.title}</h3>
                    <h4 className="timeline-item-subtitle">{item.subtitle}</h4>
                    <p className="timeline-item-desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
