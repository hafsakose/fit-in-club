import { NextResponse } from 'next/server';
import type { InquiryType } from '@fitinclub/shared';
import { getCurrentSession } from '@/lib/auth';
import { createInquiry, findPublicUserById } from '@/lib/store';

export async function POST(request: Request) {
  try {
    const session = await getCurrentSession();
    const currentUser = session ? findPublicUserById(session.userId) : undefined;

    const body = (await request.json()) as {
      type?: InquiryType;
      fullName?: string;
      phone?: string;
      topic?: string;
      preferredTime?: string;
      note?: string;
    };

    const fullName = body.fullName?.trim() || currentUser?.fullName || '';
    const phone = body.phone?.trim() || currentUser?.phone || '';
    const topic = body.topic?.trim() || 'Salon Turu & Bilgi Talebi';
    const preferredTime = body.preferredTime?.trim() || 'Akşam (17:00 – 21:00)';

    if (!fullName) {
      return NextResponse.json({ error: 'Lütfen adınızı ve soyadınızı girin.' }, { status: 400 });
    }

    const inquiry = createInquiry({
      type: body.type || 'club-tour',
      memberId: currentUser?.id,
      fullName,
      phone: phone || 'Belirtilmedi',
      topic,
      preferredTime,
      note: body.note,
    });

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Talep oluşturulamadı.' }, { status: 500 });
  }
}
