import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  DEFAULT_WORKSPACE,
  DESIGN_ASSETS,
  INITIAL_ATTENDANCE_SESSIONS,
  INITIAL_BUS_ROUTES,
  INITIAL_CLASSES,
  INITIAL_PAYMENTS,
  INITIAL_STUDENTS,
} from '../data/seedData';
import { TRANSLATIONS, TranslationBundle } from '../i18n';
import {
  auth,
  createPaymentCloud,
  createStudentCloud,
  deletePaymentCloud,
  deleteStudentCloud,
  ensureUserAndSchoolWorkspace,
  googleProvider,
  loadSchoolCollections,
  saveAttendanceSessionCloud,
  saveUserPreferencesCloud,
  testConnection,
  updateClassAttendanceCloud,
  updateStudentCloud,
} from '../lib/firebase';
import {
  AdminRoute,
  AttendanceMark,
  AttendanceSessionRecord,
  BusFeeStatus,
  BusRouteRecord,
  FeeStatus,
  FeeType,
  LanguageCode,
  PaymentMethod,
  PaymentRecord,
  PortalRole,
  SchoolClassRecord,
  SchoolWorkspaceMeta,
  StudentRecord,
  TeacherRoute,
  ThemeMode,
  UserPreferences,
} from '../types';

const LOCAL_STORAGE_KEY = 'madrasa_workspace_v1';

const DEFAULT_ADMIN_PREFS: UserPreferences = {
  displayName: 'Ustadh Ibrahim Hassan',
  email: 'ibrahim.hassan@madrasa.edu',
  phone: '+251 91 234 5678',
  portalRole: 'admin',
  language: 'en',
  theme: 'dark',
  liteMode: false,
};

const DEFAULT_TEACHER_PREFS: UserPreferences = {
  displayName: 'Ustadha Amina Yusuf',
  email: 'amina.yusuf@madrasa.edu',
  phone: '+251 91 456 7890',
  portalRole: 'teacher',
  language: 'en',
  theme: 'dark',
  liteMode: false,
};

export interface ToastItem {
  id: string;
  title: string;
  message?: string;
  tone?: 'success' | 'info' | 'warning';
}

export type ActiveModalType =
  | null
  | { type: 'add-student' }
  | { type: 'record-payment'; preselectedStudentId?: string; defaultFeeType?: FeeType }
  | { type: 'student-profile'; studentId: string }
  | { type: 'receipt'; paymentId: string }
  | { type: 'manage-bus'; studentId?: string; routeId?: string };

interface LocalStoredState {
  isAuthenticated: boolean;
  preferences: UserPreferences;
  workspace: SchoolWorkspaceMeta;
  students: StudentRecord[];
  payments: PaymentRecord[];
  busRoutes: BusRouteRecord[];
  classes: SchoolClassRecord[];
  attendanceSessions: AttendanceSessionRecord[];
}

interface MadrasaContextValue {
  isAuthenticated: boolean;
  authMode: 'local' | 'firebase';
  firebaseUser: User | null;
  isSyncing: boolean;
  preferences: UserPreferences;
  workspace: SchoolWorkspaceMeta;
  t: TranslationBundle;
  adminRoute: AdminRoute;
  teacherRoute: TeacherRoute;
  setAdminRoute: (route: AdminRoute) => void;
  setTeacherRoute: (route: TeacherRoute) => void;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  selectedClassId: string;
  setSelectedClassId: (id: string) => void;
  editingAttendanceDate: string;
  setEditingAttendanceDate: (dateKey: string) => void;
  students: StudentRecord[];
  payments: PaymentRecord[];
  busRoutes: BusRouteRecord[];
  classes: SchoolClassRecord[];
  attendanceSessions: AttendanceSessionRecord[];
  activeModal: ActiveModalType;
  setActiveModal: (modal: ActiveModalType) => void;
  toasts: ToastItem[];
  showToast: (title: string, message?: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
  signInLocal: (identifier: string, role: PortalRole, lang: LanguageCode) => void;
  signInGoogle: (role: PortalRole, lang: LanguageCode) => Promise<void>;
  logout: () => Promise<void>;
  switchRole: (role: PortalRole) => void;
  setLanguage: (lang: LanguageCode) => void;
  setTheme: (theme: ThemeMode) => void;
  setLiteMode: (lite: boolean) => void;
  updateProfilePreferences: (partial: Partial<UserPreferences>) => Promise<void>;
  addStudent: (input: {
    name: string;
    grade: string;
    section: string;
    guardianName: string;
    guardianPhone: string;
    busRouteId: string;
    busStop: string;
    initialOwed: number;
    feeStatus?: FeeStatus;
  }) => Promise<StudentRecord>;
  updateStudent: (student: StudentRecord) => Promise<void>;
  deleteStudent: (studentId: string) => Promise<void>;
  sendReminder: (studentId: string) => Promise<void>;
  recordPayment: (input: {
    studentId: string;
    feeType: FeeType;
    amount: number;
    method: PaymentMethod;
  }) => Promise<PaymentRecord | null>;
  deletePayment: (paymentId: string) => Promise<void>;
  assignBusRider: (input: {
    studentId: string;
    busRouteId: string;
    busStop: string;
    busFeeStatus: BusFeeStatus;
  }) => Promise<void>;
  saveClassAttendance: (input: {
    classId: string;
    dateKey: string;
    records: Record<string, AttendanceMark>;
    presentCount: number;
    lateCount: number;
    absentCount: number;
    totalCount: number;
    notableItems: string[];
  }) => Promise<void>;
  downloadCsv: (filename: string, headers: string[], rows: (string | number)[][]) => void;
}

const MadrasaContext = createContext<MadrasaContextValue | undefined>(undefined);

function loadLocalSnapshot(): LocalStoredState | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as LocalStoredState;
  } catch {
    return null;
  }
}

function nextSequenceNumber(codes: string[], prefixRegex: RegExp, floor: number): number {
  let maxVal = floor;
  for (const code of codes) {
    const m = code.match(prefixRegex);
    if (m && m[1]) {
      const parsed = Number.parseInt(m[1], 10);
      if (Number.isFinite(parsed) && parsed > maxVal) {
        maxVal = parsed;
      }
    }
  }
  return maxVal + 1;
}

export const MadrasaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialLocal = useMemo(() => loadLocalSnapshot(), []);

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(initialLocal?.isAuthenticated ?? false);
  const [authMode, setAuthMode] = useState<'local' | 'firebase'>('local');
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const [preferences, setPreferences] = useState<UserPreferences>(
    initialLocal?.preferences ?? DEFAULT_ADMIN_PREFS
  );
  const [workspace, setWorkspace] = useState<SchoolWorkspaceMeta>(
    initialLocal?.workspace ?? DEFAULT_WORKSPACE
  );

  const [students, setStudents] = useState<StudentRecord[]>(initialLocal?.students ?? INITIAL_STUDENTS);
  const [payments, setPayments] = useState<PaymentRecord[]>(initialLocal?.payments ?? INITIAL_PAYMENTS);
  const [busRoutes, setBusRoutes] = useState<BusRouteRecord[]>(initialLocal?.busRoutes ?? INITIAL_BUS_ROUTES);
  const [classes, setClasses] = useState<SchoolClassRecord[]>(initialLocal?.classes ?? INITIAL_CLASSES);
  const [attendanceSessions, setAttendanceSessions] = useState<AttendanceSessionRecord[]>(
    initialLocal?.attendanceSessions ?? INITIAL_ATTENDANCE_SESSIONS
  );

  const [adminRoute, setAdminRoute] = useState<AdminRoute>('dashboard');
  const [teacherRoute, setTeacherRoute] = useState<TeacherRoute>('classes');
  const [globalSearch, setGlobalSearch] = useState<string>('');
  const [selectedClassId, setSelectedClassId] = useState<string>('cls-3b');
  const [editingAttendanceDate, setEditingAttendanceDate] = useState<string>('2025-11-14');
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((title: string, message?: string, tone: ToastItem['tone'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Sync DOM theme & language attributes
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = preferences.language;
  }, [preferences.theme, preferences.language]);

  useEffect(() => {
    if (preferences.liteMode) {
      document.body.classList.add('lite-mode');
    } else {
      document.body.classList.remove('lite-mode');
    }
  }, [preferences.liteMode]);

  // Persist local snapshot
  useEffect(() => {
    try {
      const payload: LocalStoredState = {
        isAuthenticated,
        preferences,
        workspace,
        students,
        payments,
        busRoutes,
        classes,
        attendanceSessions,
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [isAuthenticated, preferences, workspace, students, payments, busRoutes, classes, attendanceSessions]);

  // Boot Firestore connection probe
  useEffect(() => {
    void testConnection();
  }, []);

  const hydrationMapRef = useRef<Map<string, Promise<void>>>(new Map());
  const pendingGoogleIntentRef = useRef<{ role: PortalRole; lang: LanguageCode } | null>(null);
  const preferencesRef = useRef<UserPreferences>(preferences);
  useEffect(() => {
    preferencesRef.current = preferences;
  }, [preferences]);

  const getActiveTranslations = useCallback((): TranslationBundle => {
    return TRANSLATIONS[preferencesRef.current.language] ?? TRANSLATIONS.en;
  }, []);

  // Hydrate Firebase workspace when signed in with Google (deduplicated per uid)
  const hydrateCloudWorkspace = useCallback(
    (user: User, preferredRole?: PortalRole, preferredLang?: LanguageCode): Promise<void> => {
      const existing = hydrationMapRef.current.get(user.uid);
      if (existing) {
        return existing;
      }

      const pendingIntent = pendingGoogleIntentRef.current;
      const effectiveRole = preferredRole ?? pendingIntent?.role;
      const effectiveLang = preferredLang ?? pendingIntent?.lang;
      pendingGoogleIntentRef.current = null;

      const task = (async () => {
        setIsSyncing(true);
        try {
          const baseDefaults = effectiveRole === 'teacher' ? DEFAULT_TEACHER_PREFS : DEFAULT_ADMIN_PREFS;
          const { preferences: cloudPrefs, workspace: cloudWorkspace } = await ensureUserAndSchoolWorkspace(
            user.uid,
            user.email || baseDefaults.email,
            user.displayName || baseDefaults.displayName,
            baseDefaults,
            effectiveRole,
            effectiveLang
          );

          const collections = await loadSchoolCollections(user.uid);
          setPreferences((prev) => ({
            ...cloudPrefs,
            portalRole: effectiveRole ?? cloudPrefs.portalRole ?? prev.portalRole,
            language: effectiveLang ?? cloudPrefs.language ?? prev.language,
          }));
          setWorkspace(cloudWorkspace);
          if (collections.students.length > 0) setStudents(collections.students);
          if (collections.payments.length > 0) setPayments(collections.payments);
          if (collections.busRoutes.length > 0) setBusRoutes(collections.busRoutes);
          if (collections.classes.length > 0) setClasses(collections.classes);
          if (collections.attendanceSessions.length > 0) setAttendanceSessions(collections.attendanceSessions);
          setAuthMode('firebase');
          setIsAuthenticated(true);
        } finally {
          setIsSyncing(false);
          hydrationMapRef.current.delete(user.uid);
        }
      })();

      hydrationMapRef.current.set(user.uid, task);
      return task;
    },
    []
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        void hydrateCloudWorkspace(user).catch((err) => {
          console.error('Failed to hydrate cloud workspace:', err);
          showToast(getActiveTranslations().firestoreSynced, undefined, 'warning');
        });
      }
    });
    return () => unsub();
  }, [getActiveTranslations, hydrateCloudWorkspace, showToast]);

  const signInLocal = useCallback(
    (identifier: string, role: PortalRole, lang: LanguageCode) => {
      const defaults = role === 'teacher' ? DEFAULT_TEACHER_PREFS : DEFAULT_ADMIN_PREFS;
      const trimmed = identifier.trim();
      setPreferences((prev) => ({
        ...prev,
        portalRole: role,
        language: lang,
        displayName: defaults.displayName,
        email: trimmed.includes('@') ? trimmed : defaults.email,
        phone: !trimmed.includes('@') && trimmed.length > 3 ? trimmed : defaults.phone,
      }));
      setAuthMode('local');
      setIsAuthenticated(true);
      setAdminRoute('dashboard');
      setTeacherRoute('classes');
      const tr = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
      showToast(role === 'teacher' ? tr.teacherSubtitle : tr.adminSubtitle, tr.done, 'success');
    },
    [showToast]
  );

  const signInGoogle = useCallback(
    async (role: PortalRole, lang: LanguageCode) => {
      pendingGoogleIntentRef.current = { role, lang };
      const tr = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
      try {
        const result = await signInWithPopup(auth, googleProvider);
        if (result.user) {
          await hydrateCloudWorkspace(result.user, role, lang);
          setAdminRoute('dashboard');
          setTeacherRoute('classes');
          showToast(tr.firestoreSynced, result.user.email || result.user.displayName || '', 'success');
        }
      } catch (error) {
        pendingGoogleIntentRef.current = null;
        const message = error instanceof Error ? error.message : 'Unable to complete Google Sign-In.';
        showToast(tr.cloudPersistence, message, 'warning');
      }
    },
    [hydrateCloudWorkspace, showToast]
  );

  const logout = useCallback(async () => {
    if (firebaseUser) {
      await signOut(auth);
    }
    setFirebaseUser(null);
    setAuthMode('local');
    setIsAuthenticated(false);
    setActiveModal(null);
  }, [firebaseUser]);

  const updateProfilePreferences = useCallback(
    async (partial: Partial<UserPreferences>) => {
      const nextPrefs: UserPreferences = { ...preferencesRef.current, ...partial };
      preferencesRef.current = nextPrefs;
      setPreferences(nextPrefs);
      if (firebaseUser && authMode === 'firebase') {
        try {
          await saveUserPreferencesCloud(firebaseUser.uid, nextPrefs);
        } catch (err) {
          console.error('Cloud preference update failed:', err);
        }
      }
    },
    [authMode, firebaseUser]
  );

  const switchRole = useCallback(
    (role: PortalRole) => {
      const targetName =
        role === 'teacher' ? DEFAULT_TEACHER_PREFS.displayName : DEFAULT_ADMIN_PREFS.displayName;
      void updateProfilePreferences({ portalRole: role, displayName: targetName });
      setAdminRoute('dashboard');
      setTeacherRoute('classes');
    },
    [updateProfilePreferences]
  );

  const setLanguage = useCallback(
    (lang: LanguageCode) => {
      void updateProfilePreferences({ language: lang });
    },
    [updateProfilePreferences]
  );

  const setTheme = useCallback(
    (theme: ThemeMode) => {
      void updateProfilePreferences({ theme });
    },
    [updateProfilePreferences]
  );

  const setLiteMode = useCallback(
    (liteMode: boolean) => {
      void updateProfilePreferences({ liteMode });
    },
    [updateProfilePreferences]
  );

  const addStudent = useCallback(
    async (input: {
      name: string;
      grade: string;
      section: string;
      guardianName: string;
      guardianPhone: string;
      busRouteId: string;
      busStop: string;
      initialOwed: number;
      feeStatus?: FeeStatus;
    }): Promise<StudentRecord> => {
      const tr = getActiveTranslations();
      const id = `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const nextNum = nextSequenceNumber(
        students.map((s) => s.studentCode),
        /MDR-\d+-(\d+)/,
        400
      );
      const avatar = DESIGN_ASSETS.studentAvatars[students.length % DESIGN_ASSETS.studentAvatars.length];
      const safeOwed = Math.max(0, Number(input.initialOwed) || 0);
      const resolvedStatus: FeeStatus =
        input.feeStatus ?? (safeOwed > 0 ? 'Partial' : 'Paid');
      const newStudent: StudentRecord = {
        id,
        studentCode: `MDR-2025-${String(nextNum).padStart(3, '0')}`,
        name: input.name.trim(),
        grade: input.grade,
        section: input.section,
        feeStatus: resolvedStatus,
        amountOwed: safeOwed,
        daysLate: resolvedStatus === 'Overdue' ? 14 : safeOwed > 0 ? 3 : 0,
        lastReminderDate: '—',
        busRouteId: input.busRouteId,
        busStop: input.busRouteId ? input.busStop.trim() || 'Main Gate Stop' : 'No Bus Assigned',
        busFeeStatus: input.busRouteId ? 'Unpaid' : 'None',
        guardianName: input.guardianName.trim(),
        guardianPhone: input.guardianPhone.trim(),
        avatarUrl: avatar,
      };
      setStudents((prev) => [newStudent, ...prev]);

      if (firebaseUser && authMode === 'firebase') {
        try {
          await createStudentCloud(firebaseUser.uid, newStudent);
        } catch (err) {
          console.error('Cloud createStudent failed:', err);
          showToast(tr.toastStudentEnrolledTitle, `${newStudent.name} (${tr.localDevice})`, 'warning');
          return newStudent;
        }
      }

      showToast(tr.toastStudentEnrolledTitle, `${newStudent.name} (${newStudent.studentCode})`, 'success');
      return newStudent;
    },
    [authMode, firebaseUser, getActiveTranslations, showToast, students]
  );

  const updateStudent = useCallback(
    async (student: StudentRecord) => {
      const tr = getActiveTranslations();
      setStudents((prev) => prev.map((s) => (s.id === student.id ? student : s)));
      if (firebaseUser && authMode === 'firebase') {
        try {
          await updateStudentCloud(firebaseUser.uid, student);
        } catch (err) {
          console.error('Cloud updateStudent failed:', err);
          showToast(tr.toastProfileUpdatedTitle, `${student.name} (${tr.localDevice})`, 'warning');
          return;
        }
      }
    },
    [authMode, firebaseUser, getActiveTranslations, showToast]
  );

  const deleteStudent = useCallback(
    async (studentId: string) => {
      const tr = getActiveTranslations();
      const target = students.find((s) => s.id === studentId);
      setStudents((prev) => prev.filter((s) => s.id !== studentId));

      if (firebaseUser && authMode === 'firebase') {
        try {
          await deleteStudentCloud(firebaseUser.uid, studentId);
        } catch (err) {
          console.error('Cloud deleteStudent failed:', err);
          showToast(tr.toastStudentDeletedTitle, target?.name || '', 'warning');
          return;
        }
      }

      showToast(
        tr.toastStudentDeletedTitle,
        target ? `${target.name} (${target.studentCode})` : undefined,
        'info'
      );
    },
    [authMode, firebaseUser, getActiveTranslations, showToast, students]
  );

  const sendReminder = useCallback(
    async (studentId: string) => {
      const tr = getActiveTranslations();
      const target = students.find((s) => s.id === studentId);
      if (!target) return;
      const todayLabel = new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      });
      const updated: StudentRecord = { ...target, lastReminderDate: todayLabel };
      setStudents((prev) => prev.map((s) => (s.id === studentId ? updated : s)));
      if (firebaseUser && authMode === 'firebase') {
        try {
          await updateStudentCloud(firebaseUser.uid, updated);
        } catch (err) {
          console.error('Cloud sendReminder failed:', err);
        }
      }
      showToast(
        tr.toastReminderSentTitle,
        `${target.guardianName} (${target.guardianPhone})`,
        'info'
      );
    },
    [authMode, firebaseUser, getActiveTranslations, showToast, students]
  );

  const recordPayment = useCallback(
    async (input: {
      studentId: string;
      feeType: FeeType;
      amount: number;
      method: PaymentMethod;
    }): Promise<PaymentRecord | null> => {
      const tr = getActiveTranslations();
      const student = students.find((s) => s.id === input.studentId);
      const numericAmount = Number(input.amount);
      if (!student || !Number.isFinite(numericAmount) || numericAmount <= 0) return null;

      const remaining = Math.max(0, student.amountOwed - numericAmount);
      const nextStatus: FeeStatus = remaining === 0 ? 'Paid' : 'Partial';
      const dateLabel = new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      });
      const nextReceiptNum = nextSequenceNumber(
        payments.map((p) => p.receiptNumber),
        /REC-\d+-(\d+)/,
        841
      );
      const receiptNum = `REC-2025-${String(nextReceiptNum).padStart(4, '0')}`;
      const newPayment: PaymentRecord = {
        id: `pay-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        receiptNumber: receiptNum,
        studentId: student.id,
        studentName: student.name,
        grade: `${student.grade}${student.section}`,
        feeType: input.feeType,
        amount: numericAmount,
        method: input.method,
        dateLabel,
        status: nextStatus,
      };

      const updatedStudent: StudentRecord = {
        ...student,
        amountOwed: remaining,
        feeStatus: nextStatus,
        daysLate: remaining === 0 ? 0 : student.daysLate,
        busFeeStatus: input.feeType === 'School Bus' && student.busRouteId ? 'Paid' : student.busFeeStatus,
      };

      setPayments((prev) => [newPayment, ...prev]);
      setStudents((prev) => prev.map((s) => (s.id === student.id ? updatedStudent : s)));

      if (firebaseUser && authMode === 'firebase') {
        try {
          await createPaymentCloud(firebaseUser.uid, newPayment);
          await updateStudentCloud(firebaseUser.uid, updatedStudent);
        } catch (err) {
          console.error('Cloud recordPayment failed:', err);
          showToast(
            tr.toastPaymentRecordedTitle,
            `${receiptNum} • $${numericAmount.toFixed(2)} (${tr.localDevice})`,
            'warning'
          );
          return newPayment;
        }
      }

      showToast(
        tr.toastPaymentRecordedTitle,
        `${receiptNum} • $${numericAmount.toFixed(2)} • ${student.name}`,
        'success'
      );
      return newPayment;
    },
    [authMode, firebaseUser, getActiveTranslations, payments, showToast, students]
  );

  const deletePayment = useCallback(
    async (paymentId: string) => {
      const tr = getActiveTranslations();
      const target = payments.find((p) => p.id === paymentId);
      setPayments((prev) => prev.filter((p) => p.id !== paymentId));

      if (firebaseUser && authMode === 'firebase') {
        try {
          await deletePaymentCloud(firebaseUser.uid, paymentId);
        } catch (err) {
          console.error('Cloud deletePayment failed:', err);
          showToast(tr.toastPaymentDeletedTitle, target?.receiptNumber || '', 'warning');
          return;
        }
      }

      showToast(
        tr.toastPaymentDeletedTitle,
        target ? `${target.receiptNumber} • $${target.amount.toFixed(2)}` : undefined,
        'info'
      );
    },
    [authMode, firebaseUser, getActiveTranslations, payments, showToast]
  );

  const assignBusRider = useCallback(
    async (input: {
      studentId: string;
      busRouteId: string;
      busStop: string;
      busFeeStatus: BusFeeStatus;
    }) => {
      const tr = getActiveTranslations();
      const student = students.find((s) => s.id === input.studentId);
      if (!student) return;
      const updated: StudentRecord = {
        ...student,
        busRouteId: input.busRouteId,
        busStop: input.busRouteId ? input.busStop.trim() || 'Main Gate Stop' : 'No Bus Assigned',
        busFeeStatus: input.busRouteId ? input.busFeeStatus : 'None',
      };
      setStudents((prev) => prev.map((s) => (s.id === student.id ? updated : s)));
      if (firebaseUser && authMode === 'firebase') {
        try {
          await updateStudentCloud(firebaseUser.uid, updated);
        } catch (err) {
          console.error('Cloud assignBusRider failed:', err);
        }
      }
      showToast(tr.toastBusUpdatedTitle, student.name, 'success');
    },
    [authMode, firebaseUser, getActiveTranslations, showToast, students]
  );

  const saveClassAttendance = useCallback(
    async (input: {
      classId: string;
      dateKey: string;
      records: Record<string, AttendanceMark>;
      presentCount: number;
      lateCount: number;
      absentCount: number;
      totalCount: number;
      notableItems: string[];
    }) => {
      const tr = getActiveTranslations();
      const cls = classes.find((c) => c.id === input.classId);
      if (!cls) return;

      const updatedCls: SchoolClassRecord = {
        ...cls,
        presentCount: input.presentCount,
        lateCount: input.lateCount,
        absentCount: input.absentCount,
        attendanceTaken: true,
        deadline: tr.completedStatus,
      };
      setClasses((prev) => prev.map((c) => (c.id === input.classId ? updatedCls : c)));

      const existingSession = attendanceSessions.find(
        (s) => s.classId === input.classId && s.dateKey === input.dateKey
      );
      const sessionRecord: AttendanceSessionRecord = {
        id: existingSession ? existingSession.id : `att-${input.classId}-${input.dateKey}`,
        classId: input.classId,
        classLabel: `${cls.grade} • ${cls.section}`,
        dateKey: input.dateKey,
        presentCount: input.presentCount,
        lateCount: input.lateCount,
        absentCount: input.absentCount,
        totalCount: input.totalCount,
        records: input.records,
        notableItems: input.notableItems,
      };

      setAttendanceSessions((prev) => {
        if (existingSession) {
          return prev.map((s) => (s.id === existingSession.id ? sessionRecord : s));
        }
        return [sessionRecord, ...prev];
      });

      if (firebaseUser && authMode === 'firebase') {
        try {
          await updateClassAttendanceCloud(firebaseUser.uid, updatedCls);
          await saveAttendanceSessionCloud(firebaseUser.uid, sessionRecord, Boolean(existingSession));
        } catch (err) {
          console.error('Cloud saveClassAttendance failed:', err);
        }
      }

      showToast(
        tr.toastAttendanceSavedTitle,
        `${cls.grade} ${cls.section} • ${input.presentCount} ${tr.present}, ${input.lateCount} ${tr.late}, ${input.absentCount} ${tr.absent}`,
        'success'
      );
    },
    [attendanceSessions, authMode, classes, firebaseUser, getActiveTranslations, showToast]
  );

  const downloadCsv = useCallback(
    (filename: string, headers: string[], rows: (string | number)[][]) => {
      const tr = getActiveTranslations();
      const escape = (val: string | number) => {
        const str = String(val).replace(/"/g, '""');
        return `"${str}"`;
      };
      const csvContent = [headers.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast(tr.toastExportCompleteTitle, filename, 'info');
    },
    [getActiveTranslations, showToast]
  );

  const t = TRANSLATIONS[preferences.language] ?? TRANSLATIONS.en;

  const value: MadrasaContextValue = {
    isAuthenticated,
    authMode,
    firebaseUser,
    isSyncing,
    preferences,
    workspace,
    t,
    adminRoute,
    teacherRoute,
    setAdminRoute,
    setTeacherRoute,
    globalSearch,
    setGlobalSearch,
    selectedClassId,
    setSelectedClassId,
    editingAttendanceDate,
    setEditingAttendanceDate,
    students,
    payments,
    busRoutes,
    classes,
    attendanceSessions,
    activeModal,
    setActiveModal,
    toasts,
    showToast,
    dismissToast,
    signInLocal,
    signInGoogle,
    logout,
    switchRole,
    setLanguage,
    setTheme,
    setLiteMode,
    updateProfilePreferences,
    addStudent,
    updateStudent,
    deleteStudent,
    sendReminder,
    recordPayment,
    deletePayment,
    assignBusRider,
    saveClassAttendance,
    downloadCsv,
  };

  return <MadrasaContext.Provider value={value}>{children}</MadrasaContext.Provider>;
};

export function useMadrasa(): MadrasaContextValue {
  const ctx = useContext(MadrasaContext);
  if (!ctx) {
    throw new Error('useMadrasa must be used inside MadrasaProvider');
  }
  return ctx;
}
