import React, { useEffect, useState } from 'react';
import { useMadrasa } from '../context/MadrasaContext';
import { BusFeeStatus, FeeType, PaymentMethod, StudentRecord } from '../types';
import { ResilientImage } from './ResilientImage';

export const ModalsHost: React.FC = () => {
  const { activeModal, setActiveModal } = useMadrasa();

  if (!activeModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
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
    </div>
  );
};

const AddStudentModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { addStudent, busRoutes } = useMadrasa();
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('Grade 4');
  const [section, setSection] = useState('A');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('+251 91 ');
  const [busRouteId, setBusRouteId] = useState('');
  const [busStop, setBusStop] = useState('');
  const [initialOwed, setInitialOwed] = useState('0');
  const [saving, setSaving] = useState(false);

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
          <h3 className="font-display text-xl font-bold text-on-surface">Enroll New Student</h3>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Create an institutional student profile and guardian contact record
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            Student Full Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Halima Abdirashid"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Grade
            </label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              {Array.from({ length: 8 }, (_, idx) => `Grade ${idx + 1}`).map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Section
            </label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Guardian Name
            </label>
            <input
              type="text"
              required
              value={guardianName}
              onChange={(e) => setGuardianName(e.target.value)}
              placeholder="e.g. Abdirashid Farah"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Guardian Phone
            </label>
            <input
              type="text"
              required
              value={guardianPhone}
              onChange={(e) => setGuardianPhone(e.target.value)}
              placeholder="+251 91 234 5678"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              School Bus Route
            </label>
            <select
              value={busRouteId}
              onChange={(e) => setBusRouteId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="">No Bus Required</option>
              {busRoutes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Initial Balance Owed ($)
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={initialOwed}
              onChange={(e) => setInitialOwed(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface tabular-nums focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {busRouteId && (
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Pickup / Drop-off Stop
            </label>
            <input
              type="text"
              value={busStop}
              onChange={(e) => setBusStop(e.target.value)}
              placeholder="e.g. Shiro Meda Gate 2"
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
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="gold-glow-btn px-6 py-2.5 rounded-full text-xs font-extrabold cursor-pointer disabled:opacity-60"
          >
            {saving ? 'Enrolling...' : 'Enroll Student'}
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
  const { students, recordPayment, setActiveModal } = useMadrasa();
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
    if (!studentId || !numericAmount || numericAmount <= 0) return;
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
    <div className="glass-card rounded-3xl w-full max-w-md p-6 sm:p-8 space-y-6 border border-outline-variant/40">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-xl font-bold text-on-surface">Record Fee Payment</h3>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Generates a numbered receipt and updates student balance
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            Student
          </label>
          <select
            value={studentId}
            onChange={(e) => handleStudentChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.grade}
                {s.section}) {s.amountOwed > 0 ? `— Owes $${s.amountOwed}` : ''}
              </option>
            ))}
          </select>
        </div>

        {selectedStudent && (
          <div className="p-3 rounded-xl bg-surface-container-high/50 border border-outline-variant/30 flex items-center justify-between text-xs">
            <span className="text-on-surface-variant">Current Outstanding Balance</span>
            <span
              className={`font-bold tabular-nums ${
                selectedStudent.amountOwed > 0 ? 'text-error' : 'text-emerald-400'
              }`}
            >
              ${selectedStudent.amountOwed.toFixed(2)}
            </span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Fee Type
            </label>
            <select
              value={feeType}
              onChange={(e) => setFeeType(e.target.value as FeeType)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="Tuition">Tuition</option>
              <option value="School Bus">School Bus</option>
              <option value="Uniform & Books">Uniform & Books</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Amount ($)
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
            Payment Method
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
                {m}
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
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="gold-glow-btn px-6 py-2.5 rounded-full text-xs font-extrabold cursor-pointer disabled:opacity-60"
          >
            {saving ? 'Recording...' : 'Record & Issue Receipt'}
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
  const { students, busRoutes, updateStudent, sendReminder, setActiveModal, showToast } = useMadrasa();
  const student = students.find((s) => s.id === studentId);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<StudentRecord | null>(student || null);

  useEffect(() => {
    setDraft(student || null);
  }, [student]);

  if (!student || !draft) return null;

  const route = busRoutes.find((r) => r.id === student.busRouteId);

  const handleSave = async () => {
    await updateStudent(draft);
    setEditing(false);
    showToast('Profile Updated', `Saved changes for ${draft.name}`, 'success');
  };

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
              {student.grade} • Section {student.section}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {editing ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">Name</label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">Grade</label>
              <select
                value={draft.grade}
                onChange={(e) => setDraft({ ...draft, grade: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
              >
                {Array.from({ length: 8 }, (_, idx) => `Grade ${idx + 1}`).map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-on-surface-variant">
                Guardian Name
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
                Guardian Phone
              </label>
              <input
                type="text"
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
              Cancel
            </button>
            <button
              type="button"
              onClick={() => void handleSave()}
              className="gold-glow-btn px-5 py-2 rounded-full text-xs font-extrabold cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-surface-container-high/50 border border-outline-variant/25 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                Fee Standing
              </p>
              <p className="text-lg font-display font-extrabold text-on-surface tabular-nums">
                {student.amountOwed > 0 ? `$${student.amountOwed.toFixed(2)} Owed` : 'Account Clear'}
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
                {student.feeStatus}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container-high/50 border border-outline-variant/25 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                School Bus
              </p>
              <p className="text-sm font-bold text-on-surface">
                {route ? route.name : 'Not Enrolled'}
              </p>
              <p className="text-xs text-on-surface-variant">{student.busStop}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface-container-lowest/50 border border-outline-variant/25 flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                Primary Guardian
              </p>
              <p className="text-sm font-bold text-on-surface mt-0.5">{student.guardianName}</p>
              <p className="text-xs text-on-surface-variant font-mono mt-0.5">
                {student.guardianPhone}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  showToast('Calling Guardian', `Dialing ${student.guardianPhone}`, 'info')
                }
                className="px-3.5 py-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm text-primary">call</span>
                Call
              </button>
              <button
                type="button"
                onClick={() => void sendReminder(student.id)}
                className="px-3.5 py-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm text-primary">notifications</span>
                Remind
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="px-4 py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface cursor-pointer"
            >
              Edit Profile
            </button>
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
                Manage Bus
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
                Record Payment
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const ReceiptModal: React.FC<{ paymentId: string; onClose: () => void }> = ({ paymentId, onClose }) => {
  const { payments, workspace } = useMadrasa();
  const payment = payments.find((p) => p.id === paymentId);
  if (!payment) return null;

  return (
    <div className="glass-card rounded-3xl w-full max-w-md p-6 sm:p-8 space-y-6 border border-primary/35">
      <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
            Official Fee Receipt
          </p>
          <h3 className="font-mono text-lg font-bold text-on-surface mt-0.5">
            {payment.receiptNumber}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Institution</span>
          <span className="font-bold text-on-surface">{workspace.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Student</span>
          <span className="font-bold text-on-surface">{payment.studentName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Grade / Section</span>
          <span className="font-semibold text-on-surface">{payment.grade}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Fee Category</span>
          <span className="font-semibold text-on-surface">{payment.feeType}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Payment Method</span>
          <span className="font-semibold text-on-surface">{payment.method}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Date Issued</span>
          <span className="font-semibold text-on-surface">{payment.dateLabel}</span>
        </div>
        <div className="pt-3 border-t border-outline-variant/30 flex justify-between items-center">
          <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            Total Paid
          </span>
          <span className="font-display text-2xl font-extrabold text-primary tabular-nums">
            ${payment.amount.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-xs font-bold text-on-surface flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">print</span>
          Print Receipt
        </button>
        <button
          type="button"
          onClick={onClose}
          className="gold-glow-btn px-5 py-2.5 rounded-full text-xs font-extrabold cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};

const ManageBusModal: React.FC<{
  initialStudentId?: string;
  initialRouteId?: string;
  onClose: () => void;
}> = ({ initialStudentId, initialRouteId, onClose }) => {
  const { students, busRoutes, assignBusRider } = useMadrasa();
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
          <h3 className="font-display text-xl font-bold text-on-surface">Manage Bus Assignment</h3>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Assign route, pickup stop, and transport fee status
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            Student
          </label>
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.grade})
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            Assigned Route
          </label>
          <select
            value={busRouteId}
            onChange={(e) => setBusRouteId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-sm text-on-surface"
          >
            <option value="">Remove from Bus Service</option>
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
                Stop Location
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
                Bus Fee Status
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
                    {status}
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
            Cancel
          </button>
          <button
            type="submit"
            className="gold-glow-btn px-6 py-2.5 rounded-full text-xs font-extrabold cursor-pointer"
          >
            Save Assignment
          </button>
        </div>
      </form>
    </div>
  );
};
