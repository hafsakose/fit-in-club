import { NextResponse } from 'next/server';
import {
  createSessionToken,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
} from '@/lib/auth';
import { createMemberAccount } from '@/lib/store';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      fullName?: string;
      email?: string;
      phone?: string;
      password?: string;
      packageId?: string;
      goal?: string;
    };

    if (!body.fullName?.trim() || !body.email?.trim() || !body.password) {
      return NextResponse.json(
        { error: 'Ad soyad, e-posta ve şifre alanları zorunludur.' },
        { status: 400 }
      );
    }

    if (body.password.length < 6) {
      return NextResponse.json(
        { error: 'Şifreniz en az 6 karakter olmalıdır.' },
        { status: 400 }
      );
    }

    const user = createMemberAccount({
      fullName: body.fullName,
      email: body.email,
      phone: body.phone || '0530 000 00 00',
      password: body.password,
      packageId: body.packageId || 'standart-6',
      goal: body.goal || 'Sıkılaşma & Form',
    });

    const token = createSessionToken({
      userId: user.id,
      role: user.role,
      email: user.email,
    });

    const response = NextResponse.json({ user, token }, { status: 201 });
    response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Kayıt işlemi başarısız oldu.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
