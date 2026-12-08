-- Salento Dream | Erasmus+ VET & Staff Mobility Hub
-- Reference SQL Schema for Supabase (PostgreSQL)

CREATE TABLE IF NOT EXISTS sectors (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS host_companies (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  sector_id INTEGER REFERENCES sectors(id),
  location TEXT NOT NULL,
  max_trainees INTEGER DEFAULT 4,
  description TEXT,
  tasks TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cultural_activities (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  duration TEXT,
  location TEXT,
  icon TEXT DEFAULT '📍',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS staff_programs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('course', 'job_shadowing')),
  duration_days INTEGER DEFAULT 5,
  location TEXT NOT NULL,
  host_organization TEXT,
  target_audience TEXT,
  description TEXT,
  topics TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS mobility_requests (
  id SERIAL PRIMARY KEY,
  sending_school TEXT NOT NULL,
  country TEXT NOT NULL,
  tutor_name TEXT NOT NULL,
  tutor_email TEXT NOT NULL,
  trainee_count INTEGER NOT NULL,
  target_sector_id INTEGER REFERENCES sectors(id),
  selected_host_id INTEGER REFERENCES host_companies(id),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  ols_level TEXT,
  notes TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS staff_requests (
  id SERIAL PRIMARY KEY,
  sending_institution TEXT NOT NULL,
  country TEXT NOT NULL,
  applicant_name TEXT NOT NULL,
  applicant_email TEXT NOT NULL,
  program_id INTEGER REFERENCES staff_programs(id),
  participants_count INTEGER DEFAULT 1,
  preferred_dates TEXT,
  objectives TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  school TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
