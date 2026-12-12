import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { DESIGN_ASSETS } from '../../data/seedData';
import { translateFeeStatus, translateGradeLabel } from '../../i18n';
import { useMadrasa } from '../../context/MadrasaContext';
import {
  buildGuardianWhatsAppMessage,
  buildWhatsAppHref,
  normalizeTelHref,
} from '../../utils/contactLinks';
import { ResilientImage } from '../../components/ResilientImage';

export const StudentsPage: React.FC = () => {
  const {
    t,
    preferences,
    workspace,
    students,
    globalSearch,
    setGlobalSearch,
    setActiveModal,
    deleteStudent,
  } = useMadrasa();
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [page, setPage] = useState<number>(1);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const pageSize = 8;

  const grades = ['All', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8'];

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return students.filter((s) => {
      const matchesGrade = selectedGrade === 'All' || s.grade === selectedGrade;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.studentCode.toLowerCase().includes(q) ||
        s.guardianName.toLowerCase().includes(q) ||
        s.guardianPhone.toLowerCase().includes(q);
      return matchesGrade && matchesQuery;
    });
  }, [globalSearch, selectedGrade, students]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
      >
        <div className="flex items-center gap-4">
          <ResilientImage
            src={DESIGN_ASSETS.studentsCap}
            alt={t.studentsDirectory}
            className="w-16 h-16 rounded-2xl object-cover shrink-0"
            fallbackIcon="school"
            enable3D
            liteMode={preferences.liteMode}
          />
          <div>
            <h1 className="font-display text-2xl font-extrabold text-on-surface">
              {t.studentsDirectory}
            </h1>
            <p className="text-sm text-on-surface-variant mt-0.5 tabular-nums">
              {students.length} {t.enrolledStudentsSummary}
            </p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => setActiveModal({ type: 'add-student' })}
          className="gold-glow-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>{t.addStudent}</span>
        </motion.button>
      </motion.section>

      {/* Search + Grade Filter Chips */}
      <section className="glass-card rounded-3xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
              search
            </span>
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => {
                setGlobalSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t.studentsSearchPlaceholder}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
            {grades.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setSelectedGrade(g);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedGrade === g
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-high/60 text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {g === 'All' ? t.allFilter : translateGradeLabel(g, t)}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-outline-variant/30 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                <th className="py-3 px-3">{t.colStudent}</th>
                <th className="py-3 px-3">{t.colStudentId}</th>
                <th className="py-3 px-3">{t.colGrade}</th>
                <th className="py-3 px-3">{t.colFeeStatus}</th>
                <th className="py-3 px-3">{t.colBus}</th>
                <th className="py-3 px-3">{t.colGuardianPhone}</th>
                <th className="py-3 px-3 text-right">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 text-sm">
              {pageItems.map((stu) => {
                const telUrl = normalizeTelHref(stu.guardianPhone);
                const waUrl = buildWhatsAppHref(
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
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-3">
                        <ResilientImage
                          src={stu.avatarUrl}
                          alt={stu.name}
                          className="w-9 h-9 rounded-full object-cover border border-primary/30 shrink-0"
                          fallbackText={stu.name}
                        />
                        <div>
                          <p className="font-bold text-on-surface">{stu.name}</p>
                          <p className="text-xs text-on-surface-variant">{stu.guardianName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-mono text-xs text-on-surface-variant">
                      {stu.studentCode}
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-on-surface">
                      {translateGradeLabel(stu.grade, t)} · {stu.section}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                          stu.feeStatus === 'Paid'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : stu.feeStatus === 'Partial'
                            ? 'bg-amber-500/15 text-amber-400'
                            : 'bg-error/15 text-error'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {translateFeeStatus(stu.feeStatus, t)}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      {stu.busRouteId ? (
                        <span
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary"
                          title={stu.busStop}
                        >
                          <span className="material-symbols-outlined text-base">directions_bus</span>
                          <span>{t.activeLabel}</span>
                        </span>
                      ) : (
                        <span className="text-xs text-on-surface-variant/60">—</span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs text-on-surface-variant">
                          {stu.guardianPhone}
                        </span>
                        <a
                          href={telUrl}
                          className="p-1.5 rounded-full bg-surface-container-high hover:bg-primary/20 text-primary transition-colors"
                          title={`${t.call} (${stu.guardianPhone})`}
                        >
                          <span className="material-symbols-outlined text-sm">call</span>
                        </a>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 transition-colors"
                          title={t.whatsapp}
                        >
                          <span className="material-symbols-outlined text-sm">chat</span>
                        </a>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveModal({ type: 'student-profile', studentId: stu.id })}
                          className="px-3.5 py-1.5 rounded-full bg-surface-container-high hover:bg-primary/20 text-xs font-bold text-on-surface hover:text-primary transition-colors cursor-pointer"
                        >
                          {t.viewProfile}
                        </button>
                        {confirmingId === stu.id ? (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                void deleteStudent(stu.id);
                                setConfirmingId(null);
                              }}
                              className="px-2.5 py-1.5 rounded-full bg-error text-on-error text-xs font-bold cursor-pointer"
                            >
                              {t.confirmDelete}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmingId(null)}
                              className="px-2.5 py-1.5 rounded-full bg-surface-container-high text-xs font-bold text-on-surface-variant cursor-pointer"
                            >
                              {t.cancel}
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmingId(stu.id)}
                            className="p-1.5 rounded-full bg-error/10 hover:bg-error/25 text-error transition-colors cursor-pointer"
                            title={t.deleteLabel}
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {pageItems.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-on-surface-variant">
                    {t.noStudentsMatch}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-2 border-t border-outline-variant/25 text-xs text-on-surface-variant">
          <span className="tabular-nums">
            {t.showingStudentsCount} {pageItems.length} {t.ofWord} {filtered.length} {t.studentsWord}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg bg-surface-container-high disabled:opacity-40 font-bold cursor-pointer"
            >
              {t.prev}
            </button>
            <span className="tabular-nums font-bold text-on-surface">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg bg-surface-container-high disabled:opacity-40 font-bold cursor-pointer"
            >
              {t.next}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
