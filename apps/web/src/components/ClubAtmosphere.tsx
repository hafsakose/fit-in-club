import React from 'react';
import { QrCode, Smartphone, TrendingUp, CalendarCheck2, Sparkles } from 'lucide-react';
import { clubInfo, mobileAppPreviewFeatures } from '@fitinclub/shared';

const mobileIcons = [QrCode, TrendingUp, CalendarCheck2, Sparkles];

export function ClubAtmosphere() {
  return (
    <section className="relative border-y border-white/10 bg-[#0D0F12] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Manifesto Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111316] p-8 sm:p-12">
          <div className="led-line absolute inset-x-0 top-0 h-[2px] opacity-80" />
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8EFF00]">
                SALON DUVARIMIZDAKİ SÖZ
              </p>
              <h2 className="font-display mt-3 text-4xl font-extrabold uppercase leading-none tracking-wide text-white sm:text-6xl">
                {clubInfo.wallMotto}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A8B3] sm:text-base">
                &ldquo;Sağlam kafa sağlam vücutta bulunur.&rdquo; Modern lineer LED aydınlatmalı
                geniş antrenman alanı, caddeye bakan kardiyo bölümü, tertemiz bireysel giyinme
                kabinleri ve samimi kulüp enerjisiyle Serdivan&apos;da sporu gününün en keyifli
                saatine dönüştürüyoruz.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#090A0B] p-5">
                <p className="font-display text-3xl font-extrabold text-[#8EFF00]">2.1K+</p>
                <p className="mt-1 text-xs text-[#A1A8B3]">@fitinclub.serdivan topluluğu</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#090A0B] p-5">
                <p className="font-display text-3xl font-extrabold text-white">7 GÜN</p>
                <p className="mt-1 text-xs text-[#A1A8B3]">Kesintisiz spor &amp; antrenör desteği</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#090A0B] p-5">
                <p className="font-display text-3xl font-extrabold text-white">ÖZEL</p>
                <p className="mt-1 text-xs text-[#A1A8B3]">Bireysel tam boy giyinme kabinleri</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#090A0B] p-5">
                <p className="font-display text-3xl font-extrabold text-[#8EFF00]">MERKEZİ</p>
                <p className="mt-1 text-xs text-[#A1A8B3]">Mavi Durak &amp; Bağlar Cd. yanı</p>
              </div>
            </div>
          </div>
        </div>

        {/* Future Mobile App Roadmap Preview */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-[#111316] via-[#111316] to-[#131911] p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8EFF00]/30 bg-[#8EFF00]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#8EFF00]">
                <Smartphone className="h-3.5 w-3.5" />
                Yakında iOS &amp; Android&apos;de
              </div>
              <h3 className="font-display mt-3 text-3xl font-extrabold uppercase text-white sm:text-4xl">
                FIT in CLUB <span className="italic text-[#8EFF00]">MOBİL UYGULAMASI</span> YOLDA
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#A1A8B3] sm:text-sm">
              Web sitemizle aynı ortak veri ve hesaplama mimarisi üzerine kurgulanan mobil
              uygulamamızla kulüp deneyimi cebine taşınıyor.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mobileAppPreviewFeatures.map((feat, idx) => {
              const Icon = mobileIcons[idx] ?? Sparkles;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-white/10 bg-[#090A0B]/70 p-5"
                >
                  <Icon className="h-5 w-5 text-[#8EFF00]" />
                  <h4 className="mt-3 text-sm font-bold text-white">{feat.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A8B3]">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
