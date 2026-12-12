import {
  AttendanceSessionRecord,
  BusRouteRecord,
  PaymentRecord,
  SchoolClassRecord,
  SchoolWorkspaceMeta,
  StudentRecord,
} from '../types';

export const DESIGN_ASSETS = {
  loginBuilding: '/src/assets/images/madrasa_campus_3d_1797059238882.jpg',
  adminCrest: '/src/assets/images/madrasa_crest_3d_1797059239633.jpg',
  adminAvatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDTMZKoVzs9oKNY5NSY5fZfrSNOEd5qD0fNg66iTFq2Vs43onIRBNrtwB2pmtcO11T3UzFvvMgWIMi0MY-0cF1YUmlcnAwFe5FY5WIeay98VhcfZtACr5TmGbgigV__JTiYZul9_o4L6KffkJnYaiqg_O9vLnUl3H3l6qdey9E_lfr1Ed9rTt4951p0FeoaXxIP1mpxQp-XaJSUR3G_IwEWXk2dbpt9VfCbvUs873E',
  teacherAvatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB_qyoOolnMz0DNwwS1ZwxtYh66injp6a2feHrBo0Pf_MkPf2Ue_uK--R1GKOGzjlbZRXBjZXpBGa6kJEHSCWkGgWJ_9OTlzaDfuWz-wL64Ypi2KBc-_FfZxmCITvbkdw6-vbTv1RN8oJ9ZBHSWPCA6kmEbMeYVvxlbEUNkf2MP_IYMLHmSB0UQJG8Ixtwx-ZMxkZseNtbMDlG6149_RH_7m3hZ-mHSVVkY52VIFyE',
  dashboardTrophy: '/src/assets/images/madrasa_trophy_3d_1797059239051.jpg',
  studentsCap: '/src/assets/images/madrasa_students_3d_1797059239465.jpg',
  feesLedger: '/src/assets/images/madrasa_fees_3d_1797059241382.jpg',
  schoolBus: '/src/assets/images/madrasa_bus_3d_1797059239640.jpg',
  studentAvatars: [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAznQP7YlKUFo6KMNCsN_y8oidCKU7UYKFAUmDvde_n51dsl5TZoklq22fwz7QZQkOuWiubA_WJ0zJM4Hm7AMR5w92fuya8eDmTwFz8XDAa0T2MMkrUKENvsflfZU_QnLJWwTsxqX4M_Ya9h7x2VqSDsc09lBllc2mXNzs_kDwl0rUjFkF1XQjG7829tpIllnNaLYDxREBMyWT2tpp1ziIehVmUoL2X3G3Bh0AjG2Y',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC55iZiD0u9z-HmrYHYRN4J0gXwzkmJH33zujjDTaV0IrWrEipMgeP8pOvB-vMfgXuoslfDQ7nwxJiVZWVkYbnSn2jwm5cOpBO8Ar1dizrYB_Gt3M4K2kR8i4UkYWmGDaRd_10YiXyIIm_LpBm1LPJX3qPNn0nt8fCBqDNoNNCJZ7OfNvnn7mXmjXa_vHxAzQFBugqllrBw6w9bKTpygKO5xsjzpuNtisWXRYK0n98',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCvbMbdS9nmgb_iZiD_3WM4tCq8-IHF-dojNT6E9-GBqmcumElruRzSxuiqS9riRCESJGgMw3uE4d8GEbPkbsnL1frc1pJsaySQnM2sJT8YJRNoSf9SjbmKaW5R0Wqz-eAp270dYBqJla3v5pMU5KE5uwLCU6OJjxpReZIE3JoFe3AL9t4vhL-oFwLU3VQ6iJMqjtb4uC30YBS9KTWC83-zNesQ-63NyM66K0rOKME',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuALki5n0n-2zomTau5nkwTX6QgXX3715f-LJQFgXdnDBsSZWV7GKObJv1ho_7VTlTZQZlnNEPuGF8agDmpONPrAUlFxKJmrpNNKtpX9bPs-s3fsi6pi4t_SWirhFzqhAXnnP7tL-q_lgA4aVeBbjBrLtlEaFsHHeNnU6DBmghrLBnq0V6PiFDCbsr1q02sf7mKRd_EaosOTZDqpZdt2roGAkLZ30HBeRqilajfUdQQ',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCWTgw-cAiAtcqwsUIAK-H4bQS6rSUCn2nLb1jsHGLxPYbUHNx6vq0JA0ZqQ9iMwmp006LjNPfW0VvkwwCj6bU03tzssCXDbwQUIns0mbwwp0LNzA_86coMEvhiu0Nd2QyzU77dCZo2GbAm_GG-O-xkAMHYlHznJewvkZDT0Xz4RZfMALFp3xRwzlNzMhxy32a9qUmY_rRkQg9Z7m_5yKnQJmsJGma7b_dBE63iuWk',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuADd5tbT4S3b1MW2qEf1lMARVEpzcRf2IGMs_-1B_J0xhD-D7-tRnvKCzOzYfThoeysxQuc7Rt1Uyo5MkYp_LLP_-UVbKKxsjppctMYx6W_DwMZHBRwDY9NIlHCy2CXzefOzhKFpu_3PuqIuJY3t0HOZO4xNpXnwwegRTrvnnInyxpbYyABOel39rj0COhqBhFw6fKoQr60sjLE_nqouFRBljviw6bRB3caTS8NmRk',
  ],
};

export const DEFAULT_WORKSPACE: SchoolWorkspaceMeta = {
  name: 'Madrasa Academy',
  academicYear: '2024–25',
  termName: 'Term 2 · Week 11',
  monthlyTarget: 60000,
};

export const INITIAL_BUS_ROUTES: BusRouteRecord[] = [
  { id: 'route-a', code: 'A', name: 'Route A - North District', busNumber: 'Bus #MD-104', driverName: 'Ibrahim Hassan', capacity: 42 },
  { id: 'route-b', code: 'B', name: 'Route B - Bole & Airport', busNumber: 'Bus #MD-108', driverName: 'Dawit Alemu', capacity: 38 },
  { id: 'route-c', code: 'C', name: 'Route C - Old Town', busNumber: 'Bus #MD-112', driverName: 'Yusuf Mohamed', capacity: 36 },
  { id: 'route-d', code: 'D', name: 'Route D - East Suburb', busNumber: 'Bus #MD-115', driverName: 'Samuel Girma', capacity: 32 },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  { id: 'stu-01', studentCode: 'MDR-2024-014', name: 'Amina Yusuf', grade: 'Grade 6', section: 'A', feeStatus: 'Paid', amountOwed: 0, daysLate: 0, lastReminderDate: '—', busRouteId: 'route-a', busStop: 'Shiro Meda Gate 2', busFeeStatus: 'Paid', guardianName: 'Yusuf Abdi', guardianPhone: '+251 91 234 5678', avatarUrl: DESIGN_ASSETS.studentAvatars[0] },
  { id: 'stu-02', studentCode: 'MDR-2024-089', name: 'Bereket Hailu', grade: 'Grade 4', section: 'A', feeStatus: 'Partial', amountOwed: 140, daysLate: 5, lastReminderDate: 'Nov 05, 2025', busRouteId: 'route-b', busStop: 'Bole Medhanialem', busFeeStatus: 'Paid', guardianName: 'Hailu Tsegaye', guardianPhone: '+251 91 876 5432', avatarUrl: DESIGN_ASSETS.studentAvatars[1] },
  { id: 'stu-03', studentCode: 'MDR-2024-112', name: 'Hodan Ali', grade: 'Grade 8', section: 'B', feeStatus: 'Overdue', amountOwed: 385, daysLate: 28, lastReminderDate: 'Oct 18, 2025', busRouteId: '', busStop: 'No Bus Assigned', busFeeStatus: 'None', guardianName: 'Halima Ali', guardianPhone: '+251 92 345 6789', avatarUrl: DESIGN_ASSETS.studentAvatars[2] },
  { id: 'stu-04', studentCode: 'MDR-2024-145', name: 'Yohannes Tesfaye', grade: 'Grade 7', section: 'C', feeStatus: 'Paid', amountOwed: 0, daysLate: 0, lastReminderDate: '—', busRouteId: 'route-a', busStop: 'Sidist Kilo Plaza', busFeeStatus: 'Paid', guardianName: 'Tesfaye Lemma', guardianPhone: '+251 93 456 7890', avatarUrl: DESIGN_ASSETS.studentAvatars[3] },
  { id: 'stu-05', studentCode: 'MDR-2024-203', name: 'Sumaya Mohamed', grade: 'Grade 2', section: 'A', feeStatus: 'Paid', amountOwed: 0, daysLate: 0, lastReminderDate: '—', busRouteId: '', busStop: 'No Bus Assigned', busFeeStatus: 'None', guardianName: 'Mohamed Warsame', guardianPhone: '+251 94 567 8901', avatarUrl: DESIGN_ASSETS.studentAvatars[4] },
  { id: 'stu-06', studentCode: 'MDR-2024-251', name: 'Kidist Alemu', grade: 'Grade 5', section: 'B', feeStatus: 'Partial', amountOwed: 120, daysLate: 7, lastReminderDate: 'Nov 03, 2025', busRouteId: 'route-c', busStop: 'Piazza Square', busFeeStatus: 'Paid', guardianName: 'Alemu Bekele', guardianPhone: '+251 95 678 9012', avatarUrl: DESIGN_ASSETS.studentAvatars[5] },
  { id: 'stu-07', studentCode: 'MDR-2024-304', name: 'Abdirahman Hassan', grade: 'Grade 6', section: 'A', feeStatus: 'Overdue', amountOwed: 450, daysLate: 32, lastReminderDate: 'Oct 14, 2025', busRouteId: 'route-a', busStop: 'Shiro Meda Gate 2', busFeeStatus: 'Paid', guardianName: 'Ibrahim Hassan', guardianPhone: '+251 91 334 7890', avatarUrl: DESIGN_ASSETS.studentAvatars[1] },
  { id: 'stu-08', studentCode: 'MDR-2024-319', name: 'Fatima Omar', grade: 'Grade 7', section: 'C', feeStatus: 'Overdue', amountOwed: 580, daysLate: 18, lastReminderDate: 'Oct 25, 2025', busRouteId: 'route-b', busStop: 'Atlas Junction', busFeeStatus: 'Unpaid', guardianName: 'Omar Farah', guardianPhone: '+251 91 555 2211', avatarUrl: DESIGN_ASSETS.studentAvatars[0] },
  { id: 'stu-09', studentCode: 'MDR-2024-342', name: 'Tigist Bekele', grade: 'Grade 4', section: 'A', feeStatus: 'Overdue', amountOwed: 320, daysLate: 21, lastReminderDate: 'Oct 22, 2025', busRouteId: 'route-d', busStop: 'CMC Square', busFeeStatus: 'Paid', guardianName: 'Bekele Girma', guardianPhone: '+251 91 778 8899', avatarUrl: DESIGN_ASSETS.studentAvatars[4] },
  { id: 'stu-10', studentCode: 'MDR-2024-358', name: 'Dawit Tadesse', grade: 'Grade 2', section: 'A', feeStatus: 'Overdue', amountOwed: 290, daysLate: 15, lastReminderDate: 'Oct 27, 2025', busRouteId: 'route-a', busStop: 'Ferensay Legasion', busFeeStatus: 'Unpaid', guardianName: 'Tadesse Girma', guardianPhone: '+251 91 456 7890', avatarUrl: DESIGN_ASSETS.studentAvatars[3] },
  { id: 'stu-11', studentCode: 'MDR-2024-371', name: 'Fartun Warsame', grade: 'Grade 3', section: 'B', feeStatus: 'Partial', amountOwed: 95, daysLate: 9, lastReminderDate: 'Nov 01, 2025', busRouteId: 'route-a', busStop: 'French Embassy Road', busFeeStatus: 'Unpaid', guardianName: 'Khadija Warsame', guardianPhone: '+251 92 345 6789', avatarUrl: DESIGN_ASSETS.studentAvatars[2] },
  { id: 'stu-12', studentCode: 'MDR-2024-389', name: 'Mekdes Tsegaye', grade: 'Grade 3', section: 'B', feeStatus: 'Paid', amountOwed: 0, daysLate: 0, lastReminderDate: '—', busRouteId: 'route-a', busStop: 'Sidist Kilo Plaza', busFeeStatus: 'Paid', guardianName: 'Tsegaye Desta', guardianPhone: '+251 91 876 5432', avatarUrl: DESIGN_ASSETS.studentAvatars[5] },
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  { id: 'pay-01', receiptNumber: 'REC-2025-0841', studentId: 'stu-07', studentName: 'Abdirahman Hassan', grade: 'Grade 6A', feeType: 'Tuition', amount: 150, method: 'Bank Transfer', dateLabel: 'Mar 14, 2025', status: 'Paid' },
  { id: 'pay-02', receiptNumber: 'REC-2025-0840', studentId: 'stu-12', studentName: 'Mekdes Tsegaye', grade: 'Grade 3B', feeType: 'School Bus', amount: 45, method: 'Card', dateLabel: 'Mar 14, 2025', status: 'Paid' },
  { id: 'pay-03', receiptNumber: 'REC-2025-0839', studentId: 'stu-11', studentName: 'Fartun Warsame', grade: 'Grade 3B', feeType: 'Tuition', amount: 90, method: 'Cash', dateLabel: 'Mar 13, 2025', status: 'Partial' },
  { id: 'pay-04', receiptNumber: 'REC-2025-0838', studentId: 'stu-03', studentName: 'Hodan Ali', grade: 'Grade 8B', feeType: 'Uniform & Books', amount: 65, method: 'Cash', dateLabel: 'Mar 01, 2025', status: 'Overdue' },
  { id: 'pay-05', receiptNumber: 'REC-2025-0837', studentId: 'stu-01', studentName: 'Amina Yusuf', grade: 'Grade 6A', feeType: 'Tuition', amount: 150, method: 'Bank Transfer', dateLabel: 'Mar 12, 2025', status: 'Paid' },
  { id: 'pay-06', receiptNumber: 'REC-2025-0836', studentId: 'stu-10', studentName: 'Dawit Tadesse', grade: 'Grade 2A', feeType: 'School Bus', amount: 45, method: 'Card', dateLabel: 'Mar 11, 2025', status: 'Paid' },
  { id: 'pay-07', receiptNumber: 'REC-2025-0835', studentId: 'stu-02', studentName: 'Bereket Hailu', grade: 'Grade 4A', feeType: 'Tuition', amount: 75, method: 'Cash', dateLabel: 'Mar 10, 2025', status: 'Partial' },
];

export const INITIAL_CLASSES: SchoolClassRecord[] = [
  { id: 'cls-1a', grade: 'Grade 1', section: 'Section A', subject: 'Quran & Arabic Studies', teacherName: 'Ustadha Amina', room: 'Room 102', studentCount: 50, presentCount: 47, lateCount: 2, absentCount: 1, deadline: 'Completed', attendanceTaken: true },
  { id: 'cls-2a', grade: 'Grade 2', section: 'Section A', subject: 'Foundational Tajweed', teacherName: 'Ustadh Bilal', room: 'Room 105', studentCount: 50, presentCount: 45, lateCount: 3, absentCount: 2, deadline: 'Completed', attendanceTaken: true },
  { id: 'cls-3b', grade: 'Grade 3', section: 'Section B', subject: 'Islamic Jurisprudence', teacherName: 'Ustadha Fatima', room: 'Room 204', studentCount: 46, presentCount: 34, lateCount: 2, absentCount: 2, deadline: 'Due by 9:30 AM', attendanceTaken: false },
  { id: 'cls-4a', grade: 'Grade 4', section: 'Section A', subject: 'Arabic Grammar & Syntax', teacherName: 'Ustadh Tariq', room: 'Room 208', studentCount: 55, presentCount: 49, lateCount: 3, absentCount: 3, deadline: 'Completed', attendanceTaken: true },
  { id: 'cls-5a', grade: 'Grade 5', section: 'Section A', subject: 'Arabic Literature', teacherName: 'Ustadha Zainab', room: 'Room 301', studentCount: 55, presentCount: 51, lateCount: 2, absentCount: 2, deadline: 'Completed', attendanceTaken: true },
  { id: 'cls-6a', grade: 'Grade 6', section: 'Section A', subject: 'Tafsir & Memorization', teacherName: 'Ustadh Yusuf', room: 'Room 303', studentCount: 52, presentCount: 48, lateCount: 2, absentCount: 2, deadline: 'Completed', attendanceTaken: true },
  { id: 'cls-7c', grade: 'Grade 7', section: 'Section C', subject: 'Hadith & Seerah', teacherName: 'Ustadh Ibrahim', room: 'Room 305', studentCount: 44, presentCount: 0, lateCount: 0, absentCount: 0, deadline: 'Due by 10:15 AM', attendanceTaken: false },
  { id: 'cls-8a', grade: 'Grade 8', section: 'Section A', subject: 'Advanced Fiqh & Ethics', teacherName: 'Ustadha Maryam', room: 'Room 401', studentCount: 55, presentCount: 51, lateCount: 2, absentCount: 2, deadline: 'Completed', attendanceTaken: true },
];

export const INITIAL_ATTENDANCE_SESSIONS: AttendanceSessionRecord[] = [
  {
    id: 'att-2025-11-14',
    classId: 'cls-3b',
    classLabel: 'Grade 3 • Section B',
    dateKey: '2025-11-14',
    presentCount: 44,
    lateCount: 1,
    absentCount: 1,
    totalCount: 46,
    records: { 'stu-07': 'present', 'stu-12': 'present', 'stu-11': 'late', 'stu-10': 'present', 'stu-01': 'absent', 'stu-02': 'unmarked' },
    notableItems: [
      'Dawit Bekele — Absent (Guardian Notified) | SMS & Email sent at 08:22 AM',
      'Yasmin Farah — Late (10 mins) | Checked in at 08:25 AM',
    ],
  },
  {
    id: 'att-2025-11-11',
    classId: 'cls-3b',
    classLabel: 'Grade 3 • Section B',
    dateKey: '2025-11-11',
    presentCount: 35,
    lateCount: 3,
    absentCount: 8,
    totalCount: 46,
    records: {},
    notableItems: [
      '8 Students Absent — Seasonal Flu Notice | Guardians notified via Portal',
      '3 Students Late — Bus Route 4 Delay | Arrived at 08:30 AM',
    ],
  },
  {
    id: 'att-2025-11-05',
    classId: 'cls-3b',
    classLabel: 'Grade 3 • Section B',
    dateKey: '2025-11-05',
    presentCount: 40,
    lateCount: 2,
    absentCount: 4,
    totalCount: 46,
    records: {},
    notableItems: [
      '4 Students Absent — Excused | Medical notes on file',
      '2 Students Late (5 mins) | Checked in at 08:20 AM',
    ],
  },
];
