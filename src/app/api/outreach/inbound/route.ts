import { NextRequest, NextResponse } from 'next/server';
import { findOutreachByToken, updateOutreachRecord } from '@/lib/outreachStore';
import { classifyCompanyReply } from '@/lib/email';

/**
 * Inbound email webhook (compatible with Resend Inbound / generic JSON email webhooks).
 * Expects replies addressed to: outreach+<reply_token>@reply.salentodream.eu
 */
export async function POST(req: NextRequest) {
  try {
    const webhookSecret = process.env.OUTREACH_WEBHOOK_SECRET;
    if (webhookSecret) {
      const provided = req.headers.get('x-webhook-secret') || '';
      if (provided !== webhookSecret) {
        return NextResponse.json({ error: 'Invalid webhook secret' }, { status: 401 });
      }
    }

    const payload = await req.json();
    const data = payload.data || payload;

    const toField: string = Array.isArray(data.to)
      ? data.to.join(',')
      : String(data.to || '');
    const fromField: string = String(data.from || 'unknown');
    const textField: string = String(data.text || data.html || '').trim();

    const tokenMatch = toField.match(/outreach\+([a-zA-Z0-9_-]+)@/);
    if (!tokenMatch) {
      return NextResponse.json(
        { ok: false, reason: 'No outreach reply token found in recipient address' },
        { status: 200 }
      );
    }

    const replyToken = tokenMatch[1];
    const record = await findOutreachByToken(replyToken);
    if (!record) {
      return NextResponse.json(
        { ok: false, reason: `Outreach token ${replyToken} not found` },
        { status: 404 }
      );
    }

    const analysis = classifyCompanyReply(textField);
    const updated = await updateOutreachRecord(record.id, {
      last_reply_text: textField,
      last_reply_from: fromField,
      status: analysis.status,
      ai_classification: analysis.classification,
      ai_suggested_reply: analysis.suggestedReply,
      replied_at: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      outreach_id: record.id,
      classification: analysis.classification,
      status: analysis.status,
      record: updated,
    });
  } catch (err) {
    console.error('POST /api/outreach/inbound error:', err);
    return NextResponse.json({ error: 'Inbound webhook processing failed' }, { status: 500 });
  }
}
