import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DESIGN_ASSETS } from '../../data/seedData';
import { translateBusFeeStatus, translateGradeLabel, translateSectionLabel } from '../../i18n';
import { useMadrasa } from '../../context/MadrasaContext';
import {
  buildGuardianWhatsAppMessage,
  buildWhatsAppHref,
  normalizeTelHref,
} from '../../utils/contactLinks';
import { ResilientImage } from '../../components/ResilientImage';

export const BusPage: React.FC = () => {
  const { t, preferences, workspace, busRoutes, students, globalSearch, setActiveModal } = useMadrasa();
  const [selectedRouteId, setSelectedRouteId] = useState<string>(busRoutes[0]?.id || 'route-a');

  const activeRoute = busRoutes.find((r) => r.id === selectedRouteId) || busRoutes[0];
  const q = globalSearch.trim().toLowerCase();

  const routeRiders = students.filter(
    (s) =>
      s.busRouteId === activeRoute?.id &&
      (!q || s.name.toLowerCase().includes(q) || s.busStop.toLowerCase().includes(q))
  );

  const totalRiders = students.filter((s) => Boolean(s.busRouteId)).length;
  const unpaidBusCount = students.filter((s) => s.busRouteId && s.busFeeStatus === 'Unpaid').length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="flex items-center gap-4">
          <ResilientImage
            src={DESIGN_ASSETS.schoolBus}
            alt={t.busTitle}
            className="w-16 h-16 rounded-2xl object-cover shrink-0"
            fallbackIcon="directions_bus"
            enable3D
            liteMode={preferences.liteMode}
          />
          <div>
            <h1 className="font-display text-2xl font-extrabold text-on-surface">{t.busTitle}</h1>
            <p className="text-sm text-on-surface-variant mt-0.5 tabular-nums">
              {busRoutes.length} {t.activeRoutesLabel} · {totalRiders} {t.assignedRidersLabel} ·{' '}
              <span className="text-amber-400 font-semibold">
                {unpaidBusCount} {t.unpaidBusFeesLabel}
              </span>
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => setActiveModal({ type: 'manage-bus', routeId: activeRoute?.id })}
          className="gold-glow-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 self-start lg:self-auto cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">person_add</span>
          <span>{t.addStudentToRoute}</span>
        </motion.button>
      </motion.section>

      {/* 4 Route Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {busRoutes.map((route) => {
          const riders = students.filter((s) => s.busRouteId === route.id);
          const paidRiders = riders.filter((s) => s.busFeeStatus === 'Paid').length;
          const unpaidRiders = riders.filter((s) => s.busFeeStatus === 'Unpaid').length;
          const isSelected = route.id === activeRoute?.id;

          return (
            <motion.button
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              key={route.id}
              type="button"
              onClick={() => setSelectedRouteId(route.id)}
              className={`glass-card rounded-3xl p-5 text-left transition-all space-y-4 cursor-pointer ${
                isSelected
                  ? 'border-primary/70 ring-1 ring-primary/40 bg-surface-container-high/80'
                  : 'hover:border-primary/35'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="w-10 h-10 rounded-xl bg-primary/15 text-primary font-display font-extrabold text-base flex items-center justify-center">
                  {route.code}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest/70 text-[11px] font-mono font-bold text-on-surface-variant">
                  {route.busNumber}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-on-surface">{route.name}</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {t.driverPrefix}: {route.driverName}
                </p>
              </div>

              <div className="pt-2 border-t border-outline-variant/25 flex items-center justify-between text-xs">
                <span className="font-bold text-on-surface tabular-nums">
                  {riders.length} / {route.capacity} {t.ridersWord}
                </span>
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="text-emerald-400 font-bold">
                    {paidRiders} {t.paidLower}
                  </span>
                  {unpaidRiders > 0 && (
                    <span className="text-error font-bold">
                      {unpaidRiders} {t.dueLower}
                    </span>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* Selected Route Roster Table */}
      {activeRoute && (
        <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-on-surface">
                {activeRoute.name} — {t.assignedRidersTitle}
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {activeRoute.busNumber} · {t.driverPrefix}: {activeRoute.driverName}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold self-start sm:self-auto tabular-nums">
              {routeRiders.length} {t.activeStudentsCount}
            </span>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="border-b border-outline-variant/30 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                  <th className="py-3 px-3">{t.colStudentGrade}</th>
                  <th className="py-3 px-3">{t.colStopLocation}</th>
                  <th className="py-3 px-3">{t.colGuardianContact}</th>
                  <th className="py-3 px-3">{t.colBusFeeStatus}</th>
                  <th className="py-3 px-3 text-right">{t.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-sm">
                {routeRiders.map((stu) => {
                  const telUrl = normalizeTelHref(stu.guardianPhone);
                  const waUrl = buildWhatsAppHref(
                    stu.guardianPhone,
                    buildGuardianWhatsAppMessage({
                      language: preferences.language,
                      guardianName: stu.guardianName,
                      studentName: stu.name,
                      amountOwed: stu.busFeeStatus === 'Unpaid' ? 45 : stu.amountOwed,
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
                            <p className="text-xs text-on-surface-variant">
                              {translateGradeLabel(stu.grade, t)} · {translateSectionLabel(stu.section, t)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-sm text-on-surface">{stu.busStop}</td>
                      <td className="py-3.5 px-3">
                        <p className="text-xs font-semibold text-on-surface">{stu.guardianName}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="font-mono text-xs text-on-surface-variant">
                            {stu.guardianPhone}
                          </span>
                          <a
                            href={telUrl}
                            className="p-1 rounded-full bg-surface-container-high hover:bg-primary/20 text-primary transition-colors"
                            title={t.call}
                          >
                            <span className="material-symbols-outlined text-xs">call</span>
                          </a>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 transition-colors"
                            title={t.whatsapp}
                          >
                            <span className="material-symbols-outlined text-xs">chat</span>
                          </a>
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            stu.busFeeStatus === 'Paid'
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-error/15 text-error'
                          }`}
                        >
                          {translateBusFeeStatus(stu.busFeeStatus, t)}
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="flex items-center justify-end gap-2">
                          {stu.busFeeStatus === 'Unpaid' && (
                            <button
                              type="button"
                              onClick={() =>
                                setActiveModal({
                                  type: 'record-payment',
                                  preselectedStudentId: stu.id,
                                  defaultFeeType: 'School Bus',
                                })
                              }
                              className="px-3 py-1.5 rounded-full bg-primary/15 hover:bg-primary/25 text-xs font-bold text-primary cursor-pointer"
                            >
                              {t.collectFee}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setActiveModal({
                                type: 'manage-bus',
                                studentId: stu.id,
                                routeId: activeRoute.id,
                              })
                            }
                            className="px-3 py-1.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface cursor-pointer"
                          >
                            {t.manageBtn}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {routeRiders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-sm text-on-surface-variant">
                      {t.noRidersAssigned}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
