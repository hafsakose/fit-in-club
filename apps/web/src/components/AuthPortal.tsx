'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
} from 'lucide-react';
import { membershipPackages } from '@fitinclub/shared';
import { BrandLogo } from './BrandLogo';

type AuthMode = 'member-login' | 'admin-login' | 'register';

export function AuthPortal({ initialMode = 'member-login' }: { initialMode?: AuthMode }) {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [packageId, setPackageId] = useState('standart-6');
  const [goal, setGoal] = useState('Sıkılaşma & Form');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDemoFill = (target: 'member' | 'admin') => {
    setError(null);
    if (target === 'member') {
      setMode('member-login');
      setEmail('zeynep@fitinclub.com');
      setPassword('uye1234');
    } else {
      setMode('admin-login');
      setEmail('admin@fitinclub.com');
      setPassword('admin1234');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === 'register') {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName,
            email,
            phone,
            password,
            packageId,
            goal,
          }),
        });
        const data = (await res.json()) as { error?: string };
        if (!res.ok) {
          setError(data.error || 'Kayıt başarısız oldu.');
          setLoading(false);
          return;
        }
        router.push('/uye');
        router.refresh();
        return;
      }

      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          expectedRole: mode === 'admin-login' ? 'admin' : 'member',
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        user?: { role: 'member' | 'admin' };
      };
      if (!res.ok) {
        setError(data.error || 'Giriş yapılamadı.');
        setLoading(false);
        return;
      }

      router.push(data.user?.role === 'admin' ? '/admin' : '/uye');
      router.refresh();
    } catch {
      setError('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.');
      setLoading(false);
    }
  };

  const isAdminTab = mode === 'admin-login';

  return (
    <div className="grid-backdrop relative min-h-screen bg-[#090A0B] text-[#F7F8FA]">
      <div className="led-line mx-auto h-[2px] w-2/3 max-w-2xl opacity-80" />

      <div className="mx-auto flex max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link href="/" className="focus:outline-none">
            <BrandLogo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111316] px-4 py-2 text-xs font-semibold text-[#D1D5DB] transition-colors hover:border-[#8EFF00]/60 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Ana Sayfaya Dön
          </Link>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left brand panel + Demo credentials */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#111316] p-7 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8EFF00]/30 bg-[#8EFF00]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#8EFF00]">
                <Sparkles className="h-3.5 w-3.5" />
                FIT in CLUB Dijital Portal
              </div>

              <h1 className="font-display mt-4 text-4xl font-extrabold uppercase leading-none text-white sm:text-5xl">
                KULÜP HESABINA <span className="italic text-[#8EFF00]">GİRİŞ YAP</span>
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-[#A1A8B3]">
                Üyelerimiz QR giriş kartına, aylık vücut analizi geçmişine, antrenman programına ve
                Fit Bar kahve haklarına tek ekrandan ulaşır. Yöneticilerimiz tüm üye, ölçüm ve
                talepleri gerçek zamanlı yönetir.
              </p>

              {/* Quick Demo Cards */}
              <div className="mt-7 space-y-3 border-t border-white/10 pt-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#A1A8B3]">
                  Hızlı Test (Demo Hesapları)
                </p>

                <button
                  type="button"
                  onClick={() => handleDemoFill('member')}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#8EFF00]/30 bg-[#090A0B] p-4 text-left transition-all hover:border-[#8EFF00] cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8EFF00]">
                      Demo Üye · Zeynep Demir
                    </p>
                    <p className="mt-0.5 text-xs text-[#D1D5DB]">
                      zeynep@fitinclub.com · Şifre: <code className="text-white">uye1234</code>
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#8EFF00]/15 px-2.5 py-1 text-[11px] font-bold text-[#8EFF00]">
                    Doldur
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDemoFill('admin')}
                  className="flex w-full items-center justify-between rounded-2xl border border-amber-400/30 bg-[#090A0B] p-4 text-left transition-all hover:border-amber-400 cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Demo Admin · Kulüp Yöneticisi
                    </p>
                    <p className="mt-0.5 text-xs text-[#D1D5DB]">
                      admin@fitinclub.com · Şifre: <code className="text-white">admin1234</code>
                    </p>
                  </div>
                  <span className="rounded-lg bg-amber-400/15 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                    Doldur
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Auth Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#111316] p-6 sm:p-8">
              {/* Mode Switcher Tabs */}
              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#090A0B] p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('member-login');
                    setError(null);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                    mode === 'member-login'
                      ? 'bg-[#8EFF00] text-[#090A0B]'
                      : 'text-[#A1A8B3] hover:text-white'
                  }`}
                >
                  <User className="h-4 w-4" />
                  Üye Girişi
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode('admin-login');
                    setError(null);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                    mode === 'admin-login'
                      ? 'bg-amber-400 text-[#090A0B]'
                      : 'text-[#A1A8B3] hover:text-white'
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin Girişi
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError(null);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                    mode === 'register'
                      ? 'bg-[#8EFF00] text-[#090A0B]'
                      : 'text-[#A1A8B3] hover:text-white'
                  }`}
                >
                  <UserPlus className="h-4 w-4" />
                  Yeni Üye
                </button>
              </div>

              <div className="mt-6">
                <h2 className="font-display text-3xl font-extrabold uppercase text-white">
                  {mode === 'member-login' && 'Üye Paneline Giriş'}
                  {mode === 'admin-login' && 'Kulüp Yönetici Girişi'}
                  {mode === 'register' && 'Yeni Üye Hesabı Oluştur'}
                </h2>
                <p className="mt-1 text-xs text-[#A1A8B3]">
                  {mode === 'member-login' &&
                    'Ölçümlerin, kişisel programın ve QR giriş kartın seni bekliyor.'}
                  {mode === 'admin-login' &&
                    'Yalnızca yetkili FIT in CLUB Serdivan yöneticileri içindir.'}
                  {mode === 'register' &&
                    'Hemen hesabını aç; QR kartın ve başlangıç adaptasyon programın anında tanımlansın.'}
                </p>
              </div>

              {error && (
                <div className="mt-5 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {mode === 'register' && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]">
                        Ad Soyad
                      </label>
                      <div className="relative mt-1.5">
                        <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#6B7280]" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Örn: Berkay Yıldız"
                          className="w-full rounded-xl border border-white/10 bg-[#181B20] py-3 pl-10 pr-4 text-sm text-white placeholder:text-[#6B7280] focus:border-[#8EFF00] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]">
                        Telefon
                      </label>
                      <div className="relative mt-1.5">
                        <Phone className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#6B7280]" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="05XX XXX XX XX"
                          className="w-full rounded-xl border border-white/10 bg-[#181B20] py-3 pl-10 pr-4 text-sm text-white placeholder:text-[#6B7280] focus:border-[#8EFF00] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]">
                    E-posta Adresi
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#6B7280]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={isAdminTab ? 'admin@fitinclub.com' : 'ornek@email.com'}
                      className="w-full rounded-xl border border-white/10 bg-[#181B20] py-3 pl-10 pr-4 text-sm text-white placeholder:text-[#6B7280] focus:border-[#8EFF00] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]">
                    Şifre
                  </label>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#6B7280]" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-white/10 bg-[#181B20] py-3 pl-10 pr-4 text-sm text-white placeholder:text-[#6B7280] focus:border-[#8EFF00] focus:outline-none"
                    />
                  </div>
                </div>

                {mode === 'register' && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]">
                        Tercih Edilen Paket
                      </label>
                      <select
                        value={packageId}
                        onChange={(e) => setPackageId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-3 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                      >
                        {membershipPackages.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} ({pkg.totalPriceTL.toLocaleString('tr-TR')} ₺)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]">
                        Spor Hedefin
                      </label>
                      <select
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-3 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                      >
                        <option value="Sıkılaşma & Form">Sıkılaşma &amp; Form</option>
                        <option value="Yağ Yakımı">Yağ Yakımı</option>
                        <option value="Kas Gelişimi">Kas Gelişimi</option>
                        <option value="Kondisyon & Zindelik">Kondisyon &amp; Zindelik</option>
                      </select>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-extrabold uppercase tracking-wider transition-all cursor-pointer disabled:opacity-60 ${
                    isAdminTab
                      ? 'bg-amber-400 text-[#090A0B] hover:bg-amber-300'
                      : 'bg-[#8EFF00] text-[#090A0B] hover:bg-[#a6ff33] shadow-[0_0_24px_rgba(142,255,0,0.25)]'
                  }`}
                >
                  {loading
                    ? 'İşleniyor...'
                    : mode === 'register'
                      ? 'Hesabımı Oluştur ve Panele Gir'
                      : isAdminTab
                        ? 'Admin Paneline Giriş Yap'
                        : 'Üye Paneline Giriş Yap'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
