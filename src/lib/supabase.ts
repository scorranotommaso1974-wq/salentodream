import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  HostCompany,
  CulturalActivity,
  StaffProgram,
  MobilityRequest,
  StaffRequest,
  ContactMessage,
  RequestStatus,
} from '@/types/database';
import {
  MOCK_COMPANIES,
  MOCK_ACTIVITIES,
  MOCK_STAFF_PROGRAMS,
  MOCK_LEARNER_REQUESTS,
  MOCK_STAFF_REQUESTS,
  MOCK_CONTACT_MESSAGES,
} from './mockData';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

// In-memory store for demo/fallback mode so submissions appear immediately in /admin
const globalStore = globalThis as unknown as {
  __salentoLearnerRequests?: MobilityRequest[];
  __salentoStaffRequests?: StaffRequest[];
  __salentoContactMessages?: ContactMessage[];
};

if (!globalStore.__salentoLearnerRequests) {
  globalStore.__salentoLearnerRequests = [...MOCK_LEARNER_REQUESTS];
}
if (!globalStore.__salentoStaffRequests) {
  globalStore.__salentoStaffRequests = [...MOCK_STAFF_REQUESTS];
}
if (!globalStore.__salentoContactMessages) {
  globalStore.__salentoContactMessages = [...MOCK_CONTACT_MESSAGES];
}

export async function fetchHostCompanies(): Promise<{ data: HostCompany[]; source: 'supabase' | 'demo' }> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('host_companies')
        .select('*, sectors(name)')
        .eq('is_active', true);
      if (!error && data && data.length > 0) {
        return { data: data as HostCompany[], source: 'supabase' };
      }
    } catch {
      // Fallback to demo data
    }
  }
  return { data: MOCK_COMPANIES, source: 'demo' };
}

export async function fetchCulturalActivities(): Promise<{ data: CulturalActivity[]; source: 'supabase' | 'demo' }> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('cultural_activities')
        .select('*')
        .order('id', { ascending: true });
      if (!error && data && data.length > 0) {
        return { data: data as CulturalActivity[], source: 'supabase' };
      }
    } catch {
      // Fallback to demo data
    }
  }
  return { data: MOCK_ACTIVITIES, source: 'demo' };
}

export async function fetchStaffPrograms(): Promise<{ data: StaffProgram[]; source: 'supabase' | 'demo' }> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('staff_programs')
        .select('*')
        .order('id', { ascending: true });
      if (!error && data && data.length > 0) {
        return { data: data as StaffProgram[], source: 'supabase' };
      }
    } catch {
      // Fallback to demo data
    }
  }
  return { data: MOCK_STAFF_PROGRAMS, source: 'demo' };
}

export async function saveLearnerRequest(
  payload: MobilityRequest
): Promise<{ success: boolean; source: 'supabase' | 'demo'; error?: string }> {
  const record: MobilityRequest = {
    ...payload,
    id: Date.now(),
    status: 'new',
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { error } = await supabase.from('mobility_requests').insert([
        {
          sending_school: payload.sending_school,
          country: payload.country,
          tutor_name: payload.tutor_name,
          tutor_email: payload.tutor_email,
          trainee_count: payload.trainee_count,
          target_sector_id: payload.target_sector_id,
          selected_host_id: payload.selected_host_id,
          start_date: payload.start_date,
          end_date: payload.end_date,
          ols_level: payload.ols_level,
          notes: payload.notes,
        },
      ]);
      if (!error) {
        globalStore.__salentoLearnerRequests?.unshift(record);
        return { success: true, source: 'supabase' };
      }
    } catch {
      // Fall through to demo store
    }
  }

  globalStore.__salentoLearnerRequests?.unshift(record);
  return { success: true, source: 'demo' };
}

export async function saveStaffRequest(
  payload: StaffRequest
): Promise<{ success: boolean; source: 'supabase' | 'demo'; error?: string }> {
  const record: StaffRequest = {
    ...payload,
    id: Date.now(),
    status: 'new',
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { error } = await supabase.from('staff_requests').insert([
        {
          sending_institution: payload.sending_institution,
          country: payload.country,
          applicant_name: payload.applicant_name,
          applicant_email: payload.applicant_email,
          program_id: payload.program_id,
          participants_count: payload.participants_count,
          preferred_dates: payload.preferred_dates,
          objectives: payload.objectives,
        },
      ]);
      if (!error) {
        globalStore.__salentoStaffRequests?.unshift(record);
        return { success: true, source: 'supabase' };
      }
    } catch {
      // Fall through to demo store
    }
  }

  globalStore.__salentoStaffRequests?.unshift(record);
  return { success: true, source: 'demo' };
}

export async function saveContactMessage(
  payload: ContactMessage
): Promise<{ success: boolean; source: 'supabase' | 'demo' }> {
  const record: ContactMessage = {
    ...payload,
    id: Date.now(),
    status: 'new',
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: payload.name,
          school: payload.school,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
        },
      ]);
      if (!error) {
        globalStore.__salentoContactMessages?.unshift(record);
        return { success: true, source: 'supabase' };
      }
    } catch {
      // Fall through to demo store
    }
  }

  globalStore.__salentoContactMessages?.unshift(record);
  return { success: true, source: 'demo' };
}

export async function getAdminData() {
  let learners = globalStore.__salentoLearnerRequests || [];
  let staff = globalStore.__salentoStaffRequests || [];
  const contacts = globalStore.__salentoContactMessages || [];

  if (supabase) {
    try {
      const [lRes, sRes] = await Promise.all([
        supabase.from('mobility_requests').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('staff_requests').select('*').order('created_at', { ascending: false }).limit(50),
      ]);
      if (!lRes.error && lRes.data && lRes.data.length > 0) {
        learners = lRes.data as MobilityRequest[];
      }
      if (!sRes.error && sRes.data && sRes.data.length > 0) {
        staff = sRes.data as StaffRequest[];
      }
    } catch {
      // Use in-memory fallback
    }
  }

  return { learners, staff, contacts };
}

export function updateLocalRequestStatus(
  type: 'learner' | 'staff' | 'contact',
  id: number,
  status: RequestStatus
) {
  if (type === 'learner' && globalStore.__salentoLearnerRequests) {
    globalStore.__salentoLearnerRequests = globalStore.__salentoLearnerRequests.map((r) =>
      r.id === id ? { ...r, status } : r
    );
  } else if (type === 'staff' && globalStore.__salentoStaffRequests) {
    globalStore.__salentoStaffRequests = globalStore.__salentoStaffRequests.map((r) =>
      r.id === id ? { ...r, status } : r
    );
  } else if (type === 'contact' && globalStore.__salentoContactMessages) {
    globalStore.__salentoContactMessages = globalStore.__salentoContactMessages.map((r) =>
      r.id === id ? { ...r, status } : r
    );
  }
}
