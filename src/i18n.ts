import { BusFeeStatus, FeeStatus, FeeType, LanguageCode, PaymentMethod } from './types';

export interface TranslationBundle {
  brandName: string;
  adminSubtitle: string;
  teacherSubtitle: string;
  loginWelcome: string;
  loginSubtitle: string;
  loginPortalBadge: string;
  loginTagline: string;
  loginDescription: string;
  loginEnrollmentLabel: string;
  loginEnrollmentVal: string;
  loginScopeLabel: string;
  loginScopeVal: string;
  loginFleetLabel: string;
  loginFleetVal: string;
  orDivider: string;
  connecting: string;
  passwordResetTitle: string;
  passwordResetDesc: string;
  roleAdmin: string;
  roleTeacher: string;
  emailOrPhone: string;
  password: string;
  forgotPassword: string;
  rememberMe: string;
  signIn: string;
  signInGoogle: string;
  securityNote: string;
  navDashboard: string;
  navStudents: string;
  navFees: string;
  navOverdue: string;
  navBus: string;
  navAttendance: string;
  navReports: string;
  navSettings: string;
  navMyClasses: string;
  navTakeAttendance: string;
  navHistory: string;
  searchPlaceholder: string;
  adminViewBtn: string;
  teacherViewBtn: string;
  principalRoleTitle: string;
  teacherRoleTitle: string;
  cloudSyncedTag: string;
  alertsTitle: string;
  allRollCallsComplete: string;
  rollCallLabel: string;
  daysLateSuffix: string;
  recordPayment: string;
  addStudent: string;
  monthlyCollection: string;
  collected: string;
  remaining: string;
  overdueCount: string;
  todaysAttendance: string;
  overduePreview: string;
  present: string;
  late: string;
  absent: string;
  call: string;
  whatsapp: string;
  remind: string;
  deleteLabel: string;
  confirmDelete: string;
  cancel: string;
  close: string;
  done: string;
  editProfile: string;
  saveChanges: string;
  saving: string;
  logOut: string;
  preferences: string;
  languageSelector: string;
  themeMode: string;
  light: string;
  dark: string;
  liteMode: string;
  liteModeDesc: string;
  saveAttendance: string;
  markRemainingPresent: string;
  exportReport: string;
  startNextRollCall: string;
  // Dashboard
  dashboardGreeting: string;
  dashboardSummary: string;
  ofTarget: string;
  targetCyclePrefix: string;
  targetCycleSuffix: string;
  openFeeLedger: string;
  recentReceiptsSuffix: string;
  expectedMonthEnd: string;
  studentsWord: string;
  totalOwedSuffix: string;
  markedAcross: string;
  gradesWord: string;
  viewAll: string;
  pupilsWord: string;
  rollCallsCompletedSuffix: string;
  ofWord: string;
  monthlyTrends: string;
  priorityFollowupsDesc: string;
  manageOverdue: string;
  guardianPrefix: string;
  // Students page
  studentsDirectory: string;
  enrolledStudentsSummary: string;
  studentsSearchPlaceholder: string;
  allFilter: string;
  gradeWord: string;
  colStudent: string;
  colStudentId: string;
  colGrade: string;
  colFeeStatus: string;
  colBus: string;
  colGuardianPhone: string;
  colAction: string;
  activeLabel: string;
  viewProfile: string;
  noStudentsMatch: string;
  showingStudentsCount: string;
  prev: string;
  next: string;
  // Fees page
  monthlyCollectionTotal: string;
  statusAll: string;
  statusPaid: string;
  statusPartial: string;
  statusOverdue: string;
  statusUnpaid: string;
  statusNone: string;
  allTypes: string;
  feeTuition: string;
  feeSchoolBus: string;
  feeUniformBooks: string;
  methodBankTransfer: string;
  methodCard: string;
  methodCash: string;
  methodMobileMoney: string;
  searchReceiptPlaceholder: string;
  colReceiptNo: string;
  colStudentGrade: string;
  colFeeType: string;
  colAmount: string;
  colMethod: string;
  colDate: string;
  colStatus: string;
  colReceipt: string;
  viewBtn: string;
  noTransactionsMatch: string;
  // Overdue page
  outstandingArrears: string;
  overdueSummarySubtitle: string;
  exportCsv: string;
  colGuardian: string;
  colDaysLate: string;
  colAmountOwed: string;
  colLastReminder: string;
  colFollowupActions: string;
  daysWord: string;
  payBtn: string;
  allAccountsSettled: string;
  // Bus page
  busTitle: string;
  activeRoutesLabel: string;
  assignedRidersLabel: string;
  unpaidBusFeesLabel: string;
  addStudentToRoute: string;
  driverPrefix: string;
  ridersWord: string;
  paidLower: string;
  dueLower: string;
  assignedRidersTitle: string;
  activeStudentsCount: string;
  colStopLocation: string;
  colGuardianContact: string;
  colBusFeeStatus: string;
  collectFee: string;
  manageBtn: string;
  noRidersAssigned: string;
  // Attendance Admin
  dailyAttendanceOverview: string;
  presentLabel: string;
  acrossGradesSuffix: string;
  exportAttendance: string;
  allClasses: string;
  completedStatus: string;
  pendingStatus: string;
  filterGradeTeacherPlaceholder: string;
  viewDetails: string;
  classRollCallSummary: string;
  sampleEnrolledStudents: string;
  // Reports
  reportsTitle: string;
  reportsSubtitle: string;
  exportPdf: string;
  exportExcel: string;
  monthlyFeeCollection: string;
  monthlyFeeChartSub: string;
  weeklyAttendanceTrend: string;
  weeklyAttendanceSub: string;
  tuitionArrearsTitle: string;
  tuitionArrearsDesc: string;
  busRevenueTitle: string;
  busRevenueDesc: string;
  gradeAttendanceTitle: string;
  gradeAttendanceDesc: string;
  downloadCsvLabel: string;
  // Settings
  adminSettingsTitle: string;
  adminSettingsSubtitle: string;
  teacherSettingsTitle: string;
  teacherSettingsSubtitle: string;
  cloudPersistence: string;
  firestoreSynced: string;
  localDevice: string;
  signedInGoogleAs: string;
  connectGoogleSync: string;
  fullNameLabel: string;
  institutionalEmailLabel: string;
  facultyEmailLabel: string;
  phoneNumberLabel: string;
  // Teacher pages
  facultyWorkspaceBadge: string;
  assignedClassesWord: string;
  teacherGreeting: string;
  pendingRollCallsDesc: string;
  allRollCallsDoneDesc: string;
  enrolledStudentsWord: string;
  attendanceTakenBadge: string;
  pendingTodayBadge: string;
  todaysAttendanceRate: string;
  markedWord: string;
  viewRoster: string;
  updateAttendance: string;
  takeAttendanceAction: string;
  classRosterTitle: string;
  rollCallProgress: string;
  attendanceHistoryTitle: string;
  attendanceHistorySub: string;
  selectedDayDetail: string;
  editRecord: string;
  notableAbsencesLates: string;
  noRollCallDateTitle: string;
  noRollCallDateSub: string;
  punctualAttendanceMsg: string;
  // Modals
  enrollNewStudentTitle: string;
  enrollNewStudentSub: string;
  studentFullNameLabel: string;
  sectionLabel: string;
  guardianNameLabel: string;
  guardianPhoneLabel: string;
  schoolBusRouteLabel: string;
  noBusRequired: string;
  initialBalanceOwedLabel: string;
  pickupStopLabel: string;
  enrollStudentBtn: string;
  enrollingBtn: string;
  recordFeePaymentTitle: string;
  recordFeePaymentSub: string;
  studentLabel: string;
  owesPrefix: string;
  currentOutstandingBalance: string;
  feeTypeLabel: string;
  amountLabel: string;
  paymentMethodLabel: string;
  recordAndIssueReceipt: string;
  recordingBtn: string;
  feeStandingLabel: string;
  accountClear: string;
  owedSuffix: string;
  schoolBusLabel: string;
  notEnrolledBus: string;
  primaryGuardianLabel: string;
  manageBusBtn: string;
  officialFeeReceipt: string;
  institutionLabel: string;
  gradeSectionLabel: string;
  feeCategoryLabel: string;
  dateIssuedLabel: string;
  totalPaidLabel: string;
  printReceipt: string;
  manageBusTitle: string;
  manageBusSub: string;
  assignedRouteLabel: string;
  removeFromBus: string;
  stopLocationLabel: string;
  busFeeStatusLabel: string;
  saveAssignment: string;
  weekdayShort: string[];
  // Toasts
  toastStudentEnrolledTitle: string;
  toastStudentDeletedTitle: string;
  toastProfileUpdatedTitle: string;
  toastReminderSentTitle: string;
  toastPaymentRecordedTitle: string;
  toastPaymentDeletedTitle: string;
  toastBusUpdatedTitle: string;
  toastAttendanceSavedTitle: string;
  toastSettingsSavedTitle: string;
  toastExportCompleteTitle: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    brandName: 'Madrasa',
    adminSubtitle: 'Academic Administration',
    teacherSubtitle: 'Teacher Portal',
    loginWelcome: 'Welcome Back',
    loginSubtitle: 'Sign in to access your institutional workspace',
    loginPortalBadge: 'Institutional Portal',
    loginTagline: 'እንኳን ደህና መጡ — Ku soo dhawoow Madrasa',
    loginDescription:
      'Calm command, institutional prestige, and effortless clarity for academic directors, administrators, and faculty.',
    loginEnrollmentLabel: 'Enrollment',
    loginEnrollmentVal: '407 Students',
    loginScopeLabel: 'Academic Scope',
    loginScopeVal: 'Grades 1 – 8',
    loginFleetLabel: 'Transport Fleet',
    loginFleetVal: '4 Bus Routes',
    orDivider: 'or',
    connecting: 'Connecting...',
    passwordResetTitle: 'Password Reset',
    passwordResetDesc: 'Contact the Madrasa Academy IT office or use Google Sign-In below.',
    roleAdmin: 'Admin / Accountant',
    roleTeacher: 'Teacher',
    emailOrPhone: 'Email or Phone Number',
    password: 'Password',
    forgotPassword: 'Forgot password?',
    rememberMe: 'Remember me',
    signIn: 'Sign In',
    signInGoogle: 'Continue with Google (Cloud Sync)',
    securityNote: 'Protected by Madrasa Institutional Security',
    navDashboard: 'Dashboard',
    navStudents: 'Students',
    navFees: 'Fees & Payments',
    navOverdue: 'Overdue',
    navBus: 'Bus',
    navAttendance: 'Attendance',
    navReports: 'Reports',
    navSettings: 'Settings',
    navMyClasses: 'My Classes',
    navTakeAttendance: 'Take Attendance',
    navHistory: 'History',
    searchPlaceholder: 'Search students, receipts...',
    adminViewBtn: 'Admin View',
    teacherViewBtn: 'Teacher View',
    principalRoleTitle: 'Principal & Bursar',
    teacherRoleTitle: 'Senior Teacher • Grades 1–7',
    cloudSyncedTag: 'Cloud Synced',
    alertsTitle: 'Institutional Alerts',
    allRollCallsComplete: 'All assigned roll calls are complete.',
    rollCallLabel: 'Roll call',
    daysLateSuffix: 'days late',
    recordPayment: 'Record Payment',
    addStudent: 'Add Student',
    monthlyCollection: 'Monthly Collection',
    collected: 'Collected',
    remaining: 'Remaining',
    overdueCount: 'Overdue Count',
    todaysAttendance: "Today's Attendance",
    overduePreview: 'Overdue Preview',
    present: 'Present',
    late: 'Late',
    absent: 'Absent',
    call: 'Call',
    whatsapp: 'WhatsApp',
    remind: 'Remind',
    deleteLabel: 'Delete',
    confirmDelete: 'Confirm Delete',
    cancel: 'Cancel',
    close: 'Close',
    done: 'Done',
    editProfile: 'Edit Profile',
    saveChanges: 'Save Changes',
    saving: 'Saving...',
    logOut: 'Log Out',
    preferences: 'Preferences',
    languageSelector: 'Language Selector',
    themeMode: 'Theme Mode',
    light: 'Light',
    dark: 'Dark',
    liteMode: 'Lite Mode',
    liteModeDesc: 'Reduce glassmorphism & heavy animations for faster performance on older devices',
    saveAttendance: 'Save Attendance',
    markRemainingPresent: 'Mark Remaining Present',
    exportReport: 'Export Report',
    startNextRollCall: 'Start Next Roll Call',
    dashboardGreeting: 'Good morning',
    dashboardSummary:
      'Daily tuition collection, attendance roll calls, and overdue follow-ups are up to date across all 8 grade sections.',
    ofTarget: 'of target',
    targetCyclePrefix: 'Target:',
    targetCycleSuffix: 'this term cycle',
    openFeeLedger: 'Open Fee Ledger',
    recentReceiptsSuffix: 'recent receipts',
    expectedMonthEnd: 'Expected before month end',
    studentsWord: 'Students',
    totalOwedSuffix: 'total owed',
    markedAcross: 'marked across',
    gradesWord: 'grades',
    viewAll: 'View All →',
    pupilsWord: 'pupils',
    rollCallsCompletedSuffix: 'roll calls completed',
    ofWord: 'of',
    monthlyTrends: 'Monthly Trends →',
    priorityFollowupsDesc: 'Priority guardian follow-ups ordered by outstanding balance',
    manageOverdue: 'Manage Overdue →',
    guardianPrefix: 'Guardian',
    studentsDirectory: 'Students Directory',
    enrolledStudentsSummary: 'enrolled students · Grades 1 through 8',
    studentsSearchPlaceholder: 'Search student name, ID, or guardian phone...',
    allFilter: 'All',
    gradeWord: 'Grade',
    colStudent: 'Student',
    colStudentId: 'Student ID',
    colGrade: 'Grade',
    colFeeStatus: 'Fee Status',
    colBus: 'Bus',
    colGuardianPhone: 'Guardian Phone',
    colAction: 'Action',
    activeLabel: 'Active',
    viewProfile: 'View Profile',
    noStudentsMatch: 'No students match the selected filter.',
    showingStudentsCount: 'Showing',
    prev: 'Prev',
    next: 'Next',
    monthlyCollectionTotal: 'Monthly Collection Total',
    statusAll: 'All',
    statusPaid: 'Paid',
    statusPartial: 'Partial',
    statusOverdue: 'Overdue',
    statusUnpaid: 'Unpaid',
    statusNone: 'None',
    allTypes: 'All Types',
    feeTuition: 'Tuition',
    feeSchoolBus: 'School Bus',
    feeUniformBooks: 'Uniform & Books',
    methodBankTransfer: 'Bank Transfer',
    methodCard: 'Card',
    methodCash: 'Cash',
    methodMobileMoney: 'Mobile Money',
    searchReceiptPlaceholder: 'Search receipt or student...',
    colReceiptNo: 'Receipt #',
    colStudentGrade: 'Student & Grade',
    colFeeType: 'Fee Type',
    colAmount: 'Amount',
    colMethod: 'Method',
    colDate: 'Date',
    colStatus: 'Status',
    colReceipt: 'Receipt',
    viewBtn: 'View',
    noTransactionsMatch: 'No fee transactions match your filters.',
    outstandingArrears: 'Outstanding Arrears',
    overdueSummarySubtitle: 'students with pending balances · Sorted by highest balance',
    exportCsv: 'Export CSV',
    colGuardian: 'Guardian',
    colDaysLate: 'Days Late',
    colAmountOwed: 'Amount Owed',
    colLastReminder: 'Last Reminder',
    colFollowupActions: 'Follow-Up Actions',
    daysWord: 'days',
    payBtn: 'Pay',
    allAccountsSettled: 'All student accounts are settled.',
    busTitle: 'School Bus & Routes',
    activeRoutesLabel: 'Active Routes',
    assignedRidersLabel: 'assigned riders',
    unpaidBusFeesLabel: 'unpaid bus fees',
    addStudentToRoute: 'Add Student to Route',
    driverPrefix: 'Driver',
    ridersWord: 'riders',
    paidLower: 'paid',
    dueLower: 'due',
    assignedRidersTitle: 'Assigned Riders',
    activeStudentsCount: 'Active Students',
    colStopLocation: 'Stop Location',
    colGuardianContact: 'Guardian Contact',
    colBusFeeStatus: 'Bus Fee Status',
    collectFee: 'Collect Fee',
    manageBtn: 'Manage',
    noRidersAssigned: 'No riders assigned to this route yet.',
    dailyAttendanceOverview: 'Daily Attendance Overview',
    presentLabel: 'Present',
    acrossGradesSuffix: 'grades',
    exportAttendance: 'Export Attendance',
    allClasses: 'All Classes',
    completedStatus: 'Completed',
    pendingStatus: 'Pending',
    filterGradeTeacherPlaceholder: 'Filter grade or teacher...',
    viewDetails: 'View Details →',
    classRollCallSummary: 'Class Roll Call Summary',
    sampleEnrolledStudents: 'Enrolled Students',
    reportsTitle: 'Institutional Reports & Analytics',
    reportsSubtitle: '6-month tuition revenue trends, weekly attendance rates, and exportable statements',
    exportPdf: 'Export PDF',
    exportExcel: 'Export Excel',
    monthlyFeeCollection: 'Monthly Fee Collection',
    monthlyFeeChartSub: 'Sep – Feb vs $42k monthly baseline target',
    weeklyAttendanceTrend: 'Weekly Attendance Trend',
    weeklyAttendanceSub: '12-week institutional attendance rate (%)',
    tuitionArrearsTitle: 'Tuition Arrears Summary',
    tuitionArrearsDesc: 'Detailed breakdown of partial and overdue student accounts with guardian contacts.',
    busRevenueTitle: 'Bus Route Revenue',
    busRevenueDesc: 'Rider utilization, paid vs unpaid transport fees, and capacity metrics per route.',
    gradeAttendanceTitle: 'Grade-by-Grade Attendance',
    gradeAttendanceDesc: 'Present, late, and absent counts across Grades 1 through 8 with assigned faculty.',
    downloadCsvLabel: 'Download CSV',
    adminSettingsTitle: 'System & Profile Settings',
    adminSettingsSubtitle: 'Configure localization, display theme, device performance, and administrative contact info',
    teacherSettingsTitle: 'Teacher Portal Settings',
    teacherSettingsSubtitle: 'Personalize your classroom language, visual theme, Lite Mode, and faculty contact details',
    cloudPersistence: 'Cloud Persistence',
    firestoreSynced: 'Firestore Synced',
    localDevice: 'Local Device',
    signedInGoogleAs: 'Signed in with Google as',
    connectGoogleSync: 'Connect Google Cloud Sync',
    fullNameLabel: 'Full Name',
    institutionalEmailLabel: 'Institutional Email',
    facultyEmailLabel: 'Faculty Email',
    phoneNumberLabel: 'Phone Number',
    facultyWorkspaceBadge: 'Faculty Workspace',
    assignedClassesWord: 'Assigned Classes',
    teacherGreeting: 'Good morning',
    pendingRollCallsDesc: 'pending attendance roll calls scheduled for today.',
    allRollCallsDoneDesc: 'All of your assigned classes have completed today’s roll call.',
    enrolledStudentsWord: 'Enrolled Students',
    attendanceTakenBadge: 'Attendance Taken',
    pendingTodayBadge: 'Pending Today',
    todaysAttendanceRate: 'Today’s Attendance Rate',
    markedWord: 'Marked',
    viewRoster: 'View Roster',
    updateAttendance: 'Update Attendance',
    takeAttendanceAction: 'Take Attendance',
    classRosterTitle: 'Class Roster',
    rollCallProgress: 'Roll Call Progress',
    attendanceHistoryTitle: 'Attendance History',
    attendanceHistorySub: 'Inspect monthly roll call trends and edit past class records',
    selectedDayDetail: 'Selected Day Detail',
    editRecord: 'Edit Record',
    notableAbsencesLates: 'Notable Absences & Lates',
    noRollCallDateTitle: 'No roll call recorded for this date',
    noRollCallDateSub: 'Click Edit Record to log or update attendance for',
    punctualAttendanceMsg: '100% punctual attendance recorded for this day.',
    enrollNewStudentTitle: 'Enroll New Student',
    enrollNewStudentSub: 'Create an institutional student profile and guardian contact record',
    studentFullNameLabel: 'Student Full Name',
    sectionLabel: 'Section',
    guardianNameLabel: 'Guardian Name',
    guardianPhoneLabel: 'Guardian Phone',
    schoolBusRouteLabel: 'School Bus Route',
    noBusRequired: 'No Bus Required',
    initialBalanceOwedLabel: 'Initial Balance Owed ($)',
    pickupStopLabel: 'Pickup / Drop-off Stop',
    enrollStudentBtn: 'Enroll Student',
    enrollingBtn: 'Enrolling...',
    recordFeePaymentTitle: 'Record Fee Payment',
    recordFeePaymentSub: 'Generates a numbered receipt and updates student balance',
    studentLabel: 'Student',
    owesPrefix: 'Owes',
    currentOutstandingBalance: 'Current Outstanding Balance',
    feeTypeLabel: 'Fee Type',
    amountLabel: 'Amount ($)',
    paymentMethodLabel: 'Payment Method',
    recordAndIssueReceipt: 'Record & Issue Receipt',
    recordingBtn: 'Recording...',
    feeStandingLabel: 'Fee Standing',
    accountClear: 'Account Clear',
    owedSuffix: 'Owed',
    schoolBusLabel: 'School Bus',
    notEnrolledBus: 'Not Enrolled',
    primaryGuardianLabel: 'Primary Guardian',
    manageBusBtn: 'Manage Bus',
    officialFeeReceipt: 'Official Fee Receipt',
    institutionLabel: 'Institution',
    gradeSectionLabel: 'Grade / Section',
    feeCategoryLabel: 'Fee Category',
    dateIssuedLabel: 'Date Issued',
    totalPaidLabel: 'Total Paid',
    printReceipt: 'Print Receipt',
    manageBusTitle: 'Manage Bus Assignment',
    manageBusSub: 'Assign route, pickup stop, and transport fee status',
    assignedRouteLabel: 'Assigned Route',
    removeFromBus: 'Remove from Bus Service',
    stopLocationLabel: 'Stop Location',
    busFeeStatusLabel: 'Bus Fee Status',
    saveAssignment: 'Save Assignment',
    weekdayShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    toastStudentEnrolledTitle: 'Student Enrolled',
    toastStudentDeletedTitle: 'Student Removed',
    toastProfileUpdatedTitle: 'Profile Updated',
    toastReminderSentTitle: 'Payment Reminder Sent',
    toastPaymentRecordedTitle: 'Payment Recorded',
    toastPaymentDeletedTitle: 'Receipt Removed',
    toastBusUpdatedTitle: 'Bus Assignment Updated',
    toastAttendanceSavedTitle: 'Attendance Saved',
    toastSettingsSavedTitle: 'Settings Saved',
    toastExportCompleteTitle: 'Export Complete',
  },
  so: {
    brandName: 'Madrasa',
    adminSubtitle: 'Maamulka Waxbarashada',
    teacherSubtitle: 'Xafiiska Macallinka',
    loginWelcome: 'Ku soo dhawoow',
    loginSubtitle: 'Gal si aad u hesho goobtaada shaqada ee machadka',
    loginPortalBadge: 'Albaabka Machadka',
    loginTagline: 'እንኳን ደህና መጡ — Ku soo dhawoow Madrasa',
    loginDescription:
      'Maamul deggan, sharaf hay’adeed, iyo caddeyn fudud oo loogu talagalay agaasimayaasha, xisaabiyayaasha, iyo macallimiinta.',
    loginEnrollmentLabel: 'Diiwaangelinta',
    loginEnrollmentVal: '407 Arday',
    loginScopeLabel: 'Heerka Waxbarasho',
    loginScopeVal: 'Fasallada 1 – 8',
    loginFleetLabel: 'Gaadiidka Baska',
    loginFleetVal: '4 Waddo Bas',
    orDivider: 'ama',
    connecting: 'Ku xirmaya...',
    passwordResetTitle: 'Beddelka Furaha',
    passwordResetDesc: 'La xiriir xafiiska IT ee Madrasa ama isticmaal Google Sign-In hoos.',
    roleAdmin: 'Maamule / Xisaabiye',
    roleTeacher: 'Macallin',
    emailOrPhone: 'Iimaylka ama Lambarka Telefoonka',
    password: 'Furaha Sirta ah',
    forgotPassword: 'Ma ilowday furaha?',
    rememberMe: 'I xasuusnow',
    signIn: 'Gal',
    signInGoogle: 'Ku sii wad Google (Keydinta Daruurta)',
    securityNote: 'Waxaa ilaaliya Amniga Hay’adda Madrasa',
    navDashboard: 'Guddi-maamul',
    navStudents: 'Ardayda',
    navFees: 'Khidmadda & Lacagaha',
    navOverdue: 'Baaqiga',
    navBus: 'Baska',
    navAttendance: 'Xaadirinta',
    navReports: 'Warbixinnada',
    navSettings: 'Dejinta',
    navMyClasses: 'Fasaladayda',
    navTakeAttendance: 'Qaad Xaadirinta',
    navHistory: 'Taariikhda',
    searchPlaceholder: 'Raadi arday, rasiid...',
    adminViewBtn: 'Aragtida Maamulka',
    teacherViewBtn: 'Aragtida Macallinka',
    principalRoleTitle: 'Maamulaha & Xisaabiyaha',
    teacherRoleTitle: 'Macallin Sare • Fasallada 1–7',
    cloudSyncedTag: 'Daruurta ku xiran',
    alertsTitle: 'Ogeysiisyada Machadka',
    allRollCallsComplete: 'Dhammaan xaadirintii loo xilsaaray waa la dhammaystiray.',
    rollCallLabel: 'Xaadirinta',
    daysLateSuffix: 'maalmood dib u dhac',
    recordPayment: 'Diiwaangeli Lacag',
    addStudent: 'Ku dar Arday',
    monthlyCollection: 'Ururinta Bisha',
    collected: 'La Ururiyay',
    remaining: 'Hadhay',
    overdueCount: 'Tirada Baaqiga',
    todaysAttendance: 'Xaadirinta Maanta',
    overduePreview: 'Horudhaca Baaqiga',
    present: 'Jooga',
    late: 'Soo daahay',
    absent: 'Maqan',
    call: 'Wac',
    whatsapp: 'WhatsApp',
    remind: 'Xusuusi',
    deleteLabel: 'Tirtir',
    confirmDelete: 'Xaqiiji Tirtirka',
    cancel: 'Jooji',
    close: 'Xir',
    done: 'Dhammaaday',
    editProfile: 'Wax ka beddel',
    saveChanges: 'Keydi Isbeddelka',
    saving: 'Keydinaya...',
    logOut: 'Ka Bax',
    preferences: 'Doorbidyada',
    languageSelector: 'Doorashada Luuqadda',
    themeMode: 'Habka Muuqaalka',
    light: 'Iftiin',
    dark: 'Madow',
    liteMode: 'Habka Fudud',
    liteModeDesc: 'Yaree saamaynta muraayadda si aaladaha duugga ah u dheereeyaan',
    saveAttendance: 'Keydi Xaadirinta',
    markRemainingPresent: 'Inta Hadhay Jooga ka dhig',
    exportReport: 'Dhoofi Warbixinta',
    startNextRollCall: 'Bilow Xaadirinta Xigta',
    dashboardGreeting: 'Subax wanaagsan',
    dashboardSummary:
      'Ururinta khidmadda maalinlaha ah, xaadirinta fasallada, iyo dabagalka baaqiga way cusboonaysan yihiin dhammaan 8-da fasal.',
    ofTarget: 'bartilmaameedka',
    targetCyclePrefix: 'Bartilmaameedka:',
    targetCycleSuffix: 'wareeggan waxbarasho',
    openFeeLedger: 'Fur Diiwaanka Lacagta',
    recentReceiptsSuffix: 'rasiidyo dhow',
    expectedMonthEnd: 'La filayo dhammaadka bisha ka hor',
    studentsWord: 'Arday',
    totalOwedSuffix: 'wadarta baaqiga',
    markedAcross: 'la diiwaangeliyay',
    gradesWord: 'fasal',
    viewAll: 'Eeg Dhammaan →',
    pupilsWord: 'arday',
    rollCallsCompletedSuffix: 'xaadirin la dhammeeyay',
    ofWord: 'ka mid ah',
    monthlyTrends: 'Isbeddellada Bisha →',
    priorityFollowupsDesc: 'Dabagalka mudnaanta leh ee waalidiinta iyadoo loo eegayo baaqiga',
    manageOverdue: 'Maamul Baaqiga →',
    guardianPrefix: 'Waalid',
    studentsDirectory: 'Diiwaanka Ardayda',
    enrolledStudentsSummary: 'arday diiwaangashan · Fasallada 1 ilaa 8',
    studentsSearchPlaceholder: 'Raadi magaca ardayga, lambarka, ama telefoonka waalidka...',
    allFilter: 'Dhammaan',
    gradeWord: 'Fasal',
    colStudent: 'Ardayga',
    colStudentId: 'Aqoonsiga Ardayga',
    colGrade: 'Fasalka',
    colFeeStatus: 'Xaaladda Khidmadda',
    colBus: 'Baska',
    colGuardianPhone: 'Telefoonka Waalidka',
    colAction: 'Tallaabo',
    activeLabel: 'Firfircoon',
    viewProfile: 'Eeg Xogta',
    noStudentsMatch: 'Ma jiraan arday waafaqsan shaandhada la doortay.',
    showingStudentsCount: 'Muujinaya',
    prev: 'Hore',
    next: 'Xiga',
    monthlyCollectionTotal: 'Wadarta Ururinta Bisha',
    statusAll: 'Dhammaan',
    statusPaid: 'La Bixiyay',
    statusPartial: 'Qayb',
    statusOverdue: 'Baaqi',
    statusUnpaid: 'Aan la bixin',
    statusNone: 'Ma jiro',
    allTypes: 'Dhammaan Noocyada',
    feeTuition: 'Waxbarashada',
    feeSchoolBus: 'Baska Dugsiga',
    feeUniformBooks: 'Labiska & Buugaagta',
    methodBankTransfer: 'Xawaalad Bangi',
    methodCard: 'Kaarka',
    methodCash: 'Kaash',
    methodMobileMoney: 'Lacagta Mobilka',
    searchReceiptPlaceholder: 'Raadi rasiid ama arday...',
    colReceiptNo: 'Rasiid #',
    colStudentGrade: 'Ardayga & Fasalka',
    colFeeType: 'Nooca Khidmadda',
    colAmount: 'Cadadka',
    colMethod: 'Habka',
    colDate: 'Taariikhda',
    colStatus: 'Xaaladda',
    colReceipt: 'Rasiidka',
    viewBtn: 'Eeg',
    noTransactionsMatch: 'Ma jiraan lacag bixinno waafaqsan shaandhadaada.',
    outstandingArrears: 'Baaqiga Taagan',
    overdueSummarySubtitle: 'arday leh hadhaaga lacagta · U kala horreeya sida ugu badan',
    exportCsv: 'Dhoofi CSV',
    colGuardian: 'Waalidka',
    colDaysLate: 'Maalmaha Dib u Dhaca',
    colAmountOwed: 'Lacagta Lagu Leeyahay',
    colLastReminder: 'Xusuusintii Ugu Dambeysay',
    colFollowupActions: 'Tallaabooyinka Dabagalka',
    daysWord: 'maalmood',
    payBtn: 'Bixi',
    allAccountsSettled: 'Dhammaan akoonnada ardayda waa la xalliyay.',
    busTitle: 'Baska Dugsiga & Waddooyinka',
    activeRoutesLabel: 'Waddooyin Firfircoon',
    assignedRidersLabel: 'ardayda raaca',
    unpaidBusFeesLabel: 'khidmad bas aan la bixin',
    addStudentToRoute: 'Ku dar Arday Waddo Bas',
    driverPrefix: 'Darawal',
    ridersWord: 'raacayaal',
    paidLower: 'bixiyay',
    dueLower: 'lagu leeyahay',
    assignedRidersTitle: 'Ardayda Ku Qoran',
    activeStudentsCount: 'Arday Firfircoon',
    colStopLocation: 'Goobta Joogsiga',
    colGuardianContact: 'Xiriirka Waalidka',
    colBusFeeStatus: 'Xaaladda Khidmadda Baska',
    collectFee: 'Qaado Khidmadda',
    manageBtn: 'Maamul',
    noRidersAssigned: 'Weli arday looma qorin waddadan.',
    dailyAttendanceOverview: 'Guudmarka Xaadirinta Maalinlaha',
    presentLabel: 'Jooga',
    acrossGradesSuffix: 'fasal',
    exportAttendance: 'Dhoofi Xaadirinta',
    allClasses: 'Dhammaan Fasallada',
    completedStatus: 'La Dhammeeyay',
    pendingStatus: 'Sugaya',
    filterGradeTeacherPlaceholder: 'Shaandhee fasal ama macallin...',
    viewDetails: 'Eeg Faahfaahinta →',
    classRollCallSummary: 'Soo Koobidda Xaadirinta Fasalka',
    sampleEnrolledStudents: 'Ardayda Diiwaangashan',
    reportsTitle: 'Warbixinnada & Falanqaynta Machadka',
    reportsSubtitle: 'Isbeddelka dakhliga 6-da bilood, heerka xaadirinta toddobaadlaha, iyo bayaannada la dhoofiyo',
    exportPdf: 'Dhoofi PDF',
    exportExcel: 'Dhoofi Excel',
    monthlyFeeCollection: 'Ururinta Khidmadda Bisha',
    monthlyFeeChartSub: 'Seb – Feb vs $42k bartilmaameedka bisha',
    weeklyAttendanceTrend: 'Isbeddelka Xaadirinta Toddobaadlaha',
    weeklyAttendanceSub: 'Heerka xaadirinta 12-ka toddobaad (%)',
    tuitionArrearsTitle: 'Soo Koobidda Baaqiga',
    tuitionArrearsDesc: 'Faahfaahinta ardayda baaqiga leh iyo lambarada waalidiinta.',
    busRevenueTitle: 'Dakhliga Waddooyinka Baska',
    busRevenueDesc: 'Isticmaalka baska, kuwa bixiyay vs aan bixin, iyo awoodda waddo kasta.',
    gradeAttendanceTitle: 'Xaadirinta Fasal-ka-Fasal',
    gradeAttendanceDesc: 'Tirada joogta, soo daahday, iyo maqan ee Fasallada 1 ilaa 8.',
    downloadCsvLabel: 'Soo Deji CSV',
    adminSettingsTitle: 'Dejinta Nidaamka & Xogta Gaarka',
    adminSettingsSubtitle: 'Habee luuqadda, muuqaalka, habka fudud, iyo xogta xiriirka maamulka',
    teacherSettingsTitle: 'Dejinta Xafiiska Macallinka',
    teacherSettingsSubtitle: 'Habee luuqadda fasalka, muuqaalka, habka fudud, iyo xogta macallinka',
    cloudPersistence: 'Keydinta Daruurta',
    firestoreSynced: 'Firestore ku xiran',
    localDevice: 'Qalabka Gudaha',
    signedInGoogleAs: 'Google waxaa loogu soo galay',
    connectGoogleSync: 'Ku xir Keydinta Daruurta Google',
    fullNameLabel: 'Magaca Buuxa',
    institutionalEmailLabel: 'Iimaylka Machadka',
    facultyEmailLabel: 'Iimaylka Macallinka',
    phoneNumberLabel: 'Lambarka Telefoonka',
    facultyWorkspaceBadge: 'Goobta Shaqada Macallinka',
    assignedClassesWord: 'Fasalada Loo Xilsaaray',
    teacherGreeting: 'Subax wanaagsan',
    pendingRollCallsDesc: 'xaadirin sugaysa maanta oo kuu qorshaysan.',
    allRollCallsDoneDesc: 'Dhammaan fasalladaada waa la dhammeeyay xaadirinta maanta.',
    enrolledStudentsWord: 'Arday Diiwaangashan',
    attendanceTakenBadge: 'Xaadirin la Qaaday',
    pendingTodayBadge: 'Maanta Sugaya',
    todaysAttendanceRate: 'Heerka Xaadirinta Maanta',
    markedWord: 'La calaamadeeyay',
    viewRoster: 'Eeg Liiska',
    updateAttendance: 'Cusbooneysii Xaadirinta',
    takeAttendanceAction: 'Qaad Xaadirinta',
    classRosterTitle: 'Liiska Fasalka',
    rollCallProgress: 'Horumarka Xaadirinta',
    attendanceHistoryTitle: 'Taariikhda Xaadirinta',
    attendanceHistorySub: 'Baadh isbeddelka bisha oo wax ka beddel diiwaannadii hore',
    selectedDayDetail: 'Faahfaahinta Maalinta La Doortay',
    editRecord: 'Wax ka beddel Diiwaanka',
    notableAbsencesLates: 'Maqnaanshaha & Soo Daahitaanka Muhiimka ah',
    noRollCallDateTitle: 'Ma jirto xaadirin la diiwaangeliyay taariikhdan',
    noRollCallDateSub: 'Guji Wax ka beddel Diiwaanka si aad u diiwaangeliso',
    punctualAttendanceMsg: '100% xaadirin waqtigeeda ah ayaa maalintan la diiwaangeliyay.',
    enrollNewStudentTitle: 'Diiwaangeli Arday Cusub',
    enrollNewStudentSub: 'Abuur xogta ardayga iyo diiwaanka xiriirka waalidka',
    studentFullNameLabel: 'Magaca Buuxa ee Ardayga',
    sectionLabel: 'Qaybta',
    guardianNameLabel: 'Magaca Waalidka',
    guardianPhoneLabel: 'Telefoonka Waalidka',
    schoolBusRouteLabel: 'Waddada Baska Dugsiga',
    noBusRequired: 'Bas Looma Baahna',
    initialBalanceOwedLabel: 'Baaqiga Bilowga ($)',
    pickupStopLabel: 'Goobta Qaadista / Dejinta',
    enrollStudentBtn: 'Diiwaangeli Ardayga',
    enrollingBtn: 'Diiwaangelinaya...',
    recordFeePaymentTitle: 'Diiwaangeli Lacag Bixin',
    recordFeePaymentSub: 'Wuxuu soo saaraa rasiid lambar leh wuxuuna cusbooneysiiyaa hadhaaga ardayga',
    studentLabel: 'Ardayga',
    owesPrefix: 'Lagu leeyahay',
    currentOutstandingBalance: 'Hadhaaga Hadda Taagan',
    feeTypeLabel: 'Nooca Khidmadda',
    amountLabel: 'Cadadka ($)',
    paymentMethodLabel: 'Habka Lacag Bixinta',
    recordAndIssueReceipt: 'Diiwaangeli & Soo Saar Rasiid',
    recordingBtn: 'Diiwaangelinaya...',
    feeStandingLabel: 'Xaaladda Khidmadda',
    accountClear: 'Akoonku Waa Nadiif',
    owedSuffix: 'Lagu Leeyahay',
    schoolBusLabel: 'Baska Dugsiga',
    notEnrolledBus: 'Kuma Qorna',
    primaryGuardianLabel: 'Waalidka Koowaad',
    manageBusBtn: 'Maamul Baska',
    officialFeeReceipt: 'Rasiidka Rasmiga ah ee Khidmadda',
    institutionLabel: 'Machadka',
    gradeSectionLabel: 'Fasalka / Qaybta',
    feeCategoryLabel: 'Qaybta Khidmadda',
    dateIssuedLabel: 'Taariikhda La Soo Saaray',
    totalPaidLabel: 'Wadarta La Bixiyay',
    printReceipt: 'Daabac Rasiidka',
    manageBusTitle: 'Maamul Qaybinta Baska',
    manageBusSub: 'U qoondee waddada, joogsiga, iyo xaaladda khidmadda baska',
    assignedRouteLabel: 'Waddada Loo Qoondeeyay',
    removeFromBus: 'Ka Saar Adeegga Baska',
    stopLocationLabel: 'Goobta Joogsiga',
    busFeeStatusLabel: 'Xaaladda Khidmadda Baska',
    saveAssignment: 'Keydi Qaybinta',
    weekdayShort: ['Axa', 'Isn', 'Tal', 'Arb', 'Kha', 'Jim', 'Sab'],
    toastStudentEnrolledTitle: 'Ardayga Waa La Diiwaangeliyay',
    toastStudentDeletedTitle: 'Ardayga Waa La Tirtiray',
    toastProfileUpdatedTitle: 'Xogta Waa La Cusbooneysiiyay',
    toastReminderSentTitle: 'Xusuusinta Lacagta Waa La Diray',
    toastPaymentRecordedTitle: 'Lacagta Waa La Diiwaangeliyay',
    toastPaymentDeletedTitle: 'Rasiidka Waa La Tirtiray',
    toastBusUpdatedTitle: 'Qaybinta Baska Waa La Cusbooneysiiyay',
    toastAttendanceSavedTitle: 'Xaadirinta Waa La Keydiyay',
    toastSettingsSavedTitle: 'Dejinta Waa La Keydiyay',
    toastExportCompleteTitle: 'Dhoofintu Way Dhammaatay',
  },
  am: {
    brandName: 'Madrasa',
    adminSubtitle: 'የትምህርት አስተዳደር',
    teacherSubtitle: 'የመምህር ፖርታል',
    loginWelcome: 'እንኳን ደህና መጡ',
    loginSubtitle: 'ወደ ተቋማዊ የሥራ ቦታዎ ለመግባት ይግቡ',
    loginPortalBadge: 'ተቋማዊ ፖርታል',
    loginTagline: 'እንኳን ደህና መጡ — Ku soo dhawoow Madrasa',
    loginDescription:
      'ለትምህርት ቤት ዳይሬክተሮች፣ አስተዳዳሪዎች እና መምህራን የተረጋጋ አመራርና ግልጽ የሥራ ሂደት።',
    loginEnrollmentLabel: 'ምዝገባ',
    loginEnrollmentVal: '407 ተማሪዎች',
    loginScopeLabel: 'የትምህርት ደረጃ',
    loginScopeVal: 'ከ1ኛ – 8ኛ ክፍል',
    loginFleetLabel: 'የአውቶቡስ አገልግሎት',
    loginFleetVal: '4 መስመሮች',
    orDivider: 'ወይም',
    connecting: 'በመገናኘት ላይ...',
    passwordResetTitle: 'የይለፍ ቃል ዳግም ማስጀመር',
    passwordResetDesc: 'የMadrasa IT ቢሮን ያነጋግሩ ወይም ከታች በGoogle ይግቡ።',
    roleAdmin: 'አስተዳዳሪ / ሂሳብ ሹም',
    roleTeacher: 'መምህር',
    emailOrPhone: 'ኢሜይል ወይም ስልክ ቁጥር',
    password: 'የይለፍ ቃል',
    forgotPassword: 'የይለፍ ቃል ረሱ?',
    rememberMe: 'አስታውሰኝ',
    signIn: 'ግባ',
    signInGoogle: 'በGoogle ይቀጥሉ (ክላውድ ማመሳሰል)',
    securityNote: 'በMadrasa ተቋማዊ ደህንነት የተጠበቀ',
    navDashboard: 'ዳሽቦርድ',
    navStudents: 'ተማሪዎች',
    navFees: 'ክፍያዎች',
    navOverdue: 'ያለፈባቸው',
    navBus: 'አውቶቡስ',
    navAttendance: 'መገኘት',
    navReports: 'ሪፖርቶች',
    navSettings: 'ቅንብሮች',
    navMyClasses: 'ክፍሎቼ',
    navTakeAttendance: 'ስም ጥሪ ውሰድ',
    navHistory: 'ታሪክ',
    searchPlaceholder: 'ተማሪዎችን፣ ደረሰኞችን ይፈልጉ...',
    adminViewBtn: 'የአስተዳዳሪ እይታ',
    teacherViewBtn: 'የመምህር እይታ',
    principalRoleTitle: 'ርዕሰ መምህር እና ሂሳብ ሹም',
    teacherRoleTitle: 'ከፍተኛ መምህር • ከ1ኛ–7ኛ ክፍል',
    cloudSyncedTag: 'ክላውድ ተመሳስሏል',
    alertsTitle: 'ተቋማዊ ማንቂያዎች',
    allRollCallsComplete: 'ሁሉም የተመደቡ የስም ጥሪዎች ተጠናቀዋል።',
    rollCallLabel: 'ስም ጥሪ',
    daysLateSuffix: 'ቀናት ዘግይቷል',
    recordPayment: 'ክፍያ መዝግብ',
    addStudent: 'ተማሪ ጨምር',
    monthlyCollection: 'ወርሃዊ ስብስብ',
    collected: 'የተሰበሰበ',
    remaining: 'የቀረ',
    overdueCount: 'ያለፈባቸው ብዛት',
    todaysAttendance: 'የዛሬ መገኘት',
    overduePreview: 'ያለፈባቸው ቅድመ እይታ',
    present: 'ተገኝቷል',
    late: 'ዘግይቷል',
    absent: 'ቀርቷል',
    call: 'ደውል',
    whatsapp: 'WhatsApp',
    remind: 'አስታውስ',
    deleteLabel: 'ሰርዝ',
    confirmDelete: 'መሰረዝን አረጋግጥ',
    cancel: 'ሰርዝ',
    close: 'ዝጋ',
    done: 'ተጠናቋል',
    editProfile: 'መገለጫ አርትዕ',
    saveChanges: 'ለውጦችን አስቀምጥ',
    saving: 'በማስቀመጥ ላይ...',
    logOut: 'ውጣ',
    preferences: 'ምርጫዎች',
    languageSelector: 'ቋንቋ ይምረጡ',
    themeMode: 'የገጽታ ሁኔታ',
    light: 'ብሩህ',
    dark: 'ጨለማ',
    liteMode: 'ቀላል ሁኔታ',
    liteModeDesc: 'ለአሮጌ መሣሪያዎች ፈጣን አፈጻጸም ከባድ እነማዎችን ይቀንሱ',
    saveAttendance: 'መገኘት አስቀምጥ',
    markRemainingPresent: 'የቀሩትን ተገኝተዋል በል',
    exportReport: 'ሪፖርት አውጣ',
    startNextRollCall: 'ቀጣዩን ስም ጥሪ ጀምር',
    dashboardGreeting: 'እንደምን አደሩ',
    dashboardSummary:
      'ዕለታዊ የትምህርት ክፍያ ስብስብ፣ የመገኘት ስም ጥሪ እና ያለፈባቸው ክትትሎች በሁሉም 8 ክፍሎች ተዘምነዋል።',
    ofTarget: 'ከግቡ',
    targetCyclePrefix: 'ግብ:',
    targetCycleSuffix: 'በዚህ የትምህርት ዘመን',
    openFeeLedger: 'የክፍያ መዝገብ ክፈት',
    recentReceiptsSuffix: 'የቅርብ ጊዜ ደረሰኞች',
    expectedMonthEnd: 'ከወሩ መጨረሻ በፊት የሚጠበቅ',
    studentsWord: 'ተማሪዎች',
    totalOwedSuffix: 'ጠቅላላ ቀሪ ሂሳብ',
    markedAcross: 'ተመዝግቧል በ',
    gradesWord: 'ክፍሎች',
    viewAll: 'ሁሉንም ይመልከቱ →',
    pupilsWord: 'ተማሪዎች',
    rollCallsCompletedSuffix: 'ስም ጥሪዎች ተጠናቀዋል',
    ofWord: 'ከ',
    monthlyTrends: 'ወርሃዊ አዝማሚያዎች →',
    priorityFollowupsDesc: 'በቀሪ ክፍያ መጠን የተደረደሩ ቅድሚያ የሚሰጣቸው የወላጅ ክትትሎች',
    manageOverdue: 'ያለፈባቸውን ያስተዳድሩ →',
    guardianPrefix: 'ወላጅ',
    studentsDirectory: 'የተማሪዎች መዝገብ',
    enrolledStudentsSummary: 'የተመዘገቡ ተማሪዎች · ከ1ኛ እስከ 8ኛ ክፍል',
    studentsSearchPlaceholder: 'የተማሪ ስም፣ መለያ ወይም የወላጅ ስልክ ይፈልጉ...',
    allFilter: 'ሁሉም',
    gradeWord: 'ክፍል',
    colStudent: 'ተማሪ',
    colStudentId: 'የተማሪ መለያ',
    colGrade: 'ክፍል',
    colFeeStatus: 'የክፍያ ሁኔታ',
    colBus: 'አውቶቡስ',
    colGuardianPhone: 'የወላጅ ስልክ',
    colAction: 'ተግባር',
    activeLabel: 'ንቁ',
    viewProfile: 'መገለጫ ይመልከቱ',
    noStudentsMatch: 'ከተመረጠው ማጣሪያ ጋር የሚዛመድ ተማሪ የለም።',
    showingStudentsCount: 'በማሳየት ላይ',
    prev: 'ቀዳሚ',
    next: 'ቀጣይ',
    monthlyCollectionTotal: 'ጠቅላላ ወርሃዊ ስብስብ',
    statusAll: 'ሁሉም',
    statusPaid: 'ተከፍሏል',
    statusPartial: 'በከፊል',
    statusOverdue: 'ያለፈበት',
    statusUnpaid: 'ያልተከፈለ',
    statusNone: 'የለም',
    allTypes: 'ሁሉም ዓይነቶች',
    feeTuition: 'የትምህርት ክፍያ',
    feeSchoolBus: 'የትምህርት ቤት አውቶቡስ',
    feeUniformBooks: 'ዩኒፎርም እና መጽሐፍት',
    methodBankTransfer: 'የባንክ ዝውውር',
    methodCard: 'ካርድ',
    methodCash: 'ጥሬ ገንዘብ',
    methodMobileMoney: 'ሞባይል ገንዘብ',
    searchReceiptPlaceholder: 'ደረሰኝ ወይም ተማሪ ይፈልጉ...',
    colReceiptNo: 'ደረሰኝ #',
    colStudentGrade: 'ተማሪ እና ክፍል',
    colFeeType: 'የክፍያ ዓይነት',
    colAmount: 'መጠን',
    colMethod: 'ዘዴ',
    colDate: 'ቀን',
    colStatus: 'ሁኔታ',
    colReceipt: 'ደረሰኝ',
    viewBtn: 'ይመልከቱ',
    noTransactionsMatch: 'ከማጣሪያዎ ጋር የሚዛመድ የክፍያ ግብይት የለም።',
    outstandingArrears: 'ያልተከፈሉ ቀሪ ሂሳቦች',
    overdueSummarySubtitle: 'ቀሪ ክፍያ ያላቸው ተማሪዎች · በከፍተኛ ቀሪ ሂሳብ የተደረደሩ',
    exportCsv: 'CSV አውጣ',
    colGuardian: 'ወላጅ',
    colDaysLate: 'የዘገየበት ቀናት',
    colAmountOwed: 'የሚፈለግ መጠን',
    colLastReminder: 'የመጨረሻ ማስታወሻ',
    colFollowupActions: 'የክትትል እርምጃዎች',
    daysWord: 'ቀናት',
    payBtn: 'ክፈል',
    allAccountsSettled: 'ሁሉም የተማሪ ሂሳቦች ተከፍለዋል።',
    busTitle: 'የትምህርት ቤት አውቶቡስ እና መስመሮች',
    activeRoutesLabel: 'ንቁ መስመሮች',
    assignedRidersLabel: 'የተመደቡ ተጓዦች',
    unpaidBusFeesLabel: 'ያልተከፈለ የአውቶቡስ ክፍያ',
    addStudentToRoute: 'ተማሪ ወደ መስመር ጨምር',
    driverPrefix: 'ሹፌር',
    ridersWord: 'ተጓዦች',
    paidLower: 'ተከፍሏል',
    dueLower: 'ቀሪ',
    assignedRidersTitle: 'የተመደቡ ተማሪዎች',
    activeStudentsCount: 'ንቁ ተማሪዎች',
    colStopLocation: 'የመቆሚያ ቦታ',
    colGuardianContact: 'የወላጅ አድራሻ',
    colBusFeeStatus: 'የአውቶቡስ ክፍያ ሁኔታ',
    collectFee: 'ክፍያ ሰብስብ',
    manageBtn: 'አስተዳድር',
    noRidersAssigned: 'ለዚህ መስመር ገና ተማሪ አልተመደበም።',
    dailyAttendanceOverview: 'የዕለት ተዕለት የመገኘት አጠቃላይ እይታ',
    presentLabel: 'ተገኝቷል',
    acrossGradesSuffix: 'ክፍሎች',
    exportAttendance: 'መገኘትን አውጣ',
    allClasses: 'ሁሉም ክፍሎች',
    completedStatus: 'ተጠናቋል',
    pendingStatus: 'በመጠባበቅ ላይ',
    filterGradeTeacherPlaceholder: 'ክፍል ወይም መምህር ያጣሩ...',
    viewDetails: 'ዝርዝር ይመልከቱ →',
    classRollCallSummary: 'የክፍል ስም ጥሪ ማጠቃለያ',
    sampleEnrolledStudents: 'የተመዘገቡ ተማሪዎች',
    reportsTitle: 'ተቋማዊ ሪፖርቶች እና ትንታኔ',
    reportsSubtitle: 'የ6 ወር የክፍያ ገቢ አዝማሚያዎች፣ ሳምንታዊ የመገኘት መጠኖች እና የሚወጡ መግለጫዎች',
    exportPdf: 'PDF አውጣ',
    exportExcel: 'Excel አውጣ',
    monthlyFeeCollection: 'ወርሃዊ የክፍያ ስብስብ',
    monthlyFeeChartSub: 'ሴፕ – ፌብ ከ $42k ወርሃዊ ግብ ጋር ሲነጻጸር',
    weeklyAttendanceTrend: 'ሳምንታዊ የመገኘት አዝማሚያ',
    weeklyAttendanceSub: 'የ12 ሳምንታት ተቋማዊ የመገኘት መጠን (%)',
    tuitionArrearsTitle: 'የክፍያ ቀሪ ሂሳብ ማጠቃለያ',
    tuitionArrearsDesc: 'በከፊል እና ያለፈባቸው የተማሪ ሂሳቦች ዝርዝር ከወላጅ ስልክ ጋር።',
    busRevenueTitle: 'የአውቶቡስ መስመር ገቢ',
    busRevenueDesc: 'የተሳፋሪ አጠቃቀም፣ የተከፈለ እና ያልተከፈለ የትራንስፖርት ክፍያ እና አቅም።',
    gradeAttendanceTitle: 'በክፍል ደረጃ የመገኘት መጠን',
    gradeAttendanceDesc: 'ከ1ኛ እስከ 8ኛ ክፍል የተገኙ፣ የዘገዩ እና የቀሩ ተማሪዎች ብዛት።',
    downloadCsvLabel: 'CSV አውርድ',
    adminSettingsTitle: 'የስርዓት እና መገለጫ ቅንብሮች',
    adminSettingsSubtitle: 'ቋንቋ፣ የገጽታ ሁኔታ፣ የመሣሪያ አፈጻጸም እና የአስተዳደር መገናኛ መረጃን ያዋቅሩ',
    teacherSettingsTitle: 'የመምህር ፖርታል ቅንብሮች',
    teacherSettingsSubtitle: 'የክፍልዎን ቋንቋ፣ ገጽታ፣ ቀላል ሁኔታ እና የመገናኛ መረጃ ያስተካክሉ',
    cloudPersistence: 'ክላውድ ማከማቻ',
    firestoreSynced: 'Firestore ተመሳስሏል',
    localDevice: 'የአካባቢ መሣሪያ',
    signedInGoogleAs: 'በGoogle ገብተዋል እንደ',
    connectGoogleSync: 'የGoogle ክላውድ ማመሳሰልን ያገናኙ',
    fullNameLabel: 'ሙሉ ስም',
    institutionalEmailLabel: 'ተቋማዊ ኢሜይል',
    facultyEmailLabel: 'የመምህር ኢሜይል',
    phoneNumberLabel: 'ስልክ ቁጥር',
    facultyWorkspaceBadge: 'የመምህራን የሥራ ቦታ',
    assignedClassesWord: 'የተመደቡ ክፍሎች',
    teacherGreeting: 'እንደምን አደሩ',
    pendingRollCallsDesc: 'ለዛሬ የታቀዱ ያልተጠናቀቁ የስም ጥሪዎች አሉዎት።',
    allRollCallsDoneDesc: 'ሁሉም የተመደቡ ክፍሎችዎ የዛሬውን ስም ጥሪ አጠናቀዋል።',
    enrolledStudentsWord: 'የተመዘገቡ ተማሪዎች',
    attendanceTakenBadge: 'መገኘት ተወስዷል',
    pendingTodayBadge: 'ዛሬ በመጠባበቅ ላይ',
    todaysAttendanceRate: 'የዛሬ የመገኘት መጠን',
    markedWord: 'ተመዝግቧል',
    viewRoster: 'ዝርዝር ይመልከቱ',
    updateAttendance: 'መገኘትን ያዘምኑ',
    takeAttendanceAction: 'ስም ጥሪ ውሰድ',
    classRosterTitle: 'የክፍል ዝርዝር',
    rollCallProgress: 'የስም ጥሪ ሂደት',
    attendanceHistoryTitle: 'የመገኘት ታሪክ',
    attendanceHistorySub: 'ወርሃዊ የስም ጥሪ አዝማሚያዎችን ይመልከቱ እና ያለፉ መዝገቦችን ያርትዑ',
    selectedDayDetail: 'የተመረጠው ቀን ዝርዝር',
    editRecord: 'መዝገብ አርትዕ',
    notableAbsencesLates: 'ተለይተው የታወቁ መቅረቶች እና መዘግየቶች',
    noRollCallDateTitle: 'ለዚህ ቀን የተመዘገበ ስም ጥሪ የለም',
    noRollCallDateSub: 'መገኘትን ለመመዝገብ መዝገብ አርትዕን ይጫኑ',
    punctualAttendanceMsg: 'በዚህ ቀን 100% በሰዓቱ የተገኙ ተማሪዎች ተመዝግበዋል።',
    enrollNewStudentTitle: 'አዲስ ተማሪ መዝግብ',
    enrollNewStudentSub: 'ተቋማዊ የተማሪ መገለጫ እና የወላጅ መገናኛ መዝገብ ይፍጠሩ',
    studentFullNameLabel: 'የተማሪ ሙሉ ስም',
    sectionLabel: 'ክፍል ክፍፍል',
    guardianNameLabel: 'የወላጅ ስም',
    guardianPhoneLabel: 'የወላጅ ስልክ',
    schoolBusRouteLabel: 'የአውቶቡስ መስመር',
    noBusRequired: 'አውቶቡስ አያስፈልግም',
    initialBalanceOwedLabel: 'የመጀመሪያ ቀሪ ክፍያ ($)',
    pickupStopLabel: 'የመሳፈሪያ / መውረጃ ቦታ',
    enrollStudentBtn: 'ተማሪ መዝግብ',
    enrollingBtn: 'በመመዝገብ ላይ...',
    recordFeePaymentTitle: 'የክፍያ ደረሰኝ መዝግብ',
    recordFeePaymentSub: 'ቁጥር ያለው ደረሰኝ ያወጣል እና የተማሪውን ቀሪ ሂሳብ ያዘምናል',
    studentLabel: 'ተማሪ',
    owesPrefix: 'ቀሪ',
    currentOutstandingBalance: 'ያለበት ጠቅላላ ቀሪ ሂሳብ',
    feeTypeLabel: 'የክፍያ ዓይነት',
    amountLabel: 'መጠን ($)',
    paymentMethodLabel: 'የክፍያ ዘዴ',
    recordAndIssueReceipt: 'መዝግብ እና ደረሰኝ ስጥ',
    recordingBtn: 'በመመዝገብ ላይ...',
    feeStandingLabel: 'የክፍያ ሁኔታ',
    accountClear: 'ሂሳቡ ተከፍሏል',
    owedSuffix: 'ቀሪ',
    schoolBusLabel: 'የትምህርት ቤት አውቶቡስ',
    notEnrolledBus: 'አልተመዘገበም',
    primaryGuardianLabel: 'ዋና ወላጅ',
    manageBusBtn: 'አውቶቡስ አስተዳድር',
    officialFeeReceipt: 'ኦፊሴላዊ የክፍያ ደረሰኝ',
    institutionLabel: 'ተቋም',
    gradeSectionLabel: 'ክፍል / ክፍፍል',
    feeCategoryLabel: 'የክፍያ ምድብ',
    dateIssuedLabel: 'የተሰጠበት ቀን',
    totalPaidLabel: 'ጠቅላላ የተከፈለ',
    printReceipt: 'ደረሰኝ አትም',
    manageBusTitle: 'የአውቶቡስ ምደባን ያስተዳድሩ',
    manageBusSub: 'መስመር፣ መቆሚያ እና የትራንስፖርት ክፍያ ሁኔታ ይመድቡ',
    assignedRouteLabel: 'የተመደበ መስመር',
    removeFromBus: 'ከአውቶቡስ አገልግሎት አስወግድ',
    stopLocationLabel: 'የመቆሚያ ቦታ',
    busFeeStatusLabel: 'የአውቶቡስ ክፍያ ሁኔታ',
    saveAssignment: 'ምደባውን አስቀምጥ',
    weekdayShort: ['እሁድ', 'ሰኞ', 'ማክ', 'ረቡዕ', 'ሐሙስ', 'ዓርብ', 'ቅዳሜ'],
    toastStudentEnrolledTitle: 'ተማሪ ተመዝግቧል',
    toastStudentDeletedTitle: 'ተማሪ ተሰርዟል',
    toastProfileUpdatedTitle: 'መገለጫ ተዘምኗል',
    toastReminderSentTitle: 'የክፍያ ማስታወሻ ተልኳል',
    toastPaymentRecordedTitle: 'ክፍያ ተመዝግቧል',
    toastPaymentDeletedTitle: 'ደረሰኝ ተሰርዟል',
    toastBusUpdatedTitle: 'የአውቶቡስ ምደባ ተዘምኗል',
    toastAttendanceSavedTitle: 'መገኘት ተቀምጧል',
    toastSettingsSavedTitle: 'ቅንብሮች ተቀምጠዋል',
    toastExportCompleteTitle: 'ወደ ውጭ መላክ ተጠናቋል',
  },
};

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: 'English',
  so: 'Soomaali',
  am: 'አማርኛ',
};

export function translateFeeStatus(status: FeeStatus, t: TranslationBundle): string {
  switch (status) {
    case 'Paid':
      return t.statusPaid;
    case 'Partial':
      return t.statusPartial;
    case 'Overdue':
      return t.statusOverdue;
    default:
      return status;
  }
}

export function translateBusFeeStatus(status: BusFeeStatus, t: TranslationBundle): string {
  switch (status) {
    case 'Paid':
      return t.statusPaid;
    case 'Unpaid':
      return t.statusUnpaid;
    case 'None':
      return t.statusNone;
    default:
      return status;
  }
}

export function translateFeeType(feeType: FeeType, t: TranslationBundle): string {
  switch (feeType) {
    case 'Tuition':
      return t.feeTuition;
    case 'School Bus':
      return t.feeSchoolBus;
    case 'Uniform & Books':
      return t.feeUniformBooks;
    default:
      return feeType;
  }
}

export function translatePaymentMethod(method: PaymentMethod, t: TranslationBundle): string {
  switch (method) {
    case 'Bank Transfer':
      return t.methodBankTransfer;
    case 'Card':
      return t.methodCard;
    case 'Cash':
      return t.methodCash;
    case 'Mobile Money':
      return t.methodMobileMoney;
    default:
      return method;
  }
}

export function translateGradeLabel(grade: string, t: TranslationBundle): string {
  const match = grade.match(/\d+/);
  if (match) {
    return `${t.gradeWord} ${match[0]}`;
  }
  return grade;
}

export function translateSectionLabel(section: string, t: TranslationBundle): string {
  const clean = section.replace(/^Section\s+/i, '');
  return `${t.sectionLabel} ${clean}`;
}
