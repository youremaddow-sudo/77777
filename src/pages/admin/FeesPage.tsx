import React, { useMemo, useState } from 'react';
import { DESIGN_ASSETS, INITIAL_PAYMENTS } from '../../data/seedData';
import { useMadrasa } from '../../context/MadrasaContext';
import { FeeStatus, FeeType } from '../../types';
import { ResilientImage } from '../../components/ResilientImage';

export const FeesPage: React.FC = () => {
  const { payments, students, globalSearch, setGlobalSearch, setActiveModal } = useMadrasa();
  const [statusFilter, setStatusFilter] = useState<'All' | FeeStatus>('All');
  const [typeFilter, setTypeFilter] = useState<'All Types' | FeeType>('All Types');

  const initialSum = INITIAL_PAYMENTS.reduce((s, p) => s + p.amount, 0);
  const currentSum = payments.reduce((s, p) => s + p.amount, 0);
  const monthlyTotal = 48250 + Math.max(0, currentSum - initialSum);

  const paidCount = students.filter((s) => s.feeStatus === 'Paid').length;
  const partialCount = students.filter((s) => s.feeStatus === 'Partial').length;
  const overdueCount = students.filter((s) => s.feeStatus === 'Overdue').length;

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return payments.filter((p) => {
      const matchStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchType = typeFilter === 'All Types' || p.feeType === typeFilter;
      const matchSearch =
        !q ||
        p.studentName.toLowerCase().includes(q) ||
        p.receiptNumber.toLowerCase().includes(q) ||
        p.grade.toLowerCase().includes(q);
      return matchStatus && matchType && matchSearch;
    });
  }, [globalSearch, payments, statusFilter, typeFilter]);

  return (
    <div className="space-y-6">
      {/* Summary Header Card */}
      <section className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <ResilientImage
            src={DESIGN_ASSETS.feesLedger}
            alt="Fees & Payments Ledger"
            className="w-16 h-16 rounded-2xl object-contain shrink-0"
            fallbackIcon="receipt_long"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Monthly Collection Total
            </p>
            <h1 className="font-display text-3xl font-extrabold text-on-surface tabular-nums mt-0.5">
              ${monthlyTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs font-semibold">
              <span className="text-emerald-400 tabular-nums">{paidCount} Paid</span>
              <span className="text-on-surface-variant">•</span>
              <span className="text-amber-400 tabular-nums">{partialCount} Partial</span>
              <span className="text-on-surface-variant">•</span>
              <span className="text-error tabular-nums">{overdueCount} Overdue</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveModal({ type: 'record-payment' })}
          className="gold-glow-btn px-6 py-3 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 self-start lg:self-auto cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">add_card</span>
          <span>Record Payment</span>
        </button>
      </section>

      {/* Filters & Receipt Table */}
      <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Status Tabs */}
          <div className="inline-flex items-center p-1 rounded-full bg-surface-container-lowest/70 border border-outline-variant/40 self-start">
            {(['All', 'Paid', 'Partial', 'Overdue'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  statusFilter === tab
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'All Types' | FeeType)}
              className="px-4 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-xs font-bold text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="All Types">All Types</option>
              <option value="Tuition">Tuition</option>
              <option value="School Bus">School Bus</option>
              <option value="Uniform & Books">Uniform & Books</option>
            </select>

            <div className="relative w-full sm:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base">
                search
              </span>
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search receipt or student..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="border-b border-outline-variant/30 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                <th className="py-3 px-3">Receipt #</th>
                <th className="py-3 px-3">Student & Grade</th>
                <th className="py-3 px-3">Fee Type</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Method</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 text-sm">
              {filtered.map((pay) => (
                <tr key={pay.id} className="hover:bg-surface-container-high/35 transition-colors">
                  <td className="py-3.5 px-3 font-mono text-xs font-bold text-primary">
                    {pay.receiptNumber}
                  </td>
                  <td className="py-3.5 px-3">
                    <p className="font-bold text-on-surface">{pay.studentName}</p>
                    <p className="text-xs text-on-surface-variant">{pay.grade}</p>
                  </td>
                  <td className="py-3.5 px-3 text-xs font-semibold text-on-surface">
                    {pay.feeType}
                  </td>
                  <td className="py-3.5 px-3 font-display font-extrabold text-on-surface tabular-nums">
                    ${pay.amount.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-3 text-xs text-on-surface-variant">{pay.method}</td>
                  <td className="py-3.5 px-3 text-xs text-on-surface-variant">{pay.dateLabel}</td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        pay.status === 'Paid'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : pay.status === 'Partial'
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-error/15 text-error'
                      }`}
                    >
                      {pay.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: 'receipt', paymentId: pay.id })}
                      className="px-3 py-1.5 rounded-full bg-surface-container-high hover:bg-primary/20 text-xs font-bold text-on-surface hover:text-primary transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">receipt</span>
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-sm text-on-surface-variant">
                    No fee transactions match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
