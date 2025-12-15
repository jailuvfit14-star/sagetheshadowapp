import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Heart, Calendar, BookOpen, Flower2, MessageCircle, TrendingUp, Menu, X } from 'lucide-react';
import './Navigation.css';

const Navigation: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/check-in', icon: Heart, label: 'Check In' },
    { path: '/wounds', icon: BookOpen, label: 'Root Wounds' },
    { path: '/rituals', icon: Flower2, label: 'Rituals' },
    { path: '/tracker', icon: Calendar, label: 'Tracker' },
    { path: '/wisdom', icon: BookOpen, label: 'Body Wisdom' },
    { path: '/sage', icon: MessageCircle, label: 'Sage' },
    { path: '/insights', icon: TrendingUp, label: 'Insights' },
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <Flower2 size={28} />
          <span>Sage</span>
        </Link>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
