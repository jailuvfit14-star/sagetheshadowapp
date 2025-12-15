import React, { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { rootWoundsData } from '../data/rootWounds';
import type { RootWound, CyclePhase } from '../types';
import './Wounds.css';

const Wounds: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPhase, setSelectedPhase] = useState<CyclePhase | 'all'>('all');
  const [selectedWound, setSelectedWound] = useState<RootWound | null>(null);

  const filteredWounds = rootWoundsData.filter(wound => {
    const matchesSearch = wound.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         wound.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPhase = selectedPhase === 'all' ||
                        wound.cyclePhaseConnections.some(conn => conn.phase === selectedPhase);
    return matchesSearch && matchesPhase;
  });

  return (
    <div className="wounds-page">
      <div className="container">
        <div className="page-header">
          <BookOpen className="page-icon" />
          <div>
            <h1>Root Wound Library</h1>
            <p>Explore the patterns beneath the surface. These wounds are not character flaws - they're survival strategies.</p>
          </div>
        </div>

        <div className="wounds-filters">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search wounds..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={selectedPhase}
            onChange={(e) => setSelectedPhase(e.target.value as CyclePhase | 'all')}
            className="phase-filter"
          >
            <option value="all">All Phases</option>
            <option value="menstrual">Menstrual</option>
            <option value="follicular">Follicular</option>
            <option value="ovulatory">Ovulatory</option>
            <option value="luteal">Luteal</option>
          </select>
        </div>

        <div className="wounds-grid">
          {filteredWounds.map(wound => (
            <div
              key={wound.id}
              className="wound-card"
              onClick={() => setSelectedWound(wound)}
            >
              <h3>{wound.name}</h3>
              <p>{wound.description}</p>
              <button className="ghost">Explore this wound</button>
            </div>
          ))}
        </div>

        {selectedWound && (
          <div className="wound-modal-overlay" onClick={() => setSelectedWound(null)}>
            <div className="wound-modal" onClick={(e) => e.stopPropagation()}>
              <button
                className="close-modal"
                onClick={() => setSelectedWound(null)}
                aria-label="Close"
              >
                ×
              </button>

              <h2>{selectedWound.name}</h2>
              <p className="wound-description">{selectedWound.description}</p>

              <div className="wound-section">
                <h3>How It Shows Up</h3>
                <ul>
                  {selectedWound.howItShowsUp.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="wound-section">
                <h3>Cycle Phase Connections</h3>
                {selectedWound.cyclePhaseConnections.map((conn, index) => (
                  <div key={index} className="phase-connection">
                    <h4>{conn.phase.charAt(0).toUpperCase() + conn.phase.slice(1)}</h4>
                    <p>{conn.description}</p>
                  </div>
                ))}
              </div>

              <div className="wound-section">
                <h3>Related Physical Symptoms</h3>
                <ul>
                  {selectedWound.physicalSymptoms.map((symptom, index) => (
                    <li key={index}>{symptom}</li>
                  ))}
                </ul>
              </div>

              <div className="wound-section affirmations">
                <h3>Healing Affirmations</h3>
                {selectedWound.affirmations.map((affirmation, index) => (
                  <p key={index} className="affirmation">"{affirmation}"</p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wounds;
