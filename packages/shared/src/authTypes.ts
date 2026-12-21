export type UserRole = 'member' | 'admin';

export type MembershipStatus = 'active' | 'paused' | 'expired';

export interface BodyMeasurement {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  bodyFatPercent: number;
  muscleMassKg: number;
  bmi: number;
  note?: string;
}

export interface WorkoutExercise {
  name: string;
  sets: string;
  reps: string;
}

export interface WorkoutDay {
  dayLabel: string; // Örn: "1. Gün · Üst Vücut & Core"
  focus: string;
  exercises: WorkoutExercise[];
}

export interface WorkoutProgram {
  title: string;
  coachName: string;
  updatedAt: string;
  note: string;
  days: WorkoutDay[];
}

export interface PublicUser {
  id: string;
  role: UserRole;
  fullName: string;
  email: string;
  phone: string;
  memberCode: string; // QR kodu için (örn: FIT-SRD-1042)
  packageId: string;
  packageName: string;
  membershipStatus: MembershipStatus;
  membershipStartDate: string;
  membershipEndDate: string;
  goal: string;
  fitBarCreditsRemaining: number;
  createdAt: string;
  measurements: BodyMeasurement[];
  workoutProgram?: WorkoutProgram;
}

export type InquiryStatus = 'pending' | 'approved' | 'completed';
export type InquiryType = 'pt-session' | 'body-analysis' | 'club-tour' | 'membership';

export interface ClubInquiry {
  id: string;
  type: InquiryType;
  memberId?: string;
  fullName: string;
  phone: string;
  topic: string;
  preferredTime: string;
  note?: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface ClubAnnouncement {
  id: string;
  title: string;
  message: string;
  accent: 'lime' | 'magenta' | 'amber';
  createdAt: string;
}

export interface AuthSessionPayload {
  userId: string;
  role: UserRole;
  email: string;
  exp: number;
}
