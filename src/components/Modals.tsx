import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  translateBusFeeStatus,
  translateFeeStatus,
  translateFeeType,
  translateGradeLabel,
  translatePaymentMethod,
  translateSectionLabel,
} from '../i18n';
import { useMadrasa } from '../context/MadrasaContext';
import { BusFeeStatus, FeeStatus, FeeType, PaymentMethod, StudentRecord } from '../types';
import {
  buildGuardianWhatsAppMessage,
  buildWhatsAppHref,
  normalizeTelHref,
} from '../utils/contactLinks';
import { ResilientImage } from './ResilientImage';

export const ModalsHost: React.FC = () => {
  const { activeModal, setActiveModal } = useMadrasa();

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
        >
          <motion.div
            key={activeModal.type}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="w-full flex items-center justify-center"
          >
            {activeModal.type === 'add-student' && <AddStudentModal onClose={() => setActiveModal(null)} />}
            {activeModal.type === 'record-payment' && (
              <RecordPaymentModal
                preselectedStudentId={activeModal.preselectedStudentId}
                defaultFeeType={activeModal.defaultFeeType}
                onClose={() => setActiveModal(null)}
              />
            )}
            {activeModal.type === 'student-profile' && (
              <StudentProfileModal studentId={activeModal.studentId} onClose={() => setActiveModal(null)} />
            )}
            {activeModal.type === 'receipt' && (
              <ReceiptModal paymentId={activeModal.paymentId} onClose={() => setActiveModal(null)} />
            )}
            {activeModal.type === 'manage-bus' && (
              <ManageBusModal
                initialStudentId={activeModal.studentId}
                initialRouteId={activeModal.routeId}
                onClose={() => setActiveModal(null)}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const AddStudentModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t, addStudent, busRoutes } = useMadrasa();
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('Grade 4');
  const [section, setSection] = useState('A');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('+251 91 ');
  const [busRouteId, setBusRouteId] = useState('');
  const [busStop, setBusStop] = useState('');
  const [initialOwed, setInitialOwed] = useState('0');
  const [feeStatus, setFeeStatus] = useState<FeeStatus>('Paid');
  const [saving, setSaving] = useState(false);

  const handleOwedChange = (val: string) => {
    setInitialOwed(val);
    const num = Number(val) || 0;
    if (num <= 0) {
      setFeeStatus('Paid');
    } else if (feeStatus === 'Paid') {
      setFeeStatus('Partial');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !guardianName.trim()) return;
    setSaving(true);
    try {
      await addStudent({
        name,
        grade,
        section,
        guardianName,
        guardianPhone,
        busRouteId,
        busStop,
        initialOwed: Number(initialOwed) || 0,
        feeStatus,
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl w-full max-w-lg p-6 sm:p-8 space-y-6 border border-outline-variant/40 max-h-[90vh] overflow-y-auto custom-scrollbar">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-xl font-bold text-on-surface">{t.enrollNewStudentTitle}</h3>
          <p className="text-xs text-on-surface-variant mt-0.5">{t.enrollNewStudentSub}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
          aria-label={t.close}
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            {t.studentFullNameLabel}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Halima Abdirashid"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.gradeWord}
            </label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              {Array.from({ length: 8 }, (_, idx) => `Grade ${idx + 1}`).map((g) => (
                <option key={g} value={g}>
                  {translateGradeLabel(g, t)}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.sectionLabel}
            </label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              {['A', 'B', 'C'].map((sec) => (
                <option key={sec} value={sec}>
                  {translateSectionLabel(sec, t)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.guardianNameLabel}
            </label>
            <input
              type="text"
              required
              value={guardianName}
              onChange={(e) => setGuardianName(e.target.value)}
              placeholder="Abdirashid Farah"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.guardianPhoneLabel}
            </label>
            <input
              type="tel"
              required
              value={guardianPhone}
              onChange={(e) => setGuardianPhone(e.target.value)}
              placeholder="+251 91 234 5678"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.schoolBusRouteLabel}
            </label>
            <select
              value={busRouteId}
              onChange={(e) => setBusRouteId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="">{t.noBusRequired}</option>
              {busRoutes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.initialBalanceOwedLabel}
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={initialOwed}
              onChange={(e) => handleOwedChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface tabular-nums focus:outline-none focus:border-primary"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.colFeeStatus}
            </label>
            <select
              value={feeStatus}
              onChange={(e) => setFeeStatus(e.target.value as FeeStatus)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              {(['Paid', 'Partial', 'Overdue'] as FeeStatus[]).map((st) => (
                <option key={st} value={st}>
                  {translateFeeStatus(st, t)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {busRouteId && (
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.pickupStopLabel}
            </label>
            <input
              type="text"
              value={busStop}
              onChange={(e) => setBusStop(e.target.value)}
              placeholder="Shiro Meda Gate 2"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full text-xs font-bold text-on-surface-variant hover:bg-surface-container-high cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="gold-glow-btn px-6 py-2.5 rounded-full text-xs font-extrabold cursor-pointer disabled:opacity-60"
          >
            {saving ? t.enrollingBtn : t.enrollStudentBtn}
          </button>
        </div>
      </form>
    </div>
  );
};

const RecordPaymentModal: React.FC<{
  preselectedStudentId?: string;
  defaultFeeType?: FeeType;
  onClose: () => void;
}> = ({ preselectedStudentId, defaultFeeType, onClose }) => {
  const { t, students, recordPayment, setActiveModal } = useMadrasa();
  const initialStudent =
    students.find((s) => s.id === preselectedStudentId) ||
    students.find((s) => s.amountOwed > 0) ||
    students[0];

  const [studentId, setStudentId] = useState(initialStudent?.id || '');
  const [feeType, setFeeType] = useState<FeeType>(defaultFeeType || 'Tuition');
  const [amount, setAmount] = useState(
    defaultFeeType === 'School Bus'
      ? '45'
      : String(initialStudent && initialStudent.amountOwed > 0 ? initialStudent.amountOwed : 150)
  );
  const [method, setMethod] = useState<PaymentMethod>('Bank Transfer');
  const [saving, setSaving] = useState(false);

  const selectedStudent = students.find((s) => s.id === studentId);

  const handleStudentChange = (nextId: string) => {
    setStudentId(nextId);
    const stu = students.find((s) => s.id === nextId);
    if (stu && stu.amountOwed > 0 && feeType !== 'School Bus') {
      setAmount(String(stu.amountOwed));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!studentId || !Number.isFinite(numericAmount) || numericAmount <= 0) return;
    setSaving(true);
    try {
      const created = await recordPayment({
        studentId,
        feeType,
        amount: numericAmount,
        method,
      });
      if (created) {
        setActiveModal({ type: 'receipt', paymentId: created.id });
      } else {
        onClose();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl w-full max-w-md p-6 sm:p-8 space-y-6 border border-outline-variant/40 max-h-[90vh] overflow-y-auto custom-scrollbar">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-xl font-bold text-on-surface">{t.recordFeePaymentTitle}</h3>
          <p className="text-xs text-on-surface-variant mt-0.5">{t.recordFeePaymentSub}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
          aria-label={t.close}
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            {t.studentLabel}
          </label>
          <select
            value={studentId}
            onChange={(e) => handleStudentChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({translateGradeLabel(s.grade, t)} {s.section}){' '}
                {s.amountOwed > 0 ? `— ${t.owesPrefix} $${s.amountOwed}` : ''}
              </option>
            ))}
          </select>
        </div>

        {selectedStudent && (
          <div className="p-3 rounded-xl bg-surface-container-high/50 border border-outline-variant/30 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">{t.currentOutstandingBalance}</span>
              <span
                className={`font-bold tabular-nums ${
                  selectedStudent.amountOwed > 0 ? 'text-error' : 'text-emerald-400'
                }`}
              >
                ${selectedStudent.amountOwed.toFixed(2)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedStudent.amountOwed > 0 && (
                <button
                  type="button"
                  onClick={() => setAmount(String(selectedStudent.amountOwed))}
                  className="px-2.5 py-1 rounded-full bg-primary/15 hover:bg-primary/25 text-[11px] font-bold text-primary tabular-nums cursor-pointer"
                >
                  ${selectedStudent.amountOwed}
                </button>
              )}
              {[45, 75, 100, 150].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(String(preset))}
                  className="px-2.5 py-1 rounded-full bg-surface-container-highest hover:bg-primary/15 text-[11px] font-bold text-on-surface tabular-nums cursor-pointer"
                >
                  ${preset}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.feeTypeLabel}
            </label>
            <select
              value={feeType}
              onChange={(e) => setFeeType(e.target.value as FeeType)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              {(['Tuition', 'School Bus', 'Uniform & Books'] as FeeType[]).map((ft) => (
                <option key={ft} value={ft}>
                  {translateFeeType(ft, t)}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              {t.amountLabel}
            </label>
            <input
              type="number"
              min="1"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface tabular-nums focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            {t.paymentMethodLabel}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['Bank Transfer', 'Card', 'Cash', 'Mobile Money'] as PaymentMethod[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  method === m
                    ? 'active-nav-pill text-primary border-primary/50'
                    : 'bg-surface-container-lowest/50 border-outline-variant/30 text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {translatePaymentMethod(m, t)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full text-xs font-bold text-on-surface-variant hover:bg-surface-container-high cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="gold-glow-btn px-6 py-2.5 rounded-full text-xs font-extrabold cursor-pointer disabled:opacity-60"
          >
            {saving ? t.recordingBtn : t.recordAndIssueReceipt}
          </button>
        </div>
      </form>
    </div>
  );
};

const StudentProfileModal: React.FC<{ studentId: string; onClose: () => void }> = ({
  studentId,
  onClose,
}) => {
  const {
    t,
    preferences,
    workspace,
    students,
    busRoutes,
    updateStudent,
    deleteStudent,
    sendReminder,
    setActiveModal,
    showToast,
  } = useMadrasa();
  const student = students.find((s) => s.id === studentId);
  const [editing, setEditing] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState<StudentRecord | null>(student || null);

  useEffect(() => {
    setDraft(student || null);
  }, [student]);

  if (!student || !draft) return null;

  const route = busRoutes.find((r) => r.id === student.busRouteId);

  const handleSave = async () => {
    setSaving(true);
    try {
      const normalizedOwed = Math.max(0, Number(draft.amountOwed) || 0);
      const nextStatus: FeeStatus =
        normalizedOwed === 0 ? 'Paid' : draft.feeStatus === 'Paid' ? 'Partial' : draft.feeStatus;
      const updatedRecord: StudentRecord = {
        ...draft,
        amountOwed: normalizedOwed,
        feeStatus: nextStatus,
        daysLate: normalizedOwed === 0 ? 0 : draft.daysLate,
      };
      await updateStudent(updatedRecord);
      setEditing(false);
      showToast(t.toastProfileUpdatedTitle, updatedRecord.name, 'success');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteStudent(student.id);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  const whatsappUrl = buildWhatsAppHref(
    student.guardianPhone,
    buildGuardianWhatsAppMessage({
      language: preferences.language,
      guardianName: student.guardianName,
      studentName: student.name,
      amountOwed: student.amountOwed,
      schoolName: workspace.name,
    })
  );
  const telUrl = normalizeTelHref(student.guardianPhone);

  return (
    <div className="glass-card rounded-3xl w-full max-w-xl p-6 sm:p-8 space-y-6 border border-outline-variant/40 max-h-[90vh] overflow-y-auto custom-scrollbar">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <ResilientImage
            src={student.avatarUrl}
            alt={student.name}
            className="w-16 h-16 rounded-2xl object-cover border border-primary/40"
            fallbackText={student.name}
          />
          <div>
            <span className="font-mono text-xs text-primary font-bold">{student.studentCode}</span>
            <h3 className="font-display text-xl font-bold text-on-surface">{student.name}</h3>
            <p className="text-xs text-on-surface-variant">
              {translateGradeLabel(student.grade, t)} • {translateSectionLabel(student.section, t)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
          aria-label={t.close}
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {editing ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-1 space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">
                {t.fullNameLabel}
              </label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">
                {t.gradeWord}
              </label>
              <select
                value={draft.grade}
                onChange={(e) => setDraft({ ...draft, grade: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
              >
                {Array.from({ length: 8 }, (_, idx) => `Grade ${idx + 1}`).map((g) => (
                  <option key={g} value={g}>
                    {translateGradeLabel(g, t)}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">
                {t.sectionLabel}
              </label>
              <select
                value={draft.section}
                onChange={(e) => setDraft({ ...draft, section: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
              >
                {['A', 'B', 'C'].map((sec) => (
                  <option key={sec} value={sec}>
                    {translateSectionLabel(sec, t)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">
                {t.colAmountOwed} ($)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={draft.amountOwed}
                onChange={(e) =>
                  setDraft({ ...draft, amountOwed: Math.max(0, Number(e.target.value) || 0) })
                }
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface tabular-nums"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">
                {t.colFeeStatus}
              </label>
              <select
                value={draft.feeStatus}
                onChange={(e) => setDraft({ ...draft, feeStatus: e.target.value as FeeStatus })}
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
              >
                {(['Paid', 'Partial', 'Overdue'] as FeeStatus[]).map((st) => (
                  <option key={st} value={st}>
                    {translateFeeStatus(st, t)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">
                {t.guardianNameLabel}
              </label>
              <input
                type="text"
                value={draft.guardianName}
                onChange={(e) => setDraft({ ...draft, guardianName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">
                {t.guardianPhoneLabel}
              </label>
              <input
                type="tel"
                value={draft.guardianPhone}
                onChange={(e) => setDraft({ ...draft, guardianPhone: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="px-4 py-2 rounded-full text-xs font-bold text-on-surface-variant hover:bg-surface-container-high cursor-pointer"
            >
              {t.cancel}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="gold-glow-btn px-5 py-2 rounded-full text-xs font-extrabold cursor-pointer disabled:opacity-60"
            >
              {saving ? t.saving : t.saveChanges}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-surface-container-high/50 border border-outline-variant/25 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                {t.feeStandingLabel}
              </p>
              <p className="text-lg font-display font-extrabold text-on-surface tabular-nums">
                {student.amountOwed > 0
                  ? `$${student.amountOwed.toFixed(2)} ${t.owedSuffix}`
                  : t.accountClear}
              </p>
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  student.feeStatus === 'Paid'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : student.feeStatus === 'Partial'
                    ? 'bg-amber-500/15 text-amber-400'
                    : 'bg-error/15 text-error'
                }`}
              >
                {translateFeeStatus(student.feeStatus, t)}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container-high/50 border border-outline-variant/25 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                {t.schoolBusLabel}
              </p>
              <p className="text-sm font-bold text-on-surface">
                {route ? route.name : t.notEnrolledBus}
              </p>
              <p className="text-xs text-on-surface-variant">
                {student.busRouteId ? student.busStop : t.notEnrolledBus}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface-container-lowest/50 border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                {t.primaryGuardianLabel}
              </p>
              <p className="text-sm font-bold text-on-surface mt-0.5">{student.guardianName}</p>
              <p className="text-xs text-on-surface-variant font-mono mt-0.5">
                {student.guardianPhone}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={telUrl}
                className="px-3.5 py-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-sm text-primary">call</span>
                <span>{t.call}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-xs font-bold text-emerald-400 flex items-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-sm">chat</span>
                <span>{t.whatsapp}</span>
              </a>
              <button
                type="button"
                onClick={() => void sendReminder(student.id)}
                className="px-3.5 py-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm text-primary">notifications</span>
                <span>{t.remind}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/25">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="px-4 py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface cursor-pointer"
              >
                {t.editProfile}
              </button>
              {!confirmingDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(true)}
                  className="px-4 py-2.5 rounded-full bg-error/15 hover:bg-error/25 text-xs font-bold text-error flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                  <span>{t.deleteLabel}</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => void handleDelete()}
                    className="px-3.5 py-2 rounded-full bg-error text-on-error text-xs font-extrabold cursor-pointer disabled:opacity-60"
                  >
                    {t.confirmDelete}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingDelete(false)}
                    className="px-3 py-2 rounded-full bg-surface-container-high text-xs font-bold text-on-surface-variant cursor-pointer"
                  >
                    {t.cancel}
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveModal({
                    type: 'manage-bus',
                    studentId: student.id,
                    routeId: student.busRouteId || 'route-a',
                  })
                }
                className="px-4 py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface cursor-pointer"
              >
                {t.manageBusBtn}
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveModal({
                    type: 'record-payment',
                    preselectedStudentId: student.id,
                  })
                }
                className="gold-glow-btn px-5 py-2.5 rounded-full text-xs font-extrabold cursor-pointer"
              >
                {t.recordPayment}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const ReceiptModal: React.FC<{ paymentId: string; onClose: () => void }> = ({ paymentId, onClose }) => {
  const { t, payments, workspace, deletePayment } = useMadrasa();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const payment = payments.find((p) => p.id === paymentId);
  if (!payment) return null;

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deletePayment(payment.id);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl w-full max-w-md p-6 sm:p-8 space-y-6 border border-primary/35">
      <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
            {t.officialFeeReceipt}
          </p>
          <h3 className="font-mono text-lg font-bold text-on-surface mt-0.5">
            {payment.receiptNumber}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
          aria-label={t.close}
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-on-surface-variant">{t.institutionLabel}</span>
          <span className="font-bold text-on-surface">{workspace.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">{t.studentLabel}</span>
          <span className="font-bold text-on-surface">{payment.studentName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">{t.gradeSectionLabel}</span>
          <span className="font-semibold text-on-surface">{payment.grade}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">{t.feeCategoryLabel}</span>
          <span className="font-semibold text-on-surface">
            {translateFeeType(payment.feeType, t)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">{t.paymentMethodLabel}</span>
          <span className="font-semibold text-on-surface">
            {translatePaymentMethod(payment.method, t)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">{t.dateIssuedLabel}</span>
          <span className="font-semibold text-on-surface">{payment.dateLabel}</span>
        </div>
        <div className="pt-3 border-t border-outline-variant/30 flex justify-between items-center">
          <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            {t.totalPaidLabel}
          </span>
          <span className="font-display text-2xl font-extrabold text-primary tabular-nums">
            ${payment.amount.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        {!confirmingDelete ? (
          <button
            type="button"
            onClick={() => setConfirmingDelete(true)}
            className="px-3.5 py-2 rounded-full bg-error/15 hover:bg-error/25 text-xs font-bold text-error flex items-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">delete</span>
            <span>{t.deleteLabel}</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={deleting}
              onClick={() => void handleDelete()}
              className="px-3.5 py-2 rounded-full bg-error text-on-error text-xs font-extrabold cursor-pointer disabled:opacity-60"
            >
              {t.confirmDelete}
            </button>
            <button
              type="button"
              onClick={() => setConfirmingDelete(false)}
              className="px-3 py-2 rounded-full bg-surface-container-high text-xs font-bold text-on-surface-variant cursor-pointer"
            >
              {t.cancel}
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">print</span>
            <span>{t.printReceipt}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="gold-glow-btn px-5 py-2.5 rounded-full text-xs font-extrabold cursor-pointer"
          >
            {t.done}
          </button>
        </div>
      </div>
    </div>
  );
};

const ManageBusModal: React.FC<{
  initialStudentId?: string;
  initialRouteId?: string;
  onClose: () => void;
}> = ({ initialStudentId, initialRouteId, onClose }) => {
  const { t, students, busRoutes, assignBusRider } = useMadrasa();
  const [studentId, setStudentId] = useState(initialStudentId || students[0]?.id || '');
  const currentStudent = students.find((s) => s.id === studentId);
  const [busRouteId, setBusRouteId] = useState(
    initialRouteId ?? currentStudent?.busRouteId ?? 'route-a'
  );
  const [busStop, setBusStop] = useState(
    currentStudent?.busStop && currentStudent.busStop !== 'No Bus Assigned'
      ? currentStudent.busStop
      : 'Shiro Meda Gate 2'
  );
  const [busFeeStatus, setBusFeeStatus] = useState<BusFeeStatus>(
    currentStudent?.busFeeStatus && currentStudent.busFeeStatus !== 'None'
      ? currentStudent.busFeeStatus
      : 'Paid'
  );

  const handleStudentChange = (nextId: string) => {
    setStudentId(nextId);
    const nextStu = students.find((s) => s.id === nextId);
    if (nextStu) {
      setBusRouteId(nextStu.busRouteId || initialRouteId || 'route-a');
      setBusStop(
        nextStu.busStop && nextStu.busStop !== 'No Bus Assigned'
          ? nextStu.busStop
          : 'Shiro Meda Gate 2'
      );
      setBusFeeStatus(
        nextStu.busFeeStatus && nextStu.busFeeStatus !== 'None' ? nextStu.busFeeStatus : 'Paid'
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId) return;
    await assignBusRider({ studentId, busRouteId, busStop, busFeeStatus });
    onClose();
  };

  return (
    <div className="glass-card rounded-3xl w-full max-w-md p-6 sm:p-8 space-y-6 border border-outline-variant/40">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-xl font-bold text-on-surface">{t.manageBusTitle}</h3>
          <p className="text-xs text-on-surface-variant mt-0.5">{t.manageBusSub}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
          aria-label={t.close}
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            {t.studentLabel}
          </label>
          <select
            value={studentId}
            onChange={(e) => handleStudentChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({translateGradeLabel(s.grade, t)})
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            {t.assignedRouteLabel}
          </label>
          <select
            value={busRouteId}
            onChange={(e) => setBusRouteId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
          >
            <option value="">{t.removeFromBus}</option>
            {busRoutes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} ({r.busNumber})
              </option>
            ))}
          </select>
        </div>

        {busRouteId && (
          <>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {t.stopLocationLabel}
              </label>
              <input
                type="text"
                required
                value={busStop}
                onChange={(e) => setBusStop(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {t.busFeeStatusLabel}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Paid', 'Unpaid'] as BusFeeStatus[]).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setBusFeeStatus(status)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                      busFeeStatus === status
                        ? 'active-nav-pill text-primary border-primary/50'
                        : 'bg-surface-container-lowest/50 border-outline-variant/30 text-on-surface-variant'
                    }`}
                  >
                    {translateBusFeeStatus(status, t)}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full text-xs font-bold text-on-surface-variant hover:bg-surface-container-high cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            className="gold-glow-btn px-6 py-2.5 rounded-full text-xs font-extrabold cursor-pointer"
          >
            {t.saveAssignment}
          </button>
        </div>
      </form>
    </div>
  );
};
