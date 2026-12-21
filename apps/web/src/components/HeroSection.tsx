import React from 'react';
import { ArrowRight, Clock, Coffee, MapPin, ShieldCheck, Star } from 'lucide-react';
import { clubInfo } from '@fitinclub/shared';

export function HeroSection() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-white/10">
      {/* Full-bleed atmospheric gym background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-gym.jpg"
          alt="FIT in CLUB Serdivan modern fitness ve kardiyo alanı"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B] via-[#090A0B]/85 to-[#090A0B]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-transparent to-[#090A0B]/40" />
      </div>

      {/* Subtle linear LED accent bar at top */}
      <div className="led-line mx-auto h-[2px] w-2/3 max-w-2xl opacity-70" />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="max-w-3xl">
          {/* Wall Motto Eyebrow */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#8EFF00]/30 bg-[#090A0B]/75 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#8EFF00] shadow-[0_0_12px_#8EFF00]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#8EFF00] uppercase">
              {clubInfo.wallMotto}
            </span>
            <span className="text-xs text-[#A1A8B3]">· Serdivan / Sakarya</span>
          </div>

          {/* Main Display Headline */}
          <h1 className="font-display mt-6 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[84px]">
            HEDEFİN BELLİ,
            <br />
            <span className="italic text-[#8EFF00]">YOLUN BİZİMLE.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
            Kemalpaşa&apos;nın merkezinde <strong className="text-white">her sabah 07:00&apos;de</strong>{' '}
            kapılarını sağlığına açan spor kulübü. Her ay düzenli vücut analizi, kişiye özel
            antrenman programı, uzman antrenör desteği ve{' '}
            <span className="text-[#8EFF00] font-medium">Fit Bar proteinli kahve ikramıyla</span>{' '}
            hem sağlığını hem cebini düşünen modern fitness deneyimi.
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#iletisim"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#8EFF00] px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-[#090A0B] shadow-[0_0_32px_rgba(142,255,0,0.3)] transition-all hover:bg-[#a6ff33] hover:shadow-[0_0_40px_rgba(142,255,0,0.48)]"
            >
              Kahve &amp; Salon Turu Planla
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#paketler"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#111316]/80 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-[#8EFF00]/60 hover:text-[#8EFF00]"
            >
              Üyelik Paketlerini İncele
            </a>
          </div>

          {/* Quick Location Pill */}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#A1A8B3]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#8EFF00]" />
              {clubInfo.address.neighborhood}, {clubInfo.address.street} ({clubInfo.address.landmark})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 fill-[#8EFF00] text-[#8EFF00]" />
              <strong className="text-white">{clubInfo.rating.score} / 5</strong> yerel üye memnuniyeti
            </span>
          </div>
        </div>

        {/* Bottom Architectural Stat Strip */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 lg:grid-cols-4 lg:gap-4">
          <div className="rounded-2xl border border-white/10 bg-[#111316]/85 p-5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-[#8EFF00]">
              <Clock className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Erken Başlangıç</span>
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-white">07:00 – 23:00</p>
            <p className="mt-1 text-xs text-[#A1A8B3]">Pzt–Cmt · Pazar 10:00 – 20:00</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111316]/85 p-5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-[#8EFF00]">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Düzenli Takip</span>
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-white">HER AY ANALİZ</p>
            <p className="mt-1 text-xs text-[#A1A8B3]">Vücut ölçümü &amp; yeni program</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111316]/85 p-5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-[#8EFF00]">
              <Coffee className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Fit Bar İkramı</span>
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-white">PROTEİNLİ KAHVE</p>
            <p className="mt-1 text-xs text-[#A1A8B3]">Üyelerimize özel kulüp ayrıcalığı</p>
          </div>

          <div className="rounded-2xl border border-[#F42A8B]/35 bg-[#111316]/85 p-5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-[#F42A8B]">
              <Star className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Kadınlara Özel</span>
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-white">2 KİŞİ 1 PAKET</p>
            <p className="mt-1 text-xs text-[#A1A8B3]">Kadın kadına gelince matematik değişir</p>
          </div>
        </div>
      </div>
    </section>
  );
}
