import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { createAnnouncement, deleteAnnouncement } from '@/lib/store';

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Yönetici yetkisi gereklidir.' }, { status: 403 });
  }

  const body = (await request.json()) as {
    title?: string;
    message?: string;
    accent?: 'lime' | 'magenta' | 'amber';
  };

  if (!body.title?.trim() || !body.message?.trim()) {
    return NextResponse.json({ error: 'Başlık ve mesaj zorunludur.' }, { status: 400 });
  }

  const announcement = createAnnouncement({
    title: body.title,
    message: body.message,
    accent: body.accent || 'lime',
  });

  return NextResponse.json({ announcement }, { status: 201 });
}

export async function DELETE(request: Request) {
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Yönetici yetkisi gereklidir.' }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Duyuru kimliği eksik.' }, { status: 400 });
  }

  deleteAnnouncement(id);
  return NextResponse.json({ ok: true });
}
