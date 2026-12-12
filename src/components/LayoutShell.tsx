import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DESIGN_ASSETS } from '../data/seedData';
import { LANGUAGE_LABELS, translateGradeLabel, translateSectionLabel } from '../i18n';
import { useMadrasa } from '../context/MadrasaContext';
import { AdminRoute, LanguageCode, TeacherRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface LayoutShellProps {
  children: React.ReactNode;
}

export const LayoutShell: React.FC<LayoutShellProps> = ({ children }) => {
  const {
    preferences,
    workspace,
    t,
    adminRoute,
    teacherRoute,
    setAdminRoute,
    setTeacherRoute,
    globalSearch,
    setGlobalSearch,
    setLanguage,
    setTheme,
    switchRole,
    logout,
    students,
    classes,
    authMode,
    toasts,
    dismissToast,
  } = useMadrasa();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const isTeacher = preferences.portalRole === 'teacher';
  const overdueStudents = students.filter((s) => s.feeStatus === 'Overdue' || s.amountOwed > 0);
  const pendingClasses = classes.filter((c) => !c.attendanceTaken);

  const adminNav: { id: AdminRoute; label: string; icon: string }[] = [
    { id: 'dashboard', label: t.navDashboard, icon: 'dashboard' },
    { id: 'students', label: t.navStudents, icon: 'group' },
    { id: 'fees', label: t.navFees, icon: 'payments' },
    { id: 'overdue', label: t.navOverdue, icon: 'warning' },
    { id: 'bus', label: t.navBus, icon: 'directions_bus' },
    { id: 'attendance', label: t.navAttendance, icon: 'fact_check' },
    { id: 'reports', label: t.navReports, icon: 'analytics' },
    { id: 'settings', label: t.navSettings, icon: 'settings' },
  ];

  const teacherNav: { id: TeacherRoute; label: string; icon: string }[] = [
    { id: 'classes', label: t.navMyClasses, icon: 'school' },
    { id: 'take-attendance', label: t.navTakeAttendance, icon: 'how_to_reg' },
    { id: 'history', label: t.navHistory, icon: 'calendar_month' },
    { id: 'settings', label: t.navSettings, icon: 'settings' },
  ];

  const pageTitle = isTeacher
    ? teacherNav.find((n) => n.id === teacherRoute)?.label || t.navMyClasses
    : adminNav.find((n) => n.id === adminRoute)?.label || t.navDashboard;

  const sidebarWidth = isTeacher ? 'w-[260px]' : 'w-64';
  const mainPadding = isTeacher ? 'lg:pl-[260px]' : 'lg:pl-64';

  const handleNavClick = (id: AdminRoute | TeacherRoute) => {
    if (isTeacher) {
      setTeacherRoute(id as TeacherRoute);
    } else {
      setAdminRoute(id as AdminRoute);
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Fixed Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 ${sidebarWidth} bg-surface-container-low/95 backdrop-blur-xl border-r border-outline-variant/30 flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-6 overflow-y-auto custom-scrollbar">
          {/* Brand Logo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ResilientImage
                src={DESIGN_ASSETS.adminCrest}
                alt={t.brandName}
                className="w-10 h-10 object-cover rounded-2xl"
                fallbackIcon="school"
                enable3D
                liteMode={preferences.liteMode}
              />
              <div className="min-w-0">
                <h1 className="font-display font-extrabold text-lg text-on-surface leading-none">
                  {t.brandName}
                </h1>
                <p className="text-[11px] font-semibold text-primary mt-1 truncate">
                  {isTeacher ? t.teacherSubtitle : t.adminSubtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface cursor-pointer"
              aria-label={t.close}
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Mobile Quick Language Bar */}
          <div className="sm:hidden flex items-center p-1 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/30">
            {(['en', 'so', 'am'] as LanguageCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                  preferences.language === code
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {LANGUAGE_LABELS[code]}
              </button>
            ))}
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {(isTeacher ? teacherNav : adminNav).map((item) => {
              const isActive = isTeacher ? teacherRoute === item.id : adminRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="active-nav-pill absolute inset-0 rounded-xl -z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  {!isTeacher && item.id === 'overdue' && overdueStudents.length > 0 && (
                    <span className="relative z-10 px-2 py-0.5 rounded-full bg-error/15 text-error text-[11px] font-bold tabular-nums">
                      {overdueStudents.filter((s) => s.feeStatus === 'Overdue').length}
                    </span>
                  )}
                  {isTeacher && item.id === 'take-attendance' && pendingClasses.length > 0 && (
                    <span className="relative z-10 px-2 py-0.5 rounded-full bg-primary/15 text-primary text-[11px] font-bold tabular-nums">
                      {pendingClasses.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile & Portal Switcher */}
        <div className="p-4 border-t border-outline-variant/25 space-y-3 bg-surface-container-lowest/30">
          <div className="flex items-center gap-3">
            <ResilientImage
              src={isTeacher ? DESIGN_ASSETS.teacherAvatar : DESIGN_ASSETS.adminAvatar}
              alt={preferences.displayName}
              className="w-10 h-10 rounded-full object-cover border border-primary/40 shrink-0"
              fallbackText={preferences.displayName}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-on-surface truncate">{preferences.displayName}</p>
              <p className="text-[11px] text-on-surface-variant truncate">
                {isTeacher ? t.teacherRoleTitle : t.principalRoleTitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => switchRole(isTeacher ? 'admin' : 'teacher')}
              className="flex-1 py-1.5 px-2.5 rounded-lg bg-surface-container-high/70 hover:bg-surface-container-highest text-[11px] font-bold text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center gap-1 cursor-pointer"
              title={isTeacher ? t.adminViewBtn : t.teacherViewBtn}
            >
              <span className="material-symbols-outlined text-sm">swap_horiz</span>
              <span>{isTeacher ? t.adminViewBtn : t.teacherViewBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="p-1.5 rounded-lg bg-surface-container-high/70 hover:bg-error/15 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
              title={t.logOut}
            >
              <span className="material-symbols-outlined text-base">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 ${mainPadding}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/25 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-surface-container-high/60 text-on-surface cursor-pointer"
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined text-xl">menu</span>
            </button>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-base sm:text-lg text-on-surface truncate">
                {pageTitle}
              </h2>
              <p className="text-[11px] text-on-surface-variant hidden sm:block">
                {workspace.name} • {workspace.termName}
                {authMode === 'firebase' ? ` · ${t.cloudSyncedTag}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Global Search */}
            <div className="relative hidden md:block w-56 lg:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                search
              </span>
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-9 pr-7 py-1.5 rounded-full bg-surface-container-high/60 border border-outline-variant/30 text-xs text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary"
              />
              {globalSearch && (
                <button
                  type="button"
                  onClick={() => setGlobalSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </div>

            {/* Compact Language Picker */}
            <div className="hidden sm:flex items-center p-0.5 rounded-full bg-surface-container-high/60 border border-outline-variant/30">
              {(['en', 'so', 'am'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                    preferences.language === code
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                  title={LANGUAGE_LABELS[code]}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() => setTheme(preferences.theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full bg-surface-container-high/60 hover:bg-surface-container-highest border border-outline-variant/30 text-on-surface transition-colors cursor-pointer"
              title={t.themeMode}
            >
              <span className="material-symbols-outlined text-lg">
                {preferences.theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Notifications Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                className="relative p-2 rounded-full bg-surface-container-high/60 hover:bg-surface-container-highest border border-outline-variant/30 text-on-surface transition-colors cursor-pointer"
                title={t.alertsTitle}
              >
                <span className="material-symbols-outlined text-lg">notifications</span>
                {(overdueStudents.length > 0 || pendingClasses.length > 0) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-80 glass-card rounded-2xl p-4 z-50 space-y-3 border border-outline-variant/40"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-bold text-sm text-on-surface">
                        {t.alertsTitle}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-on-surface-variant hover:text-on-surface cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">close</span>
                      </button>
                    </div>
                    <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
                      {isTeacher ? (
                        pendingClasses.length > 0 ? (
                          pendingClasses.map((cls) => (
                            <button
                              key={cls.id}
                              type="button"
                              onClick={() => {
                                setTeacherRoute('take-attendance');
                                setNotifOpen(false);
                              }}
                              className="w-full text-left p-2.5 rounded-xl bg-surface-container-high/60 hover:bg-surface-container-highest transition-colors cursor-pointer"
                            >
                              <p className="text-xs font-bold text-primary">
                                {translateGradeLabel(cls.grade, t)} • {translateSectionLabel(cls.section, t)}
                              </p>
                              <p className="text-[11px] text-on-surface-variant mt-0.5">
                                {t.rollCallLabel}: {cls.attendanceTaken ? t.completedStatus : t.pendingStatus}
                              </p>
                            </button>
                          ))
                        ) : (
                          <p className="text-xs text-on-surface-variant py-3 text-center">
                            {t.allRollCallsComplete}
                          </p>
                        )
                      ) : (
                        overdueStudents.slice(0, 4).map((stu) => (
                          <button
                            key={stu.id}
                            type="button"
                            onClick={() => {
                              setAdminRoute('overdue');
                              setNotifOpen(false);
                            }}
                            className="w-full text-left p-2.5 rounded-xl bg-surface-container-high/60 hover:bg-surface-container-highest transition-colors flex items-center justify-between cursor-pointer"
                          >
                            <div>
                              <p className="text-xs font-bold text-on-surface">{stu.name}</p>
                              <p className="text-[11px] text-on-surface-variant">
                                {translateGradeLabel(stu.grade, t)} • {stu.daysLate} {t.daysLateSuffix}
                              </p>
                            </div>
                            <span className="text-xs font-bold text-error tabular-nums">
                              ${stu.amountOwed}
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Animated Toast Stack */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="pointer-events-auto glass-card rounded-2xl p-3.5 flex items-start gap-3 border border-primary/30 shadow-xl"
            >
              <span
                className={`material-symbols-outlined text-xl shrink-0 mt-0.5 ${
                  toast.tone === 'warning'
                    ? 'text-error'
                    : toast.tone === 'info'
                    ? 'text-secondary'
                    : 'text-emerald-400'
                }`}
              >
                {toast.tone === 'warning'
                  ? 'error'
                  : toast.tone === 'info'
                  ? 'info'
                  : 'check_circle'}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-on-surface">{toast.title}</p>
                {toast.message && (
                  <p className="text-[11px] text-on-surface-variant mt-0.5 break-words">
                    {toast.message}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
