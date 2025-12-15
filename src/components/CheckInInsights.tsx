import React from 'react';
import type { DailyCheckIn } from '../types';
import { analyzeActiveWounds, generateInsightMessage, getCycleInsight } from '../utils/woundAnalysis';
import { getMatchedRituals } from '../data/rituals';
import { Sparkles, Heart, BookOpen } from 'lucide-react';
import './CheckInInsights.css';

interface CheckInInsightsProps {
  checkIn: DailyCheckIn;
  onClose: () => void;
}

const CheckInInsights: React.FC<CheckInInsightsProps> = ({ checkIn, onClose }) => {
  const woundMatches = analyzeActiveWounds(checkIn);
  const woundIds = woundMatches.map(m => m.wound.id);

  // Get 2-3 matched rituals
  const suggestedRituals = getMatchedRituals(
    woundIds,
    checkIn.energyLevel,
    30 // assume user has up to 30 minutes
  );

  return (
    <div className="insights-overlay">
      <div className="insights-modal">
        <div className="insights-header">
          <Sparkles className="insights-icon" />
          <h2>Your Insights for Today</h2>
        </div>

        <div className="insights-content">
          {woundMatches.length > 0 ? (
            <>
              <div className="insights-section">
                <h3>
                  <Heart size={20} />
                  What's Tender Today
                </h3>
                {woundMatches.map((match, index) => (
                  <div key={match.wound.id} className="wound-insight">
                    <p className="insight-message">
                      {generateInsightMessage(match)}
                    </p>
                    <p className="wound-description">
                      {match.wound.description}
                    </p>
                    {checkIn.cyclePhase && (
                      <>
                        {getCycleInsight(match.wound, checkIn.cyclePhase) && (
                          <div className="cycle-insight">
                            <strong>About your cycle:</strong>{' '}
                            {getCycleInsight(match.wound, checkIn.cyclePhase)}
                          </div>
                        )}
                      </>
                    )}
                    {index === 0 && (
                      <div className="affirmations">
                        <strong>Affirmations for {match.wound.name}:</strong>
                        <ul>
                          {match.wound.affirmations.slice(0, 2).map((aff, i) => (
                            <li key={i}>{aff}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {suggestedRituals.length > 0 && (
                <div className="insights-section">
                  <h3>
                    <BookOpen size={20} />
                    Integration Rituals for You
                  </h3>
                  <p className="section-intro">
                    Based on your energy level and what's tender, here are some practices
                    you can do RIGHT NOW:
                  </p>
                  <div className="rituals-list">
                    {suggestedRituals.map(ritual => (
                      <div key={ritual.id} className="ritual-card">
                        <div className="ritual-header">
                          <h4>{ritual.name}</h4>
                          <span className="ritual-duration">{ritual.duration} min</span>
                        </div>
                        <p className="ritual-pillar">
                          {ritual.pillar.replace('-', ' ')}
                        </p>
                        <p className="ritual-description">{ritual.description}</p>
                        <details className="ritual-steps">
                          <summary>Show steps</summary>
                          <ol>
                            {ritual.steps.map((step, i) => (
                              <li key={i}>{step}</li>
                            ))}
                          </ol>
                        </details>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="insights-section">
              <p className="gentle-message">
                Thank you for checking in today. Your awareness is the first step in
                healing. Keep tracking your patterns - insights will emerge over time.
              </p>
            </div>
          )}

          <div className="insights-footer">
            <p className="closing-message">
              You showed up today. That's enough. 💛
            </p>
            <button onClick={onClose} className="close-insights-btn">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckInInsights;
