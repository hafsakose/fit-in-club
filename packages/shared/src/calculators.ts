import { clubInfo } from './clubData';
import type { FitnessCalculatorInput, FitnessCalculatorResult } from './types';

export interface ClubOpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  currentTimeText: string;
}

/**
 * Türkiye (Europe/Istanbul) saatine göre FIT in CLUB Serdivan açık/kapalı durumunu hesaplar.
 * Hem web hem gelecekteki mobil uygulamada aynı mantıkla çalışır.
 */
export function getClubOpenStatus(now: Date = new Date()): ClubOpenStatus {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Istanbul',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const dayIndex = dayMap[weekdayStr] ?? 1;
  const currentMinutes = hour * 60 + minute;
  const currentTimeText = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

  const todaySchedule = clubInfo.openingHours.find((s) => s.dayIndices.includes(dayIndex));
  if (!todaySchedule) {
    return {
      isOpen: false,
      label: 'Saat Bilgisi',
      detail: '07:00 – 23:00',
      currentTimeText,
    };
  }

  const openMinutes = todaySchedule.openHour * 60 + todaySchedule.openMinute;
  const closeMinutes = todaySchedule.closeHour * 60 + todaySchedule.closeMinute;
  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  return {
    isOpen,
    label: isOpen ? 'Şu An Açık' : 'Şu An Kapalı',
    detail: isOpen
      ? `Bugün ${String(todaySchedule.closeHour).padStart(2, '0')}:${String(todaySchedule.closeMinute).padStart(2, '0')}’e kadar açık`
      : dayIndex === 6 && currentMinutes >= closeMinutes
        ? 'Yarın 10:00’da açılıyor'
        : 'Sabah 07:00’de açılıyor',
    currentTimeText,
  };
}

/**
 * WhatsApp direkt mesaj bağlantısı oluşturur.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${clubInfo.contact.whatsappNumber}?text=${encoded}`;
}

/**
 * TL formatlama yardımcısı (örn: 9.900 ₺)
 */
export function formatTL(amount: number): string {
  return `${new Intl.NumberFormat('tr-TR').format(amount)} ₺`;
}

/**
 * Mifflin-St Jeor formülü ile hedefe uygun kalori, protein ve FIT in CLUB paket önerisi.
 */
export function calculateFitnessPlan(input: FitnessCalculatorInput): FitnessCalculatorResult {
  const heightM = Math.max(1.2, input.heightCm / 100);
  const bmi = Number((input.weightKg / (heightM * heightM)).toFixed(1));

  let bmiCategory = 'İdeal Aralık';
  if (bmi < 18.5) bmiCategory = 'Zayıf';
  else if (bmi < 25) bmiCategory = 'İdeal Aralık';
  else if (bmi < 30) bmiCategory = 'Fazla Kilolu';
  else bmiCategory = 'Yüksek BKİ (Destekli Program Önerilir)';

  // Mifflin-St Jeor BMR
  const bmr =
    input.sex === 'male'
      ? 10 * input.weightKg + 6.25 * input.heightCm - 5 * input.age + 5
      : 10 * input.weightKg + 6.25 * input.heightCm - 5 * input.age - 161;

  const activityMultiplierMap = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
  };

  const tdee = bmr * activityMultiplierMap[input.activityLevel];

  let dailyCalories = Math.round(tdee);
  let proteinFactor = 1.6;
  let recommendedPackageId = 'standart-6';
  let recommendedTip =
    'Aylık vücut analizi ve kişiye özel antrenman programı güncellemesiyle 6 ayda kalıcı dönüşüm yakalayabilirsin.';

  if (input.goal === 'fat-loss') {
    dailyCalories = Math.max(1350, Math.round(tdee - 400));
    proteinFactor = 1.8;
    recommendedPackageId = 'standart-6';
    recommendedTip =
      'Yağ yakımında kas kütleni korumak için ağırlık + kardiyo dengesi ve her ay düzenli vücut analizi kritik öneme sahiptir.';
  } else if (input.goal === 'muscle-gain') {
    dailyCalories = Math.round(tdee + 300);
    proteinFactor = 2.0;
    recommendedPackageId = 'standart-12';
    recommendedTip =
      'İstikrarlı kas gelişimi için progresif yüklenme ve aylık program yenilemesiyle 12 aylık üyelik en verimli seçenektir.';
  } else if (input.goal === 'recomp') {
    dailyCalories = Math.round(tdee - 100);
    proteinFactor = 1.9;
    recommendedPackageId = 'standart-6';
    recommendedTip =
      'Vücut şekillendirme (recomposition) sürecinde Birebir Ders desteği ve Fit Bar proteinli kahve harika bir ikili oluşturur.';
  } else {
    dailyCalories = Math.round(tdee + 100);
    proteinFactor = 1.5;
    recommendedPackageId = 'standart-3';
    recommendedTip =
      'Kondisyonunu hızla artırmak için sabah 07:00 seansları veya 3 aylık paketle düzenli bir ritim kurabilirsin.';
  }

  const dailyProteinGrams = Math.round(input.weightKg * proteinFactor);
  const dailyWaterLiters = Number(Math.max(2.2, input.weightKg * 0.035).toFixed(1));

  return {
    bmi,
    bmiCategory,
    dailyCalories,
    dailyProteinGrams,
    dailyWaterLiters,
    recommendedPackageId,
    recommendedTip,
  };
}
