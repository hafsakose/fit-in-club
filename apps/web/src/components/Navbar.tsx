'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { LogIn, Menu, MessageCircle, ShieldCheck, User, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  clubInfo,
  getClubOpenStatus,
  type ClubOpenStatus,
  type PublicUser,
} from '@fitinclub/shared';
import { BrandLogo } from './BrandLogo';

const navLinks = [
  { href: '#kampanyalar', label: 'Kampanyalar' },
  { href: '#hizmetler', label: 'Hizmetler' },
  { href: '#paketler', label: 'Paketler' },
  { href: '#fit-bar', label: 'Fit Bar' },
  { href: '#hesaplayici', label: 'Hedef Hesapla' },
  { href: '#iletisim', label: 'İletişim' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openStatus, setOpenStatus] = useState<ClubOpenStatus | null>(null);
  const [currentUser, setCurrentUser] = useState<PublicUser | null>(null);

  useEffect(() => {
    setOpenStatus(getClubOpenStatus());
    const timer = setInterval(() => {
      setOpenStatus(getClubOpenStatus());
    }, 60_000);

    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { user?: PublicUser } | null) => {
        if (data?.user) setCurrentUser(data.user);
      })
      .catch(() => {});

    return () => clearInterval(timer);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Merhaba, FIT in CLUB Serdivan üyelik paketleri ve salon turu hakkında bilgi almak istiyorum.'
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090A0B]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="focus:outline-none">
          <BrandLogo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Ana Menü">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#A1A8B3] transition-colors hover:text-[#8EFF00]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          {openStatus && (
            <div
              className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#111316] px-3 py-1.5 text-xs 2xl:flex"
              title={`Serdivan yerel saat: ${openStatus.currentTimeText} · ${openStatus.detail}`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  openStatus.isOpen
                    ? 'bg-[#8EFF00] shadow-[0_0_10px_#8EFF00]'
                    : 'bg-amber-400'
                }`}
              />
              <span className="font-semibold text-white">{openStatus.label}</span>
              <span className="text-[#A1A8B3]">· {openStatus.detail}</span>
            </div>
          )}

          {currentUser ? (
            <Link
              href={currentUser.role === 'admin' ? '/admin' : '/uye'}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                currentUser.role === 'admin'
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-300 hover:bg-amber-400/25'
                  : 'border-[#8EFF00]/50 bg-[#8EFF00]/15 text-[#8EFF00] hover:bg-[#8EFF00]/25'
              }`}
            >
              {currentUser.role === 'admin' ? (
                <ShieldCheck className="h-3.5 w-3.5" />
              ) : (
                <User className="h-3.5 w-3.5" />
              )}
              {currentUser.role === 'admin' ? 'Admin Paneli' : 'Üye Paneli'}
            </Link>
          ) : (
            <Link
              href="/giris"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-[#111316] px-4 py-2 text-xs font-bold text-white transition-all hover:border-[#8EFF00]/60 hover:text-[#8EFF00]"
            >
              <LogIn className="h-3.5 w-3.5" />
              Giriş Yap
            </Link>
          )}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#8EFF00] px-4 py-2 text-xs font-extrabold text-[#090A0B] transition-all hover:bg-[#a6ff33] hover:shadow-[0_0_24px_rgba(142,255,0,0.35)]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111316] text-white lg:hidden"
          aria-label="Menüyü Aç/Kapat"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#090A0B] px-4 pb-6 pt-4 lg:hidden">
          {openStatus && (
            <div className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#111316] px-3.5 py-2.5 text-xs">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    openStatus.isOpen ? 'bg-[#8EFF00]' : 'bg-amber-400'
                  }`}
                />
                <span className="font-semibold text-white">{openStatus.label}</span>
              </div>
              <span className="text-[#A1A8B3]">{openStatus.detail}</span>
            </div>
          )}
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#E5E7EB] transition-colors hover:bg-white/5 hover:text-[#8EFF00]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <Link
              href={currentUser ? (currentUser.role === 'admin' ? '/admin' : '/uye') : '/giris'}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#8EFF00]/45 bg-[#8EFF00]/10 px-4 py-3 text-sm font-bold text-[#8EFF00]"
            >
              <LogIn className="h-4 w-4" />
              {currentUser
                ? currentUser.role === 'admin'
                  ? 'Admin Paneline Git'
                  : 'Üye Paneline Git'
                : 'Üye / Admin Girişi'}
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8EFF00] px-4 py-3 text-sm font-bold text-[#090A0B]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp: {clubInfo.contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
