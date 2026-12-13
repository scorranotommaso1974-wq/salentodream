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
  contact_email TEXT,
  contact_phone TEXT,
  website TEXT,
  address TEXT,
  notes TEXT,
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

-- ============================================================
-- Outreach Agent & Arrivals Placement Tables
-- ============================================================

CREATE TABLE IF NOT EXISTS arrival_batches (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  duration_days INTEGER DEFAULT 30,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS arrival_students (
  id SERIAL PRIMARY KEY,
  batch_id INTEGER REFERENCES arrival_batches(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  school TEXT NOT NULL,
  profile TEXT NOT NULL,
  is_minor BOOLEAN DEFAULT FALSE,
  email TEXT,
  phone TEXT,
  assigned_company_id INTEGER REFERENCES host_companies(id),
  placement_status TEXT DEFAULT 'pending' CHECK (placement_status IN ('pending', 'matched', 'confirmed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS company_outreach (
  id SERIAL PRIMARY KEY,
  batch_id INTEGER REFERENCES arrival_batches(id) ON DELETE CASCADE,
  company_id INTEGER REFERENCES host_companies(id) ON DELETE SET NULL,
  company_name TEXT NOT NULL,
  company_email TEXT NOT NULL,
  company_phone TEXT,
  company_location TEXT NOT NULL,
  profile TEXT NOT NULL,
  trainees_requested INTEGER DEFAULT 1,
  has_minors BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'draft' CHECK (
    status IN ('draft', 'sent', 'replied_available', 'replied_unavailable', 'needs_info', 'confirmed')
  ),
  subject TEXT NOT NULL,
  body_sent TEXT NOT NULL,
  reply_token TEXT NOT NULL UNIQUE,
  last_reply_text TEXT,
  last_reply_from TEXT,
  ai_classification TEXT,
  ai_suggested_reply TEXT,
  sent_at TIMESTAMPTZ,
  replied_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
