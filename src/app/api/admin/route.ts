import { NextResponse } from 'next/server';
import { getAdminData, updateLocalRequestStatus } from '@/lib/supabase';
import { RequestStatus } from '@/types/database';

function isAuthorized(req: Request): boolean {
  const expectedPin = process.env.ADMIN_PIN || 'salento2026';
  const providedPin = req.headers.get('x-admin-pin') || '';
  return providedPin === expectedPin;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const data = await getAdminData();
  return NextResponse.json(data);
}

export async function PATCH(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { type, id, status } = (await req.json()) as {
      type: 'learner' | 'staff' | 'contact';
      id: number;
      status: RequestStatus;
    };
    updateLocalRequestStatus(type, id, status);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}
