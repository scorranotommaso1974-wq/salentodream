import { NextResponse } from 'next/server';
import { saveStaffRequest } from '@/lib/supabase';
import { sendNotificationEmail } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      institution,
      country,
      applicantName,
      applicantEmail,
      programId,
      programTitle,
      count,
      dates,
      objectives,
    } = body;

    if (!institution || !applicantName || !applicantEmail || !programId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const result = await saveStaffRequest({
      sending_institution: institution,
      country: country || 'EU',
      applicant_name: applicantName,
      applicant_email: applicantEmail,
      program_id: Number(programId),
      program_title: programTitle,
      participants_count: Number(count) || 1,
      preferred_dates: dates || 'TBD',
      objectives: objectives || '',
    });

    if (result.success) {
      await sendNotificationEmail({
        to: applicantEmail,
        subject: 'Salento Dream - Staff Mobility Inquiry Received',
        text: `Dear ${applicantName},\n\nThank you for choosing Salento Dream for your Staff Mobility project (${programTitle || programId}).\nWe have received your inquiry and will get back to you with our official letter of invitation and learning agreement draft.\n\nBest regards,\nSalento Dream Coordination Team`,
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
