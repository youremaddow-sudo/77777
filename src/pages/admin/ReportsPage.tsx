import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useMadrasa } from '../../context/MadrasaContext';
import { Scene3DEmblem } from '../../components/Scene3DEmblem';

const MONTHLY_COLLECTION_DATA = [
  { month: 'Sep', collected: 41200 },
  { month: 'Oct', collected: 44800 },
  { month: 'Nov', collected: 43500 },
  { month: 'Dec', collected: 46900 },
  { month: 'Jan', collected: 47400 },
  { month: 'Feb', collected: 48250 },
];

const WEEKLY_ATTENDANCE_TREND = [
  { week: 'Wk 1', rate: 89 },
  { week: 'Wk 2', rate: 91 },
  { week: 'Wk 3', rate: 90 },
  { week: 'Wk 4', rate: 93 },
  { week: 'Wk 5', rate: 92 },
  { week: 'Wk 6', rate: 94 },
  { week: 'Wk 7', rate: 91 },
  { week: 'Wk 8', rate: 93 },
  { week: 'Wk 9', rate: 95 },
  { week: 'Wk 10', rate: 94 },
  { week: 'Wk 11', rate: 92 },
  { week: 'Wk 12', rate: 95 },
];

export const ReportsPage: React.FC = () => {
  const { t, preferences, students, busRoutes, classes, downloadCsv } = useMadrasa();
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);
  const [hoveredWeek, setHoveredWeek] = useState<number | null>(null);

  const maxBar = 55000;
  const targetLinePct = (42000 / maxBar) * 100;

  const exportFullExcel = () => {
    downloadCsv(
      'madrasa-institutional-report.csv',
      ['Month', 'Collected ($)', 'Target ($)', 'Variance ($)'],
      MONTHLY_COLLECTION_DATA.map((m) => [m.month, m.collected, 42000, m.collected - 42000])
    );
  };

  const exportArrearsReport = () => {
    const overdue = students.filter((s) => s.amountOwed > 0);
    downloadCsv(
      'tuition-arrears-summary.csv',
      [t.colStudentId, t.colStudent, t.colGrade, t.colStatus, t.colDaysLate, t.colAmountOwed],
      overdue.map((s) => [s.studentCode, s.name, s.grade, s.feeStatus, s.daysLate, s.amountOwed])
    );
  };

  const exportBusRevenue = () => {
    downloadCsv(
      'bus-route-revenue.csv',
      [t.assignedRouteLabel, 'Bus #', t.driverPrefix, t.assignedRidersLabel, t.paidLower, t.dueLower],
      busRoutes.map((r) => {
        const riders = students.filter((s) => s.busRouteId === r.id);
        return [
          r.name,
          r.busNumber,
          r.driverName,
          riders.length,
          riders.filter((s) => s.busFeeStatus === 'Paid').length,
          riders.filter((s) => s.busFeeStatus === 'Unpaid').length,
        ];
      })
    );
  };

  const exportGradeAttendance = () => {
    downloadCsv(
      'grade-by-grade-attendance.csv',
      [t.colGrade, t.sectionLabel, t.roleTeacher, t.enrolledStudentsWord, t.present, t.late, t.absent],
      classes.map((c) => [
        c.grade,
        c.section,
        c.teacherName,
        c.studentCount,
        c.presentCount,
        c.lateCount,
        c.absentCount,
      ])
    );
  };

  // Build SVG polyline points for Attendance Trend
  const chartW = 540;
  const chartH = 180;
  const points = WEEKLY_ATTENDANCE_TREND.map((item, idx) => {
    const x = 24 + (idx / (WEEKLY_ATTENDANCE_TREND.length - 1)) * (chartW - 48);
    const y = chartH - 24 - ((item.rate - 80) / 20) * (chartH - 48);
    return { ...item, x, y };
  });
  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints = `24,${chartH - 24} ${polylinePoints} ${chartW - 24},${chartH - 24}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="flex items-center gap-4">
          <Scene3DEmblem kind="reports" className="w-16 h-16" liteMode={preferences.liteMode} />
          <div>
            <h1 className="font-display text-2xl font-extrabold text-on-surface">
              {t.reportsTitle}
            </h1>
            <p className="text-sm text-on-surface-variant mt-0.5">{t.reportsSubtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-5 py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-xs sm:text-sm font-bold text-on-surface flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg text-primary">picture_as_pdf</span>
            <span>{t.exportPdf}</span>
          </button>
          <button
            type="button"
            onClick={exportFullExcel}
            className="gold-glow-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">table_view</span>
            <span>{t.exportExcel}</span>
          </button>
        </div>
      </motion.section>

      {/* Charts Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Fee Collection Bar Chart */}
        <div className="glass-card rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-on-surface">
                {t.monthlyFeeCollection}
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">{t.monthlyFeeChartSub}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold tabular-nums">
              +17.1% YoY
            </span>
          </div>

          <div className="relative h-56 pt-6 flex items-end justify-between gap-3 px-2">
            {/* $42k Target dashed line */}
            <div
              style={{ bottom: `${targetLinePct}%` }}
              className="absolute left-0 right-0 border-t border-dashed border-primary/60 pointer-events-none flex justify-end"
            >
              <span className="text-[10px] font-bold text-primary bg-surface-container px-1.5 -mt-2.5 rounded">
                $42k
              </span>
            </div>

            {MONTHLY_COLLECTION_DATA.map((item, idx) => {
              const heightPct = (item.collected / maxBar) * 100;
              const isHovered = hoveredMonth === item.month;
              return (
                <div
                  key={item.month}
                  onMouseEnter={() => setHoveredMonth(item.month)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer"
                >
                  <span
                    className={`text-[11px] font-bold tabular-nums transition-opacity ${
                      isHovered ? 'opacity-100 text-primary' : 'opacity-70 text-on-surface-variant'
                    }`}
                  >
                    ${(item.collected / 1000).toFixed(1)}k
                  </span>
                  <div className="w-full max-w-[44px] h-40 flex items-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPct}%` }}
                      transition={{ duration: 0.55, delay: idx * 0.05, ease: 'easeOut' }}
                      className={`w-full rounded-t-xl transition-colors duration-300 ${
                        item.month === 'Feb' || isHovered
                          ? 'bg-gradient-to-t from-[#d4a537] to-[#f2c050] shadow-lg shadow-[#d4a537]/25'
                          : 'bg-secondary/45 group-hover:bg-primary/70'
                      }`}
                    />
                  </div>
                  <span className="text-xs font-bold text-on-surface-variant">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weekly Attendance Trend SVG Area Chart */}
        <div className="glass-card rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-on-surface">
                {t.weeklyAttendanceTrend}
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">{t.weeklyAttendanceSub}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold tabular-nums">
              {hoveredWeek !== null
                ? `${WEEKLY_ATTENDANCE_TREND[hoveredWeek].week}: ${WEEKLY_ATTENDANCE_TREND[hoveredWeek].rate}%`
                : '92.6%'}
            </span>
          </div>

          <div className="w-full overflow-hidden">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-52 overflow-visible">
              <defs>
                <linearGradient id="attTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f2c050" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#f2c050" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {[85, 90, 95].map((tick) => {
                const y = chartH - 24 - ((tick - 80) / 20) * (chartH - 48);
                return (
                  <g key={tick}>
                    <line
                      x1="24"
                      y1={y}
                      x2={chartW - 24}
                      y2={y}
                      stroke="currentColor"
                      strokeOpacity="0.12"
                      strokeDasharray="4 4"
                    />
                    <text
                      x="0"
                      y={y + 4}
                      fill="currentColor"
                      opacity="0.55"
                      fontSize="10"
                      fontWeight="600"
                    >
                      {tick}%
                    </text>
                  </g>
                );
              })}

              <polygon points={areaPoints} fill="url(#attTrendFill)" />
              <polyline
                fill="none"
                stroke="#f2c050"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
              />

              {points.map((pt, idx) => (
                <g
                  key={pt.week}
                  onMouseEnter={() => setHoveredWeek(idx)}
                  onMouseLeave={() => setHoveredWeek(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={hoveredWeek === idx ? 6 : 3.5}
                    fill="#f2c050"
                    stroke="#021231"
                    strokeWidth="2"
                  />
                  {idx % 2 === 0 && (
                    <text
                      x={pt.x}
                      y={chartH - 4}
                      textAnchor="middle"
                      fill="currentColor"
                      opacity="0.65"
                      fontSize="10"
                      fontWeight="600"
                    >
                      {pt.week}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* Bottom 3 Downloadable Summary Report Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="glass-card rounded-3xl p-5 flex flex-col justify-between space-y-4"
        >
          <div className="space-y-1.5">
            <span className="w-10 h-10 rounded-xl bg-error/15 text-error flex items-center justify-center">
              <span className="material-symbols-outlined">receipt</span>
            </span>
            <h3 className="font-display font-bold text-base text-on-surface pt-2">
              {t.tuitionArrearsTitle}
            </h3>
            <p className="text-xs text-on-surface-variant">{t.tuitionArrearsDesc}</p>
          </div>
          <button
            type="button"
            onClick={exportArrearsReport}
            className="w-full py-2.5 rounded-full bg-surface-container-high hover:bg-primary/20 text-xs font-bold text-on-surface hover:text-primary flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">download</span>
            <span>{t.downloadCsvLabel}</span>
          </button>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="glass-card rounded-3xl p-5 flex flex-col justify-between space-y-4"
        >
          <div className="space-y-1.5">
            <span className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined">directions_bus</span>
            </span>
            <h3 className="font-display font-bold text-base text-on-surface pt-2">
              {t.busRevenueTitle}
            </h3>
            <p className="text-xs text-on-surface-variant">{t.busRevenueDesc}</p>
          </div>
          <button
            type="button"
            onClick={exportBusRevenue}
            className="w-full py-2.5 rounded-full bg-surface-container-high hover:bg-primary/20 text-xs font-bold text-on-surface hover:text-primary flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">download</span>
            <span>{t.downloadCsvLabel}</span>
          </button>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="glass-card rounded-3xl p-5 flex flex-col justify-between space-y-4"
        >
          <div className="space-y-1.5">
            <span className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
              <span className="material-symbols-outlined">fact_check</span>
            </span>
            <h3 className="font-display font-bold text-base text-on-surface pt-2">
              {t.gradeAttendanceTitle}
            </h3>
            <p className="text-xs text-on-surface-variant">{t.gradeAttendanceDesc}</p>
          </div>
          <button
            type="button"
            onClick={exportGradeAttendance}
            className="w-full py-2.5 rounded-full bg-surface-container-high hover:bg-primary/20 text-xs font-bold text-on-surface hover:text-primary flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">download</span>
            <span>{t.downloadCsvLabel}</span>
          </button>
        </motion.div>
      </section>
    </div>
  );
};
