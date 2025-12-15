# Sage - Shadow Work & Cycle Wisdom App

A wellness-tech app for women to understand their shadow patterns, cycle connections, and body wisdom.

## Overview

Sage is a compassionate companion for your journey of self-discovery. It helps you:
- Track patterns between your wounds, cycle, and symptoms
- Understand the root wounds beneath your reactions
- Receive personalized integration rituals
- Decode what your body is trying to tell you
- Connect with cycle wisdom through tracking and insights

## Features

### ✅ Implemented (MVP v1)

1. **Daily Check-In System**
   - Track boundaries, triggers, and physical symptoms
   - Log energy levels and cycle phases
   - Notice patterns over time
   - Clean, intuitive interface

2. **Root Wound Library**
   - Explore 5 foundational Root Wounds (Abandonment, Unworthiness, Betrayal, Invisibility, Shame)
   - Learn how each wound shows up in daily life
   - Understand cycle phase connections
   - Discover related physical symptoms
   - Access healing affirmations
   - Searchable and filterable by cycle phase

3. **Home Dashboard**
   - Quick access to all features
   - Inspiring wisdom quotes
   - Beautiful, feminine design aesthetic

### 🚧 Coming Soon

4. **Integration Rituals Generator**
   - Personalized practices based on active wounds
   - 7 wellness pillars (movement, nourishment, rest, expression, connection, ritual, embodiment)
   - Adaptive to energy level and available time
   - Ritual completion tracking

5. **Cycle/Energy Tracker**
   - Full menstrual cycle tracking OR energy-only tracking
   - Visual calendar/wheel interface
   - Pattern recognition across cycles
   - Predictive insights

6. **Body Wisdom Section**
   - Symptom decoder
   - Root Wound connections
   - Cycle phase patterns
   - Support strategies
   - Responsible guidance (when to seek medical help)

7. **AI Chatbot - "Sage"**
   - Conversational guide powered by Anthropic's Claude
   - Wise auntie energy
   - Symptom triage, shadow work support, cycle coaching
   - Permission-giving, ancestral storytelling tone

8. **Pattern Tracker/Insights**
   - Correlations between wounds, symptoms, and cycle
   - Visual pattern mapping
   - Predictive support
   - Personalized insights after 2-3 cycles of data

## Design Aesthetic

**Brand Colors:**
- Gold (#D4AF37) - Primary accent
- Cream (#FAF7F2) - Background
- Dusty Rose (#D4A5A5) - Accent
- Sage Green (#B5C4A1) - Accent
- Deep Brown (#5C4742) - Text

**Fonts:**
- Headings: Cormorant Garamond (serif)
- Body: Inter (sans-serif)
- Accent: Vollkorn (serif)

**Brand Voice:**
Permission-giving, vulnerable, ancestral storytelling. Like a wise friend who GETS IT. Not clinical. Not corporate wellness. Soulful and grounded.

## Tech Stack

- **Frontend:** React 18 with TypeScript
- **Build Tool:** Vite
- **Routing:** React Router v6
- **Icons:** Lucide React
- **Date Handling:** date-fns
- **AI Integration:** Anthropic Claude API (coming soon)
- **Deployment:** Vercel
- **State Management:** React Context API
- **Data Storage:** LocalStorage (MVP), will migrate to database

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navigation, Layout components
│   ├── checkin/         # Check-in related components
│   ├── wounds/          # Wound library components
│   ├── rituals/         # Ritual generator components
│   ├── tracker/         # Cycle tracker components
│   ├── wisdom/          # Body wisdom components
│   ├── chat/            # Sage chatbot components
│   └── insights/        # Pattern insights components
├── pages/               # Route pages
├── contexts/            # React Context providers
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── services/            # API services
├── data/                # Static data (Root Wounds, Rituals, etc.)
└── styles/              # Global styles and theme
```

## Data Models

### Root Wound
- Name, description, how it shows up
- Cycle phase connections
- Physical symptoms
- Healing affirmations

### Daily Check-In
- Boundary struggles, triggers
- Physical symptoms
- Energy level, cycle phase
- Mood, notes

### Cycle Entry
- Date, phase, energy level
- Symptoms, mood
- Active wounds

## Deployment

The app is configured for deployment on Vercel:

```bash
# Deploy to Vercel
vercel

# Deploy to production
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments.

## Roadmap

### Phase 1 (Current - MVP)
- [x] Daily Check-In
- [x] Root Wound Library (5 wounds)
- [x] Core UI/UX
- [x] Responsive design

### Phase 2
- [ ] Complete Root Wound Library (15 wounds)
- [ ] Integration Rituals Generator
- [ ] Cycle/Energy Tracker
- [ ] Body Wisdom Section

### Phase 3
- [ ] Sage AI Chatbot integration
- [ ] Pattern Analytics & Insights
- [ ] User accounts & cloud sync
- [ ] Mobile app (React Native)

### Phase 4
- [ ] Community features
- [ ] Practitioner/coach dashboard
- [ ] Advanced analytics
- [ ] Integrations (Apple Health, etc.)

## Contributing

This is currently a private project. If you'd like to contribute or have suggestions, please reach out.

## Privacy & Data

Currently, all data is stored locally in your browser using LocalStorage. Your data never leaves your device. Future versions will include optional cloud sync with full privacy controls.

## License

Proprietary - All rights reserved

## Acknowledgments

Inspired by the work of:
- Alex Elle (tenderness in healing)
- Queen Afua (ancestral body wisdom)
- The wisdom of shadow work pioneers
- Women who have taught us that our wounds are not character flaws

---

**Note:** This is an MVP/foundation. Features are being built iteratively with user feedback.
