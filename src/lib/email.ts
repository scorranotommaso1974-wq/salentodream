export async function sendNotificationEmail(params: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log(`[Email Dev Log] To: ${params.to} | Subject: ${params.subject}`);
    return { sent: false, reason: 'dev-log-only' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Salento Dream <noreply@salentodream.eu>',
        to: [params.to],
        reply_to: params.replyTo,
        subject: params.subject,
        text: params.text,
      }),
    });
    return { sent: res.ok };
  } catch (err) {
    console.error('Email notification error:', err);
    return { sent: false };
  }
}
