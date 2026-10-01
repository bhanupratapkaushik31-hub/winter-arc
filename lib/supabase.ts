import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-project.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured = () => {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_URL !== undefined &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== undefined &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder-project.supabase.co'
  );
};

// SQL Schema for Winter Arc production deployment:
export const SUPABASE_SCHEMA_SQL = `
-- WINTER ARC 92-DAY PRODUCTION DATABASE SCHEMA
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT 'Arc Initiate',
  wake_up_time TEXT NOT NULL DEFAULT '04:50',
  target_bedtime TEXT NOT NULL DEFAULT '21:45',
  fitness_level TEXT DEFAULT 'beginner',
  daily_water_target NUMERIC DEFAULT 3.5,
  daily_step_target INTEGER DEFAULT 8000,
  primary_goal TEXT,
  accent_theme TEXT DEFAULT 'ice_blue',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Daily Missions
CREATE TABLE IF NOT EXISTS daily_missions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL CHECK (day_number BETWEEN 1 AND 92),
  date DATE NOT NULL,
  theme TEXT NOT NULL,
  is_complete BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
  UNIQUE(user_id, day_number)
);

-- Daily Tasks
CREATE TABLE IF NOT EXISTS daily_tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mission_id UUID REFERENCES daily_missions(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  time_slot TEXT,
  status TEXT NOT NULL DEFAULT 'not_started',
  notes TEXT,
  xp INTEGER DEFAULT 25
);

-- Habits
CREATE TABLE IF NOT EXISTS habits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  streak INTEGER DEFAULT 0,
  best_streak INTEGER DEFAULT 0,
  target_per_week INTEGER DEFAULT 7
);

-- Habit Logs
CREATE TABLE IF NOT EXISTS habit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  habit_id UUID REFERENCES habits(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  completed BOOLEAN DEFAULT true,
  UNIQUE(habit_id, date)
);

-- Running Logs
CREATE TABLE IF NOT EXISTS running_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  distance_km NUMERIC NOT NULL,
  duration_minutes INTEGER NOT NULL,
  pace NUMERIC,
  calories INTEGER,
  perceived_effort INTEGER CHECK (perceived_effort BETWEEN 1 AND 10),
  exercise_type TEXT NOT NULL,
  notes TEXT
);

-- Night Journals
CREATE TABLE IF NOT EXISTS daily_journals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  day_number INTEGER NOT NULL,
  accomplishments TEXT,
  failures TEXT,
  why_failed TEXT,
  distractions TEXT,
  learned_today TEXT,
  proud_of TEXT,
  tomorrow_improvement TEXT,
  tomorrow_first_move TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
  UNIQUE(user_id, date)
);

-- Row Level Security (RLS) policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE habit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE running_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_journals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only read own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can only update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
`;
