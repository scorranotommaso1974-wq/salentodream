import { NextRequest, NextResponse } from 'next/server';
import { getOutreachState, updateOutreachRecord } from '@/lib/outreachStore';
import { buildOutreachReplyTo, sendNotificationEmail } from '@/lib/email';

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.ADMIN_PIN || 'salento2026';
  const provided = req.headers.get('x-admin-pin') || '';
  return provided === expected;
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) {
      return NextResponse.json({ error: 'Missing outreach id' }, { status: 400 });
    }

    const { outreach } = await getOutreachState();
    const target = outreach.find((o) => o.id === id);
    if (!target) {
      return NextResponse.json({ error: 'Outreach record not found' }, { status: 404 });
    }

    const toEmail = (body.company_email || target.company_email || '').trim();
    if (!toEmail || !toEmail.includes('@')) {
      return NextResponse.json(
        { error: 'Inserisci un indirizzo email valido prima di inviare.' },
        { status: 400 }
      );
    }

    const subject = body.subject || target.subject;
    const text = body.body_sent || target.body_sent;
    const replyTo = buildOutreachReplyTo(target.reply_token);

    const result = await sendNotificationEmail({
      to: toEmail,
      subject,
      text,
      replyTo,
    });

    const updated = await updateOutreachRecord(id, {
      company_email: toEmail,
      subject,
      body_sent: text,
      status: body.is_followup ? target.status : 'sent',
      sent_at: new Date().toISOString(),
    });

    return NextResponse.json({
      sent: result.sent,
      reason: result.reason,
      replyTo,
      record: updated,
    });
  } catch (err) {
    console.error('POST /api/outreach/send error:', err);
    return NextResponse.json({ error: 'Failed to send outreach email' }, { status: 500 });
  }
}
