import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentSession } from '@/lib/auth';
import { AuthPortal } from '@/components/AuthPortal';

export const dynamic = 'force-dynamic';

export default async function GirisPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const session = await getCurrentSession();
  if (session) {
    redirect(session.role === 'admin' ? '/admin' : '/uye');
  }

  const params = await searchParams;
  const initialMode =
    params.tab === 'admin'
      ? 'admin-login'
      : params.tab === 'kayit'
        ? 'register'
        : 'member-login';

  return <AuthPortal initialMode={initialMode} />;
}
