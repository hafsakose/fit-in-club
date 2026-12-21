import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { findPublicUserById, listAnnouncements, listInquiries } from '@/lib/store';

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const user = findPublicUserById(session.userId);
  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  return NextResponse.json({
    user,
    announcements: listAnnouncements(),
    inquiries: listInquiries(user.role === 'member' ? user.id : undefined),
  });
}
