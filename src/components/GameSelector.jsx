import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function GameSelector({ onSelectGame }) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredGame, setHoveredGame] = useState(null);

  useEffect(() => {
    fetchGames();
  }, []);

  async function fetchGames() {
    const { data, error } = await supabase
      .from('games')
      .select('*')
      .order('name');

    if (!error && data) {
      setGames(data);
    }
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading games...</p>
      </div>
    );
  }

  return (
    <div className="game-selector fade-in">
      <div className="selector-header">
        <h2 className="section-title">SELECT YOUR GAME</h2>
        <p className="section-subtitle">Choose your battlefield</p>
      </div>

      <div className="games-grid">
        {games.map((game, index) => (
          <div
            key={game.id}
            className="game-card scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
            onMouseEnter={() => setHoveredGame(game.id)}
            onMouseLeave={() => setHoveredGame(null)}
            onClick={() => onSelectGame(game)}
          >
            <div className={`card-glow ${hoveredGame === game.id ? 'active' : ''}`}></div>
            <div className="game-icon">{game.icon}</div>
            <h3 className="game-name">{game.name}</h3>
            <p className="game-category">{game.category}</p>
            <p className="game-description">{game.description}</p>
            <div className="card-footer">
              <span className="roles-count">
                {JSON.parse(game.available_roles).length} Roles
              </span>
              <button className="select-btn">
                SELECT →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
