import { LanguageCode } from './types';

export interface TranslationBundle {
  brandName: string;
  adminSubtitle: string;
  teacherSubtitle: string;
  loginWelcome: string;
  loginSubtitle: string;
  loginPortalBadge: string;
  loginTagline: string;
  loginDescription: string;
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
  remind: string;
  saveChanges: string;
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
    remind: 'Remind',
    saveChanges: 'Save Changes',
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
    remind: 'Xusuusi',
    saveChanges: 'Keydi Isbeddelka',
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
    remind: 'አስታውስ',
    saveChanges: 'ለውጦችን አስቀምጥ',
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
  },
};

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: 'English',
  so: 'Soomaali',
  am: 'አማርኛ',
};
