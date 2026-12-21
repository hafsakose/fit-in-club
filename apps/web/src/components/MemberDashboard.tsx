'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Activity,
  Calendar,
  CheckCircle2,
  Coffee,
  Dumbbell,
  LogOut,
  Megaphone,
  Send,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import type { ClubAnnouncement, ClubInquiry, PublicUser } from '@fitinclub/shared';
import { BrandLogo } from './BrandLogo';
import { MemberQrCard } from './MemberQrCard';

interface MemberDashboardProps {
  initialUser: PublicUser;
  initialAnnouncements: ClubAnnouncement[];
  initialInquiries: ClubInquiry[];
}

export function MemberDashboard({
  initialUser,
  initialAnnouncements,
  initialInquiries,
}: MemberDashboardProps) {
  const router = useRouter();
  const [user, setUser] = useState<PublicUser>(initialUser);
  const [inquiries, setInquiries] = useState<ClubInquiry[]>(initialInquiries);
  const [completedDays, setCompletedDays] = useState<Record<string, boolean>>({});
  const [requestType, setRequestType] = useState<'pt-session' | 'body-analysis'>('body-analysis');
  const [preferredTime, setPreferredTime] = useState('Akşam (18:00 – 20:00)');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [coffeeLoading, setCoffeeLoading] = useState(false);

  const daysRemaining = Math.max(
    0,
    Math.ceil((new Date(user.membershipEndDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  );

  const latestMeasurement =
    user.measurements.length > 0 ? user.measurements[user.measurements.length - 1] : null;
  const firstMeasurement = user.measurements.length > 1 ? user.measurements[0] : null;

  const weightDiff =
    latestMeasurement && firstMeasurement
      ? Number((latestMeasurement.weightKg - firstMeasurement.weightKg).toFixed(1))
      : null;

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  const handleRedeemCoffee = async () => {
    if (user.fitBarCreditsRemaining <= 0) return;
    setCoffeeLoading(true);
    try {
      const res = await fetch('/api/member/fitbar', { method: 'POST' });
      if (res.ok) {
        const data = (await res.json()) as { user: PublicUser };
        setUser(data.user);
        setFeedback('Proteinli kahve kuponun oluşturuldu! Fit Bar görevlisine üye kodunu gösterebilirsin.');
      }
    } finally {
      setCoffeeLoading(false);
    }
  };

  const handleCreateRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: requestType,
          topic:
            requestType === 'pt-session'
              ? 'Birebir Ders (Personal Training) Randevusu'
              : 'Aylık Vücut Analizi & Program Güncelleme',
          preferredTime,
          note,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { inquiry: ClubInquiry };
        setInquiries((prev) => [data.inquiry, ...prev]);
        setNote('');
        setFeedback('Talebin kulüp yöneticilerine iletildi! Kısa sürede onaylanacaktır.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090A0B] text-[#F7F8FA]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090A0B]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <BrandLogo />
            </Link>
            <span className="hidden rounded-full border border-[#8EFF00]/35 bg-[#8EFF00]/10 px-3 py-1 text-xs font-bold text-[#8EFF00] sm:inline-block">
              Üye Paneli
            </span>
          </div>

          <div className="flex items-center gap-3">
            {user.role === 'admin' && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-3.5 py-2 text-xs font-bold text-amber-300 hover:bg-amber-400/20"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin Paneli
              </Link>
            )}
            <Link
              href="/"
              className="hidden rounded-xl border border-white/10 bg-[#111316] px-3.5 py-2 text-xs font-semibold text-[#D1D5DB] hover:text-white sm:inline-block"
            >
              Web Sitesi
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#111316] px-3.5 py-2 text-xs font-semibold text-[#A1A8B3] hover:border-red-500/40 hover:text-red-300 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Çıkış
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Banner */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8EFF00]">
              Hoş Geldin · {user.memberCode}
            </p>
            <h1 className="font-display mt-1 text-4xl font-extrabold uppercase text-white sm:text-5xl">
              {user.fullName}
            </h1>
            <p className="mt-1 text-sm text-[#A1A8B3]">
              Aktif Hedef: <strong className="text-white">{user.goal}</strong> · Paket:{' '}
              <strong className="text-[#8EFF00]">{user.packageName}</strong>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${
                user.membershipStatus === 'active'
                  ? 'border-[#8EFF00]/40 bg-[#8EFF00]/15 text-[#8EFF00]'
                  : user.membershipStatus === 'paused'
                    ? 'border-amber-400/40 bg-amber-400/15 text-amber-300'
                    : 'border-red-500/40 bg-red-500/15 text-red-300'
              }`}
            >
              {user.membershipStatus === 'active'
                ? 'Üyelik Aktif'
                : user.membershipStatus === 'paused'
                  ? 'Üyelik Donduruldu'
                  : 'Süresi Doldu'}
            </span>
          </div>
        </div>

        {feedback && (
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#8EFF00]/40 bg-[#8EFF00]/10 px-4 py-3 text-sm text-[#E5E7EB]">
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs font-bold text-[#8EFF00] cursor-pointer"
            >
              Kapat
            </button>
          </div>
        )}

        {/* Announcements strip */}
        {initialAnnouncements.length > 0 && (
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {initialAnnouncements.slice(0, 2).map((ann) => (
              <div
                key={ann.id}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#111316] p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8EFF00]/15 text-[#8EFF00]">
                  <Megaphone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{ann.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#A1A8B3]">{ann.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Top Stats + QR Grid */}
        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            <div className="rounded-3xl border border-white/10 bg-[#111316] p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8EFF00]">
                <Calendar className="h-4 w-4" />
                Kalan Üyelik
              </div>
              <p className="font-display mt-3 text-5xl font-extrabold text-white">
                {daysRemaining} <span className="text-xl text-[#A1A8B3]">gün</span>
              </p>
              <p className="mt-2 text-xs text-[#A1A8B3]">Bitiş: {user.membershipEndDate}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#111316] p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8EFF00]">
                <Activity className="h-4 w-4" />
                Son Vücut Analizi
              </div>
              {latestMeasurement ? (
                <>
                  <p className="font-display mt-3 text-5xl font-extrabold text-white">
                    {latestMeasurement.weightKg}{' '}
                    <span className="text-xl text-[#A1A8B3]">kg</span>
                  </p>
                  <p className="mt-2 flex items-center gap-1 text-xs text-[#8EFF00]">
                    {weightDiff !== null && weightDiff <= 0 ? (
                      <TrendingDown className="h-3.5 w-3.5" />
                    ) : (
                      <TrendingUp className="h-3.5 w-3.5" />
                    )}
                    Yağ: %{latestMeasurement.bodyFatPercent} · Kas: {latestMeasurement.muscleMassKg}{' '}
                    kg
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display mt-3 text-3xl font-bold text-[#A1A8B3]">
                    Ölçüm Bekleniyor
                  </p>
                  <p className="mt-2 text-xs text-[#6B7280]">
                    Aşağıdan ücretsiz ölçüm randevusu alabilirsin.
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#8EFF00]/30 bg-gradient-to-b from-[#141A10] to-[#111316] p-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8EFF00]">
                  <Coffee className="h-4 w-4" />
                  Fit Bar Kahve
                </div>
                <p className="font-display mt-3 text-5xl font-extrabold text-white">
                  {user.fitBarCreditsRemaining}{' '}
                  <span className="text-xl text-[#A1A8B3]">ikram</span>
                </p>
              </div>
              <button
                type="button"
                disabled={coffeeLoading || user.fitBarCreditsRemaining <= 0}
                onClick={handleRedeemCoffee}
                className="mt-4 w-full rounded-xl bg-[#8EFF00] px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-[#090A0B] transition-colors hover:bg-[#a6ff33] disabled:opacity-40 cursor-pointer"
              >
                {coffeeLoading ? 'Hazırlanıyor...' : 'Proteinli Kahve Kullan'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <MemberQrCard memberCode={user.memberCode} fullName={user.fullName} />
          </div>
        </div>

        {/* Workout Program & Body Analysis History */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Workout Program */}
          <div className="rounded-3xl border border-white/10 bg-[#111316] p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Dumbbell className="h-5 w-5 text-[#8EFF00]" />
                <h2 className="font-display text-2xl font-extrabold uppercase text-white">
                  Kişisel Antrenman Programım
                </h2>
              </div>
              {user.workoutProgram && (
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-[#A1A8B3]">
                  Güncelleme: {user.workoutProgram.updatedAt}
                </span>
              )}
            </div>

            {user.workoutProgram ? (
              <div className="mt-4">
                <p className="text-sm font-bold text-[#8EFF00]">{user.workoutProgram.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A8B3]">
                  {user.workoutProgram.note}
                </p>

                <div className="mt-5 space-y-4">
                  {user.workoutProgram.days.map((day) => {
                    const done = Boolean(completedDays[day.dayLabel]);
                    return (
                      <div
                        key={day.dayLabel}
                        className={`rounded-2xl border p-4 transition-colors ${
                          done
                            ? 'border-[#8EFF00]/50 bg-[#141A10]'
                            : 'border-white/10 bg-[#090A0B]/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold text-white">{day.dayLabel}</h3>
                            <p className="text-[11px] text-[#A1A8B3]">{day.focus}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setCompletedDays((prev) => ({
                                ...prev,
                                [day.dayLabel]: !prev[day.dayLabel],
                              }))
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                              done
                                ? 'bg-[#8EFF00] text-[#090A0B]'
                                : 'border border-white/15 bg-white/5 text-[#D1D5DB] hover:border-[#8EFF00]/50'
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {done ? 'Tamamlandı' : 'Tamamla'}
                          </button>
                        </div>

                        <div className="mt-3 divide-y divide-white/5">
                          {day.exercises.map((ex) => (
                            <div
                              key={ex.name}
                              className="flex items-center justify-between py-2 text-xs"
                            >
                              <span className="font-medium text-[#E5E7EB]">{ex.name}</span>
                              <span className="font-semibold text-[#8EFF00]">
                                {ex.sets} × {ex.reps}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-[#A1A8B3]">
                Henüz atanmış bir program bulunmuyor. Antrenörün ilk vücut analizi sonrası
                programını buraya tanımlayacaktır.
              </p>
            )}
          </div>

          {/* Right column: Measurements + New Request */}
          <div className="space-y-6 lg:col-span-5">
            {/* Body Measurements History */}
            <div className="rounded-3xl border border-white/10 bg-[#111316] p-6">
              <h2 className="font-display text-2xl font-extrabold uppercase text-white">
                Aylık Vücut Analizi Geçmişi
              </h2>
              {user.measurements.length > 0 ? (
                <div className="mt-4 space-y-3">
                  {[...user.measurements].reverse().map((m) => (
                    <div
                      key={m.id}
                      className="rounded-2xl border border-white/10 bg-[#090A0B]/70 p-4"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#8EFF00]">{m.date}</span>
                        <span className="text-[#A1A8B3]">BKİ: {m.bmi}</span>
                      </div>
                      <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-xl bg-white/5 py-2">
                          <p className="text-[10px] text-[#A1A8B3]">Kilo</p>
                          <p className="text-sm font-bold text-white">{m.weightKg} kg</p>
                        </div>
                        <div className="rounded-xl bg-white/5 py-2">
                          <p className="text-[10px] text-[#A1A8B3]">Yağ %</p>
                          <p className="text-sm font-bold text-white">%{m.bodyFatPercent}</p>
                        </div>
                        <div className="rounded-xl bg-white/5 py-2">
                          <p className="text-[10px] text-[#A1A8B3]">Kas</p>
                          <p className="text-sm font-bold text-white">{m.muscleMassKg} kg</p>
                        </div>
                      </div>
                      {m.note && <p className="mt-2 text-[11px] text-[#A1A8B3]">{m.note}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-[#A1A8B3]">
                  Henüz ölçüm kaydın yok. Aşağıdaki formdan aylık ölçüm randevusu oluşturabilirsin.
                </p>
              )}
            </div>

            {/* PT / Analysis Request Form */}
            <div className="rounded-3xl border border-white/10 bg-[#111316] p-6">
              <h2 className="font-display text-2xl font-extrabold uppercase text-white">
                Ölçüm &amp; Birebir Ders Talebi
              </h2>
              <form onSubmit={handleCreateRequest} className="mt-4 space-y-3.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRequestType('body-analysis')}
                    className={`rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                      requestType === 'body-analysis'
                        ? 'border-[#8EFF00] bg-[#8EFF00]/15 text-[#8EFF00]'
                        : 'border-white/10 bg-[#181B20] text-[#A1A8B3]'
                    }`}
                  >
                    Aylık Vücut Analizi
                  </button>
                  <button
                    type="button"
                    onClick={() => setRequestType('pt-session')}
                    className={`rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                      requestType === 'pt-session'
                        ? 'border-[#8EFF00] bg-[#8EFF00]/15 text-[#8EFF00]'
                        : 'border-white/10 bg-[#181B20] text-[#A1A8B3]'
                    }`}
                  >
                    Birebir Ders (PT)
                  </button>
                </div>

                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#181B20] px-3.5 py-2.5 text-xs text-white focus:border-[#8EFF00] focus:outline-none"
                >
                  <option value="Sabah (07:00 – 11:00)">Sabah (07:00 – 11:00)</option>
                  <option value="Gündüz (11:00 – 17:00)">Gündüz (11:00 – 17:00)</option>
                  <option value="Akşam (18:00 – 20:00)">Akşam (18:00 – 20:00)</option>
                  <option value="Hafta Sonu">Hafta Sonu</option>
                </select>

                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Antrenöre iletmek istediğin kısa not..."
                  className="w-full rounded-xl border border-white/10 bg-[#181B20] px-3.5 py-2.5 text-xs text-white placeholder:text-[#6B7280] focus:border-[#8EFF00] focus:outline-none"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8EFF00] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#090A0B] hover:bg-[#a6ff33] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submitting ? 'Gönderiliyor...' : 'Kulübe Talep Gönder'}
                </button>
              </form>

              {inquiries.length > 0 && (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#A1A8B3]">
                    Son Taleplerim
                  </p>
                  <div className="mt-2.5 space-y-2">
                    {inquiries.slice(0, 3).map((inq) => (
                      <div
                        key={inq.id}
                        className="flex items-center justify-between rounded-xl bg-[#090A0B]/70 px-3 py-2 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-white">{inq.topic}</p>
                          <p className="text-[11px] text-[#A1A8B3]">{inq.preferredTime}</p>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            inq.status === 'approved'
                              ? 'bg-[#8EFF00]/20 text-[#8EFF00]'
                              : inq.status === 'completed'
                                ? 'bg-white/10 text-[#D1D5DB]'
                                : 'bg-amber-400/20 text-amber-300'
                          }`}
                        >
                          {inq.status === 'approved'
                            ? 'Onaylandı'
                            : inq.status === 'completed'
                              ? 'Tamamlandı'
                              : 'Bekliyor'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
