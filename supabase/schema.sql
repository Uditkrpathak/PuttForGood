-- 00. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 01. CHARITIES TABLE
CREATE TABLE IF NOT EXISTS charities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  impact_goal TEXT,
  location TEXT,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 02. PROFILES TABLE (Extends Auth.Users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  subscription_status TEXT DEFAULT 'inactive', -- 'active', 'inactive', 'lapsed'
  renewal_date TIMESTAMPTZ,
  selected_charity_id UUID REFERENCES charities(id),
  charity_percentage NUMERIC DEFAULT 10, -- Minimum 10%
  is_admin BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 03. GOLF SCORES TABLE (Rolling 5 Logic)
CREATE TABLE IF NOT EXISTS golf_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  score_value INTEGER CHECK (score_value >= 1 AND score_value <= 45),
  played_at DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 04. DRAWS TABLE
CREATE TABLE IF NOT EXISTS draws (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  draw_month TEXT NOT NULL, -- e.g., 'April 2024'
  winning_numbers INTEGER[] NOT NULL,
  total_pool NUMERIC DEFAULT 0,
  jackpot_amount NUMERIC DEFAULT 0,
  is_published BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'simulated', -- 'simulated', 'published'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 05. WINNERS TABLE
CREATE TABLE IF NOT EXISTS winners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  draw_id UUID REFERENCES draws(id),
  user_id UUID REFERENCES auth.users(id),
  match_type TEXT NOT NULL, -- '5-number', '4-number', '3-number'
  prize_amount NUMERIC NOT NULL,
  proof_url TEXT,
  verification_status TEXT DEFAULT 'pending', -- 'pending', 'verified', 'rejected'
  payment_status TEXT DEFAULT 'pending', -- 'pending', 'paid'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 06. FUNCTIONS & TRIGGERS
-- Create a trigger to automatically create a profile entry when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (new.id, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 07. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE charities ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE golf_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners ENABLE ROW LEVEL SECURITY;

-- Charities: Everyone can read active charities
CREATE POLICY "Public Read Active Charities" ON charities 
  FOR SELECT USING (is_active = true);

-- Profiles: Users can read/edit their own profile
CREATE POLICY "Users can view their own profile" ON profiles 
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles 
  FOR UPDATE USING (auth.uid() = id);

-- Golf Scores: Users can read/edit their own scores
CREATE POLICY "Users Manage Own Scores" ON golf_scores 
  FOR ALL USING (auth.uid() = user_id);

-- Winners: Users can read their own winnings
CREATE POLICY "Users Read Own Winnings" ON winners 
  FOR SELECT USING (auth.uid() = user_id);
