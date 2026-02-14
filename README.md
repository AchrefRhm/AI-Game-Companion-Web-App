# AI Game Companion

<div align="center">

![AI Game Companion](https://img.shields.io/badge/AI-Game%20Companion-00ff88?style=for-the-badge&logo=gamepad)
![Version](https://img.shields.io/badge/version-1.0.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

**Your Ultimate Gaming Strategy Assistant**

[Features](#features) • [Demo](#demo) • [Installation](#installation) • [Usage](#usage) • [Tech Stack](#tech-stack) • [Credits](#credits) • [License](#license)

</div>

---

## Overview

AI Game Companion is a cutting-edge web application designed to enhance your gaming experience through intelligent AI-powered assistance. Whether you're a casual player or a competitive gamer, this companion provides real-time strategies, personalized tips, and comprehensive performance analysis to help you level up your gameplay.

## Features

### Core Features

#### Game Selection & Role Customization
- Choose from 8+ popular games (League of Legends, Valorant, CS:GO, Fortnite, Dota 2, Overwatch 2, Apex Legends, Rocket League)
- Select your preferred role/position for tailored strategies
- Beautiful animated card-based interface with hover effects
- Instant game switching capability

#### AI Strategy Generator
- Generate personalized strategies based on your selected game and role
- Dynamic tip recommendations with priority levels (High, Medium, Low)
- Real-time strategy updates
- Context-aware suggestions for different playstyles

#### Live Chat Assistant
- Interactive AI chat interface for instant gaming advice
- Natural language processing for understanding your questions
- Quick-action buttons for common queries
- Chat history persistence across sessions
- Typing indicators for enhanced user experience

#### Stats Analyzer
- Input your gaming statistics (K/D/A, Win Rate, Games Played)
- AI-powered performance analysis
- Personalized improvement recommendations
- Visual performance grading system (S+, S, A, B, C, D)
- Real-time KDA calculation and feedback

#### Real-Time Suggestions Panel
- Live strategy suggestions displayed in a dedicated panel
- Color-coded priority system
- Expandable cards for detailed information
- Automatic refresh functionality
- Categorized by strategy types (Strategy, Tips, Improvements)

#### Achievement System
- Track your progress with 8+ unlockable achievements
- Visual progress bar showing completion percentage
- Achievement categories: Engagement, Stats Analysis, Exploration
- Recent unlocks showcase
- Gamified experience to encourage app usage

### User Interface & Design

#### Gaming-Style Modern Interface
- Dark theme optimized for extended gaming sessions
- Cyan/turquoise accent colors (#00ff88, #00aaff) inspired by gaming aesthetics
- Glassmorphism effects with backdrop blur
- Gradient overlays and glow effects
- Neon-style text with pulsing animations

#### Stunning Animations
- Fade-in animations for content loading
- Slide-in effects from multiple directions
- Scale and bounce animations for interactive elements
- Floating animations for icons and badges
- Smooth transitions on all interactive elements
- Glowing effects on active elements
- Shimmer effects on progress bars
- Typing indicator animations in chat

#### Responsive Design
- Fully responsive across all device sizes (mobile, tablet, desktop)
- Adaptive grid layouts that reorganize on smaller screens
- Touch-friendly interface for mobile devices
- Optimized navigation for different viewport sizes
- Fluid typography that scales appropriately

### Technical Features

#### Database Integration
- Full Supabase integration for data persistence
- Real-time data synchronization
- Secure Row Level Security (RLS) policies
- Efficient data querying with optimized indexes
- Automatic session management

#### Modular Architecture
- Component-based React architecture
- Separation of concerns (UI, logic, data)
- Reusable components for maintainability
- Clean code structure following best practices
- Easy to extend with new features

#### Performance Optimizations
- Fast initial load times with Vite
- Efficient state management
- Lazy loading for optimal performance
- Minimal re-renders through proper React patterns
- Optimized database queries

## Demo

### Screenshots

**Home Screen - Game Selection**
```
┌─────────────────────────────────────────────────────────┐
│  🎮 AI GAME COMPANION                    🟢 ONLINE      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│           SELECT YOUR GAME                              │
│        Choose your battlefield                          │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │    🎮    │  │    🎯    │  │    🏗️    │             │
│  │  League  │  │ Valorant │  │ Fortnite │             │
│  │   MOBA   │  │   FPS    │  │  Battle  │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└─────────────────────────────────────────────────────────┘
```

**AI Companion View**
```
┌─────────────────────────────────────────────────────────┐
│  🎮 League of Legends | Mid Lane        [Change Game]   │
├────────────────────────┬────────────────────────────────┤
│                        │  ⚡ Live Suggestions           │
│  🎯 Strategy Generator │  ├─ Wave Management (HIGH)     │
│  ✨ Generate Strategy  │  ├─ Vision Control (MEDIUM)    │
│                        │  └─ Trading Stance (HIGH)      │
│  💬 AI Assistant       │                                │
│  └─ Chat interface     │                                │
└────────────────────────┴────────────────────────────────┘
```

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Supabase account (free tier works perfectly)

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/ai-game-companion.git
cd ai-game-companion
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Environment Setup

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

To get your Supabase credentials:
1. Go to [Supabase](https://supabase.com) and create a free account
2. Create a new project
3. Go to Project Settings > API
4. Copy the Project URL and anon public key
5. Paste them into your `.env` file

### Step 4: Database Setup

The database schema is automatically created through migrations. The app includes tables for:
- Games catalog
- User sessions
- Chat messages
- Player statistics
- AI suggestions
- Achievements

### Step 5: Run the Application

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

The application will be available at `http://localhost:5173`

## Usage

### Getting Started

1. **Select Your Game**
   - Browse through the game cards on the home screen
   - Click on your preferred game to proceed

2. **Choose Your Role**
   - Select the role/position you play
   - The AI will tailor strategies specifically for this role

3. **Explore Features**
   - **Strategy Generator**: Click "Generate Strategy" to get AI-powered tips
   - **Chat Assistant**: Ask questions about gameplay, strategies, or improvements
   - **Stats Analyzer**: Navigate to "Stats" tab and input your performance metrics
   - **Achievements**: Check "Achievements" tab to track your progress

4. **Get Suggestions**
   - View real-time suggestions in the right panel
   - Click on suggestions to expand and read detailed information
   - Suggestions are color-coded by priority (Red: High, Orange: Medium, Green: Low)

### Tips for Best Experience

- Use the chat assistant for specific questions about your gameplay
- Regularly analyze your stats to track improvement
- Generate new strategies when you want fresh approaches
- Check achievements to stay motivated
- The app remembers your session, so you can pick up where you left off

## Tech Stack

### Frontend
- **React** (v18.3.1) - UI library for building interactive interfaces
- **JavaScript (ES6+)** - No TypeScript, pure JavaScript implementation
- **Vite** (v5.4.2) - Lightning-fast build tool and dev server
- **CSS3** - Custom animations and modern styling

### Backend & Database
- **Supabase** - Backend-as-a-Service
  - PostgreSQL database
  - Real-time subscriptions
  - Row Level Security
  - RESTful API

### Key Libraries
- **@supabase/supabase-js** - Supabase client for database operations
- **ESLint** - Code quality and consistency

### Development Tools
- **Vite** - Module bundler and dev server
- **npm** - Package management

## Project Structure

```
ai-game-companion/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Header.jsx
│   │   ├── GameSelector.jsx
│   │   ├── RoleSelector.jsx
│   │   ├── CompanionView.jsx
│   │   ├── ChatInterface.jsx
│   │   ├── SuggestionsPanel.jsx
│   │   ├── StrategyGenerator.jsx
│   │   ├── StatsView.jsx
│   │   └── AchievementsView.jsx
│   ├── lib/
│   │   └── supabase.js     # Supabase client configuration
│   ├── styles/
│   │   └── animations.css  # Animation definitions
│   ├── App.jsx             # Main application component
│   ├── App.css             # Application styles
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── .env                    # Environment variables
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## Database Schema

### Tables

- **games** - Available games catalog
- **user_sessions** - User session management
- **chat_messages** - Chat history storage
- **player_stats** - Player statistics records
- **suggestions** - AI-generated suggestions
- **achievements** - User achievement tracking

All tables include Row Level Security policies for data protection.

## Features Roadmap

### Upcoming Features
- Voice command integration
- Video replay analysis
- Team coordination tools
- Custom strategy builder
- Social features (share strategies, follow players)
- Multi-language support
- Dark/Light theme toggle
- Mobile app versions (iOS/Android)
- Integration with game APIs for automatic stat import
- Tournament mode with brackets
- Streaming integration (Twitch/YouTube)

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Please ensure your PR includes:
- Clear description of changes
- Updated documentation if needed
- No breaking changes without discussion

## Troubleshooting

### Common Issues

**Database Connection Errors**
- Verify your Supabase credentials in `.env`
- Check if your Supabase project is active
- Ensure you have internet connectivity

**Build Errors**
- Delete `node_modules` and run `npm install` again
- Clear Vite cache: `rm -rf .vite`
- Check Node.js version (should be v16+)

**Styling Issues**
- Clear browser cache
- Check if `animations.css` is properly imported
- Verify all CSS files are in the correct directories

## Credits

**Created by Achref Rhouma**

Special thanks to:
- The React team for the amazing framework
- Supabase for the excellent backend infrastructure
- The gaming community for inspiration and feedback
- All open-source contributors whose libraries made this possible

## License

MIT License

Copyright (c) 2024 Achref Rhouma

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

<div align="center">

**Built with ❤️ for Gamers, by Gamers**

[Report Bug](https://github.com/yourusername/ai-game-companion/issues) • [Request Feature](https://github.com/yourusername/ai-game-companion/issues)

</div>
