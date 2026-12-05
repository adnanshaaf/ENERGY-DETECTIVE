import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  CloudCheck,
  CloudUpload,
  Edit3,
  Lightbulb,
  Save,
  Search,
  Sparkles,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { useFirebaseAuth } from '../contexts/FirebaseAuthContext';
import { LKPD_CASES } from '../data/learningData';
import { STUDENT_ROSTER, findStudentById } from '../data/students';
import {
  computeQuizBreakdown,
  saveQuizSubmissionToFirestore,
  saveQuizSubmissionToLocal,
} from '../services/quizResultsService';
import { AppScreen, ClassName, OptionKey, StudentRosterItem } from '../types';
import { CaseIllustration, DetectiveCharacter } from './DetectiveCharacter';

interface LkpdViewProps {
  selectedStudentId: string | null;
  answers: Record<string, OptionKey>;
  submitted: boolean;
  onSelectStudent: (studentId: string) => void;
  onClearStudent: () => void;
  onSaveAnswer: (questionId: string, option: OptionKey) => void;
  onSubmitLkpd: () => void;
  onReopenLkpd: () => void;
  onNavigate: (screen: AppScreen) => void;
}

export const LkpdView: React.FC<LkpdViewProps> = ({
  selectedStudentId,
  answers,
  submitted,
  onSelectStudent,
  onClearStudent,
  onSaveAnswer,
  onSubmitLkpd,
  onReopenLkpd,
  onNavigate,
}) => {
  const { user, signInWithGoogle, isSigningIn } = useFirebaseAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<'ALL' | ClassName>('ALL');
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [syncState, setSyncState] = useState<'idle' | 'saving' | 'cloud' | 'local'>('idle');
  const [syncError, setSyncError] = useState<string | null>(null);

  const activeStudent = useMemo(
    () => findStudentById(selectedStudentId),
    [selectedStudentId]
  );

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDENT_ROSTER.filter((student) => {
      if (classFilter !== 'ALL' && student.className !== classFilter) return false;
      if (!q) return true;
      return (
        student.name.toLowerCase().includes(q) ||
        String(student.number) === q ||
        student.className.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, classFilter]);

  const currentCase = LKPD_CASES[activeCaseIndex];
  const breakdown = useMemo(() => computeQuizBreakdown(answers), [answers]);

  const countFilledQuestions = () => {
    let total = 0;
    LKPD_CASES.forEach((c) => {
      c.questions.forEach((q) => {
        if (answers[q.id]) total += 1;
      });
    });
    return total;
  };

  const totalQuestions = LKPD_CASES.length * 3;
  const filledCount = countFilledQuestions();

  const handleChooseStudent = (student: StudentRosterItem) => {
    setActiveCaseIndex(0);
    setValidationError(null);
    setSaveNotice(null);
    setSyncState('idle');
    setSyncError(null);
    onSelectStudent(student.id);
  };

  const handleManualSave = () => {
    setValidationError(null);
    setSaveNotice(`Pilihan ${currentCase.title} berhasil disimpan!`);
    window.setTimeout(() => setSaveNotice(null), 2800);
  };

  const syncScoreToCloud = async (
    student: StudentRosterItem,
    activeUserUid: string
  ) => {
    setSyncState('saving');
    setSyncError(null);
    try {
      await saveQuizSubmissionToFirestore(student, breakdown, activeUserUid);
      saveQuizSubmissionToLocal(student, breakdown, activeUserUid);
      setSyncState('cloud');
    } catch (err) {
      setSyncState('local');
      setSyncError(
        err instanceof Error
          ? 'Nilai tersimpan di perangkat ini, namun belum tersinkron ke Cloud.'
          : 'Gagal sinkronisasi ke Cloud.'
      );
    }
  };

  const handleSubmit = async () => {
    if (!activeStudent) return;
    const emptyCase = LKPD_CASES.find((c) => c.questions.some((q) => !answers[q.id]));
    if (emptyCase) {
      setValidationError(
        `Ada soal pilihan ganda yang belum dipilih di ${emptyCase.title}. Pilih semua A, B, C, atau D dulu ya!`
      );
      return;
    }

    setValidationError(null);
    onSubmitLkpd();

    saveQuizSubmissionToLocal(activeStudent, breakdown, user?.uid ?? 'local_device');

    if (user && user.emailVerified) {
      await syncScoreToCloud(activeStudent, user.uid);
    } else {
      setSyncState('local');
    }
  };

  const handleCloudSyncWithLogin = async () => {
    if (!activeStudent) return;
    const signedUser = await signInWithGoogle();
    if (signedUser && signedUser.emailVerified) {
      await syncScoreToCloud(activeStudent, signedUser.uid);
    }
  };

  // STEP 1: STUDENT NAME LOOKUP BEFORE STARTING QUIZIZZ
  if (!activeStudent) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900 hover:bg-slate-50 whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Menu Utama</span>
            </button>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Stage 2 · Quizizz &amp; LKPD Detektif
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-yellow-300 border-2 border-slate-900 px-3.5 py-1.5 rounded-full text-slate-950 self-start sm:self-auto">
            <Users className="w-4 h-4" />
            <span>50 Siswa (Kelas IV A &amp; IV B)</span>
          </span>
        </div>

        {/* Instruction Hero Card */}
        <div className="arcade-card rounded-2xl bg-white p-5 sm:p-7 flex flex-col md:flex-row items-center gap-5">
          <DetectiveCharacter pose="investigate" className="w-24 h-28 shrink-0 animate-float-gentle" />
          <div className="space-y-2 text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-red-600">
              Langkah 1 Sebelum Mengerjakan Quizizz
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Cari Namamu Terlebih Dahulu!
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              Ketik namamu di kotak pencarian atau pilih kelas <strong>IV A / IV B</strong>. Setelah memilih namamu, kamu bisa langsung mengerjakan Quizizz dan nilaimu akan masuk ke <strong>Dasbor Guru</strong>!
            </p>
          </div>
        </div>

        {/* Search & Class Filter Box */}
        <div className="arcade-card rounded-2xl bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ketik namamu di sini... (contoh: Ahmad, Alya, Andika, Rania)"
                aria-label="Cari nama siswa"
                className="w-full rounded-xl border-2 border-slate-900 bg-sky-50 pl-10 pr-4 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'ALL', label: 'Semua (50)' },
                  { id: 'IV A', label: 'Kelas IV A (25)' },
                  { id: 'IV B', label: 'Kelas IV B (25)' },
                ] as const
              ).map((tab) => {
                const active = classFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setClassFilter(tab.id)}
                    className={`arcade-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ${
                      active
                        ? 'bg-yellow-400 text-slate-950'
                        : 'bg-white text-slate-800 hover:bg-sky-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Matching Student Grid */}
          {filteredStudents.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed border-slate-400 bg-sky-50 p-8 text-center space-y-2">
              <p className="font-display text-lg font-bold text-slate-900">
                Nama siswa tidak ditemukan
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                Coba cek ejaan namamu atau pilih tombol <strong>Semua (50)</strong>.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[430px] overflow-y-auto pr-1">
              {filteredStudents.map((student) => (
                <button
                  key={student.id}
                  type="button"
                  onClick={() => handleChooseStudent(student)}
                  className="arcade-btn text-left rounded-xl bg-white hover:bg-yellow-100 p-3.5 flex items-center justify-between gap-3 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-lg border-2 border-slate-900 bg-sky-200 text-slate-950 font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0">
                      {student.number}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {student.name}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5 text-[11px] font-bold">
                        <span
                          className={`px-1.5 py-0.5 rounded border border-slate-900 ${
                            student.className === 'IV A'
                              ? 'bg-emerald-200 text-emerald-950'
                              : 'bg-amber-200 text-amber-950'
                          }`}
                        >
                          {student.className}
                        </span>
                        <span className="text-slate-600">
                          {student.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-400 border border-slate-900 text-slate-950 shrink-0 group-hover:bg-yellow-400">
                    Mulai →
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // STEP 2: ACTIVE QUIZIZZ / LKPD WORKSPACE
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900 hover:bg-slate-50 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menu Utama</span>
          </button>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Stage 2 · Quizizz &amp; LKPD Detektif
          </h2>
        </div>

        <div className="text-xs sm:text-sm font-mono-tabular font-bold text-slate-900 bg-yellow-300 border-2 border-slate-900 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
          {submitted
            ? `Nilai: ${breakdown.score}/100 (${breakdown.correctCount}/${totalQuestions})`
            : `Terjawab: ${filledCount}/${totalQuestions}`}
        </div>
      </div>

      {/* Active Student Identity Banner */}
      <div className="arcade-card rounded-2xl bg-gradient-to-r from-emerald-100 via-white to-yellow-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl border-2 border-slate-900 bg-emerald-400 text-slate-950 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              Peserta Quizizz Aktif
            </p>
            <p className="font-display text-base sm:text-lg font-bold text-slate-900">
              {activeStudent.name}{' '}
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-yellow-300 border border-slate-900 ml-1">
                Kelas {activeStudent.className} · No. {activeStudent.number}
              </span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveCaseIndex(0);
            setSyncState('idle');
            onClearStudent();
          }}
          className="arcade-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-xs font-bold text-slate-900 hover:bg-sky-50 self-start sm:self-auto whitespace-nowrap"
        >
          <Users className="w-3.5 h-3.5" />
          <span>Ganti Nama Siswa</span>
        </button>
      </div>

      {/* Submitted Score & Teacher Sync Result Card */}
      {submitted && (
        <div className="arcade-card rounded-2xl bg-yellow-100 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl border-2 border-slate-900 bg-yellow-400 text-slate-950 flex flex-col items-center justify-center shrink-0">
              <span className="text-[10px] font-bold uppercase">Nilai</span>
              <span className="font-display text-2xl font-bold font-mono-tabular leading-none">
                {breakdown.score}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                <Sparkles className="w-4 h-4" />
                <span>Quizizz Selesai · {activeStudent.name}</span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                Kamu menjawab benar {breakdown.correctCount} dari {totalQuestions} soal!
              </h3>
              <p className="text-xs font-semibold text-slate-700 mt-0.5 flex items-center gap-1.5">
                {syncState === 'cloud' ? (
                  <>
                    <CloudCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Nilai sudah masuk ke Dasbor Guru (Cloud Firebase &amp; Perangkat)!</span>
                  </>
                ) : (
                  <span>
                    Nilai sudah tercatat di perangkat ini untuk Dasbor Guru.
                  </span>
                )}
              </p>
              {syncError && (
                <p className="text-xs font-bold text-rose-700 mt-1">{syncError}</p>
              )}
            </div>
          </div>

          {syncState !== 'cloud' && (
            <button
              type="button"
              disabled={isSigningIn || syncState === 'saving'}
              onClick={handleCloudSyncWithLogin}
              className="arcade-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-sky-500 text-white text-xs sm:text-sm font-bold hover:bg-sky-400 disabled:opacity-50 self-start md:self-auto whitespace-nowrap"
            >
              <CloudUpload className="w-4 h-4" />
              <span>
                {isSigningIn || syncState === 'saving'
                  ? 'Mengirim...'
                  : 'Kirim ke Cloud Guru (Google)'}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Case Stepper */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {LKPD_CASES.map((c, idx) => {
          const isActive = idx === activeCaseIndex;
          const caseComplete = c.questions.every((q) => Boolean(answers[q.id]));
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setActiveCaseIndex(idx);
                setValidationError(null);
              }}
              className={`arcade-btn flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-left ${
                isActive ? 'bg-yellow-400 text-slate-950' : 'bg-white text-slate-800 hover:bg-sky-50'
              }`}
            >
              <span className="text-xs sm:text-sm font-bold truncate">Kasus {c.number}</span>
              {caseComplete && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Main Case Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Story Card */}
        <div className="lg:col-span-5 arcade-card rounded-2xl bg-white p-5 sm:p-6 space-y-4">
          <CaseIllustration caseId={currentCase.id} />

          <div>
            <p className="text-xs font-bold text-sky-700">{currentCase.location}</p>
            <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
              {currentCase.title}
            </h3>
          </div>

          <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
            {currentCase.story}
          </p>

          <div className="rounded-xl border-2 border-slate-900 bg-yellow-100 p-3.5 flex items-start gap-2.5">
            <Lightbulb className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-bold text-slate-900">{currentCase.clueNote}</p>
          </div>

          <div className="flex items-center gap-3 pt-2 border-t-2 border-slate-100">
            <DetectiveCharacter pose="think" className="w-16 h-20 shrink-0" />
            <p className="text-xs font-medium text-slate-700 leading-snug">
              {submitted
                ? 'Quizizz sudah dikumpulkan! Cek pembahasan hijau di samping ya.'
                : 'Pilih jawaban A, B, C, atau D yang paling tepat sesuai Materi dan praktik Lab!'}
            </p>
          </div>
        </div>

        {/* Right MCQ Questions */}
        <div className="lg:col-span-7 arcade-card rounded-2xl bg-white p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-lg font-bold text-slate-900">
              Soal Quizizz · Kasus {currentCase.number}
            </h4>
            <span className="text-xs font-bold text-slate-500">
              {submitted ? 'Sudah Dikumpulkan' : 'Tersimpan Otomatis'}
            </span>
          </div>

          <div className="space-y-5">
            {currentCase.questions.map((q) => {
              const selected = answers[q.id];
              const isCorrect = selected === q.correctKey;

              return (
                <div
                  key={q.id}
                  className="rounded-xl border-2 border-slate-900 bg-sky-50/50 p-4 space-y-3"
                >
                  <p className="text-sm font-bold text-slate-900 leading-snug">{q.prompt}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      const isThisSelected = selected === opt.key;
                      const isThisRight = opt.key === q.correctKey;

                      let btnClass = 'bg-white text-slate-900 hover:bg-yellow-50';
                      if (!submitted && isThisSelected) {
                        btnClass = 'bg-yellow-400 text-slate-950';
                      } else if (submitted && isThisRight) {
                        btnClass = 'bg-emerald-300 text-slate-950';
                      } else if (submitted && isThisSelected && !isThisRight) {
                        btnClass = 'bg-rose-300 text-slate-950';
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={submitted}
                          onClick={() => onSaveAnswer(q.id, opt.key)}
                          className={`arcade-btn text-left flex items-start gap-2 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold disabled:cursor-default ${btnClass}`}
                        >
                          <span className="shrink-0">{opt.key}.</span>
                          <span>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div
                      className={`rounded-lg border-2 border-slate-900 px-3 py-2 text-xs font-bold flex items-start gap-2 ${
                        isCorrect ? 'bg-emerald-100 text-emerald-950' : 'bg-rose-100 text-rose-950'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                      )}
                      <span>
                        Kunci: {q.correctKey}. {q.explanation}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {submitted && (
            <div className="rounded-xl border-2 border-slate-900 bg-sky-100 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-900">
                Kesimpulan Kasus {currentCase.number}
              </p>
              <p className="text-sm font-bold text-slate-900 mt-1">
                {currentCase.discussionSummary}
              </p>
            </div>
          )}

          {saveNotice && (
            <div className="rounded-xl border-2 border-slate-900 bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-900">
              {saveNotice}
            </div>
          )}

          {validationError && (
            <div className="rounded-xl border-2 border-slate-900 bg-rose-100 px-4 py-2 text-xs font-bold text-rose-900">
              {validationError}
            </div>
          )}

          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeCaseIndex === 0}
                onClick={() => setActiveCaseIndex((i) => Math.max(0, i - 1))}
                className="arcade-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900 disabled:opacity-45"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                disabled={activeCaseIndex === LKPD_CASES.length - 1}
                onClick={() => setActiveCaseIndex((i) => Math.min(LKPD_CASES.length - 1, i + 1))}
                className="arcade-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900 disabled:opacity-45"
              >
                <span>Kasus Berikutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!submitted ? (
                <>
                  <button
                    type="button"
                    onClick={handleManualSave}
                    className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-900 text-xs sm:text-sm font-bold"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="arcade-btn inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-emerald-300"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Kumpulkan &amp; Kirim Nilai</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onReopenLkpd}
                    className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-900 text-xs sm:text-sm font-bold"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Coba Ulang</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('evaluasi')}
                    className="arcade-btn inline-flex items-center gap-2 px-5 py-2 rounded-full bg-yellow-400 text-slate-950 text-xs sm:text-sm font-bold"
                  >
                    <span>Lanjut Evaluasi</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
