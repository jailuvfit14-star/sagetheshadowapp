import React from 'react';
import { BookOpen } from 'lucide-react';
import './Pages.css';

const Wisdom: React.FC = () => {
  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <BookOpen className="page-icon" />
          <div>
            <h1>Body Wisdom</h1>
            <p>Coming soon: Decode what your symptoms are communicating.</p>
          </div>
        </div>

        <div className="coming-soon-card">
          <h3>This feature will include:</h3>
          <ul>
            <li>Symptom decoder (cramps, headaches, fatigue, irregular cycles, etc.)</li>
            <li>What your body is communicating</li>
            <li>Root Wound connections</li>
            <li>Cycle phase patterns</li>
            <li>Suggested support strategies</li>
            <li>Responsible guidance (includes when to see a doctor)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Wisdom;
