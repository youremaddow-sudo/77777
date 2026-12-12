import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { translateGradeLabel, translateSectionLabel } from '../../i18n';
import { useMadrasa } from '../../context/MadrasaContext';
import { Scene3DEmblem } from '../../components/Scene3DEmblem';

const BASELINE_NOV_RATES: Record<string, { present: number; late: number; absent: number; total: number }> = {
  '2025-11-03': { present: 43, late: 2, absent: 1, total: 46 },
  '2025-11-04': { present: 44, late: 1, absent: 1, total: 46 },
  '2025-11-05': { present: 40, late: 2, absent: 4, total: 46 },
  '2025-11-06': { present: 45, late: 1, absent: 0, total: 46 },
  '2025-11-07': { present: 42, late: 2, absent: 2, total: 46 },
  '2025-11-10': { present: 43, late: 2, absent: 1, total: 46 },
  '2025-11-11': { present: 35, late: 3, absent: 8, total: 46 },
  '2025-11-12': { present: 44, late: 1, absent: 1, total: 46 },
  '2025-11-13': { present: 45, late: 1, absent: 0, total: 46 },
  '2025-11-14': { present: 44, late: 1, absent: 1, total: 46 },
};

export const HistoryPage: React.FC = () => {
  const {
    t,
    preferences,
    classes,
    attendanceSessions,
    setSelectedClassId,
    setEditingAttendanceDate,
    setTeacherRoute,
  } = useMadrasa();

  const [classFilter, setClassFilter] = useState<string>('cls-3b');
  const [year, setYear] = useState<number>(2025);
  const [month, setMonth] = useState<number>(10); // 10 = November
  const [selectedDateKey, setSelectedDateKey] = useState<string>('2025-11-14');

  const dateLocale =
    preferences.language === 'am' ? 'am-ET' : preferences.language === 'so' ? 'so-SO' : 'en-US';

  const formatLocaleDate = (d: Date, opts: Intl.DateTimeFormatOptions): string => {
    try {
      return d.toLocaleDateString(dateLocale, opts);
    } catch {
      return d.toLocaleDateString('en-US', opts);
    }
  };

  const monthLabel = formatLocaleDate(new Date(year, month, 1), {
    month: 'long',
    year: 'numeric',
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 = Sun

  const dayLookup = useMemo(() => {
    const map: Record<
      string,
      {
        present: number;
        late: number;
        absent: number;
        total: number;
        notableItems: string[];
        classId: string;
      }
    > = {};

    for (const [k, v] of Object.entries(BASELINE_NOV_RATES)) {
      map[k] = { ...v, notableItems: [], classId: classFilter };
    }

    for (const s of attendanceSessions) {
      if (s.classId === classFilter || classFilter === 'all') {
        map[s.dateKey] = {
          present: s.presentCount,
          late: s.lateCount,
          absent: s.absentCount,
          total: Math.max(1, s.totalCount),
          notableItems: s.notableItems,
          classId: s.classId,
        };
      }
    }
    return map;
  }, [attendanceSessions, classFilter]);

  const shiftMonth = (delta: number) => {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  };

  const selectedDetail = dayLookup[selectedDateKey];
  const selectedClass =
    classes.find((c) => c.id === (selectedDetail?.classId || classFilter)) || classes[0];

  const handleEditRecord = () => {
    setSelectedClassId(selectedClass.id);
    setEditingAttendanceDate(selectedDateKey);
    setTeacherRoute('take-attendance');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
      >
        <div className="flex items-center gap-4">
          <Scene3DEmblem kind="history" className="w-16 h-16" liteMode={preferences.liteMode} />
          <div>
            <h1 className="font-display text-2xl font-extrabold text-on-surface">
              {t.attendanceHistoryTitle}
            </h1>
            <p className="text-sm text-on-surface-variant mt-0.5">{t.attendanceHistorySub}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="px-4 py-2 rounded-full bg-surface-container-lowest/70 border border-outline-variant/40 text-xs font-bold text-on-surface focus:outline-none focus:border-primary"
          >
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {translateGradeLabel(c.grade, t)} • {translateSectionLabel(c.section, t)}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 bg-surface-container-lowest/70 border border-outline-variant/40 rounded-full px-2 py-1">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              className="p-1 rounded-full hover:bg-surface-container-high text-on-surface cursor-pointer"
              aria-label={t.prev}
            >
              <span className="material-symbols-outlined text-base">chevron_left</span>
            </button>
            <span className="text-xs font-bold text-on-surface px-2 min-w-[110px] text-center">
              {monthLabel}
            </span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              className="p-1 rounded-full hover:bg-surface-container-high text-on-surface cursor-pointer"
              aria-label={t.next}
            >
              <span className="material-symbols-outlined text-base">chevron_right</span>
            </button>
          </div>
        </div>
      </motion.section>

      {/* Calendar + Detail Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Calendar */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-on-surface">{monthLabel}</h2>
            <div className="flex items-center gap-3 text-[11px] font-bold">
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> &gt;90%
              </span>
              <span className="flex items-center gap-1 text-amber-400">
                <span className="w-2 h-2 rounded-full bg-amber-400" /> 80–89%
              </span>
              <span className="flex items-center gap-1 text-rose-400">
                <span className="w-2 h-2 rounded-full bg-rose-400" /> &lt;80%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-bold uppercase text-on-surface-variant">
            {t.weekdayShort.map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
              <div key={`empty-${idx}`} className="h-14 sm:h-16" />
            ))}
            {Array.from({ length: daysInMonth }, (_, idx) => {
              const dayNum = idx + 1;
              const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
              const record = dayLookup[dateKey];
              const pct = record ? Math.round((record.present / record.total) * 100) : null;
              const isSelected = selectedDateKey === dateKey;

              const pillTone =
                pct === null
                  ? 'text-on-surface-variant/60 bg-surface-container-lowest/30'
                  : pct >= 90
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : pct >= 80
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  : 'bg-rose-500/15 text-rose-300 border-rose-500/30';

              return (
                <button
                  key={dateKey}
                  type="button"
                  onClick={() => setSelectedDateKey(dateKey)}
                  className={`h-14 sm:h-16 rounded-2xl border p-1.5 flex flex-col items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'border-primary ring-2 ring-primary/40 bg-primary/15'
                      : 'border-outline-variant/20 hover:border-primary/40'
                  } ${pillTone}`}
                >
                  <span className="text-xs font-bold tabular-nums">{dayNum}</span>
                  {pct !== null ? (
                    <span className="text-[10px] font-extrabold tabular-nums">{pct}%</span>
                  ) : (
                    <span className="text-[10px] opacity-40">—</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Detail Panel */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {t.selectedDayDetail}
                </p>
                <h3 className="font-display text-xl font-bold text-on-surface mt-0.5">
                  {formatLocaleDate(new Date(`${selectedDateKey}T12:00:00`), {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {selectedClass ? translateGradeLabel(selectedClass.grade, t) : ''} •{' '}
                  {selectedClass ? translateSectionLabel(selectedClass.section, t) : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={handleEditRecord}
                className="px-4 py-2 rounded-full bg-primary/15 hover:bg-primary/25 text-xs font-bold text-primary flex items-center gap-1 cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-sm">edit</span>
                <span>{t.editRecord}</span>
              </button>
            </div>

            {selectedDetail ? (
              <>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                    <p className="text-[11px] font-bold text-emerald-400 uppercase">{t.present}</p>
                    <p className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                      {selectedDetail.present}
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                    <p className="text-[11px] font-bold text-amber-400 uppercase">{t.late}</p>
                    <p className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                      {selectedDetail.late}
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20">
                    <p className="text-[11px] font-bold text-rose-400 uppercase">{t.absent}</p>
                    <p className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                      {selectedDetail.absent}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    {t.notableAbsencesLates}
                  </p>
                  {selectedDetail.notableItems.length > 0 ? (
                    selectedDetail.notableItems.map((note, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-surface-container-high/50 border border-outline-variant/25 text-xs text-on-surface"
                      >
                        {note}
                      </div>
                    ))
                  ) : (
                    <div className="p-4 rounded-2xl bg-surface-container-high/40 text-xs text-on-surface-variant tabular-nums">
                      {selectedDetail.absent > 0 || selectedDetail.late > 0
                        ? `${selectedDetail.absent} ${t.absent} · ${selectedDetail.late} ${t.late}`
                        : t.punctualAttendanceMsg}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="p-6 rounded-2xl bg-surface-container-high/40 text-center space-y-2">
                <span className="material-symbols-outlined text-3xl text-on-surface-variant">
                  event_busy
                </span>
                <p className="text-sm font-semibold text-on-surface">{t.noRollCallDateTitle}</p>
                <p className="text-xs text-on-surface-variant">
                  {t.noRollCallDateSub} {selectedDateKey}.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
