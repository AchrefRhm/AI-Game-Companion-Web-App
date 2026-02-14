import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import Header from './components/Header';
import GameSelector from './components/GameSelector';
import RoleSelector from './components/RoleSelector';
import CompanionView from './components/CompanionView';
import StatsView from './components/StatsView';
import AchievementsView from './components/AchievementsView';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedGame, setSelectedGame] = useState(null);
  const [session, setSession] = useState(null);

  useEffect(() => {
    if (session) {
      const achievementCheck = async () => {
        const { data: existingAchievement } = await supabase
          .from('achievements')
          .select('id')
          .eq('session_id', session.id)
          .eq('achievement_type', 'first_session')
          .maybeSingle();

        if (!existingAchievement) {
          await supabase.from('achievements').insert({
            session_id: session.id,
            achievement_type: 'first_session',
            title: 'First Steps',
            description: 'Started your first gaming session'
          });
        }
      };

      achievementCheck();
    }
  }, [session]);

  const handleGameSelect = async (game) => {
    setSelectedGame(game);
  };

  const handleRoleSelect = async (role) => {
    const { data: newSession } = await supabase
      .from('user_sessions')
      .insert({
        game_id: selectedGame.id,
        selected_role: role
      })
      .select()
      .single();

    if (newSession) {
      setSession({
        ...newSession,
        game: selectedGame,
        selected_role: role
      });
      setCurrentView('companion');
    }
  };

  const handleReset = () => {
    setSelectedGame(null);
    setSession(null);
    setCurrentView('home');
  };

  const handleNavigate = (view) => {
    if (view === 'home') {
      handleReset();
    } else {
      setCurrentView(view);
    }
  };

  return (
    <div className="app">
      <Header onNavigate={handleNavigate} currentView={currentView} />

      <main className="app-main">
        {currentView === 'home' && !selectedGame && (
          <GameSelector onSelectGame={handleGameSelect} />
        )}

        {currentView === 'home' && selectedGame && !session && (
          <RoleSelector
            game={selectedGame}
            onSelectRole={handleRoleSelect}
            onBack={() => setSelectedGame(null)}
          />
        )}

        {currentView === 'companion' && session && (
          <CompanionView session={session} onReset={handleReset} />
        )}

        {currentView === 'stats' && session && (
          <StatsView session={session} />
        )}

        {currentView === 'stats' && !session && (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <h2>No Active Session</h2>
            <p>Select a game and role to start analyzing your stats</p>
            <button className="primary-btn" onClick={() => handleNavigate('home')}>
              Get Started
            </button>
          </div>
        )}

        {currentView === 'achievements' && (
          <AchievementsView session={session} />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-info">
            <p className="credits">
              Created by <span className="highlight">Achref Rhouma</span>
            </p>
            <p className="license">
              Licensed under the MIT License - Free to use and modify
            </p>
          </div>
          <div className="footer-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">
              GitHub
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-link">
              Twitter
            </a>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="footer-link">
              Discord
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
