import React, { useMemo } from 'react';
import { DESIGN_ASSETS } from '../../data/seedData';
import { useMadrasa } from '../../context/MadrasaContext';
import { ResilientImage } from '../../components/ResilientImage';

export const OverduePage: React.FC = () => {
  const { students, globalSearch, sendReminder, setActiveModal, downloadCsv, showToast } =
    useMadrasa();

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
      ['Student ID', 'Student Name', 'Grade', 'Guardian', 'Phone', 'Days Late', 'Amount Owed ($)', 'Last Reminder'],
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
      <section className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <ResilientImage
            src={DESIGN_ASSETS.overdueHourglass}
            alt="Overdue Accounts"
            className="w-16 h-16 rounded-2xl object-contain shrink-0"
            fallbackIcon="hourglass_top"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-error">
              Outstanding Arrears
            </p>
            <h1 className="font-display text-3xl font-extrabold text-on-surface tabular-nums mt-0.5">
              ${totalOverdueAmount.toLocaleString()}
            </h1>
            <p className="text-xs text-on-surface-variant mt-1 tabular-nums">
              {overdueList.length} students with pending balances · Sorted by highest balance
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
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal({ type: 'record-payment' })}
            className="gold-glow-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">payments</span>
            <span>Record Payment</span>
          </button>
        </div>
      </section>

      {/* Overdue Table */}
      <section className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-outline-variant/30 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                <th className="py-3 px-3">Student & Grade</th>
                <th className="py-3 px-3">Guardian</th>
                <th className="py-3 px-3">Days Late</th>
                <th className="py-3 px-3">Amount Owed</th>
                <th className="py-3 px-3">Last Reminder</th>
                <th className="py-3 px-3 text-right">Follow-Up Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 text-sm">
              {overdueList.map((stu) => (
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
                          {stu.grade} · Section {stu.section}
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
                      {stu.daysLate} days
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
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            'Calling Guardian',
                            `${stu.guardianName} · ${stu.guardianPhone}`,
                            'info'
                          )
                        }
                        className="px-3 py-1.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center gap-1 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm text-primary">call</span>
                        <span>Call</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void sendReminder(stu.id)}
                        className="px-3 py-1.5 rounded-full bg-primary/15 hover:bg-primary/25 text-xs font-bold text-primary flex items-center gap-1 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm">notifications</span>
                        <span>Remind</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveModal({ type: 'record-payment', preselectedStudentId: stu.id })
                        }
                        className="px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-xs font-bold text-emerald-400 cursor-pointer"
                      >
                        Pay
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {overdueList.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-on-surface-variant">
                    All student accounts are settled.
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
