import React from 'react';
import { Calendar } from 'lucide-react';
import './Pages.css';

const Tracker: React.FC = () => {
  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <Calendar className="page-icon" />
          <div>
            <h1>Cycle & Energy Tracker</h1>
            <p>Coming soon: Track your menstrual cycle phases or energy patterns.</p>
          </div>
        </div>

        <div className="coming-soon-card">
          <h3>This feature will include:</h3>
          <ul>
            <li>Option to track full menstrual cycle OR just energy patterns</li>
            <li>Visual calendar/wheel interface</li>
            <li>See where you are in your rhythm</li>
            <li>Log symptoms, moods, and energy levels</li>
            <li>Pattern recognition across cycles</li>
            <li>Predictions for upcoming phases</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Tracker;
