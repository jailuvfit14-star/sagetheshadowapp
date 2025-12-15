import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, BookOpen, Flower2, Calendar, MessageCircle, Sparkles } from 'lucide-react';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <div className="container">
        <div className="hero">
          <Flower2 size={64} className="hero-icon" />
          <h1>Welcome to Sage</h1>
          <p className="hero-subtitle">
            Your sanctuary for shadow work, cycle wisdom, and body connection.
            A space to understand your patterns, honor your rhythm, and tend to your roots.
          </p>
        </div>

        <div className="feature-grid">
          <Link to="/check-in" className="feature-card">
            <Heart className="feature-icon" />
            <h3>Daily Check-In</h3>
            <p>Track your boundaries, triggers, and energy. Notice the patterns beneath the surface.</p>
          </Link>

          <Link to="/wounds" className="feature-card">
            <BookOpen className="feature-icon" />
            <h3>Root Wound Library</h3>
            <p>Explore the 15 Root Wounds and discover how they show up in your life and cycle.</p>
          </Link>

          <Link to="/rituals" className="feature-card">
            <Flower2 className="feature-icon" />
            <h3>Integration Rituals</h3>
            <p>Personalized practices from 7 wellness pillars to tend to your active wounds.</p>
          </Link>

          <Link to="/tracker" className="feature-card">
            <Calendar className="feature-icon" />
            <h3>Cycle Tracker</h3>
            <p>Track your menstrual phases or energy rhythms. Understand your natural cycles.</p>
          </Link>

          <Link to="/wisdom" className="feature-card">
            <BookOpen className="feature-icon" />
            <h3>Body Wisdom</h3>
            <p>Decode what your symptoms are communicating. Your body holds ancient knowing.</p>
          </Link>

          <Link to="/sage" className="feature-card">
            <MessageCircle className="feature-icon" />
            <h3>Chat with Sage</h3>
            <p>Your wise guide for shadow work, cycle coaching, and compassionate support.</p>
          </Link>

          <Link to="/insights" className="feature-card">
            <Sparkles className="feature-icon" />
            <h3>Pattern Insights</h3>
            <p>Discover correlations between your wounds, symptoms, and cycle phases.</p>
          </Link>
        </div>

        <div className="wisdom-quote">
          <p>
            "Your body is not betraying you. Your wounds are not character flaws.
            Your patterns are survival strategies that once served you.
            And you have permission to tend to them with tenderness."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
