import { NextResponse } from 'next/server';
import { membershipPackages } from '@fitinclub/shared';
import { getCurrentSession } from '@/lib/auth';
import { listAnnouncements, listInquiries, listMembers } from '@/lib/store';

export async function GET() {
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Yönetici yetkisi gereklidir.' }, { status: 403 });
  }

  const members = listMembers();
  const inquiries = listInquiries();
  const announcements = listAnnouncements();

  const activeMembers = members.filter((m) => m.membershipStatus === 'active').length;
  const pendingInquiries = inquiries.filter((i) => i.status === 'pending').length;

  const estimatedMonthlyRevenueTL = members
    .filter((m) => m.membershipStatus === 'active')
    .reduce((sum, member) => {
      const pkg = membershipPackages.find((p) => p.id === member.packageId);
      return sum + (pkg?.monthlyPriceTL ?? 1650);
    }, 0);

  return NextResponse.json({
    stats: {
      totalMembers: members.length,
      activeMembers,
      pendingInquiries,
      estimatedMonthlyRevenueTL,
    },
    members,
    inquiries,
    announcements,
  });
}
