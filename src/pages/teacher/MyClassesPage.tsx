import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { translateGradeLabel, translateSectionLabel } from '../../i18n';
import { useMadrasa } from '../../context/MadrasaContext';
import { SchoolClassRecord } from '../../types';
import {
  buildGuardianWhatsAppMessage,
  buildWhatsAppHref,
  normalizeTelHref,
} from '../../utils/contactLinks';
import { ResilientImage } from '../../components/ResilientImage';
import { Scene3DEmblem } from '../../components/Scene3DEmblem';

const TEACHER_CLASS_IDS = ['cls-1a', 'cls-3b', 'cls-5a', 'cls-7c'];

export const MyClassesPage: React.FC = () => {
  const { t, preferences, workspace, classes, students, setSelectedClassId, setTeacherRoute } =
    useMadrasa();
  const [rosterClass, setRosterClass] = useState<SchoolClassRecord | null>(null);

  const assignedClasses = classes.filter((c) => TEACHER_CLASS_IDS.includes(c.id));
  const pendingClasses = assignedClasses.filter((c) => !c.attendanceTaken);
  const nextPending = pendingClasses[0] || assignedClasses[0];

  const startRollCall = (classId: string) => {
    setSelectedClassId(classId);
    setTeacherRoute('take-attendance');
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-sm">school</span>
            {t.facultyWorkspaceBadge} · {assignedClasses.length} {t.assignedClassesWord}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {t.teacherGreeting}, {preferences.displayName}
          </h1>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {pendingClasses.length > 0
              ? `${pendingClasses.length} ${t.pendingRollCallsDesc}`
              : t.allRollCallsDoneDesc}
          </p>
          {nextPending && (
            <div className="pt-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => startRollCall(nextPending.id)}
                className="gold-glow-btn px-6 py-3 rounded-full text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">how_to_reg</span>
                <span>{t.startNextRollCall}</span>
              </motion.button>
            </div>
          )}
        </div>

        <div className="hidden sm:flex items-center justify-center shrink-0">
          <Scene3DEmblem
            kind="classes"
            className="w-28 h-28 md:w-32 md:h-32"
            liteMode={preferences.liteMode}
          />
        </div>
      </motion.section>

      {/* 2x2 Grid of Assigned Classes */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {assignedClasses.map((cls) => {
          const totalMarked = cls.presentCount + cls.lateCount + cls.absentCount;
          const pct =
            cls.attendanceTaken && totalMarked > 0
              ? Math.round((cls.presentCount / totalMarked) * 100)
              : 0;

          return (
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              key={cls.id}
              className="glass-card rounded-3xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {translateGradeLabel(cls.grade, t)} • {translateSectionLabel(cls.section, t)}
                  </span>
                  <h2 className="font-display text-xl font-bold text-on-surface mt-1">
                    {cls.subject}
                  </h2>
                  <p className="text-xs text-on-surface-variant mt-1">
                    {cls.room} · {cls.studentCount} {t.enrolledStudentsWord}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                    cls.attendanceTaken
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-amber-500/15 text-amber-400'
                  }`}
                >
                  {cls.attendanceTaken ? t.attendanceTakenBadge : t.pendingTodayBadge}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container-high/45 border border-outline-variant/25 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-on-surface-variant">
                    {cls.attendanceTaken ? t.todaysAttendanceRate : t.pendingTodayBadge}
                  </span>
                  <span className="text-on-surface font-bold tabular-nums">
                    {cls.attendanceTaken
                      ? `${pct}% ${t.presentLabel}`
                      : `${cls.presentCount}/${cls.studentCount} ${t.markedWord}`}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div
                    style={{
                      width: `${
                        cls.attendanceTaken
                          ? pct
                          : Math.round((cls.presentCount / Math.max(1, cls.studentCount)) * 100)
                      }%`,
                    }}
                    className={`h-full rounded-full transition-all duration-500 ${
                      cls.attendanceTaken ? 'bg-emerald-400' : 'bg-primary'
                    }`}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setRosterClass(cls)}
                  className="px-4 py-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface cursor-pointer"
                >
                  {t.viewRoster}
                </button>
                <button
                  type="button"
                  onClick={() => startRollCall(cls.id)}
                  className="px-5 py-2 rounded-full bg-primary/15 hover:bg-primary/25 text-xs font-extrabold text-primary inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{cls.attendanceTaken ? t.updateAttendance : t.takeAttendanceAction}</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Inline Roster Viewer Modal */}
      <AnimatePresence>
        {rosterClass && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="glass-card rounded-3xl w-full max-w-lg p-6 sm:p-7 space-y-5 border border-outline-variant/40"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    {t.classRosterTitle}
                  </p>
                  <h3 className="font-display text-xl font-bold text-on-surface mt-0.5">
                    {translateGradeLabel(rosterClass.grade, t)} •{' '}
                    {translateSectionLabel(rosterClass.section, t)}
                  </h3>
                  <p className="text-xs text-on-surface-variant">{rosterClass.subject}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setRosterClass(null)}
                  className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
                  aria-label={t.close}
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
                {students
                  .filter((s) => s.grade === rosterClass.grade)
                  .concat(students.filter((s) => s.grade !== rosterClass.grade))
                  .slice(0, 8)
                  .map((stu) => {
                    const telUrl = normalizeTelHref(stu.guardianPhone);
                    const waUrl = buildWhatsAppHref(
                      stu.guardianPhone,
                      buildGuardianWhatsAppMessage({
                        language: preferences.language,
                        guardianName: stu.guardianName,
                        studentName: stu.name,
                        amountOwed: 0,
                        schoolName: workspace.name,
                      })
                    );

                    return (
                      <div
                        key={stu.id}
                        className="p-3 rounded-2xl bg-surface-container-high/45 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ResilientImage
                            src={stu.avatarUrl}
                            alt={stu.name}
                            className="w-8 h-8 rounded-full object-cover shrink-0"
                            fallbackText={stu.name}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-on-surface truncate">{stu.name}</p>
                            <p className="text-[11px] text-on-surface-variant font-mono">
                              {stu.studentCode}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <a
                            href={telUrl}
                            className="p-1.5 rounded-full bg-surface-container-highest hover:bg-primary/20 text-primary transition-colors"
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
                      </div>
                    );
                  })}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRosterClass(null)}
                  className="px-4 py-2 rounded-full bg-surface-container-high text-xs font-bold text-on-surface cursor-pointer"
                >
                  {t.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = rosterClass.id;
                    setRosterClass(null);
                    startRollCall(id);
                  }}
                  className="gold-glow-btn px-5 py-2 rounded-full text-xs font-extrabold cursor-pointer"
                >
                  {t.takeAttendanceAction}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
