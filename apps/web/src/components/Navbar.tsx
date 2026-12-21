'use client';

import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, clubInfo, getClubOpenStatus, type ClubOpenStatus } from '@fitinclub/shared';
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

  useEffect(() => {
    setOpenStatus(getClubOpenStatus());
    const timer = setInterval(() => {
      setOpenStatus(getClubOpenStatus());
    }, 60_000);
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
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Ana Menü">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#A1A8B3] transition-colors hover:text-[#8EFF00]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 lg:flex">
          {openStatus && (
            <div
              className="flex items-center gap-2 rounded-full border border-white/10 bg-[#111316] px-3 py-1.5 text-xs"
              title={`Serdivan yerel saat: ${openStatus.currentTimeText}`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  openStatus.isOpen
                    ? 'bg-[#8EFF00] shadow-[0_0_10px_#8EFF00]'
                    : 'bg-amber-400'
                }`}
              />
              <span className="font-semibold text-white">{openStatus.label}</span>
              <span className="text-[#A1A8B3]">· {openStatus.detail}</span>
            </div>
          )}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#8EFF00] px-4 py-2 text-sm font-bold text-[#090A0B] transition-all hover:bg-[#a6ff33] hover:shadow-[0_0_24px_rgba(142,255,0,0.35)]"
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
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8EFF00] px-4 py-3 text-sm font-bold text-[#090A0B]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp: {clubInfo.contact.phoneDisplay}
            </a>
            <a
              href="#iletisim"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#111316] px-4 py-3 text-sm font-semibold text-white"
            >
              Kahve & Salon Turu Planla
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
