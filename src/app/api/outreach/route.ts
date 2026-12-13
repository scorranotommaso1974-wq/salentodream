import { NextRequest, NextResponse } from 'next/server';
import {
  getOutreachState,
  createOutreachRecord,
  updateOutreachRecord,
} from '@/lib/outreachStore';
import {
  generateOutreachEmailDraft,
  classifyCompanyReply,
} from '@/lib/email';

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.ADMIN_PIN || 'salento2026';
  const provided = req.headers.get('x-admin-pin') || '';
  return provided === expected;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const state = await getOutreachState();
  return NextResponse.json(state);
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const draft =
      body.subject && body.body_sent
        ? { subject: body.subject, body: body.body_sent }
        : generateOutreachEmailDraft({
            companyName: body.company_name,
            city: body.city || body.company_location || 'Salento',
            startDate: body.start_date || '',
            endDate: body.end_date || '',
            profile: body.profile || '',
            traineesRequested: Number(body.trainees_requested || 1),
            hasMinors: Boolean(body.has_minors),
          });

    const record = await createOutreachRecord({
      batch_id: Number(body.batch_id || 1),
      batch_name: body.batch_name,
      company_id: body.company_id ? Number(body.company_id) : null,
      company_name: body.company_name,
      company_email: body.company_email || '',
      company_phone: body.company_phone || '',
      company_location: body.company_location || '',
      profile: body.profile || '',
      trainees_requested: Number(body.trainees_requested || 1),
      has_minors: Boolean(body.has_minors),
      subject: draft.subject,
      body_sent: draft.body,
    });

    return NextResponse.json({ record });
  } catch (err) {
    console.error('POST /api/outreach error:', err);
    return NextResponse.json({ error: 'Failed to create outreach' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) {
      return NextResponse.json({ error: 'Missing outreach id' }, { status: 400 });
    }

    const patch: Record<string, unknown> = {};
    if (body.company_email !== undefined) patch.company_email = body.company_email;
    if (body.subject !== undefined) patch.subject = body.subject;
    if (body.body_sent !== undefined) patch.body_sent = body.body_sent;
    if (body.status !== undefined) patch.status = body.status;

    // If a manual reply was logged, classify it automatically
    if (typeof body.reply_text === 'string' && body.reply_text.trim().length > 0) {
      const analysis = classifyCompanyReply(body.reply_text);
      patch.last_reply_text = body.reply_text.trim();
      patch.last_reply_from = body.reply_from || body.company_email || 'azienda';
      patch.status = analysis.status;
      patch.ai_classification = analysis.classification;
      patch.ai_suggested_reply = analysis.suggestedReply;
      patch.replied_at = new Date().toISOString();
    }

    const updated = await updateOutreachRecord(id, patch);
    return NextResponse.json({ record: updated });
  } catch (err) {
    console.error('PATCH /api/outreach error:', err);
    return NextResponse.json({ error: 'Failed to update outreach' }, { status: 400 });
  }
}
