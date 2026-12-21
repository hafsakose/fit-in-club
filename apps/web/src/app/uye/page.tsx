import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentSession } from '@/lib/auth';
import { findPublicUserById, listAnnouncements, listInquiries } from '@/lib/store';
import { MemberDashboard } from '@/components/MemberDashboard';

export const dynamic = 'force-dynamic';

export default async function UyePage() {
  const session = await getCurrentSession();
  if (!session) {
    redirect('/giris');
  }

  const user = findPublicUserById(session.userId);
  if (!user) {
    redirect('/giris');
  }

  const announcements = listAnnouncements();
  const inquiries = listInquiries(user.id);

  return (
    <MemberDashboard
      initialUser={user}
      initialAnnouncements={announcements}
      initialInquiries={inquiries}
    />
  );
}
