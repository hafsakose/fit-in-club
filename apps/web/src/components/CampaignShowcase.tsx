import React from 'react';
import { ArrowUpRight, CheckCircle2, Flame, Sparkles, Users } from 'lucide-react';
import { buildWhatsAppUrl, clubCampaigns } from '@fitinclub/shared';

export function CampaignShowcase() {
  return (
    <section id="kampanyalar" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8EFF00]">
              @fitinclub.serdivan · Güncel Fırsatlar
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              ÖNE ÇIKAN <span className="italic text-[#8EFF00]">KAMPANYALAR</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A8B3]">
            Instagram sayfamızda paylaştığımız güncel sezon avantajları, kadınlara özel 2&apos;li
            üyelik kampanyası ve Fit Bar ayrıcalıkları tek ekranda.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {clubCampaigns.map((campaign) => {
            const isPink = campaign.accent === 'magenta';
            const isAmber = campaign.accent === 'amber';

            const borderStyle = isPink
              ? 'border-[#F42A8B]/45 hover:border-[#F42A8B]'
              : isAmber
                ? 'border-amber-400/35 hover:border-amber-400/80'
                : 'border-[#8EFF00]/40 hover:border-[#8EFF00]';

            const badgeStyle = isPink
              ? 'bg-[#F42A8B]/15 text-[#F42A8B] border-[#F42A8B]/30'
              : isAmber
                ? 'bg-amber-400/15 text-amber-300 border-amber-400/30'
                : 'bg-[#8EFF00]/15 text-[#8EFF00] border-[#8EFF00]/30';

            const metricStyle = isPink
              ? 'text-[#F42A8B]'
              : isAmber
                ? 'text-amber-300'
                : 'text-[#8EFF00]';

            const buttonStyle = isPink
              ? 'bg-[#F42A8B] text-white hover:bg-[#ff409c]'
              : isAmber
                ? 'bg-white text-[#090A0B] hover:bg-[#8EFF00]'
                : 'bg-[#8EFF00] text-[#090A0B] hover:bg-[#a6ff33]';

            const Icon = isPink ? Users : isAmber ? Sparkles : Flame;

            return (
              <article
                key={campaign.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-[#111316] p-7 transition-all duration-300 ${borderStyle}`}
              >
                {/* Top accent LED line */}
                <div
                  className={`absolute inset-x-8 top-0 h-[2px] ${
                    isPink ? 'led-line-pink' : 'led-line'
                  } opacity-80`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${badgeStyle}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {campaign.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-3xl font-extrabold uppercase leading-tight text-white">
                    {campaign.title}
                  </h3>

                  <p className={`mt-2 text-sm font-bold ${metricStyle}`}>
                    {campaign.highlightMetric}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A8B3]">
                    {campaign.subtitle}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {campaign.details.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm text-[#E5E7EB]">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPink
                              ? 'text-[#F42A8B]'
                              : isAmber
                                ? 'text-amber-300'
                                : 'text-[#8EFF00]'
                          }`}
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(campaign.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-extrabold uppercase tracking-wider transition-all ${buttonStyle}`}
                >
                  {campaign.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
