import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function AchievementsView({ session }) {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAchievements();
  }, [session]);

  async function loadAchievements() {
    if (!session) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .eq('session_id', session.id)
      .order('unlocked_at', { ascending: false });

    if (!error && data) {
      setAchievements(data);
    }

    setLoading(false);
  }

  const allAchievements = [
    {
      id: 'first_steps',
      title: 'First Steps',
      description: 'Start your first gaming session',
      icon: '👣',
      unlocked: achievements.some(a => a.achievement_type === 'first_session')
    },
    {
      id: 'chatty',
      title: 'Chatty Champion',
      description: 'Send 10 messages to AI companion',
      icon: '💬',
      unlocked: achievements.some(a => a.title === 'Chatty Champion')
    },
    {
      id: 'knowledge',
      title: 'Knowledge Seeker',
      description: 'Send 50 messages - dedicated learner!',
      icon: '📚',
      unlocked: achievements.some(a => a.title === 'Knowledge Seeker')
    },
    {
      id: 'analyzer',
      title: 'Stats Analyzer',
      description: 'Analyze your player statistics',
      icon: '📊',
      unlocked: achievements.some(a => a.achievement_type === 'stats_analysis')
    },
    {
      id: 'strategist',
      title: 'Master Strategist',
      description: 'Generate 10 strategies',
      icon: '🎯',
      unlocked: achievements.some(a => a.achievement_type === 'strategy_master')
    },
    {
      id: 'versatile',
      title: 'Versatile Player',
      description: 'Try 3 different games',
      icon: '🎮',
      unlocked: achievements.some(a => a.achievement_type === 'multi_game')
    },
    {
      id: 'explorer',
      title: 'Role Explorer',
      description: 'Try 5 different roles',
      icon: '🗺️',
      unlocked: achievements.some(a => a.achievement_type === 'role_explorer')
    },
    {
      id: 'dedicated',
      title: 'Dedicated Gamer',
      description: 'Use companion for 7 days',
      icon: '⭐',
      unlocked: achievements.some(a => a.achievement_type === 'dedication')
    }
  ];

  const unlockedCount = allAchievements.filter(a => a.unlocked).length;
  const progress = (unlockedCount / allAchievements.length) * 100;

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading achievements...</p>
      </div>
    );
  }

  return (
    <div className="achievements-view fade-in">
      <div className="achievements-header">
        <h2 className="section-title">
          <span className="section-icon">🏆</span>
          Achievements
        </h2>
        <p className="section-subtitle">Track your progress and unlock rewards</p>
      </div>

      <div className="progress-section">
        <div className="progress-info">
          <div className="progress-count">
            <span className="current">{unlockedCount}</span>
            <span className="separator">/</span>
            <span className="total">{allAchievements.length}</span>
          </div>
          <div className="progress-label">Achievements Unlocked</div>
        </div>

        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}>
            <div className="progress-shimmer"></div>
          </div>
          <div className="progress-percentage">{Math.round(progress)}%</div>
        </div>
      </div>

      <div className="achievements-grid">
        {allAchievements.map((achievement, index) => (
          <div
            key={achievement.id}
            className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'} scale-in`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="achievement-icon">
              {achievement.unlocked ? (
                <span className="icon-unlocked">{achievement.icon}</span>
              ) : (
                <span className="icon-locked">🔒</span>
              )}
            </div>

            <div className="achievement-info">
              <h3 className="achievement-title">{achievement.title}</h3>
              <p className="achievement-description">{achievement.description}</p>
            </div>

            {achievement.unlocked && (
              <div className="unlocked-badge">
                <span>✓</span>
              </div>
            )}

            {!achievement.unlocked && (
              <div className="locked-overlay">
                <span className="lock-icon">🔒</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {achievements.length > 0 && (
        <div className="recent-unlocks">
          <h3>Recent Unlocks</h3>
          <div className="recent-list">
            {achievements.slice(0, 3).map((achievement, index) => (
              <div key={achievement.id} className="recent-item slide-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <span className="recent-icon">🎉</span>
                <div className="recent-info">
                  <div className="recent-title">{achievement.title}</div>
                  <div className="recent-time">
                    {new Date(achievement.unlocked_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
