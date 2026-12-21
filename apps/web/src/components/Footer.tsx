import React from 'react';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, clubInfo } from '@fitinclub/shared';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070809] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A8B3]">
              {clubInfo.subTagline}
            </p>
            <p className="mt-3 text-xs font-semibold tracking-widest text-[#8EFF00] uppercase">
              {clubInfo.wallMotto}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Hızlı Erişim</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A8B3]">
              <li>
                <a href="#kampanyalar" className="hover:text-[#8EFF00]">
                  Aktif Kampanyalar
                </a>
              </li>
              <li>
                <a href="#hizmetler" className="hover:text-[#8EFF00]">
                  Hizmetler &amp; Birebir Ders
                </a>
              </li>
              <li>
                <a href="#paketler" className="hover:text-[#8EFF00]">
                  Üyelik Paketleri
                </a>
              </li>
              <li>
                <a href="#fit-bar" className="hover:text-[#8EFF00]">
                  Fit Bar &amp; Supplementler
                </a>
              </li>
              <li>
                <a href="#hesaplayici" className="hover:text-[#8EFF00]">
                  Hedef &amp; Kalori Hesaplayıcı
                </a>
              </li>
              <li>
                <a href="/giris" className="hover:text-[#8EFF00]">
                  Üye Girişi / Kayıt
                </a>
              </li>
              <li>
                <a href="/giris?tab=admin" className="hover:text-amber-300">
                  Yönetici (Admin) Girişi
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Serdivan Şubesi
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#A1A8B3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8EFF00]" />
                <span>{clubInfo.address.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#8EFF00]" />
                <a href={`tel:${clubInfo.contact.phoneE164}`} className="hover:text-white">
                  {clubInfo.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3 pt-1">
                <a
                  href={clubInfo.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-[#F42A8B]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#F42A8B]" />
                  {clubInfo.contact.instagramHandle}
                </a>
                <a
                  href={buildWhatsAppUrl('Merhaba FIT in CLUB Serdivan, bilgi almak istiyorum.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8EFF00]/40 bg-[#8EFF00]/10 px-3.5 py-1.5 text-xs font-semibold text-[#8EFF00] hover:bg-[#8EFF00] hover:text-[#090A0B]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#6B7280] sm:flex-row">
          <p>© {new Date().getFullYear()} FIT in CLUB Serdivan. Tüm hakları saklıdır.</p>
          <p>Web + Mobil Hazır Modüler Mimari · Sakarya</p>
        </div>
      </div>
    </footer>
  );
}
