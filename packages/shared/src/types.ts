export type PackageCategory = 'standart' | 'gunduz' | 'kadin-kadina';

export interface OpeningHourRange {
  daysLabel: string;
  dayIndices: number[]; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  openHour: number;
  openMinute: number;
  closeHour: number;
  closeMinute: number;
  displayText: string;
}

export interface ClubInfo {
  name: string;
  stylizedName: string;
  branchName: string;
  wallMotto: string;
  tagline: string;
  subTagline: string;
  address: {
    street: string;
    neighborhood: string;
    district: string;
    city: string;
    postalCode: string;
    fullAddress: string;
    landmark: string;
    googleMapsQuery: string;
  };
  contact: {
    phoneDisplay: string;
    phoneE164: string;
    whatsappNumber: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  rating: {
    score: number;
    maxScore: number;
    label: string;
  };
  openingHours: OpeningHourRange[];
  earlyOpenMotto: string;
}

export interface MembershipPackage {
  id: string;
  category: PackageCategory;
  name: string;
  durationMonths: number;
  durationLabel: string;
  totalPriceTL: number;
  monthlyPriceTL: number;
  badge?: string;
  highlight?: boolean;
  accent?: 'lime' | 'magenta';
  description: string;
  features: string[];
  note?: string;
  whatsappText: string;
}

export interface ClubCampaign {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  highlightMetric: string;
  accent: 'lime' | 'magenta' | 'amber';
  details: string[];
  ctaLabel: string;
  whatsappText: string;
}

export interface ClubService {
  id: string;
  highlightName: string;
  title: string;
  shortDescription: string;
  highlights: string[];
  iconName: 'dumbbell' | 'user-check' | 'coffee' | 'flask' | 'activity' | 'sparkles';
}

export interface FitBarItem {
  id: string;
  category: 'fit-bar' | 'supplement';
  name: string;
  subtitle: string;
  badge: string;
  description: string;
}

export type FitnessGoalType = 'fat-loss' | 'muscle-gain' | 'recomp' | 'endurance';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active';
export type BiologicalSex = 'male' | 'female';

export interface FitnessCalculatorInput {
  sex: BiologicalSex;
  age: number;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
  goal: FitnessGoalType;
}

export interface FitnessCalculatorResult {
  bmi: number;
  bmiCategory: string;
  dailyCalories: number;
  dailyProteinGrams: number;
  dailyWaterLiters: number;
  recommendedPackageId: string;
  recommendedTip: string;
}
