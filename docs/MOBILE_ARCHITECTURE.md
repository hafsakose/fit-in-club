# Mobil Uygulama Yol Haritası (`apps/mobile`)

Bu monorepo, ileride **FIT in CLUB** için React Native / Expo mobil uygulaması eklendiğinde kod tekrarını sıfıra indirecek şekilde tasarlanmıştır.

## Neler Şimdiden Hazır?

1. **`@fitinclub/shared` Paketi (`packages/shared`)**
   - Hiçbir DOM veya tarayıcı bağımlılığı içermez.
   - `brandTheme`, `clubInfo`, `membershipPackages`, `clubCampaigns`, `fitBarCatalog`, `getClubOpenStatus` ve `calculateFitnessPlan` doğrudan React Native ekranlarında import edilebilir.
2. **JSON API Altyapısı (`apps/web/src/app/api/club/route.ts`)**
   - Mobil uygulama canlı fiyat, kampanya ve çalışma saatlerini tek GET isteğiyle `/api/club` adresinden çekebilir.

## Sonraki Adımlar (Expo Kurulumu)

```bash
# apps/mobile altında Expo uygulaması oluşturma
npx create-expo-app@latest apps/mobile --template blank-typescript
```

### Planlanan Mobil Özellikler

- **QR Turnike Girişi:** Üye kimlik doğrulama + dinamik QR kod üretimi
- **Aylık Vücut Analizi Grafikleri:** Kas / yağ oranı değişim takibi
- **Antrenman Programı Takibi:** Antrenörün her ay güncellediği programların set/tekrar kaydı
- **Birebir Ders (PT) Randevusu:** Antrenör müsaitlik takvimi ve bildirimler
- **Push Bildirimler:** Yeni kampanyalar (*Kadın Kadına*, sezon indirimleri) ve ölçüm hatırlatmaları
