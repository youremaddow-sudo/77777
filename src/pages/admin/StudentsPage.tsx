import React, { useMemo, useState } from 'react';
import { DESIGN_ASSETS } from '../../data/seedData';
import { useMadrasa } from '../../context/MadrasaContext';
import { ResilientImage } from '../../components/ResilientImage';

export const StudentsPage: React.FC = () => {
  const { students, globalSearch, setGlobalSearch, setActiveModal } = useMadrasa();
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [page, setPage] = useState<number>(1);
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
      <section className="glass-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <ResilientImage
            src={DESIGN_ASSETS.studentsCap}
            alt="Students Directory"
            className="w-16 h-16 rounded-2xl object-contain shrink-0"
            fallbackIcon="school"
          />
          <div>
            <h1 className="font-display text-2xl font-extrabold text-on-surface">
              Students Directory
            </h1>
            <p className="text-sm text-on-surface-variant mt-0.5 tabular-nums">
              {students.length} enrolled students · Grades 1 through 8
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setActiveModal({ type: 'add-student' })}
          className="gold-glow-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Add Student</span>
        </button>
      </section>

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
              placeholder="Search student name, ID, or guardian phone..."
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
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-outline-variant/30 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                <th className="py-3 px-3">Student</th>
                <th className="py-3 px-3">Student ID</th>
                <th className="py-3 px-3">Grade</th>
                <th className="py-3 px-3">Fee Status</th>
                <th className="py-3 px-3">Bus</th>
                <th className="py-3 px-3">Guardian Phone</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 text-sm">
              {pageItems.map((stu) => (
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
                    {stu.grade} · {stu.section}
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
                      {stu.feeStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    {stu.busRouteId ? (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary"
                        title={stu.busStop}
                      >
                        <span className="material-symbols-outlined text-base">directions_bus</span>
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="text-xs text-on-surface-variant/60">—</span>
                    )}
                  </td>
                  <td className="py-3.5 px-3 font-mono text-xs text-on-surface-variant">
                    {stu.guardianPhone}
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: 'student-profile', studentId: stu.id })}
                      className="px-3.5 py-1.5 rounded-full bg-surface-container-high hover:bg-primary/20 text-xs font-bold text-on-surface hover:text-primary transition-colors cursor-pointer"
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
              {pageItems.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-on-surface-variant">
                    No students match the selected filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-2 border-t border-outline-variant/25 text-xs text-on-surface-variant">
          <span className="tabular-nums">
            Showing {pageItems.length} of {filtered.length} students
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg bg-surface-container-high disabled:opacity-40 font-bold cursor-pointer"
            >
              Prev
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
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
