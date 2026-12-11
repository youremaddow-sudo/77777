import React, { useState } from 'react';
import { DESIGN_ASSETS } from '../../data/seedData';
import { useMadrasa } from '../../context/MadrasaContext';
import { ResilientImage } from '../../components/ResilientImage';

export const BusPage: React.FC = () => {
  const { busRoutes, students, globalSearch, setActiveModal } = useMadrasa();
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
      <section className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <ResilientImage
            src={DESIGN_ASSETS.schoolBus}
            alt="School Bus Fleet"
            className="w-16 h-16 rounded-2xl object-contain shrink-0"
            fallbackIcon="directions_bus"
          />
          <div>
            <h1 className="font-display text-2xl font-extrabold text-on-surface">
              School Bus & Routes
            </h1>
            <p className="text-sm text-on-surface-variant mt-0.5 tabular-nums">
              {busRoutes.length} Active Routes · {totalRiders} assigned riders ·{' '}
              <span className="text-amber-400 font-semibold">{unpaidBusCount} unpaid bus fees</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveModal({ type: 'manage-bus', routeId: activeRoute?.id })}
          className="gold-glow-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 self-start lg:self-auto cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">person_add</span>
          <span>Add Student to Route</span>
        </button>
      </section>

      {/* 4 Route Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {busRoutes.map((route) => {
          const riders = students.filter((s) => s.busRouteId === route.id);
          const paidRiders = riders.filter((s) => s.busFeeStatus === 'Paid').length;
          const unpaidRiders = riders.filter((s) => s.busFeeStatus === 'Unpaid').length;
          const isSelected = route.id === activeRoute?.id;

          return (
            <button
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
                  Driver: {route.driverName}
                </p>
              </div>

              <div className="pt-2 border-t border-outline-variant/25 flex items-center justify-between text-xs">
                <span className="font-bold text-on-surface tabular-nums">
                  {riders.length} / {route.capacity} riders
                </span>
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="text-emerald-400 font-bold">{paidRiders} paid</span>
                  {unpaidRiders > 0 && (
                    <span className="text-error font-bold">{unpaidRiders} due</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Selected Route Roster Table */}
      {activeRoute && (
        <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-on-surface">
                {activeRoute.name} — Assigned Riders
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {activeRoute.busNumber} · Driver: {activeRoute.driverName}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold self-start sm:self-auto tabular-nums">
              {routeRiders.length} Active Students
            </span>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-outline-variant/30 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                  <th className="py-3 px-3">Student & Grade</th>
                  <th className="py-3 px-3">Stop Location</th>
                  <th className="py-3 px-3">Guardian Contact</th>
                  <th className="py-3 px-3">Bus Fee Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-sm">
                {routeRiders.map((stu) => (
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
                            {stu.grade} · Section {stu.section}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-sm text-on-surface">{stu.busStop}</td>
                    <td className="py-3.5 px-3">
                      <p className="text-xs font-semibold text-on-surface">{stu.guardianName}</p>
                      <p className="font-mono text-xs text-on-surface-variant">
                        {stu.guardianPhone}
                      </p>
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          stu.busFeeStatus === 'Paid'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-error/15 text-error'
                        }`}
                      >
                        {stu.busFeeStatus}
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
                            Collect Fee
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
                          Manage
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {routeRiders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-sm text-on-surface-variant">
                      No riders assigned to this route yet.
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
