import { useState, useEffect } from 'react';

export default function Header({ onNavigate, currentView }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-icon">🎮</div>
          <h1 className="logo-text neon-pulse">
            AI GAME COMPANION
          </h1>
        </div>

        <nav className="nav-menu">
          <button
            className={`nav-btn ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            <span className="nav-icon">🏠</span>
            <span>Home</span>
          </button>
          <button
            className={`nav-btn ${currentView === 'companion' ? 'active' : ''}`}
            onClick={() => onNavigate('companion')}
          >
            <span className="nav-icon">🤖</span>
            <span>Companion</span>
          </button>
          <button
            className={`nav-btn ${currentView === 'stats' ? 'active' : ''}`}
            onClick={() => onNavigate('stats')}
          >
            <span className="nav-icon">📊</span>
            <span>Stats</span>
          </button>
          <button
            className={`nav-btn ${currentView === 'achievements' ? 'active' : ''}`}
            onClick={() => onNavigate('achievements')}
          >
            <span className="nav-icon">🏆</span>
            <span>Achievements</span>
          </button>
        </nav>

        <div className="header-status">
          <div className="status-indicator">
            <span className="status-dot"></span>
            <span>ONLINE</span>
          </div>
          <div className="time-display">
            {time.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </header>
  );
}
