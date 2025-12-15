import React from 'react';
import { Flower2 } from 'lucide-react';
import './Pages.css';

const Rituals: React.FC = () => {
  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <Flower2 className="page-icon" />
          <div>
            <h1>Integration Rituals</h1>
            <p>Coming soon: Personalized practices from 7 wellness pillars to tend to your active wounds.</p>
          </div>
        </div>

        <div className="coming-soon-card">
          <h3>This feature will include:</h3>
          <ul>
            <li>Select your active Root Wound</li>
            <li>Choose your current energy level (depleted/low/moderate/high)</li>
            <li>Pick your available time (5/15/30 minutes)</li>
            <li>Receive personalized rituals from movement, nourishment, rest, expression, connection, ritual, and embodiment pillars</li>
            <li>Track completed rituals</li>
            <li>Celebrate consistency without guilt</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Rituals;
