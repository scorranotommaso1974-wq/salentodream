import { NextResponse } from 'next/server';
import {
  fetchHostCompanies,
  fetchCulturalActivities,
  fetchStaffPrograms,
} from '@/lib/supabase';

export async function GET() {
  const [companiesRes, activitiesRes, staffRes] = await Promise.all([
    fetchHostCompanies(),
    fetchCulturalActivities(),
    fetchStaffPrograms(),
  ]);

  return NextResponse.json({
    companies: companiesRes.data,
    activities: activitiesRes.data,
    staffPrograms: staffRes.data,
    source: companiesRes.source,
  });
}
