import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import type { DailyCheckIn, EnergyLevel, CyclePhase } from '../types';
import { Heart, Plus, X } from 'lucide-react';
import CheckInInsights from '../components/CheckInInsights';
import './CheckIn.css';

const CheckIn: React.FC = () => {
  const { addCheckIn, userProfile } = useApp();
  const [formData, setFormData] = useState({
    boundaryStruggles: '',
    triggers: [''],
    physicalSymptoms: [''],
    energyLevel: 'moderate' as EnergyLevel,
    cyclePhase: undefined as CyclePhase | undefined,
    mood: '',
    notes: '',
  });
  const [completedCheckIn, setCompletedCheckIn] = useState<DailyCheckIn | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const checkIn: DailyCheckIn = {
      id: `checkin-${Date.now()}`,
      date: new Date(),
      boundaryStruggles: formData.boundaryStruggles,
      triggers: formData.triggers.filter(t => t.trim() !== ''),
      physicalSymptoms: formData.physicalSymptoms.filter(s => s.trim() !== ''),
      energyLevel: formData.energyLevel,
      cyclePhase: formData.cyclePhase,
      mood: formData.mood,
      notes: formData.notes,
    };

    addCheckIn(checkIn);

    // Show insights modal
    setCompletedCheckIn(checkIn);
  };

  const handleCloseInsights = () => {
    setCompletedCheckIn(null);

    // Reset form
    setFormData({
      boundaryStruggles: '',
      triggers: [''],
      physicalSymptoms: [''],
      energyLevel: 'moderate',
      cyclePhase: undefined,
      mood: '',
      notes: '',
    });
  };

  const addTriggerField = () => {
    setFormData({ ...formData, triggers: [...formData.triggers, ''] });
  };

  const updateTrigger = (index: number, value: string) => {
    const updated = [...formData.triggers];
    updated[index] = value;
    setFormData({ ...formData, triggers: updated });
  };

  const removeTrigger = (index: number) => {
    const updated = formData.triggers.filter((_, i) => i !== index);
    setFormData({ ...formData, triggers: updated });
  };

  const addSymptomField = () => {
    setFormData({ ...formData, physicalSymptoms: [...formData.physicalSymptoms, ''] });
  };

  const updateSymptom = (index: number, value: string) => {
    const updated = [...formData.physicalSymptoms];
    updated[index] = value;
    setFormData({ ...formData, physicalSymptoms: updated });
  };

  const removeSymptom = (index: number) => {
    const updated = formData.physicalSymptoms.filter((_, i) => i !== index);
    setFormData({ ...formData, physicalSymptoms: updated });
  };

  return (
    <div className="check-in-page">
      <div className="container">
        <div className="page-header">
          <Heart className="page-icon" />
          <div>
            <h1>Daily Check-In</h1>
            <p>A moment to pause, notice, and honor what's present.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="check-in-form">
          <div className="form-section">
            <label htmlFor="boundary">
              What boundary did you struggle with today?
              <span className="helper-text">Or what boundary are you celebrating?</span>
            </label>
            <textarea
              id="boundary"
              value={formData.boundaryStruggles}
              onChange={(e) => setFormData({ ...formData, boundaryStruggles: e.target.value })}
              placeholder="I said yes when I wanted to say no..."
              rows={3}
            />
          </div>

          <div className="form-section">
            <label>
              What triggered you today?
              <span className="helper-text">Notice without judgment</span>
            </label>
            {formData.triggers.map((trigger, index) => (
              <div key={index} className="dynamic-field">
                <input
                  type="text"
                  value={trigger}
                  onChange={(e) => updateTrigger(index, e.target.value)}
                  placeholder="Someone dismissed my feelings..."
                />
                {formData.triggers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTrigger(index)}
                    className="remove-btn"
                    aria-label="Remove trigger"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={addTriggerField} className="add-btn">
              <Plus size={18} />
              Add another
            </button>
          </div>

          <div className="form-section">
            <label>
              Any physical symptoms?
              <span className="helper-text">Your body holds wisdom</span>
            </label>
            {formData.physicalSymptoms.map((symptom, index) => (
              <div key={index} className="dynamic-field">
                <input
                  type="text"
                  value={symptom}
                  onChange={(e) => updateSymptom(index, e.target.value)}
                  placeholder="Headache, cramps, fatigue..."
                />
                {formData.physicalSymptoms.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSymptom(index)}
                    className="remove-btn"
                    aria-label="Remove symptom"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={addSymptomField} className="add-btn">
              <Plus size={18} />
              Add another
            </button>
          </div>

          <div className="form-section">
            <label htmlFor="energy">How's your energy today?</label>
            <select
              id="energy"
              value={formData.energyLevel}
              onChange={(e) => setFormData({ ...formData, energyLevel: e.target.value as EnergyLevel })}
            >
              <option value="depleted">Depleted</option>
              <option value="low">Low</option>
              <option value="moderate">Moderate</option>
              <option value="high">High</option>
            </select>
          </div>

          {userProfile?.tracksFullCycle && (
            <div className="form-section">
              <label htmlFor="phase">Cycle Phase (if known)</label>
              <select
                id="phase"
                value={formData.cyclePhase || ''}
                onChange={(e) => setFormData({ ...formData, cyclePhase: e.target.value as CyclePhase | undefined })}
              >
                <option value="">Not sure</option>
                <option value="menstrual">Menstrual</option>
                <option value="follicular">Follicular</option>
                <option value="ovulatory">Ovulatory</option>
                <option value="luteal">Luteal</option>
              </select>
            </div>
          )}

          <div className="form-section">
            <label htmlFor="mood">How would you describe your mood?</label>
            <input
              id="mood"
              type="text"
              value={formData.mood}
              onChange={(e) => setFormData({ ...formData, mood: e.target.value })}
              placeholder="Raw, tender, hopeful, heavy..."
            />
          </div>

          <div className="form-section">
            <label htmlFor="notes">
              Anything else on your heart?
              <span className="helper-text">Optional space for reflection</span>
            </label>
            <textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="This is your space..."
              rows={4}
            />
          </div>

          <button type="submit" className="submit-btn">
            Complete Check-In
          </button>
        </form>

        <div className="affirmation-card">
          <p>You showed up today. That's enough.</p>
        </div>
      </div>

      {completedCheckIn && (
        <CheckInInsights checkIn={completedCheckIn} onClose={handleCloseInsights} />
      )}
    </div>
  );
};

export default CheckIn;
