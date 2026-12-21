'use client';

import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Sparkles, Sun, Users } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatTL,
  membershipPackages,
  type PackageCategory,
} from '@fitinclub/shared';

const categoryTabs: Array<{
  id: PackageCategory;
  label: string;
  sublabel: string;
  accent: 'lime' | 'magenta';
}> = [
  {
    id: 'standart',
    label: 'Standart Paketler',
    sublabel: 'Tüm gün tam erişim',
    accent: 'lime',
  },
  {
    id: 'gunduz',
    label: 'Güpegündüz Paketi',
    sublabel: 'Gündüz saatlerine özel',
    accent: 'lime',
  },
  {
    id: 'kadin-kadina',
    label: 'Kadın Kadına (2 Kişi)',
    sublabel: '1 alana 1 hediye fırsat',
    accent: 'magenta',
  },
];

export function PackagesSection() {
  const [selectedCategory, setSelectedCategory] = useState<PackageCategory>('standart');

  const filteredPackages = membershipPackages.filter((pkg) => pkg.category === selectedCategory);

  return (
    <section id="paketler" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8EFF00]">
            Şeffaf Üyelik Seçenekleri
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            HEDEFİNE UYGUN <span className="italic text-[#8EFF00]">PAKETİNİ SEÇ</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A8B3] sm:text-base">
            Hem sağlığını hem bütçeni düşünen paketler. Tüm üyeliklerde aylık vücut analizi,
            program güncellemesi ve uzman antrenör desteği dahildir.
          </p>
        </div>

        {/* Category Switcher */}
        <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-3">
          {categoryTabs.map((tab) => {
            const active = selectedCategory === tab.id;
            const isMagenta = tab.accent === 'magenta';
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`flex flex-1 min-w-[180px] flex-col items-center rounded-2xl border px-5 py-3.5 text-center transition-all cursor-pointer ${
                  active
                    ? isMagenta
                      ? 'border-[#F42A8B] bg-[#F42A8B]/15 text-white shadow-[0_0_24px_rgba(244,42,139,0.25)]'
                      : 'border-[#8EFF00] bg-[#8EFF00]/15 text-white shadow-[0_0_24px_rgba(142,255,0,0.2)]'
                    : 'border-white/10 bg-[#111316] text-[#A1A8B3] hover:border-white/25 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-1.5 text-sm font-bold">
                  {tab.id === 'gunduz' && <Sun className="h-4 w-4 text-[#8EFF00]" />}
                  {tab.id === 'kadin-kadina' && <Users className="h-4 w-4 text-[#F42A8B]" />}
                  {tab.id === 'standart' && <Sparkles className="h-4 w-4 text-[#8EFF00]" />}
                  {tab.label}
                </span>
                <span className="mt-0.5 text-[11px] opacity-80">{tab.sublabel}</span>
              </button>
            );
          })}
        </div>

        {/* Package Cards */}
        <div
          className={`mt-10 grid gap-6 ${
            filteredPackages.length === 1
              ? 'mx-auto max-w-xl grid-cols-1'
              : filteredPackages.length === 2
                ? 'mx-auto max-w-4xl md:grid-cols-2'
                : 'lg:grid-cols-3'
          }`}
        >
          {filteredPackages.map((pkg) => {
            const isPink = pkg.accent === 'magenta';
            const isFeatured = Boolean(pkg.highlight);

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 transition-all duration-300 ${
                  isFeatured
                    ? isPink
                      ? 'border-[#F42A8B] bg-gradient-to-b from-[#1A1118] to-[#111316] shadow-[0_0_40px_rgba(244,42,139,0.18)]'
                      : 'border-[#8EFF00] bg-gradient-to-b from-[#141A10] to-[#111316] shadow-[0_0_40px_rgba(142,255,0,0.14)]'
                    : 'border-white/10 bg-[#111316] hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#A1A8B3]">
                      {pkg.durationLabel}
                    </span>
                    {pkg.badge && (
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                          isPink
                            ? 'bg-[#F42A8B] text-white'
                            : isFeatured
                              ? 'bg-[#8EFF00] text-[#090A0B]'
                              : 'border border-white/15 bg-white/5 text-[#E5E7EB]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-4 text-3xl font-extrabold uppercase text-white">
                    {pkg.name}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-extrabold tracking-tight text-white">
                      {formatTL(pkg.totalPriceTL)}
                    </span>
                    <span className="text-xs font-medium text-[#A1A8B3]">toplam</span>
                  </div>

                  <p
                    className={`mt-1 text-sm font-bold ${
                      isPink ? 'text-[#F42A8B]' : 'text-[#8EFF00]'
                    }`}
                  >
                    {pkg.category === 'kadin-kadina'
                      ? `Kişi başı aylık ${formatTL(pkg.monthlyPriceTL)}`
                      : `Aylık ${formatTL(pkg.monthlyPriceTL)}’ye denk gelir`}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A8B3]">{pkg.description}</p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#E5E7EB]">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPink ? 'text-[#F42A8B]' : 'text-[#8EFF00]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href={buildWhatsAppUrl(pkg.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-extrabold uppercase tracking-wider transition-all ${
                      isPink
                        ? 'bg-[#F42A8B] text-white hover:bg-[#ff409c]'
                        : isFeatured
                          ? 'bg-[#8EFF00] text-[#090A0B] hover:bg-[#a6ff33]'
                          : 'border border-white/20 bg-white/5 text-white hover:border-[#8EFF00] hover:bg-[#8EFF00] hover:text-[#090A0B]'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp&apos;tan Bilgi Al
                  </a>
                  {pkg.note && (
                    <p className="mt-2.5 text-center text-[11px] text-[#6B7280]">{pkg.note}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-[#6B7280]">
          * Fiyatlar @fitinclub.serdivan güncel sezon paylaşımlarına dayanmaktadır. Güncel dönemsel
          indirimler (%30, Öğretmenler Günü vb.) ve birebir PT paketleri için şubemizden bilgi
          alabilirsiniz.
        </p>
      </div>
    </section>
  );
}
