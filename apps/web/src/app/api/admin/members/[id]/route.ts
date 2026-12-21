import { NextResponse } from 'next/server';
import type { MembershipStatus, WorkoutProgram } from '@fitinclub/shared';
import { getCurrentSession } from '@/lib/auth';
import {
  addBodyMeasurement,
  updateMemberStatus,
  updateMemberWorkoutProgram,
} from '@/lib/store';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Yönetici yetkisi gereklidir.' }, { status: 403 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as {
    action: 'status' | 'measurement' | 'workout';
    status?: MembershipStatus;
    measurement?: {
      date: string;
      weightKg: number;
      bodyFatPercent: number;
      muscleMassKg: number;
      bmi: number;
      note?: string;
    };
    workoutProgram?: WorkoutProgram;
  };

  if (body.action === 'status' && body.status) {
    const updated = updateMemberStatus(id, body.status);
    if (!updated) return NextResponse.json({ error: 'Üye bulunamadı.' }, { status: 404 });
    return NextResponse.json({ member: updated });
  }

  if (body.action === 'measurement' && body.measurement) {
    const updated = addBodyMeasurement(id, body.measurement);
    if (!updated) return NextResponse.json({ error: 'Üye bulunamadı.' }, { status: 404 });
    return NextResponse.json({ member: updated });
  }

  if (body.action === 'workout' && body.workoutProgram) {
    const updated = updateMemberWorkoutProgram(id, body.workoutProgram);
    if (!updated) return NextResponse.json({ error: 'Üye bulunamadı.' }, { status: 404 });
    return NextResponse.json({ member: updated });
  }

  return NextResponse.json({ error: 'Geçersiz işlem.' }, { status: 400 });
}
