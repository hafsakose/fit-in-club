import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { redeemMemberFitBarCredit } from '@/lib/store';

export async function POST() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: 'Oturum gerekli.' }, { status: 401 });
  }

  const updated = redeemMemberFitBarCredit(session.userId);
  if (!updated) {
    return NextResponse.json({ error: 'Kullanıcı bulunamadı.' }, { status: 404 });
  }

  return NextResponse.json({ user: updated });
}
