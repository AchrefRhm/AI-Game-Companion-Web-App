import { useState } from 'react';

export default function SuggestionsPanel({ suggestions, onRefresh }) {
  const [expandedId, setExpandedId] = useState(null);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ff4444';
      case 'medium':
        return '#ffaa00';
      case 'low':
        return '#00ff88';
      default:
        return '#00ff88';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'strategy':
        return '🎯';
      case 'tip':
        return '💡';
      case 'improvement':
        return '📈';
      default:
        return '✨';
    }
  };

  return (
    <div className="suggestions-panel slide-in-right">
      <div className="panel-header">
        <h3>
          <span className="panel-icon">⚡</span>
          Live Suggestions
        </h3>
        <button className="refresh-btn" onClick={onRefresh}>
          🔄
        </button>
      </div>

      <div className="suggestions-list">
        {suggestions.length === 0 && (
          <div className="empty-suggestions">
            <div className="empty-icon">💭</div>
            <p>No active suggestions yet</p>
          </div>
        )}

        {suggestions.map((suggestion, index) => (
          <div
            key={suggestion.id}
            className={`suggestion-card bounce-in ${expandedId === suggestion.id ? 'expanded' : ''}`}
            style={{
              animationDelay: `${index * 0.1}s`,
              borderLeft: `3px solid ${getPriorityColor(suggestion.priority)}`
            }}
            onClick={() => setExpandedId(expandedId === suggestion.id ? null : suggestion.id)}
          >
            <div className="suggestion-header">
              <span className="suggestion-type">{getTypeIcon(suggestion.suggestion_type)}</span>
              <span className="suggestion-title">{suggestion.title}</span>
              <span
                className="priority-badge"
                style={{ backgroundColor: getPriorityColor(suggestion.priority) }}
              >
                {suggestion.priority}
              </span>
            </div>

            {expandedId === suggestion.id && (
              <div className="suggestion-content fade-in">
                {suggestion.content}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="panel-footer">
        <div className="legend">
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ff4444' }}></span>
            <span>High Priority</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ffaa00' }}></span>
            <span>Medium</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#00ff88' }}></span>
            <span>Low</span>
          </div>
        </div>
      </div>
    </div>
  );
}
