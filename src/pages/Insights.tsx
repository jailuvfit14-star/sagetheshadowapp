import React from 'react';
import { TrendingUp } from 'lucide-react';
import './Pages.css';

const Insights: React.FC = () => {
  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <TrendingUp className="page-icon" />
          <div>
            <h1>Pattern Insights</h1>
            <p>Coming soon: Discover correlations between your wounds, symptoms, and cycle.</p>
          </div>
        </div>

        <div className="coming-soon-card">
          <h3>This feature will include:</h3>
          <ul>
            <li>Pattern analysis after 2-3 cycles of data</li>
            <li>Correlations like "Your abandonment wound shows up most in luteal phase"</li>
            <li>Visual mapping of wounds across cycle</li>
            <li>Predictive support: "You're entering luteal - your people-pleasing wound tends to surface here"</li>
            <li>Symptom-cycle connections</li>
            <li>Personalized insights based on your unique patterns</li>
          </ul>
          <p className="note">Keep tracking with daily check-ins to unlock insights!</p>
        </div>
      </div>
    </div>
  );
};

export default Insights;
