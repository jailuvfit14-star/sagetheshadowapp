import React from 'react';
import { MessageCircle } from 'lucide-react';
import './Pages.css';

const Chat: React.FC = () => {
  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <MessageCircle className="page-icon" />
          <div>
            <h1>Chat with Sage</h1>
            <p>Coming soon: Your wise guide for shadow work and cycle coaching.</p>
          </div>
        </div>

        <div className="coming-soon-card">
          <h3>Sage will help you with:</h3>
          <ul>
            <li>Symptom triage and body wisdom</li>
            <li>Shadow work support and pattern recognition</li>
            <li>Cycle coaching and phase-specific guidance</li>
            <li>Daily check-in support</li>
            <li>Wise auntie energy with permission-giving tone</li>
            <li>Ancestral storytelling (blend of Alex Elle tenderness + Queen Afua wisdom)</li>
          </ul>
          <p className="note">Powered by Anthropic's Claude API</p>
        </div>
      </div>
    </div>
  );
};

export default Chat;
