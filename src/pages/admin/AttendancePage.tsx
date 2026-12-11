import React, { useMemo, useState } from 'react';
import { DESIGN_ASSETS } from '../../data/seedData';
import { useMadrasa } from '../../context/MadrasaContext';
import { SchoolClassRecord } from '../../types';
import { ResilientImage } from '../../components/ResilientImage';

export const AttendancePage: React.FC = () => {
  const { classes, students, globalSearch, setGlobalSearch, downloadCsv } = useMadrasa();
  const [selectedDate, setSelectedDate] = useState<string>('2025-11-14');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [inspectClass, setInspectClass] = useState<SchoolClassRecord | null>(null);

  const filteredClasses = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return classes.filter((cls) => {
      const matchStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && cls.attendanceTaken) ||
        (statusFilter === 'pending' && !cls.attendanceTaken);
      const matchQuery =
        !q ||
        cls.grade.toLowerCase().includes(q) ||
        cls.section.toLowerCase().includes(q) ||
        cls.teacherName.toLowerCase().includes(q) ||
        cls.subject.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [classes, globalSearch, statusFilter]);

  const totalPresent = classes.reduce((s, c) => s + c.presentCount, 0);
  const totalLate = classes.reduce((s, c) => s + c.lateCount, 0);
  const totalAbsent = classes.reduce((s, c) => s + c.absentCount, 0);
  const totalMarked = Math.max(1, totalPresent + totalLate + totalAbsent);

  const handleExport = () => {
    downloadCsv(
      `madrasa-attendance-${selectedDate}.csv`,
      ['Grade', 'Section', 'Teacher', 'Room', 'Enrolled', 'Present', 'Late', 'Absent', 'Status'],
      classes.map((c) => [
        c.grade,
        c.section,
        c.teacherName,
        c.room,
        c.studentCount,
        c.presentCount,
        c.lateCount,
        c.absentCount,
        c.attendanceTaken ? 'Completed' : c.deadline,
      ])
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Summary Card */}
      <section className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <ResilientImage
            src={DESIGN_ASSETS.attendanceClipboard}
            alt="Daily Attendance"
            className="w-16 h-16 rounded-2xl object-contain shrink-0"
            fallbackIcon="fact_check"
          />
          <div>
            <h1 className="font-display text-2xl font-extrabold text-on-surface">
              Daily Attendance Overview
            </h1>
            <p className="text-sm text-on-surface-variant mt-0.5 tabular-nums">
              {Math.round((totalPresent / totalMarked) * 100)}% Present · {totalPresent} present,{' '}
              {totalLate} late, {totalAbsent} absent across {classes.length} grades
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 rounded-full bg-surface-container-lowest/70 border border-outline-variant/40 text-xs font-bold text-on-surface focus:outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={handleExport}
            className="gold-glow-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">download</span>
            <span>Export Attendance</span>
          </button>
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex items-center p-1 rounded-full bg-surface-container-lowest/70 border border-outline-variant/40 self-start">
          {([
            ['all', 'All Classes'],
            ['completed', 'Completed'],
            ['pending', 'Pending'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setStatusFilter(key)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                statusFilter === key
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base">
            search
          </span>
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Filter grade or teacher..."
            className="w-full pl-9 pr-3 py-2 rounded-full bg-surface-container-lowest/70 border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* 4-Column Per-Class Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredClasses.map((cls) => {
          const total = Math.max(1, cls.presentCount + cls.lateCount + cls.absentCount);
          const pPct = cls.attendanceTaken ? Math.round((cls.presentCount / total) * 100) : 0;
          const lPct = cls.attendanceTaken ? Math.round((cls.lateCount / total) * 100) : 0;
          const aPct = cls.attendanceTaken ? Math.max(0, 100 - pPct - lPct) : 0;

          return (
            <div
              key={cls.id}
              className="glass-card rounded-3xl p-5 flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-base text-on-surface">
                    {cls.grade} · {cls.section}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-0.5">{cls.teacherName}</p>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    cls.attendanceTaken
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-amber-500/15 text-amber-400'
                  }`}
                >
                  {cls.attendanceTaken ? 'Completed' : 'Pending'}
                </span>
              </div>

              <div className="space-y-2">
                <div className="h-2.5 rounded-full overflow-hidden flex bg-surface-container-high">
                  {cls.attendanceTaken ? (
                    <>
                      <div style={{ width: `${pPct}%` }} className="bg-emerald-400" />
                      <div style={{ width: `${lPct}%` }} className="bg-amber-400" />
                      <div style={{ width: `${aPct}%` }} className="bg-rose-400" />
                    </>
                  ) : (
                    <div className="w-full bg-surface-container-highest" />
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] font-semibold tabular-nums text-on-surface-variant">
                  <span className="text-emerald-400">{cls.presentCount} Present</span>
                  <span className="text-amber-400">{cls.lateCount} Late</span>
                  <span className="text-rose-400">{cls.absentCount} Absent</span>
                </div>
              </div>

              <div className="pt-2 border-t border-outline-variant/25 flex items-center justify-between text-xs">
                <span className="text-on-surface-variant">{cls.room}</span>
                <button
                  type="button"
                  onClick={() => setInspectClass(cls)}
                  className="font-bold text-primary hover:underline cursor-pointer"
                >
                  View Details →
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Inline Class Roll Call Inspector Modal */}
      {inspectClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
          <div className="glass-card rounded-3xl w-full max-w-lg p-6 sm:p-7 space-y-5 border border-outline-variant/40">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Class Roll Call Summary · {selectedDate}
                </p>
                <h3 className="font-display text-xl font-bold text-on-surface mt-0.5">
                  {inspectClass.grade} • {inspectClass.section}
                </h3>
                <p className="text-xs text-on-surface-variant">
                  {inspectClass.subject} · {inspectClass.teacherName} ({inspectClass.room})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectClass(null)}
                className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-[11px] font-bold uppercase text-emerald-400">Present</p>
                <p className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                  {inspectClass.presentCount}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                <p className="text-[11px] font-bold uppercase text-amber-400">Late</p>
                <p className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                  {inspectClass.lateCount}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20">
                <p className="text-[11px] font-bold uppercase text-rose-400">Absent</p>
                <p className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                  {inspectClass.absentCount}
                </p>
              </div>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto custom-scrollbar">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Sample Enrolled Students
              </p>
              {students
                .filter((s) => s.grade === inspectClass.grade)
                .concat(students.filter((s) => s.grade !== inspectClass.grade))
                .slice(0, 5)
                .map((s) => (
                  <div
                    key={s.id}
                    className="p-2.5 rounded-xl bg-surface-container-high/50 flex items-center justify-between text-xs"
                  >
                    <span className="font-bold text-on-surface">{s.name}</span>
                    <span className="text-emerald-400 font-bold">Present</span>
                  </div>
                ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setInspectClass(null)}
                className="gold-glow-btn px-5 py-2 rounded-full text-xs font-extrabold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
