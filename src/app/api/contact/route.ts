import { NextResponse } from 'next/server';
import { saveContactMessage } from '@/lib/supabase';
import { sendNotificationEmail } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, school, email, subject, message } = body;

    if (!name || !school || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const result = await saveContactMessage({
      name,
      school,
      email,
      subject: subject || 'General Inquiry',
      message,
    });

    await sendNotificationEmail({
      to: process.env.CONTACT_RECIPIENT_EMAIL || 'info@salentodream.eu',
      replyTo: email,
      subject: `[Salento Dream Desk] ${subject || 'Inquiry'} - from ${name}`,
      text: `Nuovo messaggio ricevuto dal portale Salento Dream:\n\nMittente: ${name}\nScuola / Ente: ${school}\nEmail: ${email}\nTipologia: ${subject}\n\nMessaggio:\n${message}`,
    });

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : 'Unexpected server error' },
      { status: 500 }
    );
  }
}
