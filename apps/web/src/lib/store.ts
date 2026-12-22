import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import type {
  BodyMeasurement,
  ClubAnnouncement,
  ClubInquiry,
  InquiryStatus,
  InquiryType,
  MembershipStatus,
  PublicUser,
  WorkoutProgram,
} from '@fitinclub/shared';
import { membershipPackages } from '@fitinclub/shared';
import { hashPassword } from './auth';

interface StoredUser extends PublicUser {
  passwordHash: string;
}

interface ClubDatabase {
  users: StoredUser[];
  inquiries: ClubInquiry[];
  announcements: ClubAnnouncement[];
}

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), 'fit-in-club-data')
  : path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'club-db.json');

declare global {
  // eslint-disable-next-line no-var
  var __fitInClubDb: ClubDatabase | undefined;
}

function buildSeedDatabase(): ClubDatabase {
  const starterProgramZeynep: WorkoutProgram = {
    title: '6 Aylık Sıkılaşma & Güçlenme (Faz 2)',
    coachName: 'FIT in CLUB Antrenör Ekibi',
    updatedAt: '2026-12-05',
    note: 'Her antrenman öncesi 8 dk eğimli yürüyüş, sonrası esneme. Aylık ölçüm tarihi: her ayın 5’i.',
    days: [
      {
        dayLabel: '1. Gün · Alt Vücut & Kalça',
        focus: 'Kuvvet + Metabolik Tempo',
        exercises: [
          { name: 'Goblet Squat', sets: '4 Set', reps: '12 Tekrar' },
          { name: 'Romanian Deadlift (Dumbbell)', sets: '4 Set', reps: '10 Tekrar' },
          { name: 'Leg Press', sets: '3 Set', reps: '12 Tekrar' },
          { name: 'Walking Lunge', sets: '3 Set', reps: '14 Adım' },
          { name: 'Plank', sets: '3 Set', reps: '45 sn' },
        ],
      },
      {
        dayLabel: '2. Gün · Üst Vücut & Duruş',
        focus: 'Sırt, Omuz & Core',
        exercises: [
          { name: 'Lat Pulldown', sets: '4 Set', reps: '12 Tekrar' },
          { name: 'Seated Cable Row', sets: '3 Set', reps: '12 Tekrar' },
          { name: 'Dumbbell Shoulder Press', sets: '3 Set', reps: '10 Tekrar' },
          { name: 'Incline Push-Up / Chest Press', sets: '3 Set', reps: '12 Tekrar' },
          { name: 'Dead Bug Core', sets: '3 Set', reps: '12 Tekrar' },
        ],
      },
      {
        dayLabel: '3. Gün · Full Body & Kardiyo',
        focus: 'Yağ Yakımı & Kondisyon',
        exercises: [
          { name: 'Kettlebell Swing', sets: '4 Set', reps: '15 Tekrar' },
          { name: 'Box Step-Up', sets: '3 Set', reps: '12 Tekrar' },
          { name: 'Cable Face Pull', sets: '3 Set', reps: '15 Tekrar' },
          { name: 'Eğimli Koşu Bandı (12 Eğim)', sets: '1 Set', reps: '20 dk' },
        ],
      },
    ],
  };

  const starterProgramKerem: WorkoutProgram = {
    title: 'Hipertrofi Üst / Alt Split (Aralık Programı)',
    coachName: 'FIT in CLUB Antrenör Ekibi',
    updatedAt: '2026-12-10',
    note: 'Haftada 4 gün. Son setlerde 1-2 tekrar rezerv bırakarak progresif ağırlık artışı uygula.',
    days: [
      {
        dayLabel: '1. Gün · İtiş (Göğüs, Omuz, Triceps)',
        focus: 'Kas Hacmi',
        exercises: [
          { name: 'Incline Dumbbell Press', sets: '4 Set', reps: '8-10 Tekrar' },
          { name: 'Machine Chest Press', sets: '3 Set', reps: '10-12 Tekrar' },
          { name: 'Lateral Raise', sets: '4 Set', reps: '15 Tekrar' },
          { name: 'Triceps Rope Pushdown', sets: '3 Set', reps: '12 Tekrar' },
        ],
      },
      {
        dayLabel: '2. Gün · Çekiş (Sırt, Biceps)',
        focus: 'Sırt Genişliği',
        exercises: [
          { name: 'Wide Grip Lat Pulldown', sets: '4 Set', reps: '10 Tekrar' },
          { name: 'Chest Supported Row', sets: '4 Set', reps: '10 Tekrar' },
          { name: 'Hammer Curl', sets: '3 Set', reps: '12 Tekrar' },
          { name: 'Face Pull', sets: '3 Set', reps: '15 Tekrar' },
        ],
      },
    ],
  };

  return {
    users: [
      {
        id: 'usr-admin-1',
        role: 'admin',
        fullName: 'Emre Kaya (Kulüp Yöneticisi)',
        email: 'admin@fitinclub.com',
        phone: '0530 974 63 54',
        memberCode: 'FIT-ADMIN-001',
        packageId: 'admin',
        packageName: 'Yönetici Hesabı',
        membershipStatus: 'active',
        membershipStartDate: '2025-01-01',
        membershipEndDate: '2030-12-31',
        goal: 'Kulüp Yönetimi',
        fitBarCreditsRemaining: 99,
        createdAt: '2025-01-01T08:00:00.000Z',
        measurements: [],
        passwordHash: hashPassword('admin1234'),
      },
      {
        id: 'usr-mem-1',
        role: 'member',
        fullName: 'Zeynep Demir',
        email: 'zeynep@fitinclub.com',
        phone: '0532 411 28 90',
        memberCode: 'FIT-SRD-1042',
        packageId: 'standart-6',
        packageName: '6 Aylık Standart',
        membershipStatus: 'active',
        membershipStartDate: '2026-10-05',
        membershipEndDate: '2027-04-05',
        goal: 'Sıkılaşma & Form',
        fitBarCreditsRemaining: 8,
        createdAt: '2026-10-05T09:30:00.000Z',
        measurements: [
          {
            id: 'ms-1',
            date: '2026-10-05',
            weightKg: 64.8,
            bodyFatPercent: 28.4,
            muscleMassKg: 24.6,
            bmi: 23.5,
            note: 'İlk kayıt vücut analizi',
          },
          {
            id: 'ms-2',
            date: '2026-11-05',
            weightKg: 62.9,
            bodyFatPercent: 26.8,
            muscleMassKg: 25.3,
            bmi: 22.8,
            note: 'Harika başlangıç, yağ oranında -1.6% düşüş',
          },
          {
            id: 'ms-3',
            date: '2026-12-05',
            weightKg: 61.2,
            bodyFatPercent: 25.1,
            muscleMassKg: 26.2,
            bmi: 22.2,
            note: 'Kas kütlesi +1.6 kg arttı, Faz 2 programa geçildi',
          },
        ],
        workoutProgram: starterProgramZeynep,
        passwordHash: hashPassword('uye1234'),
      },
      {
        id: 'usr-mem-2',
        role: 'member',
        fullName: 'Kerem Aydın',
        email: 'kerem@fitinclub.com',
        phone: '0541 882 14 54',
        memberCode: 'FIT-SRD-1088',
        packageId: 'standart-12',
        packageName: '12 Aylık Standart',
        membershipStatus: 'active',
        membershipStartDate: '2026-09-01',
        membershipEndDate: '2027-09-01',
        goal: 'Kas Gelişimi',
        fitBarCreditsRemaining: 12,
        createdAt: '2026-09-01T11:00:00.000Z',
        measurements: [
          {
            id: 'ms-4',
            date: '2026-11-10',
            weightKg: 77.4,
            bodyFatPercent: 16.5,
            muscleMassKg: 37.8,
            bmi: 24.1,
            note: 'Temiz hacim dönemi başladı',
          },
          {
            id: 'ms-5',
            date: '2026-12-10',
            weightKg: 78.6,
            bodyFatPercent: 16.1,
            muscleMassKg: 38.9,
            bmi: 24.5,
            note: 'Kas kazanımı çok dengeli ilerliyor',
          },
        ],
        workoutProgram: starterProgramKerem,
        passwordHash: hashPassword('uye1234'),
      },
      {
        id: 'usr-mem-3',
        role: 'member',
        fullName: 'Elif Arslan',
        email: 'elif@fitinclub.com',
        phone: '0535 712 44 19',
        memberCode: 'FIT-SRD-1105',
        packageId: 'kadin-kadina-3',
        packageName: 'Kadın Kadına 3 Aylık (2 Kişi)',
        membershipStatus: 'active',
        membershipStartDate: '2026-11-20',
        membershipEndDate: '2027-02-20',
        goal: 'Yağ Yakımı',
        fitBarCreditsRemaining: 5,
        createdAt: '2026-11-20T15:10:00.000Z',
        measurements: [
          {
            id: 'ms-6',
            date: '2026-11-20',
            weightKg: 68.5,
            bodyFatPercent: 30.2,
            muscleMassKg: 24.1,
            bmi: 25.1,
            note: 'Kadın Kadına kampanyası başlangıç ölçümü',
          },
        ],
        workoutProgram: starterProgramZeynep,
        passwordHash: hashPassword('uye1234'),
      },
      {
        id: 'usr-mem-4',
        role: 'member',
        fullName: 'Mert Şahin',
        email: 'mert@fitinclub.com',
        phone: '0507 319 60 22',
        memberCode: 'FIT-SRD-1121',
        packageId: 'gunduz-3',
        packageName: '3 Aylık Güpegündüz',
        membershipStatus: 'paused',
        membershipStartDate: '2026-10-15',
        membershipEndDate: '2027-01-30',
        goal: 'Kondisyon & Zindelik',
        fitBarCreditsRemaining: 3,
        createdAt: '2026-10-15T10:15:00.000Z',
        measurements: [],
        passwordHash: hashPassword('uye1234'),
      },
    ],
    inquiries: [
      {
        id: 'inq-1',
        type: 'pt-session',
        memberId: 'usr-mem-1',
        fullName: 'Zeynep Demir',
        phone: '0532 411 28 90',
        topic: 'Birebir Ders (Personal Training) Planlaması',
        preferredTime: 'Akşam (18:00 – 20:00)',
        note: 'Squat ve deadlift form kontrolü için 4 derslik PT paketi görüşmek istiyorum.',
        status: 'pending',
        createdAt: '2026-12-20T14:20:00.000Z',
      },
      {
        id: 'inq-2',
        type: 'club-tour',
        fullName: 'Selin Aksoy',
        phone: '0538 612 93 11',
        topic: "Kadın Kadına 2'li Üyelik Kampanyası",
        preferredTime: 'Öğle / Gündüz (11:00 – 17:00)',
        note: 'Arkadaşımla birlikte salonu gezip kahve içmeye uğramak istiyoruz.',
        status: 'approved',
        createdAt: '2026-12-21T09:45:00.000Z',
      },
    ],
    announcements: [
      {
        id: 'ann-1',
        title: "2027'de İlk Hediyen Bizden — Erken Yenileme Avantajı",
        message:
          'Üyeliğini yenileyen tüm FIT in CLUB üyelerimize 6 aylık (9.900 ₺) ve 12 aylık (16.500 ₺) standart paket avantajları ay sonuna kadar geçerli!',
        accent: 'lime',
        createdAt: '2026-12-18T10:00:00.000Z',
      },
      {
        id: 'ann-2',
        title: 'Fit Bar’da Proteinli Buzlu Kahve İkramı 💚',
        message:
          'Antrenman öncesi veya sonrası Fit Bar’dan ücretsiz proteinli kahveni almayı unutma. Aylık vücut analizi randevunu panel üzerinden talep edebilirsin.',
        accent: 'amber',
        createdAt: '2026-12-15T12:00:00.000Z',
      },
    ],
  };
}

function loadDatabase(): ClubDatabase {
  if (globalThis.__fitInClubDb) {
    return globalThis.__fitInClubDb;
  }

  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw) as ClubDatabase;
      if (Array.isArray(parsed.users)) {
        globalThis.__fitInClubDb = parsed;
        return parsed;
      }
    }
  } catch {
    // Fallback to seed below
  }

  const seeded = buildSeedDatabase();
  globalThis.__fitInClubDb = seeded;
  persistDatabase(seeded);
  return seeded;
}

function persistDatabase(db: ClubDatabase): void {
  globalThis.__fitInClubDb = db;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
  } catch {
    // Read-only serverless ortamlarda bellek içi çalışmaya güvenli devam et
  }
}

export function sanitizeUser(user: StoredUser): PublicUser {
  const { passwordHash: _ignored, ...publicUser } = user;
  return publicUser;
}

export function findStoredUserByEmail(email: string): StoredUser | undefined {
  const db = loadDatabase();
  const normalized = email.trim().toLowerCase();
  return db.users.find((u) => u.email.toLowerCase() === normalized);
}

export function findPublicUserById(id: string): PublicUser | undefined {
  const db = loadDatabase();
  const user = db.users.find((u) => u.id === id);
  return user ? sanitizeUser(user) : undefined;
}

export function listMembers(): PublicUser[] {
  const db = loadDatabase();
  return db.users.filter((u) => u.role === 'member').map(sanitizeUser);
}

export function createMemberAccount(params: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  packageId: string;
  goal: string;
}): PublicUser {
  const db = loadDatabase();
  const normalizedEmail = params.email.trim().toLowerCase();
  if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error('Bu e-posta adresiyle kayıtlı bir hesap zaten bulunuyor.');
  }

  const pkg =
    membershipPackages.find((p) => p.id === params.packageId) ?? membershipPackages[0];
  const now = new Date();
  const endDate = new Date(now);
  endDate.setMonth(endDate.getMonth() + pkg.durationMonths);

  const randomCode = Math.floor(1200 + Math.random() * 8700);
  const newUser: StoredUser = {
    id: `usr-${crypto.randomUUID().slice(0, 8)}`,
    role: 'member',
    fullName: params.fullName.trim(),
    email: normalizedEmail,
    phone: params.phone.trim(),
    memberCode: `FIT-SRD-${randomCode}`,
    packageId: pkg.id,
    packageName: pkg.name,
    membershipStatus: 'active',
    membershipStartDate: now.toISOString().slice(0, 10),
    membershipEndDate: endDate.toISOString().slice(0, 10),
    goal: params.goal.trim() || 'Sıkılaşma & Form',
    fitBarCreditsRemaining: 4,
    createdAt: now.toISOString(),
    measurements: [],
    workoutProgram: {
      title: 'Başlangıç Adaptasyon Programı (1. Ay)',
      coachName: 'FIT in CLUB Antrenör Ekibi',
      updatedAt: now.toISOString().slice(0, 10),
      note: 'İlk salon ziyaretinde ücretsiz vücut analizin yapılıp bu program hedeflerine göre güncellenecektir.',
      days: [
        {
          dayLabel: 'Full Body Adaptasyon (Haftada 3 Gün)',
          focus: 'Temel Form & Dayanıklılık',
          exercises: [
            { name: 'Koşu Bandı / Eliptik Isınma', sets: '1 Set', reps: '10 dk' },
            { name: 'Leg Press', sets: '3 Set', reps: '12 Tekrar' },
            { name: 'Chest Press Machine', sets: '3 Set', reps: '12 Tekrar' },
            { name: 'Lat Pulldown', sets: '3 Set', reps: '12 Tekrar' },
            { name: 'Plank', sets: '3 Set', reps: '30 sn' },
          ],
        },
      ],
    },
    passwordHash: hashPassword(params.password),
  };

  db.users.unshift(newUser);
  persistDatabase(db);
  return sanitizeUser(newUser);
}

export function updateMemberStatus(memberId: string, status: MembershipStatus): PublicUser | null {
  const db = loadDatabase();
  const user = db.users.find((u) => u.id === memberId && u.role === 'member');
  if (!user) return null;
  user.membershipStatus = status;
  persistDatabase(db);
  return sanitizeUser(user);
}

export function addBodyMeasurement(
  memberId: string,
  measurement: Omit<BodyMeasurement, 'id'>
): PublicUser | null {
  const db = loadDatabase();
  const user = db.users.find((u) => u.id === memberId && u.role === 'member');
  if (!user) return null;
  user.measurements.push({
    ...measurement,
    id: `ms-${crypto.randomUUID().slice(0, 8)}`,
  });
  persistDatabase(db);
  return sanitizeUser(user);
}

export function updateMemberWorkoutProgram(
  memberId: string,
  program: WorkoutProgram
): PublicUser | null {
  const db = loadDatabase();
  const user = db.users.find((u) => u.id === memberId && u.role === 'member');
  if (!user) return null;
  user.workoutProgram = program;
  persistDatabase(db);
  return sanitizeUser(user);
}

export function redeemMemberFitBarCredit(memberId: string): PublicUser | null {
  const db = loadDatabase();
  const user = db.users.find((u) => u.id === memberId);
  if (!user) return null;
  if (user.fitBarCreditsRemaining > 0) {
    user.fitBarCreditsRemaining -= 1;
    persistDatabase(db);
  }
  return sanitizeUser(user);
}

export function listInquiries(memberId?: string): ClubInquiry[] {
  const db = loadDatabase();
  if (memberId) {
    return db.inquiries.filter((i) => i.memberId === memberId);
  }
  return db.inquiries;
}

export function createInquiry(params: {
  type: InquiryType;
  memberId?: string;
  fullName: string;
  phone: string;
  topic: string;
  preferredTime: string;
  note?: string;
}): ClubInquiry {
  const db = loadDatabase();
  const inquiry: ClubInquiry = {
    id: `inq-${crypto.randomUUID().slice(0, 8)}`,
    type: params.type,
    memberId: params.memberId,
    fullName: params.fullName.trim(),
    phone: params.phone.trim(),
    topic: params.topic.trim(),
    preferredTime: params.preferredTime.trim(),
    note: params.note?.trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  db.inquiries.unshift(inquiry);
  persistDatabase(db);
  return inquiry;
}

export function updateInquiryStatus(inquiryId: string, status: InquiryStatus): ClubInquiry | null {
  const db = loadDatabase();
  const item = db.inquiries.find((i) => i.id === inquiryId);
  if (!item) return null;
  item.status = status;
  persistDatabase(db);
  return item;
}

export function listAnnouncements(): ClubAnnouncement[] {
  return loadDatabase().announcements;
}

export function createAnnouncement(params: {
  title: string;
  message: string;
  accent: 'lime' | 'magenta' | 'amber';
}): ClubAnnouncement {
  const db = loadDatabase();
  const announcement: ClubAnnouncement = {
    id: `ann-${crypto.randomUUID().slice(0, 8)}`,
    title: params.title.trim(),
    message: params.message.trim(),
    accent: params.accent,
    createdAt: new Date().toISOString(),
  };
  db.announcements.unshift(announcement);
  persistDatabase(db);
  return announcement;
}

export function deleteAnnouncement(id: string): boolean {
  const db = loadDatabase();
  const prevLen = db.announcements.length;
  db.announcements = db.announcements.filter((a) => a.id !== id);
  if (db.announcements.length !== prevLen) {
    persistDatabase(db);
    return true;
  }
  return false;
}
