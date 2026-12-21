import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { createMemberAccount } from '@/lib/store';

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Yönetici yetkisi gereklidir.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      fullName?: string;
      email?: string;
      phone?: string;
      password?: string;
      packageId?: string;
      goal?: string;
    };

    if (!body.fullName?.trim() || !body.email?.trim()) {
      return NextResponse.json({ error: 'Ad soyad ve e-posta zorunludur.' }, { status: 400 });
    }

    const member = createMemberAccount({
      fullName: body.fullName,
      email: body.email,
      phone: body.phone || '0530 000 00 00',
      password: body.password || 'uye1234',
      packageId: body.packageId || 'standart-6',
      goal: body.goal || 'Sıkılaşma & Form',
    });

    return NextResponse.json({ member }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Üye oluşturulamadı.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
