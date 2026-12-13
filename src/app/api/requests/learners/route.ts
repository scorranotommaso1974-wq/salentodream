import { NextResponse } from 'next/server';
import { saveLearnerRequest } from '@/lib/supabase';
import { sendNotificationEmail } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      sendingSchool,
      country,
      tutorName,
      tutorEmail,
      traineeCount,
      sectorId,
      sectorName,
      selectedHostId,
      selectedHostName,
      startDate,
      endDate,
      olsLevel,
      accomType,
      activities,
      notes,
    } = body;

    if (!sendingSchool || !tutorName || !tutorEmail || (!sectorName && !selectedHostId) || !startDate || !endDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const enrichedNotes = `[Target Sector: ${sectorName || 'General VET'}] | [Selected Cultural Activities: ${
      Array.isArray(activities) && activities.length > 0 ? activities.join(', ') : 'Standard Program'
    }] | [Accommodation: ${accomType || 'Standard'}] | Notes: ${notes || 'None'}`;

    const result = await saveLearnerRequest({
      sending_school: sendingSchool,
      country: country || 'EU',
      tutor_name: tutorName,
      tutor_email: tutorEmail,
      trainee_count: Number(traineeCount) || 1,
      target_sector_id: Number(sectorId) || 1,
      selected_host_id: selectedHostId ? Number(selectedHostId) : null,
      selected_host_name: selectedHostName || (sectorName ? `Matched by sector: ${sectorName}` : undefined),
      start_date: startDate,
      end_date: endDate,
      ols_level: olsLevel || 'A2 (Elementary)',
      notes: enrichedNotes,
    });

    if (result.success) {
      await sendNotificationEmail({
        to: tutorEmail,
        subject: 'Salento Dream - Placement & Cultural Package Request Received',
        text: `Dear ${tutorName},\n\nWe have received your mobility request for ${sendingSchool}.\nTarget Sector: ${sectorName || 'VET Mobility'}${
          selectedHostName ? `\nPreferred Host Enterprise: ${selectedHostName}` : ''
        }\nSelected experiences: ${
          Array.isArray(activities) && activities.length > 0 ? activities.join(', ') : 'Standard'
        }\n\nOur coordination team in Salento will match the best host companies for your students and reach out shortly.\n\nWarm regards,\nSalento Dream Team`,
      });
    }

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : 'Unexpected server error' },
      { status: 500 }
    );
  }
}
