import React from 'react';
import { motion } from 'motion/react';
import { DESIGN_ASSETS, INITIAL_PAYMENTS } from '../../data/seedData';
import { translateGradeLabel } from '../../i18n';
import { useMadrasa } from '../../context/MadrasaContext';
import {
  buildGuardianWhatsAppMessage,
  buildWhatsAppHref,
  normalizeTelHref,
} from '../../utils/contactLinks';
import { ResilientImage } from '../../components/ResilientImage';

export const DashboardPage: React.FC = () => {
  const {
    t,
    preferences,
    workspace,
    students,
    payments,
    classes,
    setActiveModal,
    setAdminRoute,
    sendReminder,
  } = useMadrasa();

  const initialPaymentsSum = INITIAL_PAYMENTS.reduce((sum, p) => sum + p.amount, 0);
  const currentPaymentsSum = payments.reduce((sum, p) => sum + p.amount, 0);
  const deltaPayments = currentPaymentsSum - initialPaymentsSum;
  const monthlyCollected = Math.max(0, 48250 + deltaPayments);
  const target = workspace.monthlyTarget || 60000;
  const remaining = Math.max(0, target - monthlyCollected);
  const pct = Math.min(100, Math.round((monthlyCollected / target) * 1000) / 10);

  const overdueStudents = students
    .filter((s) => s.feeStatus === 'Overdue' || s.amountOwed > 0)
    .sort((a, b) => b.amountOwed - a.amountOwed);

  const totalPresent = classes.reduce((s, c) => s + c.presentCount, 0);
  const totalLate = classes.reduce((s, c) => s + c.lateCount, 0);
  const totalAbsent = classes.reduce((s, c) => s + c.absentCount, 0);
  const totalRoll = Math.max(1, totalPresent + totalLate + totalAbsent);
  const presentPct = Math.round((totalPresent / totalRoll) * 100);
  const latePct = Math.round((totalLate / totalRoll) * 100);
  const absentPct = Math.max(0, 100 - presentPct - latePct);

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Hero Greeting Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-sm">wb_sunny</span>
              {workspace.academicYear} · {workspace.termName}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
              {t.dashboardGreeting}, {preferences.displayName}
            </h1>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {t.dashboardSummary}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => setActiveModal({ type: 'record-payment' })}
                className="gold-glow-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">add_card</span>
                <span>{t.recordPayment}</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => setActiveModal({ type: 'add-student' })}
                className="px-5 py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-xs sm:text-sm font-bold text-on-surface flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg text-primary">person_add</span>
                <span>{t.addStudent}</span>
              </motion.button>
            </div>
          </div>

          <div className="hidden sm:flex items-center justify-center shrink-0">
            <ResilientImage
              src={DESIGN_ASSETS.dashboardTrophy}
              alt={t.brandName}
              className="w-32 h-32 md:w-36 md:h-36 object-cover rounded-2xl"
              fallbackIcon="emoji_events"
              enable3D
              liteMode={preferences.liteMode}
            />
          </div>
        </div>
      </motion.section>

      {/* Collection Ring & KPI Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Collection Progress Ring */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="lg:col-span-5 glass-card rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6"
        >
          <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
            <svg className="w-36 h-36 -rotate-90" viewBox="0 0 140 140">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-surface-container-high"
              />
              <motion.circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="url(#goldRingGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="goldRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d4a537" />
                  <stop offset="100%" stopColor="#f2c050" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                {pct}%
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                {t.ofTarget}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              {t.monthlyCollection}
            </p>
            <p className="font-display text-3xl font-extrabold text-on-surface tabular-nums">
              ${monthlyCollected.toLocaleString()}
            </p>
            <p className="text-xs text-on-surface-variant tabular-nums">
              {t.targetCyclePrefix} ${target.toLocaleString()} {t.targetCycleSuffix}
            </p>
            <button
              type="button"
              onClick={() => setAdminRoute('fees')}
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline pt-1 cursor-pointer"
            >
              <span>{t.openFeeLedger}</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </motion.div>

        {/* 3 KPI Stat Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="glass-card rounded-3xl p-5 flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {t.collected}
              </span>
              <span className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-lg">trending_up</span>
              </span>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                ${monthlyCollected.toLocaleString()}
              </p>
              <p className="text-xs text-emerald-400 font-semibold mt-1 tabular-nums">
                {payments.length} {t.recentReceiptsSuffix}
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="glass-card rounded-3xl p-5 flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {t.remaining}
              </span>
              <span className="w-9 h-9 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-lg">account_balance_wallet</span>
              </span>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                ${remaining.toLocaleString()}
              </p>
              <p className="text-xs text-on-surface-variant mt-1">{t.expectedMonthEnd}</p>
            </div>
          </motion.div>

          <motion.button
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            type="button"
            onClick={() => setAdminRoute('overdue')}
            className="glass-card rounded-3xl p-5 flex flex-col justify-between space-y-4 text-left hover:border-error/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {t.overdueCount}
              </span>
              <span className="w-9 h-9 rounded-xl bg-error/15 text-error flex items-center justify-center">
                <span className="material-symbols-outlined text-lg">priority_high</span>
              </span>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-error tabular-nums">
                {overdueStudents.filter((s) => s.feeStatus === 'Overdue').length} {t.studentsWord}
              </p>
              <p className="text-xs text-on-surface-variant mt-1 tabular-nums">
                ${overdueStudents.reduce((sum, s) => sum + s.amountOwed, 0).toLocaleString()} {t.totalOwedSuffix}
              </p>
            </div>
          </motion.button>
        </div>
      </section>

      {/* Today's Attendance & Overdue Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Attendance Bar */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 space-y-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-on-surface">
                {t.todaysAttendance}
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5 tabular-nums">
                {totalRoll} {t.markedAcross} {classes.length} {t.gradesWord}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAdminRoute('attendance')}
              className="text-xs font-bold text-primary hover:underline cursor-pointer"
            >
              {t.viewAll}
            </button>
          </div>

          <div className="space-y-4">
            <div className="h-4 rounded-full overflow-hidden flex bg-surface-container-high p-0.5 gap-0.5">
              <div
                style={{ width: `${presentPct}%` }}
                className="h-full rounded-l-full bg-emerald-400 transition-all duration-500"
              />
              <div
                style={{ width: `${latePct}%` }}
                className="h-full bg-amber-400 transition-all duration-500"
              />
              <div
                style={{ width: `${absentPct}%` }}
                className="h-full rounded-r-full bg-rose-400 transition-all duration-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-[11px] font-bold text-emerald-400 uppercase">{t.present}</p>
                <p className="font-display text-xl font-extrabold text-on-surface tabular-nums mt-0.5">
                  {presentPct}%
                </p>
                <p className="text-[11px] text-on-surface-variant tabular-nums">
                  {totalPresent} {t.pupilsWord}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                <p className="text-[11px] font-bold text-amber-400 uppercase">{t.late}</p>
                <p className="font-display text-xl font-extrabold text-on-surface tabular-nums mt-0.5">
                  {latePct}%
                </p>
                <p className="text-[11px] text-on-surface-variant tabular-nums">
                  {totalLate} {t.pupilsWord}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20">
                <p className="text-[11px] font-bold text-rose-400 uppercase">{t.absent}</p>
                <p className="font-display text-xl font-extrabold text-on-surface tabular-nums mt-0.5">
                  {absentPct}%
                </p>
                <p className="text-[11px] text-on-surface-variant tabular-nums">
                  {totalAbsent} {t.pupilsWord}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-outline-variant/25 flex items-center justify-between text-xs text-on-surface-variant">
            <span className="tabular-nums">
              {classes.filter((c) => c.attendanceTaken).length} {t.ofWord} {classes.length}{' '}
              {t.rollCallsCompletedSuffix}
            </span>
            <button
              type="button"
              onClick={() => setAdminRoute('reports')}
              className="font-bold text-on-surface hover:text-primary cursor-pointer"
            >
              {t.monthlyTrends}
            </button>
          </div>
        </div>

        {/* Overdue Preview */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-on-surface">
                {t.overduePreview}
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5">{t.priorityFollowupsDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => setAdminRoute('overdue')}
              className="text-xs font-bold text-primary hover:underline cursor-pointer"
            >
              {t.manageOverdue}
            </button>
          </div>

          <div className="space-y-2.5">
            {overdueStudents.slice(0, 4).map((stu) => {
              const whatsappUrl = buildWhatsAppHref(
                stu.guardianPhone,
                buildGuardianWhatsAppMessage({
                  language: preferences.language,
                  guardianName: stu.guardianName,
                  studentName: stu.name,
                  amountOwed: stu.amountOwed,
                  schoolName: workspace.name,
                })
              );
              const telUrl = normalizeTelHref(stu.guardianPhone);

              return (
                <div
                  key={stu.id}
                  className="p-3.5 rounded-2xl bg-surface-container-high/45 border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ResilientImage
                      src={stu.avatarUrl}
                      alt={stu.name}
                      className="w-10 h-10 rounded-full object-cover border border-primary/30 shrink-0"
                      fallbackText={stu.name}
                    />
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => setActiveModal({ type: 'student-profile', studentId: stu.id })}
                        className="text-sm font-bold text-on-surface hover:text-primary truncate block cursor-pointer"
                      >
                        {stu.name}
                      </button>
                      <p className="text-xs text-on-surface-variant truncate">
                        {translateGradeLabel(stu.grade, t)} • {t.guardianPrefix}: {stu.guardianName} ·{' '}
                        {stu.daysLate} {t.daysLateSuffix}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
                    <span className="font-display font-extrabold text-sm text-error tabular-nums mr-1">
                      ${stu.amountOwed}
                    </span>
                    <a
                      href={telUrl}
                      className="px-3 py-1.5 rounded-full bg-surface-container-highest hover:bg-primary/20 text-xs font-bold text-on-surface flex items-center gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm text-primary">call</span>
                      <span>{t.call}</span>
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-xs font-bold text-emerald-400 flex items-center gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">chat</span>
                      <span>{t.whatsapp}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void sendReminder(stu.id)}
                      className="px-3 py-1.5 rounded-full bg-primary/15 hover:bg-primary/25 text-xs font-bold text-primary flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">send</span>
                      <span>{t.remind}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
