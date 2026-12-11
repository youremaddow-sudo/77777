export type LanguageCode = 'en' | 'so' | 'am';
export type ThemeMode = 'dark' | 'light';
export type PortalRole = 'admin' | 'teacher';

export type AdminRoute =
  | 'dashboard'
  | 'students'
  | 'fees'
  | 'overdue'
  | 'bus'
  | 'attendance'
  | 'reports'
  | 'settings';

export type TeacherRoute =
  | 'classes'
  | 'take-attendance'
  | 'history'
  | 'settings';

export type FeeStatus = 'Paid' | 'Partial' | 'Overdue';
export type BusFeeStatus = 'Paid' | 'Unpaid' | 'None';
export type FeeType = 'Tuition' | 'School Bus' | 'Uniform & Books';
export type PaymentMethod = 'Bank Transfer' | 'Card' | 'Cash' | 'Mobile Money';
export type AttendanceMark = 'present' | 'late' | 'absent' | 'unmarked';

export interface StudentRecord {
  id: string;
  studentCode: string;
  name: string;
  grade: string;
  section: string;
  feeStatus: FeeStatus;
  amountOwed: number;
  daysLate: number;
  lastReminderDate: string;
  busRouteId: string;
  busStop: string;
  busFeeStatus: BusFeeStatus;
  guardianName: string;
  guardianPhone: string;
  avatarUrl: string;
}

export interface PaymentRecord {
  id: string;
  receiptNumber: string;
  studentId: string;
  studentName: string;
  grade: string;
  feeType: FeeType;
  amount: number;
  method: PaymentMethod;
  dateLabel: string;
  status: FeeStatus;
}

export interface BusRouteRecord {
  id: string;
  code: string;
  name: string;
  busNumber: string;
  driverName: string;
  capacity: number;
}

export interface SchoolClassRecord {
  id: string;
  grade: string;
  section: string;
  subject: string;
  teacherName: string;
  room: string;
  studentCount: number;
  presentCount: number;
  lateCount: number;
  absentCount: number;
  deadline: string;
  attendanceTaken: boolean;
}

export interface AttendanceSessionRecord {
  id: string;
  classId: string;
  classLabel: string;
  dateKey: string;
  presentCount: number;
  lateCount: number;
  absentCount: number;
  totalCount: number;
  records: Record<string, AttendanceMark>;
  notableItems: string[];
}

export interface UserPreferences {
  displayName: string;
  email: string;
  phone: string;
  portalRole: PortalRole;
  language: LanguageCode;
  theme: ThemeMode;
  liteMode: boolean;
}

export interface SchoolWorkspaceMeta {
  name: string;
  academicYear: string;
  termName: string;
  monthlyTarget: number;
}
