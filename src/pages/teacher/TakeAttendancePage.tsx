import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { translateGradeLabel, translateSectionLabel } from '../../i18n';
import { useMadrasa } from '../../context/MadrasaContext';
import { AttendanceMark } from '../../types';
import { ResilientImage } from '../../components/ResilientImage';
import { Scene3DEmblem } from '../../components/Scene3DEmblem';

export const TakeAttendancePage: React.FC = () => {
  const {
    t,
    preferences,
    classes,
    students,
    attendanceSessions,
    selectedClassId,
    setSelectedClassId,
    editingAttendanceDate,
    setEditingAttendanceDate,
    saveClassAttendance,
    setTeacherRoute,
  } = useMadrasa();

  const activeClass = classes.find((c) => c.id === selectedClassId) || classes[0];

  const classRoster = useMemo(() => {
    const exact = students.filter((s) => s.grade === activeClass?.grade);
    const extra = students.filter((s) => s.grade !== activeClass?.grade);
    return [...exact, ...extra].slice(0, 8);
  }, [activeClass?.grade, students]);

  const existingSession = attendanceSessions.find(
    (s) => s.classId === activeClass?.id && s.dateKey === editingAttendanceDate
  );

  const [marks, setMarks] = useState<Record<string, AttendanceMark>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const initial: Record<string, AttendanceMark> = {};
    for (const stu of classRoster) {
      initial[stu.id] = existingSession?.records[stu.id] || 'unmarked';
    }
    setMarks(initial);
  }, [activeClass?.id, classRoster, editingAttendanceDate, existingSession]);

  const presentCount = classRoster.filter((s) => marks[s.id] === 'present').length;
  const lateCount = classRoster.filter((s) => marks[s.id] === 'late').length;
  const absentCount = classRoster.filter((s) => marks[s.id] === 'absent').length;
  const markedCount = presentCount + lateCount + absentCount;
  const progressPct = Math.round((markedCount / Math.max(1, classRoster.length)) * 100);

  const setStudentMark = (studentId: string, mark: AttendanceMark) => {
    setMarks((prev) => ({ ...prev, [studentId]: mark }));
  };

  const handleMarkRemainingPresent = () => {
    setMarks((prev) => {
      const next = { ...prev };
      for (const stu of classRoster) {
        if (!next[stu.id] || next[stu.id] === 'unmarked') {
          next[stu.id] = 'present';
        }
      }
      return next;
    });
  };

  const handleSave = async () => {
    if (!activeClass) return;
    setSaving(true);
    try {
      const notableItems: string[] = [];
      for (const stu of classRoster) {
        if (marks[stu.id] === 'absent') {
          notableItems.push(`${stu.name} — ${t.absent}`);
        } else if (marks[stu.id] === 'late') {
          notableItems.push(`${stu.name} — ${t.late}`);
        }
      }
      await saveClassAttendance({
        classId: activeClass.id,
        dateKey: editingAttendanceDate,
        records: marks,
        presentCount,
        lateCount,
        absentCount,
        totalCount: classRoster.length,
        notableItems,
      });
      setTeacherRoute('classes');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header & Session Progress */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-6 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Scene3DEmblem kind="rollcall" className="w-14 h-14" liteMode={preferences.liteMode} />
            <div>
              <h1 className="font-display text-2xl font-extrabold text-on-surface">
                {activeClass ? translateGradeLabel(activeClass.grade, t) : ''} •{' '}
                {activeClass ? translateSectionLabel(activeClass.section, t) : ''}
              </h1>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {activeClass?.subject} · {activeClass?.room}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={activeClass?.id}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="px-4 py-2 rounded-full bg-surface-container-lowest/70 border border-outline-variant/40 text-xs font-bold text-on-surface focus:outline-none focus:border-primary"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {translateGradeLabel(c.grade, t)} • {translateSectionLabel(c.section, t)} (
                  {c.subject})
                </option>
              ))}
            </select>

            <input
              type="date"
              value={editingAttendanceDate}
              onChange={(e) => setEditingAttendanceDate(e.target.value)}
              className="px-4 py-2 rounded-full bg-surface-container-lowest/70 border border-outline-variant/40 text-xs font-bold text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Live Session Progress Bar & Counters */}
        <div className="p-4 rounded-2xl bg-surface-container-high/50 border border-outline-variant/25 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="text-on-surface tabular-nums">
              {t.rollCallProgress}: {markedCount} / {classRoster.length} {t.markedWord} ({progressPct}
              %)
            </span>
            <div className="flex items-center gap-4 tabular-nums">
              <span className="text-emerald-400">
                {presentCount} {t.present}
              </span>
              <span className="text-amber-400">
                {lateCount} {t.late}
              </span>
              <span className="text-rose-400">
                {absentCount} {t.absent}
              </span>
            </div>
          </div>
          <div className="h-2.5 rounded-full bg-surface-container-highest overflow-hidden">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#d4a537] to-[#f2c050] transition-all duration-300"
            />
          </div>
        </div>
      </motion.section>

      {/* Student Roster Rows */}
      <section className="glass-card rounded-3xl p-4 sm:p-6 space-y-3">
        {classRoster.map((stu) => {
          const current = marks[stu.id] || 'unmarked';
          return (
            <div
              key={stu.id}
              className="p-3.5 sm:p-4 rounded-2xl bg-surface-container-high/40 border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3.5">
                <ResilientImage
                  src={stu.avatarUrl}
                  alt={stu.name}
                  className="w-10 h-10 rounded-full object-cover border border-primary/30 shrink-0"
                  fallbackText={stu.name}
                />
                <div>
                  <p className="font-bold text-sm text-on-surface">{stu.name}</p>
                  <p className="text-xs text-on-surface-variant font-mono">{stu.studentCode}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:w-auto w-full">
                <button
                  type="button"
                  onClick={() => setStudentMark(stu.id, 'present')}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    current === 'present'
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                      : 'bg-surface-container-lowest/50 border-outline-variant/30 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {t.present}
                </button>
                <button
                  type="button"
                  onClick={() => setStudentMark(stu.id, 'late')}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    current === 'late'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-surface-container-lowest/50 border-outline-variant/30 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {t.late}
                </button>
                <button
                  type="button"
                  onClick={() => setStudentMark(stu.id, 'absent')}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    current === 'absent'
                      ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                      : 'bg-surface-container-lowest/50 border-outline-variant/30 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {t.absent}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-4 left-4 right-4 lg:left-[284px] lg:right-8 z-30">
        <div className="glass-card rounded-full px-5 py-3 flex flex-wrap items-center justify-between gap-3 border border-primary/35 max-w-[1400px] mx-auto">
          <button
            type="button"
            onClick={handleMarkRemainingPresent}
            className="px-4 py-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base text-emerald-400">done_all</span>
            <span>{t.markRemainingPresent}</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="gold-glow-btn px-6 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-lg">save</span>
            <span>{saving ? t.saving : t.saveAttendance}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
