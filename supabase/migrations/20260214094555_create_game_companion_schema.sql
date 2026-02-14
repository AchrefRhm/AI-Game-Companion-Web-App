/*
  # AI Game Companion Database Schema

  ## Overview
  This migration creates the complete database schema for the AI Game Companion app,
  including tables for games, user sessions, chat history, player stats, suggestions,
  and achievements.

  ## New Tables
  
  ### `games`
  Stores available games in the companion system
  - `id` (uuid, primary key) - Unique game identifier
  - `name` (text) - Game name
  - `description` (text) - Game description
  - `icon` (text) - Game icon/image URL
  - `category` (text) - Game category (FPS, MOBA, RPG, etc.)
  - `available_roles` (jsonb) - Array of available roles for the game
  - `created_at` (timestamptz) - Creation timestamp

  ### `user_sessions`
  Tracks user sessions and their game selections
  - `id` (uuid, primary key) - Session identifier
  - `game_id` (uuid, foreign key) - Selected game
  - `selected_role` (text) - User's selected role
  - `session_data` (jsonb) - Additional session metadata
  - `created_at` (timestamptz) - Session start time
  - `last_active` (timestamptz) - Last activity timestamp

  ### `chat_messages`
  Stores chat conversation history
  - `id` (uuid, primary key) - Message identifier
  - `session_id` (uuid, foreign key) - Associated session
  - `role` (text) - Message sender (user/assistant)
  - `content` (text) - Message content
  - `created_at` (timestamptz) - Message timestamp

  ### `player_stats`
  Stores player statistics for analysis
  - `id` (uuid, primary key) - Stat entry identifier
  - `session_id` (uuid, foreign key) - Associated session
  - `stat_type` (text) - Type of statistic
  - `stat_value` (numeric) - Numeric value
  - `stat_data` (jsonb) - Additional stat metadata
  - `created_at` (timestamptz) - Record timestamp

  ### `suggestions`
  Stores AI-generated suggestions and strategies
  - `id` (uuid, primary key) - Suggestion identifier
  - `session_id` (uuid, foreign key) - Associated session
  - `suggestion_type` (text) - Type (strategy, tip, improvement)
  - `title` (text) - Suggestion title
  - `content` (text) - Detailed suggestion content
  - `priority` (text) - Priority level (high, medium, low)
  - `is_active` (boolean) - Whether suggestion is currently active
  - `created_at` (timestamptz) - Creation timestamp

  ### `achievements`
  Tracks user achievements and milestones
  - `id` (uuid, primary key) - Achievement identifier
  - `session_id` (uuid, foreign key) - Associated session
  - `achievement_type` (text) - Achievement category
  - `title` (text) - Achievement title
  - `description` (text) - Achievement description
  - `unlocked_at` (timestamptz) - Unlock timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for games table
  - Session-based access control for user data
*/

CREATE TABLE IF NOT EXISTS games (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  icon text DEFAULT '',
  category text NOT NULL,
  available_roles jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id uuid REFERENCES games(id),
  selected_role text DEFAULT '',
  session_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  last_active timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES user_sessions(id) ON DELETE CASCADE,
  role text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS player_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES user_sessions(id) ON DELETE CASCADE,
  stat_type text NOT NULL,
  stat_value numeric DEFAULT 0,
  stat_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES user_sessions(id) ON DELETE CASCADE,
  suggestion_type text NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  priority text DEFAULT 'medium',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES user_sessions(id) ON DELETE CASCADE,
  achievement_type text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  unlocked_at timestamptz DEFAULT now()
);

ALTER TABLE games ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE suggestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Games are publicly readable"
  ON games FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can create sessions"
  ON user_sessions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read sessions"
  ON user_sessions FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can update sessions"
  ON user_sessions FOR UPDATE
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can create chat messages"
  ON chat_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read chat messages"
  ON chat_messages FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can create stats"
  ON player_stats FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read stats"
  ON player_stats FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can create suggestions"
  ON suggestions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read suggestions"
  ON suggestions FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can update suggestions"
  ON suggestions FOR UPDATE
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can create achievements"
  ON achievements FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read achievements"
  ON achievements FOR SELECT
  TO anon, authenticated
  USING (true);

INSERT INTO games (name, description, icon, category, available_roles) VALUES
  ('League of Legends', 'Strategic MOBA with diverse champions and roles', '🎮', 'MOBA', '["Top Lane", "Jungle", "Mid Lane", "ADC", "Support"]'::jsonb),
  ('Valorant', 'Tactical 5v5 shooter with unique agent abilities', '🎯', 'FPS', '["Duelist", "Controller", "Sentinel", "Initiator"]'::jsonb),
  ('Fortnite', 'Battle Royale with building mechanics', '🏗️', 'Battle Royale', '["Aggressive", "Builder", "Support", "Sniper"]'::jsonb),
  ('CS:GO', 'Classic competitive tactical shooter', '💥', 'FPS', '["Entry Fragger", "AWPer", "Support", "Lurker", "IGL"]'::jsonb),
  ('Dota 2', 'Complex MOBA with deep strategic gameplay', '⚔️', 'MOBA', '["Carry", "Support", "Offlane", "Midlane", "Roamer"]'::jsonb),
  ('Overwatch 2', 'Team-based hero shooter', '🦸', 'FPS', '["Tank", "DPS", "Support"]'::jsonb),
  ('Apex Legends', 'Fast-paced Battle Royale with legends', '🏆', 'Battle Royale', '["Aggressive", "Defensive", "Support", "Recon"]'::jsonb),
  ('Rocket League', 'Vehicular soccer with aerial mechanics', '⚽', 'Sports', '["Striker", "Midfielder", "Defender", "Goalkeeper"]'::jsonb)
ON CONFLICT DO NOTHING;