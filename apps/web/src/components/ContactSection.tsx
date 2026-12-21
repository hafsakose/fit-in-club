'use client';

import React, { useState } from 'react';
import {
  Check,
  Clock,
  Coffee,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, clubInfo } from '@fitinclub/shared';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Salon Turu & Kahve Daveti');
  const [preferredTime, setPreferredTime] = useState('Akşam (17:00 – 21:00)');
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);

  const generatedMessage = `Merhaba FIT in CLUB Serdivan! Ben ${
    name.trim() || 'yeni üye adayı'
  }. '${interest}' hakkında bilgi almak ve ${preferredTime} aralığında salonu ziyaret etmek istiyorum.`;

  const whatsappUrl = buildWhatsAppUrl(generatedMessage);

  const handleSavePortalInquiry = async () => {
    if (!name.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'club-tour',
          fullName: name,
          phone: phone || 'Belirtilmedi',
          topic: interest,
          preferredTime,
          note: 'Ana sayfa iletişim formundan gönderildi.',
        }),
      });
      if (res.ok) {
        setSubmittedOk(true);
      }
    } finally {
      setSubmitting(false);
    }
  };
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    clubInfo.address.googleMapsQuery
  )}`;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    clubInfo.address.fullAddress
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(clubInfo.contact.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="iletisim" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8EFF00]">
            İletişim &amp; Konum · Serdivan
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            SALON TURUNA <span className="italic text-[#8EFF00]">KAHVE İÇMEYE</span> BEKLİYORUZ
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A8B3] sm:text-base">
            Soruların, güncel kampanya detayları veya ücretsiz salon turu için hemen WhatsApp
            üzerinden yazabilir ya da Kemalpaşa şubemize uğrayabilirsin.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Interactive Tour & WhatsApp Form */}
          <div className="rounded-3xl border border-white/10 bg-[#111316] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-[#8EFF00]">
              <Coffee className="h-5 w-5" />
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                Hızlı Randevu &amp; Bilgi Talebi
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-[#A1A8B3]">
              Bilgilerini seç, senin için hazır WhatsApp mesajı oluşturalım — saniyeler içinde
              şubemize ulaş.
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="visit-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]"
                  >
                    Adın Soyadın
                  </label>
                  <input
                    id="visit-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmittedOk(false);
                    }}
                    placeholder="Örn: Ayşe Yılmaz"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#8EFF00] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="visit-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]"
                  >
                    Telefon (İsteğe Bağlı)
                  </label>
                  <input
                    id="visit-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#8EFF00] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="visit-interest"
                  className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]"
                >
                  İlgilendiğin Konu / Paket
                </label>
                <select
                  id="visit-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-3 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                >
                  <option value="Salon Turu & Kahve Daveti">Salon Turu &amp; Kahve Daveti</option>
                  <option value="Standart Üyelik Paketleri (3/6/12 Ay)">
                    Standart Üyelik Paketleri (3 / 6 / 12 Ay)
                  </option>
                  <option value="Kadın Kadına 2'li Üyelik Kampanyası">
                    Kadın Kadına 2&apos;li Üyelik Kampanyası
                  </option>
                  <option value="Güpegündüz (Gündüz) Üyelik Paketi">
                    Güpegündüz (Gündüz) Üyelik Paketi
                  </option>
                  <option value="Birebir Ders (Personal Training)">
                    Birebir Ders (Personal Training)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="visit-time"
                  className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]"
                >
                  Tercih Ettiğin Ziyaret Zamanı
                </label>
                <select
                  id="visit-time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-3 text-sm text-white focus:border-[#8EFF00] focus:outline-none"
                >
                  <option value="Sabah (07:00 – 11:00)">Sabah (07:00 – 11:00)</option>
                  <option value="Öğle / Gündüz (11:00 – 17:00)">
                    Öğle / Gündüz (11:00 – 17:00)
                  </option>
                  <option value="Akşam (17:00 – 21:00)">Akşam (17:00 – 21:00)</option>
                  <option value="Hafta Sonu">Hafta Sonu</option>
                </select>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#090A0B]/70 p-3.5 text-xs leading-relaxed text-[#D1D5DB]">
                <span className="font-semibold text-[#8EFF00]">Mesaj Önizleme: </span>
                {generatedMessage}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#8EFF00] px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#090A0B] transition-all hover:bg-[#a6ff33] hover:shadow-[0_0_28px_rgba(142,255,0,0.35)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp ile Gönder
                </a>
                <button
                  type="button"
                  disabled={!name.trim() || submitting}
                  onClick={handleSavePortalInquiry}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-white transition-all hover:border-[#8EFF00] hover:text-[#8EFF00] disabled:opacity-45 cursor-pointer"
                >
                  {submitting
                    ? 'Gönderiliyor...'
                    : submittedOk
                      ? '✓ Talebin Kaydedildi'
                      : 'Site Üzerinden Talep Bırak'}
                </button>
              </div>
              {submittedOk && (
                <p className="text-xs font-medium text-[#8EFF00]">
                  Talebin FIT in CLUB yönetim paneline ulaştı! En kısa sürede dönüş yapacağız.
                </p>
              )}
            </div>
          </div>

          {/* Info + Map */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-[#111316] p-6">
                <div className="flex items-center gap-2 text-[#8EFF00]">
                  <Clock className="h-4 w-4" />
                  <h3 className="text-xs font-bold uppercase tracking-wider">Çalışma Saatlerimiz</h3>
                </div>
                <div className="mt-4 space-y-2.5 text-sm">
                  {clubInfo.openingHours.map((item) => (
                    <div key={item.daysLabel} className="flex items-center justify-between gap-2">
                      <span className="text-[#A1A8B3]">{item.daysLabel}</span>
                      <span className="font-bold text-white">{item.displayText}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-[#8EFF00]">{clubInfo.earlyOpenMotto}</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#111316] p-6">
                <div className="flex items-center gap-2 text-[#8EFF00]">
                  <Phone className="h-4 w-4" />
                  <h3 className="text-xs font-bold uppercase tracking-wider">Doğrudan İletişim</h3>
                </div>
                <a
                  href={`tel:${clubInfo.contact.phoneE164}`}
                  className="font-display mt-3 block text-3xl font-extrabold text-white transition-colors hover:text-[#8EFF00]"
                >
                  {clubInfo.contact.phoneDisplay}
                </a>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[#D1D5DB] hover:border-[#8EFF00]/50 hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8EFF00]" />
                        Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Numarayı Kopyala
                      </>
                    )}
                  </button>
                  <a
                    href={clubInfo.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[#D1D5DB] hover:border-[#F42A8B] hover:text-white"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#F42A8B]" />
                    {clubInfo.contact.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* Address & Embedded Map */}
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111316]">
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8EFF00]" />
                  <div>
                    <p className="text-sm font-bold text-white">{clubInfo.address.fullAddress}</p>
                    <p className="text-xs text-[#A1A8B3]">{clubInfo.address.landmark}</p>
                  </div>
                </div>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#8EFF00]/40 bg-[#8EFF00]/10 px-4 py-1.5 text-xs font-bold text-[#8EFF00] hover:bg-[#8EFF00] hover:text-[#090A0B]"
                >
                  Yol Tarifi Al →
                </a>
              </div>
              <div className="h-56 w-full border-t border-white/10 bg-[#090A0B]">
                <iframe
                  title="FIT in CLUB Serdivan Konum Haritası"
                  src={mapsEmbedUrl}
                  className="h-full w-full grayscale invert-[0.9] contrast-[1.1]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
