import { NextResponse } from 'next/server';
import {
  createSessionToken,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
  verifyPassword,
} from '@/lib/auth';
import { findStoredUserByEmail, sanitizeUser } from '@/lib/store';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      expectedRole?: 'member' | 'admin';
    };

    const email = body.email?.trim() ?? '';
    const password = body.password ?? '';

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Lütfen e-posta ve şifrenizi girin.' },
        { status: 400 }
      );
    }

    const storedUser = findStoredUserByEmail(email);
    if (!storedUser || !verifyPassword(password, storedUser.passwordHash)) {
      return NextResponse.json(
        { error: 'E-posta veya şifre hatalı.' },
        { status: 401 }
      );
    }

    if (body.expectedRole === 'admin' && storedUser.role !== 'admin') {
      return NextResponse.json(
        { error: 'Bu hesap yönetici yetkisine sahip değil. Lütfen Üye Girişi sekmesini kullanın.' },
        { status: 403 }
      );
    }

    const token = createSessionToken({
      userId: storedUser.id,
      role: storedUser.role,
      email: storedUser.email,
    });

    const response = NextResponse.json({
      user: sanitizeUser(storedUser),
      token,
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch {
    return NextResponse.json({ error: 'Giriş sırasında bir hata oluştu.' }, { status: 500 });
  }
}
