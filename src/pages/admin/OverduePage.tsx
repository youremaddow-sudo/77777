import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { translateGradeLabel, translateSectionLabel } from '../../i18n';
import { useMadrasa } from '../../context/MadrasaContext';
import {
  buildGuardianWhatsAppMessage,
  buildWhatsAppHref,
  normalizeTelHref,
} from '../../utils/contactLinks';
import { ResilientImage } from '../../components/ResilientImage';
import { Scene3DEmblem } from '../../components/Scene3DEmblem';

export const OverduePage: React.FC = () => {
  const {
    t,
    preferences,
    workspace,
    students,
    globalSearch,
    sendReminder,
    setActiveModal,
    downloadCsv,
  } = useMadrasa();

  const overdueList = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return students
      .filter((s) => s.amountOwed > 0 || s.feeStatus === 'Overdue')
      .filter(
        (s) =>
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.guardianName.toLowerCase().includes(q) ||
          s.grade.toLowerCase().includes(q)
      )
      .sort((a, b) => b.amountOwed - a.amountOwed);
  }, [globalSearch, students]);

  const totalOverdueAmount = overdueList.reduce((sum, s) => sum + s.amountOwed, 0);

  const handleExportCsv = () => {
    downloadCsv(
      'madrasa-overdue-fees.csv',
      [
        t.colStudentId,
        t.colStudent,
        t.colGrade,
        t.colGuardian,
        t.phoneNumberLabel,
        t.colDaysLate,
        t.colAmountOwed,
        t.colLastReminder,
      ],
      overdueList.map((s) => [
        s.studentCode,
        s.name,
        `${s.grade} ${s.section}`,
        s.guardianName,
        s.guardianPhone,
        s.daysLate,
        s.amountOwed,
        s.lastReminderDate,
      ])
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Summary Card */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="flex items-center gap-4">
          <Scene3DEmblem kind="overdue" className="w-16 h-16" liteMode={preferences.liteMode} />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-error">
              {t.outstandingArrears}
            </p>
            <h1 className="font-display text-3xl font-extrabold text-on-surface tabular-nums mt-0.5">
              ${totalOverdueAmount.toLocaleString()}
            </h1>
            <p className="text-xs text-on-surface-variant mt-1 tabular-nums">
              {overdueList.length} {t.overdueSummarySubtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-5 py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-xs sm:text-sm font-bold text-on-surface flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg text-primary">download</span>
            <span>{t.exportCsv}</span>
          </button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => setActiveModal({ type: 'record-payment' })}
            className="gold-glow-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">payments</span>
            <span>{t.recordPayment}</span>
          </motion.button>
        </div>
      </motion.section>

      {/* Overdue Table */}
      <section className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[840px]">
            <thead>
              <tr className="border-b border-outline-variant/30 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                <th className="py-3 px-3">{t.colStudentGrade}</th>
                <th className="py-3 px-3">{t.colGuardian}</th>
                <th className="py-3 px-3">{t.colDaysLate}</th>
                <th className="py-3 px-3">{t.colAmountOwed}</th>
                <th className="py-3 px-3">{t.colLastReminder}</th>
                <th className="py-3 px-3 text-right">{t.colFollowupActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 text-sm">
              {overdueList.map((stu) => {
                const telUrl = normalizeTelHref(stu.guardianPhone);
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

                return (
                  <tr key={stu.id} className="hover:bg-surface-container-high/35 transition-colors">
                    <td className="py-4 px-3">
                      <div className="flex items-center gap-3">
                        <ResilientImage
                          src={stu.avatarUrl}
                          alt={stu.name}
                          className="w-9 h-9 rounded-full object-cover border border-error/30 shrink-0"
                          fallbackText={stu.name}
                        />
                        <div>
                          <button
                            type="button"
                            onClick={() => setActiveModal({ type: 'student-profile', studentId: stu.id })}
                            className="font-bold text-on-surface hover:text-primary cursor-pointer"
                          >
                            {stu.name}
                          </button>
                          <p className="text-xs text-on-surface-variant">
                            {translateGradeLabel(stu.grade, t)} · {translateSectionLabel(stu.section, t)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-3">
                      <p className="font-semibold text-on-surface">{stu.guardianName}</p>
                      <p className="font-mono text-xs text-on-surface-variant">{stu.guardianPhone}</p>
                    </td>
                    <td className="py-4 px-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold tabular-nums ${
                          stu.daysLate >= 20
                            ? 'bg-error/15 text-error'
                            : 'bg-amber-500/15 text-amber-400'
                        }`}
                      >
                        {stu.daysLate} {t.daysWord}
                      </span>
                    </td>
                    <td className="py-4 px-3 font-display font-extrabold text-error tabular-nums">
                      ${stu.amountOwed.toFixed(2)}
                    </td>
                    <td className="py-4 px-3 text-xs text-on-surface-variant">
                      {stu.lastReminderDate}
                    </td>
                    <td className="py-4 px-3">
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={telUrl}
                          className="px-3 py-1.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center gap-1 transition-colors"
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
                          <span className="material-symbols-outlined text-sm">notifications</span>
                          <span>{t.remind}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveModal({ type: 'record-payment', preselectedStudentId: stu.id })
                          }
                          className="px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-xs font-bold text-emerald-400 cursor-pointer"
                        >
                          {t.payBtn}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {overdueList.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-on-surface-variant">
                    {t.allAccountsSettled}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
