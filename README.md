# FIT in CLUB — Serdivan, Sakarya

**FIT in CLUB Serdivan** spor kulübü için geliştirilen modern web sitesi ve gelecekteki mobil uygulama (React Native / Expo) için hazır modüler monorepo.

> *“Mens Sana In Corpore Sano — Hedefin belli, yolun bizimle!”*

## Proje Yapısı (Web + Gelecek Mobil Hazır)

```text
fit-in-club/
├── apps/
│   └── web/                  # Next.js App Router + TypeScript + Tailwind CSS web sitesi
│       └── src/app/api/club/ # Mobil uygulama için hazır JSON API uç noktası
├── packages/
│   └── shared/               # Platformdan bağımsız ortak domain katmanı (@fitinclub/shared)
│       ├── theme.ts          # FIT in CLUB marka renk ve tipografi token'ları
│       ├── types.ts          # Ortak TypeScript modelleri
│       ├── clubData.ts       # Şube, paketler, kampanyalar, Fit Bar ve hizmet verileri
│       └── calculators.ts    # Açık/kapalı saat, BKİ/kalori/protein ve WhatsApp link motoru
└── docs/
    └── MOBILE_ARCHITECTURE.md # Expo / React Native ekleme yol haritası
```

## Öne Çıkan Özellikler

- **Marka Kimliği:** `@fitinclub.serdivan` görsel diline sadık siyah-neon yeşil (`#8EFF00`) üçgen logo ve koyu endüstriyel LED atmosferi.
- **Canlı Çalışma Saati Durumu:** Türkiye saatine (`Europe/Istanbul`) göre anlık *Şu An Açık / Kapalı* göstergesi.
- **Aktif Kampanyalar:** *2027'de İlk Hediyen Bizden*, *Kadın Kadına Gelince Matematik Değişir* (2 kişi tek paket) ve *Fit Bar Proteinli Kahve İkramı* vitrini.
- **İnteraktif Paket Karşılaştırma:** Standart, Güpegündüz ve Kadın Kadına 2'li paketleri arasında geçiş ve tek tıkla WhatsApp üzerinden bilgi/kayıt talebi.
- **Hedef & Kalori Hesaplayıcı:** `@fitinclub/shared` üzerinden çalışan BKİ, günlük kalori, protein ve uygun paket öneri motoru.
- **Salon Turu & Kahve Daveti Formu:** Hedef ve tercih edilen saat ile kişiselleştirilmiş WhatsApp mesajı oluşturucu + doğrudan kulüp yönetim paneline talep kaydı.
- **Üye & Admin Giriş Sistemi (`/giris`, `/uye`, `/admin`):** `scrypt` şifre özetleme ve HMAC-SHA256 imzalı `HttpOnly` oturum çerezleri (mobil uygulama için `Authorization: Bearer` desteği dahil).
  - **Üye Paneli (`/uye`):** Dijital QR turnike kartı, aylık vücut analizi geçmişi, kişisel antrenman programı takibi, Fit Bar kahve kuponu ve PT/ölçüm talep formu.
  - **Admin Paneli (`/admin`):** Üye ekleme/durum yönetimi, üyeye aylık vücut analizi kaydetme, gelen talepleri onaylama ve tüm üyelere anlık duyuru yayınlama.
  - **Demo Hesapları:**
    - Üye: `zeynep@fitinclub.com` / `uye1234`
    - Admin: `admin@fitinclub.com` / `admin1234`

## Kurulum & Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## İletişim (FIT in CLUB Serdivan)

- **Adres:** Kemalpaşa Mah. Usta Sok. No:20, 54055 Serdivan / Sakarya
- **Telefon / WhatsApp:** 0530 974 63 54
- **Instagram:** [@fitinclub.serdivan](https://www.instagram.com/fitinclub.serdivan/)
