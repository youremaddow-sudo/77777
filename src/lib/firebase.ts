import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  DEFAULT_WORKSPACE,
  INITIAL_ATTENDANCE_SESSIONS,
  INITIAL_BUS_ROUTES,
  INITIAL_CLASSES,
  INITIAL_PAYMENTS,
  INITIAL_STUDENTS,
} from '../data/seedData';
import {
  AttendanceSessionRecord,
  BusRouteRecord,
  PaymentRecord,
  SchoolClassRecord,
  SchoolWorkspaceMeta,
  StudentRecord,
  UserPreferences,
} from '../types';

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

export async function ensureUserAndSchoolWorkspace(
  uid: string,
  userEmail: string,
  displayName: string,
  defaultPrefs: UserPreferences,
  overrideRole?: UserPreferences['portalRole'],
  overrideLang?: UserPreferences['language']
): Promise<{
  preferences: UserPreferences;
  workspace: SchoolWorkspaceMeta;
}> {
  const userRef = doc(db, 'users', uid);
  const schoolRef = doc(db, 'schools', uid);

  const safeEmail = (userEmail || defaultPrefs.email || '').trim().slice(0, 254);
  const safeName = (displayName || defaultPrefs.displayName || 'Madrasa User').trim().slice(0, 120) || 'Madrasa User';
  const safePhone = (defaultPrefs.phone || '').trim().slice(0, 40);

  let resolvedPrefs: UserPreferences = {
    ...defaultPrefs,
    email: safeEmail,
    displayName: safeName,
    phone: safePhone,
    portalRole: overrideRole ?? defaultPrefs.portalRole,
    language: overrideLang ?? defaultPrefs.language,
  };
  let resolvedWorkspace = { ...DEFAULT_WORKSPACE };

  let userSnap;
  try {
    userSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${uid}`);
  }

  if (!userSnap.exists()) {
    try {
      await setDoc(userRef, {
        uid,
        email: resolvedPrefs.email,
        displayName: resolvedPrefs.displayName,
        phone: resolvedPrefs.phone,
        portalRole: resolvedPrefs.portalRole,
        language: resolvedPrefs.language,
        theme: resolvedPrefs.theme,
        liteMode: resolvedPrefs.liteMode,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${uid}`);
    }
  } else {
    const data = userSnap.data();
    const storedRole = data.portalRole === 'teacher' ? 'teacher' : 'admin';
    const storedLang = data.language === 'so' || data.language === 'am' ? data.language : 'en';
    resolvedPrefs = {
      displayName: String(data.displayName || safeName).slice(0, 120),
      email: String(data.email || safeEmail).slice(0, 254),
      phone: String(data.phone || safePhone).slice(0, 40),
      portalRole: overrideRole ?? storedRole,
      language: overrideLang ?? storedLang,
      theme: data.theme === 'light' ? 'light' : 'dark',
      liteMode: Boolean(data.liteMode),
    };

    if ((overrideRole && overrideRole !== storedRole) || (overrideLang && overrideLang !== storedLang)) {
      try {
        await updateDoc(userRef, {
          portalRole: resolvedPrefs.portalRole,
          language: resolvedPrefs.language,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
      }
    }
  }

  let schoolSnap;
  try {
    schoolSnap = await getDoc(schoolRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `schools/${uid}`);
  }

  let needsSeed = false;
  if (!schoolSnap.exists()) {
    try {
      await setDoc(schoolRef, {
        ownerId: uid,
        name: DEFAULT_WORKSPACE.name,
        academicYear: DEFAULT_WORKSPACE.academicYear,
        termName: DEFAULT_WORKSPACE.termName,
        monthlyTarget: DEFAULT_WORKSPACE.monthlyTarget,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      needsSeed = true;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `schools/${uid}`);
    }
  } else {
    const data = schoolSnap.data();
    resolvedWorkspace = {
      name: String(data.name || DEFAULT_WORKSPACE.name),
      academicYear: String(data.academicYear || DEFAULT_WORKSPACE.academicYear),
      termName: String(data.termName || DEFAULT_WORKSPACE.termName),
      monthlyTarget: Number(data.monthlyTarget || DEFAULT_WORKSPACE.monthlyTarget),
    };
    try {
      const existingStudents = await getDocs(
        query(collection(db, 'schools', uid, 'students'), where('ownerId', '==', uid), limit(1))
      );
      if (existingStudents.empty) {
        needsSeed = true;
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `schools/${uid}/students`);
    }
  }

  if (needsSeed) {
    // Seed parent entities (students, busRoutes, classes) first so dependent rules (payments, sessions) succeed.
    try {
      const parentBatch = writeBatch(db);
      for (const route of INITIAL_BUS_ROUTES) {
        parentBatch.set(doc(db, 'schools', uid, 'busRoutes', route.id), {
          ownerId: uid,
          schoolId: uid,
          code: route.code,
          name: route.name,
          busNumber: route.busNumber,
          driverName: route.driverName,
          capacity: route.capacity,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const student of INITIAL_STUDENTS) {
        parentBatch.set(doc(db, 'schools', uid, 'students', student.id), {
          ownerId: uid,
          schoolId: uid,
          studentCode: student.studentCode,
          name: student.name,
          grade: student.grade,
          section: student.section,
          feeStatus: student.feeStatus,
          amountOwed: student.amountOwed,
          daysLate: student.daysLate,
          lastReminderDate: student.lastReminderDate,
          busRouteId: student.busRouteId,
          busStop: student.busStop,
          busFeeStatus: student.busFeeStatus,
          guardianName: student.guardianName,
          guardianPhone: student.guardianPhone,
          avatarUrl: student.avatarUrl,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const cls of INITIAL_CLASSES) {
        parentBatch.set(doc(db, 'schools', uid, 'classes', cls.id), {
          ownerId: uid,
          schoolId: uid,
          grade: cls.grade,
          section: cls.section,
          subject: cls.subject,
          teacherName: cls.teacherName,
          room: cls.room,
          studentCount: cls.studentCount,
          presentCount: cls.presentCount,
          lateCount: cls.lateCount,
          absentCount: cls.absentCount,
          deadline: cls.deadline,
          attendanceTaken: cls.attendanceTaken,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await parentBatch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `schools/${uid}/students`);
    }

    try {
      const childBatch = writeBatch(db);
      for (const payment of INITIAL_PAYMENTS) {
        childBatch.set(doc(db, 'schools', uid, 'payments', payment.id), {
          ownerId: uid,
          schoolId: uid,
          receiptNumber: payment.receiptNumber,
          studentId: payment.studentId,
          studentName: payment.studentName,
          grade: payment.grade,
          feeType: payment.feeType,
          amount: payment.amount,
          method: payment.method,
          dateLabel: payment.dateLabel,
          status: payment.status,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const session of INITIAL_ATTENDANCE_SESSIONS) {
        childBatch.set(doc(db, 'schools', uid, 'attendanceSessions', session.id), {
          ownerId: uid,
          schoolId: uid,
          classId: session.classId,
          classLabel: session.classLabel,
          dateKey: session.dateKey,
          presentCount: session.presentCount,
          lateCount: session.lateCount,
          absentCount: session.absentCount,
          totalCount: session.totalCount,
          records: session.records,
          notableItems: session.notableItems,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await childBatch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `schools/${uid}/payments`);
    }
  }

  return { preferences: resolvedPrefs, workspace: resolvedWorkspace };
}

export async function loadSchoolCollections(uid: string): Promise<{
  students: StudentRecord[];
  payments: PaymentRecord[];
  busRoutes: BusRouteRecord[];
  classes: SchoolClassRecord[];
  attendanceSessions: AttendanceSessionRecord[];
}> {
  const fetchCol = async <T,>(sub: string, mapper: (id: string, d: Record<string, unknown>) => T): Promise<T[]> => {
    const path = `schools/${uid}/${sub}`;
    try {
      const q = query(collection(db, 'schools', uid, sub), where('ownerId', '==', uid), limit(200));
      const snap = await getDocs(q);
      return snap.docs.map((docSnap) => mapper(docSnap.id, docSnap.data() as Record<string, unknown>));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  const [students, payments, busRoutes, classes, attendanceSessions] = await Promise.all([
    fetchCol<StudentRecord>('students', (id, d) => ({
      id,
      studentCode: String(d.studentCode || ''),
      name: String(d.name || ''),
      grade: String(d.grade || ''),
      section: String(d.section || ''),
      feeStatus: (d.feeStatus as StudentRecord['feeStatus']) || 'Paid',
      amountOwed: Number(d.amountOwed || 0),
      daysLate: Number(d.daysLate || 0),
      lastReminderDate: String(d.lastReminderDate || '—'),
      busRouteId: String(d.busRouteId || ''),
      busStop: String(d.busStop || 'No Bus Assigned'),
      busFeeStatus: (d.busFeeStatus as StudentRecord['busFeeStatus']) || 'None',
      guardianName: String(d.guardianName || ''),
      guardianPhone: String(d.guardianPhone || ''),
      avatarUrl: String(d.avatarUrl || ''),
    })),
    fetchCol<PaymentRecord>('payments', (id, d) => ({
      id,
      receiptNumber: String(d.receiptNumber || ''),
      studentId: String(d.studentId || ''),
      studentName: String(d.studentName || ''),
      grade: String(d.grade || ''),
      feeType: (d.feeType as PaymentRecord['feeType']) || 'Tuition',
      amount: Number(d.amount || 0),
      method: (d.method as PaymentRecord['method']) || 'Cash',
      dateLabel: String(d.dateLabel || ''),
      status: (d.status as PaymentRecord['status']) || 'Paid',
    })),
    fetchCol<BusRouteRecord>('busRoutes', (id, d) => ({
      id,
      code: String(d.code || ''),
      name: String(d.name || ''),
      busNumber: String(d.busNumber || ''),
      driverName: String(d.driverName || ''),
      capacity: Number(d.capacity || 40),
    })),
    fetchCol<SchoolClassRecord>('classes', (id, d) => ({
      id,
      grade: String(d.grade || ''),
      section: String(d.section || ''),
      subject: String(d.subject || ''),
      teacherName: String(d.teacherName || ''),
      room: String(d.room || ''),
      studentCount: Number(d.studentCount || 0),
      presentCount: Number(d.presentCount || 0),
      lateCount: Number(d.lateCount || 0),
      absentCount: Number(d.absentCount || 0),
      deadline: String(d.deadline || ''),
      attendanceTaken: Boolean(d.attendanceTaken),
    })),
    fetchCol<AttendanceSessionRecord>('attendanceSessions', (id, d) => ({
      id,
      classId: String(d.classId || ''),
      classLabel: String(d.classLabel || ''),
      dateKey: String(d.dateKey || ''),
      presentCount: Number(d.presentCount || 0),
      lateCount: Number(d.lateCount || 0),
      absentCount: Number(d.absentCount || 0),
      totalCount: Number(d.totalCount || 0),
      records: (d.records as Record<string, AttendanceSessionRecord['records'][string]>) || {},
      notableItems: Array.isArray(d.notableItems) ? d.notableItems.map(String) : [],
    })),
  ]);

  return { students, payments, busRoutes, classes, attendanceSessions };
}

export async function saveUserPreferencesCloud(uid: string, prefs: UserPreferences): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: prefs.displayName.trim().slice(0, 120) || 'Madrasa User',
      phone: prefs.phone.trim().slice(0, 40),
      portalRole: prefs.portalRole,
      language: prefs.language,
      theme: prefs.theme,
      liteMode: prefs.liteMode,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

function sanitizeIdCode(val: string, fallback: string): string {
  const cleaned = val.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 40);
  return cleaned || fallback;
}

export async function createStudentCloud(uid: string, student: StudentRecord): Promise<void> {
  const path = `schools/${uid}/students/${student.id}`;
  try {
    await setDoc(doc(db, 'schools', uid, 'students', student.id), {
      ownerId: uid,
      schoolId: uid,
      studentCode: sanitizeIdCode(student.studentCode, `MDR-${Date.now()}`),
      name: (student.name || 'Student').trim().slice(0, 120) || 'Student',
      grade: (student.grade || 'Grade 1').trim().slice(0, 40) || 'Grade 1',
      section: (student.section || 'A').trim().slice(0, 20) || 'A',
      feeStatus: student.feeStatus,
      amountOwed: Math.min(100000, Math.max(0, Number(student.amountOwed) || 0)),
      daysLate: Math.min(3650, Math.max(0, Number(student.daysLate) || 0)),
      lastReminderDate: (student.lastReminderDate || '—').slice(0, 40),
      busRouteId: (student.busRouteId || '').slice(0, 40),
      busStop: (student.busStop || 'No Bus Assigned').slice(0, 120),
      busFeeStatus: student.busFeeStatus,
      guardianName: (student.guardianName || 'Guardian').trim().slice(0, 120) || 'Guardian',
      guardianPhone: (student.guardianPhone || '').trim().slice(0, 40),
      avatarUrl: (student.avatarUrl || '').slice(0, 500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateStudentCloud(uid: string, student: StudentRecord): Promise<void> {
  const path = `schools/${uid}/students/${student.id}`;
  try {
    await updateDoc(doc(db, 'schools', uid, 'students', student.id), {
      name: (student.name || 'Student').trim().slice(0, 120) || 'Student',
      grade: (student.grade || 'Grade 1').trim().slice(0, 40) || 'Grade 1',
      section: (student.section || 'A').trim().slice(0, 20) || 'A',
      feeStatus: student.feeStatus,
      amountOwed: Math.min(100000, Math.max(0, Number(student.amountOwed) || 0)),
      daysLate: Math.min(3650, Math.max(0, Number(student.daysLate) || 0)),
      lastReminderDate: (student.lastReminderDate || '—').slice(0, 40),
      busRouteId: (student.busRouteId || '').slice(0, 40),
      busStop: (student.busStop || 'No Bus Assigned').slice(0, 120),
      busFeeStatus: student.busFeeStatus,
      guardianName: (student.guardianName || 'Guardian').trim().slice(0, 120) || 'Guardian',
      guardianPhone: (student.guardianPhone || '').trim().slice(0, 40),
      avatarUrl: (student.avatarUrl || '').slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteStudentCloud(uid: string, studentId: string): Promise<void> {
  const path = `schools/${uid}/students/${studentId}`;
  try {
    await deleteDoc(doc(db, 'schools', uid, 'students', studentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createPaymentCloud(uid: string, payment: PaymentRecord): Promise<void> {
  const path = `schools/${uid}/payments/${payment.id}`;
  try {
    await setDoc(doc(db, 'schools', uid, 'payments', payment.id), {
      ownerId: uid,
      schoolId: uid,
      receiptNumber: sanitizeIdCode(payment.receiptNumber, `REC-${Date.now()}`),
      studentId: payment.studentId,
      studentName: (payment.studentName || 'Student').trim().slice(0, 120) || 'Student',
      grade: (payment.grade || 'Grade 1').trim().slice(0, 40) || 'Grade 1',
      feeType: payment.feeType,
      amount: Math.min(100000, Math.max(0.01, Number(payment.amount) || 1)),
      method: payment.method,
      dateLabel: (payment.dateLabel || 'Today').slice(0, 40),
      status: payment.status,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deletePaymentCloud(uid: string, paymentId: string): Promise<void> {
  const path = `schools/${uid}/payments/${paymentId}`;
  try {
    await deleteDoc(doc(db, 'schools', uid, 'payments', paymentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateClassAttendanceCloud(
  uid: string,
  cls: Pick<SchoolClassRecord, 'id' | 'presentCount' | 'lateCount' | 'absentCount' | 'attendanceTaken'>
): Promise<void> {
  const path = `schools/${uid}/classes/${cls.id}`;
  try {
    await updateDoc(doc(db, 'schools', uid, 'classes', cls.id), {
      presentCount: cls.presentCount,
      lateCount: cls.lateCount,
      absentCount: cls.absentCount,
      attendanceTaken: cls.attendanceTaken,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveAttendanceSessionCloud(
  uid: string,
  session: AttendanceSessionRecord,
  isExisting: boolean
): Promise<void> {
  const path = `schools/${uid}/attendanceSessions/${session.id}`;
  try {
    if (isExisting) {
      await updateDoc(doc(db, 'schools', uid, 'attendanceSessions', session.id), {
        presentCount: session.presentCount,
        lateCount: session.lateCount,
        absentCount: session.absentCount,
        totalCount: session.totalCount,
        records: session.records,
        notableItems: session.notableItems.slice(0, 20),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'schools', uid, 'attendanceSessions', session.id), {
        ownerId: uid,
        schoolId: uid,
        classId: session.classId,
        classLabel: session.classLabel,
        dateKey: session.dateKey,
        presentCount: session.presentCount,
        lateCount: session.lateCount,
        absentCount: session.absentCount,
        totalCount: session.totalCount,
        records: session.records,
        notableItems: session.notableItems.slice(0, 20),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isExisting ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}
