import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import ChatInterface from './ChatInterface';
import SuggestionsPanel from './SuggestionsPanel';
import StrategyGenerator from './StrategyGenerator';

export default function CompanionView({ session, onReset }) {
  const [suggestions, setSuggestions] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);

  useEffect(() => {
    loadSessionData();
    generateInitialStrategies();
  }, [session]);

  async function loadSessionData() {
    const { data: messages } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('session_id', session.id)
      .order('created_at', { ascending: true });

    if (messages) {
      setChatMessages(messages);
    }

    const { data: suggestionsData } = await supabase
      .from('suggestions')
      .select('*')
      .eq('session_id', session.id)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(5);

    if (suggestionsData) {
      setSuggestions(suggestionsData);
    }
  }

  async function generateInitialStrategies() {
    const strategies = getStrategiesForRole(session.game.name, session.selected_role);

    for (const strategy of strategies) {
      await supabase.from('suggestions').insert({
        session_id: session.id,
        suggestion_type: strategy.type,
        title: strategy.title,
        content: strategy.content,
        priority: strategy.priority
      });
    }

    loadSessionData();
  }

  async function handleSendMessage(content) {
    const userMessage = {
      session_id: session.id,
      role: 'user',
      content
    };

    await supabase.from('chat_messages').insert(userMessage);

    const aiResponse = generateAIResponse(content, session);

    await supabase.from('chat_messages').insert({
      session_id: session.id,
      role: 'assistant',
      content: aiResponse
    });

    await checkForAchievements(session.id);
    loadSessionData();
  }

  return (
    <div className="companion-view fade-in">
      <div className="companion-header">
        <div className="session-info">
          <span className="game-icon-badge">{session.game.icon}</span>
          <div>
            <h2>{session.game.name}</h2>
            <p className="role-badge">{session.selected_role}</p>
          </div>
        </div>
        <button className="reset-btn" onClick={onReset}>
          Change Game
        </button>
      </div>

      <div className="companion-layout">
        <div className="main-content">
          <StrategyGenerator
            session={session}
            onRefresh={loadSessionData}
          />
          <ChatInterface
            messages={chatMessages}
            onSendMessage={handleSendMessage}
          />
        </div>

        <SuggestionsPanel
          suggestions={suggestions}
          onRefresh={loadSessionData}
        />
      </div>
    </div>
  );
}

function getStrategiesForRole(gameName, role) {
  const strategies = {
    'League of Legends': {
      'Top Lane': [
        { type: 'strategy', title: 'Wave Management', content: 'Master freeze, slow push, and fast push techniques to control lane pressure', priority: 'high' },
        { type: 'tip', title: 'Vision Control', content: 'Place wards in river bush and tri-bush to spot enemy jungler', priority: 'medium' },
        { type: 'improvement', title: 'Trading Stance', content: 'Position aggressively when enemy goes for CS to get free damage', priority: 'high' }
      ],
      'Jungle': [
        { type: 'strategy', title: 'Pathing Efficiency', content: 'Plan routes that minimize travel time and maximize farm', priority: 'high' },
        { type: 'tip', title: 'Gank Timing', content: 'Look for ganks when enemy laners push past river without vision', priority: 'high' },
        { type: 'improvement', title: 'Objective Control', content: 'Always have smite ready 30 seconds before dragon/baron spawns', priority: 'medium' }
      ],
      'Mid Lane': [
        { type: 'strategy', title: 'Roaming Windows', content: 'Push wave then roam when enemy recalls or is low', priority: 'high' },
        { type: 'tip', title: 'Priority Management', content: 'Maintain lane priority before objectives spawn', priority: 'high' },
        { type: 'improvement', title: 'CS & Harass', content: 'Practice last-hitting while poking enemy laner', priority: 'medium' }
      ]
    },
    'Valorant': {
      'Duelist': [
        { type: 'strategy', title: 'Entry Fragging', content: 'Use abilities to create space and take first contact', priority: 'high' },
        { type: 'tip', title: 'Positioning', content: 'Always have an escape route before aggressive plays', priority: 'high' },
        { type: 'improvement', title: 'Aim Training', content: 'Practice crosshair placement at head level', priority: 'medium' }
      ],
      'Controller': [
        { type: 'strategy', title: 'Smoke Timing', content: 'Use smokes to cut off angles and enable site takes', priority: 'high' },
        { type: 'tip', title: 'Map Control', content: 'Deny vision and information with well-placed utility', priority: 'medium' },
        { type: 'improvement', title: 'Utility Economy', content: 'Save utility for crucial post-plant or retake situations', priority: 'high' }
      ]
    },
    'Fortnite': {
      'Builder': [
        { type: 'strategy', title: 'High Ground Retakes', content: 'Practice cone jumps and double edits for quick retakes', priority: 'high' },
        { type: 'tip', title: 'Material Management', content: 'Always farm to max materials before final circles', priority: 'medium' },
        { type: 'improvement', title: 'Edit Speed', content: 'Train edit courses to improve building flow', priority: 'high' }
      ]
    },
    'CS:GO': {
      'AWPer': [
        { type: 'strategy', title: 'Angle Holding', content: 'Hold off-angles and pre-aim common positions', priority: 'high' },
        { type: 'tip', title: 'Economy Impact', content: 'Survive rounds to maintain AWP advantage', priority: 'high' },
        { type: 'improvement', title: 'Flick Accuracy', content: 'Practice AWP flicks in aim training maps', priority: 'medium' }
      ],
      'Entry Fragger': [
        { type: 'strategy', title: 'Site Execution', content: 'Lead team into sites with utility support', priority: 'high' },
        { type: 'tip', title: 'Trade Setup', content: 'Position so teammates can trade your death', priority: 'high' },
        { type: 'improvement', title: 'Spray Control', content: 'Master first 10 bullets of AK and M4', priority: 'medium' }
      ]
    }
  };

  const gameStrats = strategies[gameName] || {};
  const roleStrats = gameStrats[role] || [];

  if (roleStrats.length === 0) {
    return [
      { type: 'strategy', title: 'Game Fundamentals', content: 'Focus on consistent practice and learning from mistakes', priority: 'high' },
      { type: 'tip', title: 'Communication', content: 'Clear callouts help team coordination', priority: 'medium' },
      { type: 'improvement', title: 'Adaptability', content: 'Adjust your playstyle based on enemy patterns', priority: 'medium' }
    ];
  }

  return roleStrats;
}

function generateAIResponse(userMessage, session) {
  const message = userMessage.toLowerCase();
  const { game, selected_role } = session;

  if (message.includes('strat') || message.includes('how') || message.includes('should')) {
    return `For ${selected_role} in ${game.name}, focus on positioning and communication. Key strategy: Control your area of responsibility while staying ready to support teammates. Remember to adapt based on enemy behavior!`;
  }

  if (message.includes('improve') || message.includes('better') || message.includes('tips')) {
    return `To improve as ${selected_role}: 1) Review your replays to spot mistakes, 2) Practice mechanical skills daily, 3) Study pro players in your role, 4) Focus on consistency over flashy plays. Small improvements compound over time!`;
  }

  if (message.includes('counter') || message.includes('against')) {
    return `When facing tough matchups as ${selected_role}, focus on: 1) Playing safe and scaling, 2) Calling for team support, 3) Adapting your build/loadout, 4) Exploiting enemy mistakes. Don't force plays when behind!`;
  }

  if (message.includes('team') || message.includes('communicate')) {
    return `Team coordination tips for ${selected_role}: Use clear, concise callouts. Share information about enemy positions and cooldowns. Coordinate your actions with teammates. Maintain a positive attitude even when losing!`;
  }

  return `Great question! As ${selected_role} in ${game.name}, remember to stay focused on your win conditions. Practice consistently, learn from each game, and don't get discouraged by losses. Every pro started as a beginner. Keep grinding!`;
}

async function checkForAchievements(sessionId) {
  const { data: messageCount } = await supabase
    .from('chat_messages')
    .select('id', { count: 'exact' })
    .eq('session_id', sessionId);

  const achievements = [];

  if (messageCount && messageCount.length === 10) {
    achievements.push({
      session_id: sessionId,
      achievement_type: 'engagement',
      title: 'Chatty Champion',
      description: 'Sent 10 messages to the AI companion'
    });
  }

  if (messageCount && messageCount.length === 50) {
    achievements.push({
      session_id: sessionId,
      achievement_type: 'engagement',
      title: 'Knowledge Seeker',
      description: 'Sent 50 messages - you are dedicated!'
    });
  }

  if (achievements.length > 0) {
    await supabase.from('achievements').insert(achievements);
  }
}
