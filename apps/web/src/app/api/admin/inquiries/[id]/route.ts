import { NextResponse } from 'next/server';
import type { InquiryStatus } from '@fitinclub/shared';
import { getCurrentSession } from '@/lib/auth';
import { updateInquiryStatus } from '@/lib/store';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Yönetici yetkisi gereklidir.' }, { status: 403 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as { status?: InquiryStatus };
  if (!body.status) {
    return NextResponse.json({ error: 'Durum zorunludur.' }, { status: 400 });
  }

  const updated = updateInquiryStatus(id, body.status);
  if (!updated) {
    return NextResponse.json({ error: 'Talep bulunamadı.' }, { status: 404 });
  }

  return NextResponse.json({ inquiry: updated });
}
