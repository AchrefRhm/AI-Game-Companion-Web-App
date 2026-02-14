import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function StrategyGenerator({ session, onRefresh }) {
  const [generating, setGenerating] = useState(false);

  const generateNewStrategy = async () => {
    setGenerating(true);

    const strategies = [
      {
        type: 'strategy',
        title: 'Adaptive Playstyle',
        content: 'Adjust your strategy based on team composition and enemy patterns. Be flexible!',
        priority: 'high'
      },
      {
        type: 'tip',
        title: 'Mental Game',
        content: 'Take breaks between games to stay focused. Mental fatigue affects performance.',
        priority: 'medium'
      },
      {
        type: 'improvement',
        title: 'Review & Learn',
        content: 'Watch your replays to identify mistakes and opportunities you missed.',
        priority: 'high'
      },
      {
        type: 'strategy',
        title: 'Resource Management',
        content: 'Track important cooldowns and resources. Information is power!',
        priority: 'medium'
      },
      {
        type: 'tip',
        title: 'Map Awareness',
        content: 'Constantly check minimap/radar. Awareness prevents ganks and creates opportunities.',
        priority: 'high'
      }
    ];

    const randomStrategy = strategies[Math.floor(Math.random() * strategies.length)];

    await supabase.from('suggestions').insert({
      session_id: session.id,
      suggestion_type: randomStrategy.type,
      title: randomStrategy.title,
      content: randomStrategy.content,
      priority: randomStrategy.priority
    });

    setTimeout(() => {
      setGenerating(false);
      onRefresh();
    }, 1000);
  };

  return (
    <div className="strategy-generator">
      <div className="generator-header">
        <div className="header-content">
          <h3>
            <span className="header-icon">🎯</span>
            Strategy Generator
          </h3>
          <p>Generate personalized strategies and tips for your gameplay</p>
        </div>
        <button
          className={`generate-btn ${generating ? 'generating' : ''}`}
          onClick={generateNewStrategy}
          disabled={generating}
        >
          {generating ? (
            <>
              <span className="spinner"></span>
              Generating...
            </>
          ) : (
            <>
              <span>✨</span>
              Generate Strategy
            </>
          )}
        </button>
      </div>

      <div className="generator-stats">
        <div className="stat-card">
          <div className="stat-icon">🎮</div>
          <div className="stat-info">
            <div className="stat-label">Game</div>
            <div className="stat-value">{session.game.name}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚔️</div>
          <div className="stat-info">
            <div className="stat-label">Role</div>
            <div className="stat-value">{session.selected_role}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <div className="stat-label">Focus</div>
            <div className="stat-value">Improvement</div>
          </div>
        </div>
      </div>
    </div>
  );
}
