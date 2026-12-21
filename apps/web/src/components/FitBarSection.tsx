import React from 'react';
import { Coffee, FlaskConical, Gift, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl, fitBarCatalog } from '@fitinclub/shared';

export function FitBarSection() {
  return (
    <section
      id="fit-bar"
      className="relative overflow-hidden border-y border-white/10 bg-[#0D0F12] py-20 sm:py-24"
    >
      {/* Ambient lime radial */}
      <div className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#8EFF00]/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Story Card */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8EFF00]/30 bg-[#8EFF00]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8EFF00]">
              <Coffee className="h-3.5 w-3.5" />
              Fit Bar &amp; Supplementler
            </div>

            <h2 className="font-display mt-4 text-4xl font-extrabold uppercase leading-[0.98] text-white sm:text-5xl">
              ÜYELERİMİZE <span className="italic text-[#8EFF00]">PROTEİNLİ KAHVE</span> İKRAMI
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#A1A8B3] sm:text-base">
              Antrenman sadece ağırlık kaldırmak değil, keyifle geldiğin bir rutin kurmaktır. FIT
              in CLUB&apos;ta Fit Bar&apos;ımızla proteinli kahveni yudumlayabilir, ihtiyacına göre
              orijinal Whey Protein, Carb Energy, L-Carnitine ve özel tasarım FIT in CLUB
              shaker&apos;lara salon içinden ulaşabilirsin.
            </p>

            {/* Special Perk Highlight Box */}
            <div className="mt-7 rounded-3xl border border-[#8EFF00]/35 bg-[#111316] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8EFF00]/15 text-[#8EFF00]">
                  <Gift className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    Salon Turuna Kahve Bizden
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A8B3]">
                    Üye olmadan önce salonumuzu görmek, ekipmanları incelemek ve antrenörlerimizle
                    tanışmak için müsait olduğun ilk fırsatta kahve içmeye bekliyoruz.
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      'Merhaba, FIT in CLUB Serdivan salon turu ve kahve daveti için ne zaman uğrayabilirim?'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8EFF00] hover:underline"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Kahve Daveti Planla →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Catalog Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {fitBarCatalog.map((item) => {
              const isBar = item.category === 'fit-bar';
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-3xl border p-6 transition-all hover:-translate-y-0.5 ${
                    isBar
                      ? 'border-[#8EFF00]/45 bg-gradient-to-br from-[#141A10] to-[#111316]'
                      : 'border-white/10 bg-[#111316] hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                          isBar
                            ? 'bg-[#8EFF00] text-[#090A0B]'
                            : 'border border-white/15 bg-white/5 text-[#D1D5DB]'
                        }`}
                      >
                        {isBar ? (
                          <Coffee className="h-3 w-3" />
                        ) : (
                          <FlaskConical className="h-3 w-3 text-[#8EFF00]" />
                        )}
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-2xl font-bold uppercase text-white">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#8EFF00]">{item.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A8B3]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
