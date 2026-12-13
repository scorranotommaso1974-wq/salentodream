export type Language = 'en' | 'it' | 'es' | 'de' | 'pt';

export interface Sector {
  id: number;
  name: string;
}

export interface HostCompany {
  id: number;
  name: string;
  sector_id: number;
  location: string;
  max_trainees: number;
  description: string;
  tasks: string;
  contact_email?: string;
  contact_phone?: string;
  website?: string;
  address?: string;
  notes?: string;
  is_active: boolean;
  sectors?: {
    name: string;
  } | null;
}

export interface CulturalActivity {
  id: number;
  title: string;
  description: string;
  duration: string;
  location: string;
  icon: string;
}

export interface StaffProgram {
  id: number;
  title: string;
  type: 'course' | 'job_shadowing';
  duration_days: number;
  location: string;
  host_organization: string;
  target_audience: string;
  description: string;
  topics: string[];
}

export type RequestStatus = 'new' | 'reviewing' | 'confirmed' | 'archived';

export interface MobilityRequest {
  id?: number;
  sending_school: string;
  country: string;
  tutor_name: string;
  tutor_email: string;
  trainee_count: number;
  target_sector_id: number;
  selected_host_id?: number | null;
  selected_host_name?: string;
  start_date: string;
  end_date: string;
  ols_level: string;
  notes: string;
  status?: RequestStatus;
  created_at?: string;
}

export interface StaffRequest {
  id?: number;
  sending_institution: string;
  country: string;
  applicant_name: string;
  applicant_email: string;
  program_id: number;
  program_title?: string;
  participants_count: number;
  preferred_dates: string;
  objectives: string;
  status?: RequestStatus;
  created_at?: string;
}

export interface ContactMessage {
  id?: number;
  name: string;
  school: string;
  email: string;
  subject: string;
  message: string;
  status?: RequestStatus;
  created_at?: string;
}

export type OutreachStatus =
  | 'draft'
  | 'sent'
  | 'replied_available'
  | 'replied_unavailable'
  | 'needs_info'
  | 'confirmed';

export interface ArrivalBatch {
  id: number;
  name: string;
  city: string;
  start_date: string;
  end_date: string;
  duration_days: number;
  notes?: string;
  created_at?: string;
}

export interface ArrivalStudent {
  id: number;
  batch_id: number;
  full_name: string;
  school: string;
  profile: string;
  is_minor: boolean;
  email?: string;
  phone?: string;
  assigned_company_id?: number | null;
  placement_status: 'pending' | 'matched' | 'confirmed';
}

export interface CompanyOutreach {
  id: number;
  batch_id: number;
  batch_name?: string;
  company_id?: number | null;
  company_name: string;
  company_email: string;
  company_phone?: string;
  company_location: string;
  profile: string;
  trainees_requested: number;
  has_minors: boolean;
  status: OutreachStatus;
  subject: string;
  body_sent: string;
  reply_token: string;
  last_reply_text?: string | null;
  last_reply_from?: string | null;
  ai_classification?: string | null;
  ai_suggested_reply?: string | null;
  sent_at?: string | null;
  replied_at?: string | null;
  created_at?: string;
}
