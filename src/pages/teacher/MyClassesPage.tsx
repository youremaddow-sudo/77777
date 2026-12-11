import React, { useState } from 'react';
import { DESIGN_ASSETS } from '../../data/seedData';
import { useMadrasa } from '../../context/MadrasaContext';
import { SchoolClassRecord } from '../../types';
import { ResilientImage } from '../../components/ResilientImage';

const TEACHER_CLASS_IDS = ['cls-1a', 'cls-3b', 'cls-5a', 'cls-7c'];

export const MyClassesPage: React.FC = () => {
  const { t, classes, students, setSelectedClassId, setTeacherRoute } = useMadrasa();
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
      <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-sm">school</span>
            Faculty Workspace · {assignedClasses.length} Assigned Classes
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Good morning, Ustadha Amina
          </h1>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {pendingClasses.length > 0
              ? `You have ${pendingClasses.length} pending attendance roll ${
                  pendingClasses.length === 1 ? 'call' : 'calls'
                } scheduled for today.`
              : 'All of your assigned classes have completed today’s roll call.'}
          </p>
          {nextPending && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => startRollCall(nextPending.id)}
                className="gold-glow-btn px-6 py-3 rounded-full text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">how_to_reg</span>
                <span>{t.startNextRollCall}</span>
              </button>
            </div>
          )}
        </div>

        <div className="hidden sm:flex items-center justify-center shrink-0">
          <ResilientImage
            src={DESIGN_ASSETS.teacherClasses}
            alt="My Assigned Classes"
            className="w-32 h-32 md:w-36 md:h-36 object-contain rounded-2xl"
            fallbackIcon="menu_book"
          />
        </div>
      </section>

      {/* 2x2 Grid of Assigned Classes */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {assignedClasses.map((cls) => {
          const totalMarked = cls.presentCount + cls.lateCount + cls.absentCount;
          const pct =
            cls.attendanceTaken && totalMarked > 0
              ? Math.round((cls.presentCount / totalMarked) * 100)
              : 0;

          return (
            <div
              key={cls.id}
              className="glass-card rounded-3xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {cls.grade} • {cls.section}
                  </span>
                  <h2 className="font-display text-xl font-bold text-on-surface mt-1">
                    {cls.subject}
                  </h2>
                  <p className="text-xs text-on-surface-variant mt-1">
                    {cls.room} · {cls.studentCount} Enrolled Students
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                    cls.attendanceTaken
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-amber-500/15 text-amber-400'
                  }`}
                >
                  {cls.attendanceTaken ? 'Attendance Taken' : 'Pending Today'}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container-high/45 border border-outline-variant/25 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-on-surface-variant">
                    {cls.attendanceTaken ? 'Today’s Attendance Rate' : cls.deadline}
                  </span>
                  <span className="text-on-surface font-bold tabular-nums">
                    {cls.attendanceTaken ? `${pct}% Present` : `${cls.presentCount}/${cls.studentCount} Marked`}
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
                    className={`h-full rounded-full ${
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
                  View Roster
                </button>
                <button
                  type="button"
                  onClick={() => startRollCall(cls.id)}
                  className="px-5 py-2 rounded-full bg-primary/15 hover:bg-primary/25 text-xs font-extrabold text-primary inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{cls.attendanceTaken ? 'Update Attendance' : 'Take Attendance'}</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Inline Roster Viewer Modal */}
      {rosterClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
          <div className="glass-card rounded-3xl w-full max-w-lg p-6 sm:p-7 space-y-5 border border-outline-variant/40">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  Class Roster
                </p>
                <h3 className="font-display text-xl font-bold text-on-surface mt-0.5">
                  {rosterClass.grade} • {rosterClass.section}
                </h3>
                <p className="text-xs text-on-surface-variant">{rosterClass.subject}</p>
              </div>
              <button
                type="button"
                onClick={() => setRosterClass(null)}
                className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
              {students
                .filter((s) => s.grade === rosterClass.grade)
                .concat(students.filter((s) => s.grade !== rosterClass.grade))
                .slice(0, 8)
                .map((stu) => (
                  <div
                    key={stu.id}
                    className="p-3 rounded-2xl bg-surface-container-high/45 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <ResilientImage
                        src={stu.avatarUrl}
                        alt={stu.name}
                        className="w-8 h-8 rounded-full object-cover"
                        fallbackText={stu.name}
                      />
                      <div>
                        <p className="text-xs font-bold text-on-surface">{stu.name}</p>
                        <p className="text-[11px] text-on-surface-variant font-mono">
                          {stu.studentCode}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] text-on-surface-variant font-mono">
                      {stu.guardianPhone}
                    </span>
                  </div>
                ))}
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRosterClass(null)}
                className="px-4 py-2 rounded-full bg-surface-container-high text-xs font-bold text-on-surface cursor-pointer"
              >
                Close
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
                Take Attendance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
