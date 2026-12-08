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
  selected_host_id: number;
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
