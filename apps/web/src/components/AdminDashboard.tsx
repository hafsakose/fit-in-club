'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Activity,
  CheckCircle2,
  ClipboardList,
  LogOut,
  Megaphone,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import {
  formatTL,
  membershipPackages,
  type ClubAnnouncement,
  type ClubInquiry,
  type InquiryStatus,
  type MembershipStatus,
  type PublicUser,
} from '@fitinclub/shared';
import { BrandLogo } from './BrandLogo';

interface AdminDashboardProps {
  adminUser: PublicUser;
  initialMembers: PublicUser[];
  initialInquiries: ClubInquiry[];
  initialAnnouncements: ClubAnnouncement[];
}

type AdminTab = 'members' | 'inquiries' | 'announcements';

export function AdminDashboard({
  adminUser,
  initialMembers,
  initialInquiries,
  initialAnnouncements,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>('members');
  const [members, setMembers] = useState<PublicUser[]>(initialMembers);
  const [inquiries, setInquiries] = useState<ClubInquiry[]>(initialInquiries);
  const [announcements, setAnnouncements] = useState<ClubAnnouncement[]>(initialAnnouncements);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  // Add Member Modal/Drawer State
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    packageId: 'standart-6',
    goal: 'Sıkılaşma & Form',
  });

  // Add Measurement Modal State
  const [measureTarget, setMeasureTarget] = useState<PublicUser | null>(null);
  const [measureForm, setMeasureForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    weightKg: '70',
    bodyFatPercent: '20',
    muscleMassKg: '31',
    bmi: '23.0',
    note: '',
  });

  // New Announcement Form State
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annAccent, setAnnAccent] = useState<'lime' | 'magenta' | 'amber'>('lime');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const stats = useMemo(() => {
    const activeCount = members.filter((m) => m.membershipStatus === 'active').length;
    const pendingInq = inquiries.filter((i) => i.status === 'pending').length;
    const monthlyRev = members
      .filter((m) => m.membershipStatus === 'active')
      .reduce((sum, m) => {
        const pkg = membershipPackages.find((p) => p.id === m.packageId);
        return sum + (pkg?.monthlyPriceTL ?? 1650);
      }, 0);
    return { total: members.length, activeCount, pendingInq, monthlyRev };
  }, [members, inquiries]);

  const filteredMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.fullName.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.memberCode.toLowerCase().includes(q) ||
        m.packageName.toLowerCase().includes(q)
    );
  }, [members, search]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  const handleStatusChange = async (memberId: string, status: MembershipStatus) => {
    const res = await fetch(`/api/admin/members/${memberId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'status', status }),
    });
    if (res.ok) {
      const data = (await res.json()) as { member: PublicUser };
      setMembers((prev) => prev.map((m) => (m.id === memberId ? data.member : m)));
      notify(`${data.member.fullName} üyelik durumu güncellendi.`);
    }
  };

  const handleCreateMember = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/members', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMember),
    });
    const data = (await res.json()) as { member?: PublicUser; error?: string };
    if (!res.ok || !data.member) {
      notify(data.error || 'Üye eklenemedi.');
      return;
    }
    setMembers((prev) => [data.member!, ...prev]);
    setNewMember({
      fullName: '',
      email: '',
      phone: '',
      password: '',
      packageId: 'standart-6',
      goal: 'Sıkılaşma & Form',
    });
    setShowAddMember(false);
    notify(`${data.member.fullName} (${data.member.memberCode}) eklendi.`);
  };

  const handleAddMeasurement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!measureTarget) return;
    const res = await fetch(`/api/admin/members/${measureTarget.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'measurement',
        measurement: {
          date: measureForm.date,
          weightKg: Number(measureForm.weightKg),
          bodyFatPercent: Number(measureForm.bodyFatPercent),
          muscleMassKg: Number(measureForm.muscleMassKg),
          bmi: Number(measureForm.bmi),
          note: measureForm.note,
        },
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { member: PublicUser };
      setMembers((prev) => prev.map((m) => (m.id === measureTarget.id ? data.member : m)));
      notify(`${measureTarget.fullName} için aylık vücut analizi kaydedildi.`);
      setMeasureTarget(null);
      setMeasureForm((prev) => ({ ...prev, note: '' }));
    }
  };

  const handleInquiryStatus = async (id: string, status: InquiryStatus) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = (await res.json()) as { inquiry: ClubInquiry };
      setInquiries((prev) => prev.map((i) => (i.id === id ? data.inquiry : i)));
      notify('Talep durumu güncellendi.');
    }
  };

  const handlePublishAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/announcements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: annTitle, message: annMessage, accent: annAccent }),
    });
    if (res.ok) {
      const data = (await res.json()) as { announcement: ClubAnnouncement };
      setAnnouncements((prev) => [data.announcement, ...prev]);
      setAnnTitle('');
      setAnnMessage('');
      notify('Duyuru tüm üye panellerinde yayınlandı!');
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    const res = await fetch(`/api/admin/announcements?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
      notify('Duyuru kaldırıldı.');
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
            <span className="hidden items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-300 sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Yönetim Paneli
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-[#A1A8B3] md:inline">{adminUser.fullName}</span>
            <Link
              href="/"
              className="rounded-xl border border-white/10 bg-[#111316] px-3.5 py-2 text-xs font-semibold text-[#D1D5DB] hover:text-white"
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
        {/* Top Title */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
              FIT in CLUB Serdivan · Yönetici Kontrol Merkezi
            </p>
            <h1 className="font-display mt-1 text-4xl font-extrabold uppercase text-white sm:text-5xl">
              KULÜP <span className="italic text-[#8EFF00]">YÖNETİM PANELİ</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveTab('members');
              setShowAddMember((prev) => !prev);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#8EFF00] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#090A0B] hover:bg-[#a6ff33] cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            Yeni Üye Ekle
          </button>
        </div>

        {toast && (
          <div className="mt-5 rounded-2xl border border-[#8EFF00]/45 bg-[#8EFF00]/10 px-4 py-3 text-sm font-medium text-[#E5E7EB]">
            {toast}
          </div>
        )}

        {/* KPI Cards */}
        <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-[#111316] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#8EFF00]">
              <Users className="h-4 w-4" />
              Toplam Üye
            </div>
            <p className="font-display mt-2 text-4xl font-extrabold text-white">{stats.total}</p>
            <p className="mt-1 text-xs text-[#A1A8B3]">Kayıtlı kulüp üyesi</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111316] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#8EFF00]">
              <CheckCircle2 className="h-4 w-4" />
              Aktif Üyelik
            </div>
            <p className="font-display mt-2 text-4xl font-extrabold text-white">
              {stats.activeCount}
            </p>
            <p className="mt-1 text-xs text-[#A1A8B3]">Turnike geçişi açık</p>
          </div>

          <div className="rounded-3xl border border-amber-400/30 bg-[#111316] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-300">
              <ClipboardList className="h-4 w-4" />
              Bekleyen Talep
            </div>
            <p className="font-display mt-2 text-4xl font-extrabold text-white">
              {stats.pendingInq}
            </p>
            <p className="mt-1 text-xs text-[#A1A8B3]">PT, ölçüm &amp; salon turu</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111316] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#8EFF00]">
              <Wallet className="h-4 w-4" />
              Aylık Hacim (Tahmini)
            </div>
            <p className="font-display mt-2 text-4xl font-extrabold text-white">
              {formatTL(stats.monthlyRev)}
            </p>
            <p className="mt-1 text-xs text-[#A1A8B3]">Aktif paket dağılımına göre</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {(
            [
              { id: 'members', label: `Üyeler (${members.length})`, icon: Users },
              {
                id: 'inquiries',
                label: `Gelen Talepler (${inquiries.length})`,
                icon: ClipboardList,
              },
              {
                id: 'announcements',
                label: `Kulüp Duyuruları (${announcements.length})`,
                icon: Megaphone,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  active
                    ? 'bg-[#8EFF00] text-[#090A0B]'
                    : 'border border-white/10 bg-[#111316] text-[#A1A8B3] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: MEMBERS */}
        {activeTab === 'members' && (
          <div className="mt-6 space-y-6">
            {showAddMember && (
              <form
                onSubmit={handleCreateMember}
                className="rounded-3xl border border-[#8EFF00]/40 bg-[#111316] p-6"
              >
                <h2 className="font-display text-2xl font-bold uppercase text-white">
                  Yeni Üye Kaydı Oluştur
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <input
                    required
                    placeholder="Ad Soyad"
                    value={newMember.fullName}
                    onChange={(e) => setNewMember({ ...newMember, fullName: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="E-posta"
                    value={newMember.email}
                    onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                  />
                  <input
                    placeholder="Telefon (05XX...)"
                    value={newMember.phone}
                    onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                  />
                  <input
                    placeholder="Geçici Şifre (varsayılan: uye1234)"
                    value={newMember.password}
                    onChange={(e) => setNewMember({ ...newMember, password: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                  />
                  <select
                    value={newMember.packageId}
                    onChange={(e) => setNewMember({ ...newMember, packageId: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                  >
                    {membershipPackages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <input
                    placeholder="Hedef (Örn: Yağ Yakımı)"
                    value={newMember.goal}
                    onChange={(e) => setNewMember({ ...newMember, goal: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                  />
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    type="submit"
                    className="rounded-xl bg-[#8EFF00] px-5 py-2.5 text-xs font-extrabold uppercase text-[#090A0B] cursor-pointer"
                  >
                    Üyeyi Kaydet
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddMember(false)}
                    className="rounded-xl border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#A1A8B3] cursor-pointer"
                  >
                    Vazgeç
                  </button>
                </div>
              </form>
            )}

            {/* Measurement Modal Panel */}
            {measureTarget && (
              <form
                onSubmit={handleAddMeasurement}
                className="rounded-3xl border border-amber-400/45 bg-[#151510] p-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-bold uppercase text-white">
                    Aylık Vücut Analizi Ekle ·{' '}
                    <span className="text-[#8EFF00]">{measureTarget.fullName}</span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => setMeasureTarget(null)}
                    className="text-xs font-semibold text-[#A1A8B3] hover:text-white cursor-pointer"
                  >
                    Kapat
                  </button>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-5">
                  <input
                    type="date"
                    required
                    value={measureForm.date}
                    onChange={(e) => setMeasureForm({ ...measureForm, date: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#090A0B] px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="number"
                    step="0.1"
                    required
                    placeholder="Kilo (kg)"
                    value={measureForm.weightKg}
                    onChange={(e) => setMeasureForm({ ...measureForm, weightKg: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#090A0B] px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="number"
                    step="0.1"
                    required
                    placeholder="Yağ (%)"
                    value={measureForm.bodyFatPercent}
                    onChange={(e) =>
                      setMeasureForm({ ...measureForm, bodyFatPercent: e.target.value })
                    }
                    className="rounded-xl border border-white/10 bg-[#090A0B] px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="number"
                    step="0.1"
                    required
                    placeholder="Kas (kg)"
                    value={measureForm.muscleMassKg}
                    onChange={(e) =>
                      setMeasureForm({ ...measureForm, muscleMassKg: e.target.value })
                    }
                    className="rounded-xl border border-white/10 bg-[#090A0B] px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="number"
                    step="0.1"
                    required
                    placeholder="BKİ"
                    value={measureForm.bmi}
                    onChange={(e) => setMeasureForm({ ...measureForm, bmi: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#090A0B] px-3 py-2 text-xs text-white"
                  />
                </div>
                <input
                  placeholder="Antrenör değerlendirme notu..."
                  value={measureForm.note}
                  onChange={(e) => setMeasureForm({ ...measureForm, note: e.target.value })}
                  className="mt-3 w-full rounded-xl border border-white/10 bg-[#090A0B] px-3.5 py-2 text-xs text-white"
                />
                <button
                  type="submit"
                  className="mt-3 rounded-xl bg-[#8EFF00] px-5 py-2.5 text-xs font-extrabold uppercase text-[#090A0B] cursor-pointer"
                >
                  Ölçümü Üye Paneline Kaydet
                </button>
              </form>
            )}

            {/* Search */}
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Üye adı, kod, e-posta veya paket ara..."
                className="w-full rounded-2xl border border-white/10 bg-[#111316] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#6B7280] focus:border-[#8EFF00] focus:outline-none"
              />
            </div>

            {/* Members Table */}
            <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#111316]">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead className="border-b border-white/10 bg-[#0D0F12] text-xs uppercase tracking-wider text-[#A1A8B3]">
                  <tr>
                    <th className="px-5 py-4">Üye &amp; QR Kod</th>
                    <th className="px-5 py-4">Paket &amp; Bitiş</th>
                    <th className="px-5 py-4">Ölçüm Sayısı</th>
                    <th className="px-5 py-4">Durum</th>
                    <th className="px-5 py-4 text-right">İşlemler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredMembers.map((m) => (
                    <tr key={m.id} className="hover:bg-white/[0.02]">
                      <td className="px-5 py-4">
                        <p className="font-bold text-white">{m.fullName}</p>
                        <p className="text-xs text-[#A1A8B3]">
                          {m.email} · <span className="font-mono text-[#8EFF00]">{m.memberCode}</span>
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#E5E7EB]">{m.packageName}</p>
                        <p className="text-xs text-[#A1A8B3]">Bitiş: {m.membershipEndDate}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-xs font-semibold text-[#D1D5DB]">
                          <Activity className="h-3.5 w-3.5 text-[#8EFF00]" />
                          {m.measurements.length} ölçüm
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={m.membershipStatus}
                          onChange={(e) =>
                            handleStatusChange(m.id, e.target.value as MembershipStatus)
                          }
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold focus:outline-none ${
                            m.membershipStatus === 'active'
                              ? 'border-[#8EFF00]/40 bg-[#8EFF00]/15 text-[#8EFF00]'
                              : m.membershipStatus === 'paused'
                                ? 'border-amber-400/40 bg-amber-400/15 text-amber-300'
                                : 'border-red-500/40 bg-red-500/15 text-red-300'
                          }`}
                        >
                          <option value="active">Aktif</option>
                          <option value="paused">Donduruldu</option>
                          <option value="expired">Süresi Doldu</option>
                        </select>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setMeasureTarget(m)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#8EFF00]/35 bg-[#8EFF00]/10 px-3 py-1.5 text-xs font-bold text-[#8EFF00] hover:bg-[#8EFF00] hover:text-[#090A0B] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Ölçüm Ekle
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111316] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase text-[#8EFF00]">
                      {inq.topic}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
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
                  <h3 className="mt-4 text-lg font-bold text-white">{inq.fullName}</h3>
                  <p className="text-xs text-[#A1A8B3]">
                    Telefon: {inq.phone} · Tercih: {inq.preferredTime}
                  </p>
                  {inq.note && (
                    <p className="mt-3 rounded-xl bg-[#090A0B]/70 p-3 text-xs text-[#D1D5DB]">
                      {inq.note}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => handleInquiryStatus(inq.id, 'approved')}
                    className="rounded-xl bg-[#8EFF00] px-3.5 py-2 text-xs font-extrabold text-[#090A0B] cursor-pointer"
                  >
                    Onayla
                  </button>
                  <button
                    type="button"
                    onClick={() => handleInquiryStatus(inq.id, 'completed')}
                    className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    Tamamlandı İşaretle
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: ANNOUNCEMENTS */}
        {activeTab === 'announcements' && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handlePublishAnnouncement}
              className="rounded-3xl border border-white/10 bg-[#111316] p-6 lg:col-span-5"
            >
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Üyelere Yeni Duyuru Yayınla
              </h2>
              <div className="mt-4 space-y-3.5">
                <input
                  required
                  placeholder="Duyuru Başlığı (Örn: Yeni Yıl İndirimi Başladı!)"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Tüm üye panellerinde görünecek duyuru metni..."
                  value={annMessage}
                  onChange={(e) => setAnnMessage(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                />
                <select
                  value={annAccent}
                  onChange={(e) => setAnnAccent(e.target.value as 'lime' | 'magenta' | 'amber')}
                  className="w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm text-white"
                >
                  <option value="lime">Neon Yeşil (Genel / Kampanya)</option>
                  <option value="magenta">Pembe (Kadınlara Özel)</option>
                  <option value="amber">Amber (Fit Bar / Saat Duyurusu)</option>
                </select>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#8EFF00] py-3 text-xs font-extrabold uppercase tracking-wider text-[#090A0B] hover:bg-[#a6ff33] cursor-pointer"
                >
                  Duyuruyu Yayınla
                </button>
              </div>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="flex items-start justify-between gap-4 rounded-3xl border border-white/10 bg-[#111316] p-5"
                >
                  <div>
                    <p className="font-bold text-white">{ann.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A8B3]">{ann.message}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteAnnouncement(ann.id)}
                    className="rounded-lg border border-white/10 p-2 text-[#A1A8B3] hover:border-red-500/40 hover:text-red-300 cursor-pointer"
                    aria-label="Duyuruyu Sil"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
