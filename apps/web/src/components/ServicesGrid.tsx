import React from 'react';
import {
  Activity,
  Check,
  Coffee,
  Dumbbell,
  FlaskConical,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { clubServices, type ClubService } from '@fitinclub/shared';

const iconMap: Record<ClubService['iconName'], React.ComponentType<{ className?: string }>> = {
  dumbbell: Dumbbell,
  'user-check': UserCheck,
  activity: Activity,
  coffee: Coffee,
  flask: FlaskConical,
  sparkles: Sparkles,
};

export function ServicesGrid() {
  return (
    <section
      id="hizmetler"
      className="grid-backdrop relative border-y border-white/10 bg-[#0D0F12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8EFF00]">
            Kulüp İçi Deneyim · Sağlık &amp; Konfor
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            ANTRENMANDAN FAZLASI: <span className="italic text-[#8EFF00]">FIT in CLUB</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A1A8B3] sm:text-base">
            Sadece ekipman değil; düzenli ölçüm, bilinçli rehberlik, hijyenik özel giyinme
            kabinleri ve Fit Bar kültürüyle sürdürülebilir bir spor alışkanlığı sunuyoruz.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clubServices.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <div
                key={service.id}
                className="group relative rounded-3xl border border-white/10 bg-[#111316]/95 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#8EFF00]/50 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8EFF00]/25 bg-[#8EFF00]/10 text-[#8EFF00] transition-colors group-hover:bg-[#8EFF00] group-hover:text-[#090A0B]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-[#A1A8B3]">
                    {service.highlightName}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-2xl font-bold uppercase tracking-wide text-white">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A8B3]">
                  {service.shortDescription}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-[#D1D5DB]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#8EFF00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
