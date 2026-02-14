import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function StatsView({ session }) {
  const [stats, setStats] = useState({
    kills: '',
    deaths: '',
    assists: '',
    winRate: '',
    gamesPlayed: ''
  });
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleInputChange = (field, value) => {
    setStats(prev => ({ ...prev, [field]: value }));
  };

  const analyzeStats = async () => {
    setAnalyzing(true);

    const kda = stats.deaths > 0
      ? ((Number(stats.kills) + Number(stats.assists)) / Number(stats.deaths)).toFixed(2)
      : 'Perfect';

    await supabase.from('player_stats').insert([
      {
        session_id: session.id,
        stat_type: 'kills',
        stat_value: Number(stats.kills),
        stat_data: { timestamp: new Date().toISOString() }
      },
      {
        session_id: session.id,
        stat_type: 'deaths',
        stat_value: Number(stats.deaths),
        stat_data: { timestamp: new Date().toISOString() }
      },
      {
        session_id: session.id,
        stat_type: 'assists',
        stat_value: Number(stats.assists),
        stat_data: { timestamp: new Date().toISOString() }
      }
    ]);

    const recommendations = generateRecommendations(stats, kda);

    setAnalysis({
      kda,
      recommendations,
      grade: getPerformanceGrade(kda, stats.winRate)
    });

    setAnalyzing(false);
  };

  const isFormValid = stats.kills && stats.deaths && stats.assists;

  return (
    <div className="stats-view fade-in">
      <div className="stats-header">
        <h2 className="section-title">
          <span className="section-icon">📊</span>
          Stats Analyzer
        </h2>
        <p className="section-subtitle">Input your stats for personalized analysis</p>
      </div>

      <div className="stats-container">
        <div className="stats-input-section">
          <div className="input-group">
            <label className="input-label">
              <span className="label-icon">⚔️</span>
              Kills
            </label>
            <input
              type="number"
              value={stats.kills}
              onChange={(e) => handleInputChange('kills', e.target.value)}
              placeholder="Enter kills..."
              className="stat-input"
            />
          </div>

          <div className="input-group">
            <label className="input-label">
              <span className="label-icon">💀</span>
              Deaths
            </label>
            <input
              type="number"
              value={stats.deaths}
              onChange={(e) => handleInputChange('deaths', e.target.value)}
              placeholder="Enter deaths..."
              className="stat-input"
            />
          </div>

          <div className="input-group">
            <label className="input-label">
              <span className="label-icon">🤝</span>
              Assists
            </label>
            <input
              type="number"
              value={stats.assists}
              onChange={(e) => handleInputChange('assists', e.target.value)}
              placeholder="Enter assists..."
              className="stat-input"
            />
          </div>

          <div className="input-group">
            <label className="input-label">
              <span className="label-icon">🏆</span>
              Win Rate (%)
            </label>
            <input
              type="number"
              value={stats.winRate}
              onChange={(e) => handleInputChange('winRate', e.target.value)}
              placeholder="Enter win rate..."
              className="stat-input"
            />
          </div>

          <div className="input-group">
            <label className="input-label">
              <span className="label-icon">🎮</span>
              Games Played
            </label>
            <input
              type="number"
              value={stats.gamesPlayed}
              onChange={(e) => handleInputChange('gamesPlayed', e.target.value)}
              placeholder="Enter games played..."
              className="stat-input"
            />
          </div>

          <button
            className={`analyze-btn ${analyzing ? 'analyzing' : ''}`}
            onClick={analyzeStats}
            disabled={!isFormValid || analyzing}
          >
            {analyzing ? (
              <>
                <span className="spinner"></span>
                Analyzing...
              </>
            ) : (
              <>
                <span>🔍</span>
                Analyze Stats
              </>
            )}
          </button>
        </div>

        {analysis && (
          <div className="analysis-results scale-in">
            <div className="results-header">
              <h3>Analysis Results</h3>
              <div className="grade-badge" style={{ background: getGradeColor(analysis.grade) }}>
                {analysis.grade}
              </div>
            </div>

            <div className="kda-display">
              <div className="kda-label">Your K/D/A Ratio</div>
              <div className="kda-value">{analysis.kda}</div>
            </div>

            <div className="recommendations">
              <h4>Recommendations</h4>
              {analysis.recommendations.map((rec, index) => (
                <div key={index} className="recommendation-card slide-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="rec-icon">{rec.icon}</div>
                  <div className="rec-content">
                    <h5>{rec.title}</h5>
                    <p>{rec.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function generateRecommendations(stats, kda) {
  const recommendations = [];

  if (Number(stats.deaths) > Number(stats.kills)) {
    recommendations.push({
      icon: '🛡️',
      title: 'Focus on Survival',
      description: 'Your death count is high. Play safer, position better, and avoid unnecessary risks.'
    });
  }

  if (Number(stats.assists) < Number(stats.kills) / 2) {
    recommendations.push({
      icon: '🤝',
      title: 'Team Coordination',
      description: 'Work more with your team. Set up plays and support teammates for more assists.'
    });
  }

  if (parseFloat(kda) < 2) {
    recommendations.push({
      icon: '📈',
      title: 'Improve K/D Ratio',
      description: 'Focus on trading efficiently. Take favorable fights and disengage when outnumbered.'
    });
  } else {
    recommendations.push({
      icon: '⭐',
      title: 'Maintain Excellence',
      description: 'Great K/D ratio! Keep up the good work and mentor struggling teammates.'
    });
  }

  if (stats.winRate && Number(stats.winRate) < 50) {
    recommendations.push({
      icon: '🎯',
      title: 'Focus on Objectives',
      description: 'Stats look good but wins matter most. Prioritize objectives over kills.'
    });
  }

  recommendations.push({
    icon: '🎓',
    title: 'Continuous Learning',
    description: 'Watch replays, study pro players, and always look for ways to improve.'
  });

  return recommendations;
}

function getPerformanceGrade(kda, winRate) {
  const kdaNum = parseFloat(kda);
  const wr = Number(winRate) || 50;

  if (kdaNum >= 3 && wr >= 55) return 'S+';
  if (kdaNum >= 2.5 && wr >= 52) return 'S';
  if (kdaNum >= 2 && wr >= 50) return 'A';
  if (kdaNum >= 1.5) return 'B';
  if (kdaNum >= 1) return 'C';
  return 'D';
}

function getGradeColor(grade) {
  const colors = {
    'S+': 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
    'S': 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
    'A': 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)',
    'B': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'C': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'D': 'linear-gradient(135deg, #9fa4a8 0%, #6c757d 100%)'
  };
  return colors[grade] || colors['C'];
}
