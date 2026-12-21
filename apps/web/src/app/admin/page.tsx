import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentSession } from '@/lib/auth';
import {
  findPublicUserById,
  listAnnouncements,
  listInquiries,
  listMembers,
} from '@/lib/store';
import { AdminDashboard } from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getCurrentSession();
  if (!session) {
    redirect('/giris?tab=admin');
  }
  if (session.role !== 'admin') {
    redirect('/uye');
  }

  const adminUser = findPublicUserById(session.userId);
  if (!adminUser) {
    redirect('/giris?tab=admin');
  }

  return (
    <AdminDashboard
      adminUser={adminUser}
      initialMembers={listMembers()}
      initialInquiries={listInquiries()}
      initialAnnouncements={listAnnouncements()}
    />
  );
}
