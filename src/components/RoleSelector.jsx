import { useState } from 'react';

export default function RoleSelector({ game, onSelectRole, onBack }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const roles = JSON.parse(game.available_roles);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setTimeout(() => {
      onSelectRole(role);
    }, 500);
  };

  return (
    <div className="role-selector fade-in">
      <button className="back-btn" onClick={onBack}>
        ← Back to Games
      </button>

      <div className="selector-header">
        <div className="game-badge">
          <span className="game-icon-large">{game.icon}</span>
          <div>
            <h2 className="section-title">{game.name}</h2>
            <p className="section-subtitle">Select your role</p>
          </div>
        </div>
      </div>

      <div className="roles-grid">
        {roles.map((role, index) => (
          <div
            key={role}
            className={`role-card slide-in-up ${selectedRole === role ? 'selected' : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => handleRoleSelect(role)}
          >
            <div className="role-icon">
              {getRoleIcon(role)}
            </div>
            <h3 className="role-name">{role}</h3>
            <div className="role-indicator"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function getRoleIcon(role) {
  const icons = {
    'Top Lane': '⚔️',
    'Jungle': '🌲',
    'Mid Lane': '🔮',
    'ADC': '🏹',
    'Support': '🛡️',
    'Duelist': '⚡',
    'Controller': '🌊',
    'Sentinel': '🔒',
    'Initiator': '💥',
    'Aggressive': '🔥',
    'Builder': '🏗️',
    'Sniper': '🎯',
    'Entry Fragger': '💣',
    'AWPer': '🔫',
    'Lurker': '👻',
    'IGL': '👑',
    'Carry': '💎',
    'Offlane': '⚔️',
    'Midlane': '✨',
    'Roamer': '🏃',
    'Tank': '🛡️',
    'DPS': '💥',
    'Defensive': '🏰',
    'Recon': '👁️',
    'Striker': '⚡',
    'Midfielder': '⚽',
    'Defender': '🛡️',
    'Goalkeeper': '🧤'
  };
  return icons[role] || '🎮';
}
