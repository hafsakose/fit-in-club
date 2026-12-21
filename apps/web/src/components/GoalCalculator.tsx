'use client';

import React, { useMemo, useState } from 'react';
import { Calculator, Droplets, Flame, MessageCircle, Scale, Target } from 'lucide-react';
import {
  buildWhatsAppUrl,
  calculateFitnessPlan,
  formatTL,
  membershipPackages,
  type ActivityLevel,
  type BiologicalSex,
  type FitnessGoalType,
} from '@fitinclub/shared';

const goalLabels: Record<FitnessGoalType, string> = {
  'fat-loss': 'Yağ Yakımı',
  'muscle-gain': 'Kas Gelişimi',
  recomp: 'Sıkılaşma & Form',
  endurance: 'Kondisyon & Zindelik',
};

const activityLabels: Record<ActivityLevel, string> = {
  sedentary: 'Masa Başı / Hareketsiz',
  light: 'Haftada 1–2 Gün Hareket',
  moderate: 'Haftada 3–4 Gün Spor',
  active: 'Haftada 5+ Gün Aktif',
};

export function GoalCalculator() {
  const [sex, setSex] = useState<BiologicalSex>('male');
  const [age, setAge] = useState(26);
  const [heightCm, setHeightCm] = useState(176);
  const [weightKg, setWeightKg] = useState(76);
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>('moderate');
  const [goal, setGoal] = useState<FitnessGoalType>('recomp');

  const result = useMemo(
    () =>
      calculateFitnessPlan({
        sex,
        age,
        heightCm,
        weightKg,
        activityLevel,
        goal,
      }),
    [sex, age, heightCm, weightKg, activityLevel, goal]
  );

  const recommendedPkg = membershipPackages.find((p) => p.id === result.recommendedPackageId);

  const customWhatsAppText = `Merhaba, FIT in CLUB web sitesindeki hedef hesaplayıcıyı kullandım. Hedefim: ${goalLabels[goal]} (Boy: ${heightCm} cm, Kilo: ${weightKg} kg, Günlük hedef: ~${result.dailyCalories} kcal). ${recommendedPkg?.name ?? 'Üyelik paketleri'} ve ilk vücut analizi hakkında bilgi alabilir miyim?`;

  return (
    <section id="hesaplayici" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#8EFF00]">
              <Calculator className="h-3.5 w-3.5" />
              Akıllı Hedef Motoru · Web &amp; Mobil Ortak Altyapı
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              GÜNLÜK HEDEFİNİ <span className="italic text-[#8EFF00]">HESAPLA</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A8B3]">
            Salondaki profesyonel aylık vücut analizi öncesinde başlangıç BKİ, tahmini kalori,
            protein ihtiyacını ve sana en uygun FIT in CLUB paketini anında gör.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Input Panel */}
          <div className="rounded-3xl border border-white/10 bg-[#111316] p-6 sm:p-8 lg:col-span-7">
            {/* Sex & Goal */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]">
                  Cinsiyet
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: 'male', label: 'Erkek' },
                      { id: 'female', label: 'Kadın' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSex(opt.id)}
                      className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                        sex === opt.id
                          ? 'border-[#8EFF00] bg-[#8EFF00]/15 text-[#8EFF00]'
                          : 'border-white/10 bg-[#181B20] text-[#A1A8B3] hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="calc-activity"
                  className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]"
                >
                  Aktivite Düzeyi
                </label>
                <select
                  id="calc-activity"
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value as ActivityLevel)}
                  className="mt-2.5 w-full rounded-xl border border-white/10 bg-[#181B20] px-4 py-2.5 text-sm font-medium text-white focus:border-[#8EFF00] focus:outline-none"
                >
                  {(Object.keys(activityLabels) as ActivityLevel[]).map((key) => (
                    <option key={key} value={key}>
                      {activityLabels[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sliders */}
            <div className="mt-6 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#D1D5DB]">Yaş</span>
                  <span className="font-display text-2xl font-bold text-[#8EFF00]">{age}</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={70}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-[#8EFF00]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#D1D5DB]">Boy</span>
                  <span className="font-display text-2xl font-bold text-[#8EFF00]">
                    {heightCm} cm
                  </span>
                </div>
                <input
                  type="range"
                  min={140}
                  max={210}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-[#8EFF00]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#D1D5DB]">Kilo</span>
                  <span className="font-display text-2xl font-bold text-[#8EFF00]">
                    {weightKg} kg
                  </span>
                </div>
                <input
                  type="range"
                  min={42}
                  max={150}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-[#8EFF00]"
                />
              </div>
            </div>

            {/* Goal Chips */}
            <div className="mt-7">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#A1A8B3]">
                Öncelikli Hedefin
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {(Object.keys(goalLabels) as FitnessGoalType[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setGoal(key)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                      goal === key
                        ? 'border-[#8EFF00] bg-[#8EFF00] text-[#090A0B]'
                        : 'border-white/10 bg-[#181B20] text-[#D1D5DB] hover:border-white/25'
                    }`}
                  >
                    {goalLabels[key]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#8EFF00]/40 bg-gradient-to-b from-[#141A10] to-[#111316] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-[#8EFF00]">
                  Sana Özel Özet
                </span>
                <span className="rounded-full border border-white/15 bg-[#090A0B]/70 px-3 py-1 text-[11px] font-semibold text-white">
                  {goalLabels[goal]}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-white/10 bg-[#090A0B]/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-[#A1A8B3]">
                    <Scale className="h-3.5 w-3.5 text-[#8EFF00]" />
                    BKİ (BMI)
                  </div>
                  <p className="font-display mt-1 text-3xl font-extrabold text-white">
                    {result.bmi}
                  </p>
                  <p className="text-[11px] text-[#8EFF00]">{result.bmiCategory}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#090A0B]/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-[#A1A8B3]">
                    <Flame className="h-3.5 w-3.5 text-[#8EFF00]" />
                    Günlük Kalori
                  </div>
                  <p className="font-display mt-1 text-3xl font-extrabold text-white">
                    {result.dailyCalories}
                  </p>
                  <p className="text-[11px] text-[#A1A8B3]">kcal / gün</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#090A0B]/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-[#A1A8B3]">
                    <Target className="h-3.5 w-3.5 text-[#8EFF00]" />
                    Protein Hedefi
                  </div>
                  <p className="font-display mt-1 text-3xl font-extrabold text-white">
                    {result.dailyProteinGrams} g
                  </p>
                  <p className="text-[11px] text-[#A1A8B3]">Kas koruması &amp; gelişim</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#090A0B]/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-[#A1A8B3]">
                    <Droplets className="h-3.5 w-3.5 text-[#8EFF00]" />
                    Su Tüketimi
                  </div>
                  <p className="font-display mt-1 text-3xl font-extrabold text-white">
                    {result.dailyWaterLiters} L
                  </p>
                  <p className="text-[11px] text-[#A1A8B3]">Günlük minimum</p>
                </div>
              </div>

              <p className="mt-5 rounded-2xl border border-white/10 bg-[#090A0B]/60 p-4 text-xs leading-relaxed text-[#D1D5DB]">
                <strong className="text-[#8EFF00]">Antrenör Notu: </strong>
                {result.recommendedTip}
              </p>

              {recommendedPkg && (
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#8EFF00]/30 bg-[#8EFF00]/10 px-4 py-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8EFF00]">
                      Önerilen Paket
                    </p>
                    <p className="font-display text-xl font-bold text-white">
                      {recommendedPkg.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl font-extrabold text-white">
                      {formatTL(recommendedPkg.totalPriceTL)}
                    </p>
                    <p className="text-[11px] text-[#D1D5DB]">
                      {formatTL(recommendedPkg.monthlyPriceTL)} / ay
                    </p>
                  </div>
                </div>
              )}
            </div>

            <a
              href={buildWhatsAppUrl(customWhatsAppText)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#8EFF00] px-5 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#090A0B] transition-all hover:bg-[#a6ff33]"
            >
              <MessageCircle className="h-4 w-4" />
              Bu Hedefle Programını Başlat
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
