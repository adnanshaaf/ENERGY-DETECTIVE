import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  CheckCircle2,
  Cloud,
  Download,
  GraduationCap,
  LogIn,
  LogOut,
  Search,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';
import { useFirebaseAuth } from '../contexts/FirebaseAuthContext';
import { STUDENT_ROSTER } from '../data/students';
import { BOOTSTRAPPED_TEACHER_EMAIL, FIREBASE_PROJECT_ID } from '../firebase';
import {
  deleteQuizSubmissionFromFirestore,
  loadLocalQuizSubmissions,
  removeLocalQuizSubmission,
  subscribeQuizSubmissions,
} from '../services/quizResultsService';
import { AppScreen, ClassName, Gender, QuizSubmissionRecord } from '../types';
import { DetectiveCharacter } from './DetectiveCharacter';

interface TeacherDashboardViewProps {
  onNavigate: (screen: AppScreen) => void;
}

export const TeacherDashboardView: React.FC<TeacherDashboardViewProps> = ({
  onNavigate,
}) => {
  const {
    user,
    authReady,
    isAdminVerified,
    authError,
    isSigningIn,
    signInWithGoogle,
    logoutUser,
  } = useFirebaseAuth();

  const [cloudRecords, setCloudRecords] = useState<QuizSubmissionRecord[]>([]);
  const [localRecordsMap, setLocalRecordsMap] = useState<
    Record<string, QuizSubmissionRecord>
  >(() => loadLocalQuizSubmissions());
  const [syncError, setSyncError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<'ALL' | ClassName>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'DONE' | 'PENDING'>('ALL');
  const [genderFilter, setGenderFilter] = useState<'ALL' | Gender>('ALL');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Refresh local cache whenever returning to dashboard
  useEffect(() => {
    setLocalRecordsMap(loadLocalQuizSubmissions());
  }, []);

  // Live Firestore subscription when signed in & verified
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setCloudRecords([]);
      return;
    }

    setSyncError(null);
    const unsubscribe = subscribeQuizSubmissions(
      { uid: user.uid, isAdmin: isAdminVerified },
      (records) => {
        setCloudRecords(records);
      },
      (err) => {
        setSyncError(err);
      }
    );

    return () => unsubscribe();
  }, [authReady, user, isAdminVerified]);

  // Merge Cloud + Local records per studentId (latest timestamp wins)
  const mergedByStudentId = useMemo(() => {
    const map: Record<string, QuizSubmissionRecord> = { ...localRecordsMap };

    cloudRecords.forEach((cloudRec) => {
      const existing = map[cloudRec.studentId];
      if (
        !existing ||
        existing.source === 'local' ||
        cloudRec.updatedAtIso >= existing.updatedAtIso
      ) {
        map[cloudRec.studentId] = cloudRec;
      }
    });

    return map;
  }, [cloudRecords, localRecordsMap]);

  // Combined 50-student view
  const rosterWithResults = useMemo(() => {
    return STUDENT_ROSTER.map((student) => ({
      student,
      result: mergedByStudentId[student.id] ?? null,
    }));
  }, [mergedByStudentId]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rosterWithResults.filter(({ student, result }) => {
      if (classFilter !== 'ALL' && student.className !== classFilter) return false;
      if (genderFilter !== 'ALL' && student.gender !== genderFilter) return false;
      if (statusFilter === 'DONE' && !result) return false;
      if (statusFilter === 'PENDING' && result) return false;
      if (!q) return true;
      return (
        student.name.toLowerCase().includes(q) ||
        String(student.number) === q ||
        student.className.toLowerCase().includes(q)
      );
    });
  }, [rosterWithResults, searchQuery, classFilter, statusFilter, genderFilter]);

  // Class & Overall Analytics
  const stats = useMemo(() => {
    const scope =
      classFilter === 'ALL'
        ? rosterWithResults
        : rosterWithResults.filter((r) => r.student.className === classFilter);

    const submittedRows = scope.filter((r) => r.result !== null);
    const totalStudents = scope.length;
    const completedCount = submittedRows.length;
    const scores = submittedRows.map((r) => r.result!.score);
    const avgScore =
      scores.length > 0
        ? Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length)
        : 0;
    const highestScore = scores.length > 0 ? Math.max(...scores) : 0;
    const passedCount = scores.filter((s) => s >= 75).length;

    const classBreakdown = (['IV A', 'IV B'] as const).map((cls) => {
      const clsRows = rosterWithResults.filter((r) => r.student.className === cls);
      const clsDone = clsRows.filter((r) => r.result !== null);
      const clsAvg =
        clsDone.length > 0
          ? Math.round(
              clsDone.reduce((acc, r) => acc + r.result!.score, 0) / clsDone.length
            )
          : 0;
      return {
        className: cls,
        total: clsRows.length,
        done: clsDone.length,
        avg: clsAvg,
      };
    });

    const caseAverages = [1, 2, 3, 4].map((caseNum) => {
      if (submittedRows.length === 0) return { caseNum, pct: 0 };
      const sum = submittedRows.reduce((acc, r) => {
        const res = r.result!;
        const val =
          caseNum === 1
            ? res.case1Correct
            : caseNum === 2
            ? res.case2Correct
            : caseNum === 3
            ? res.case3Correct
            : res.case4Correct;
        return acc + val;
      }, 0);
      return {
        caseNum,
        pct: Math.round((sum / (submittedRows.length * 3)) * 100),
      };
    });

    return {
      totalStudents,
      completedCount,
      completionPct:
        totalStudents > 0 ? Math.round((completedCount / totalStudents) * 100) : 0,
      avgScore,
      highestScore,
      passedCount,
      classBreakdown,
      caseAverages,
    };
  }, [rosterWithResults, classFilter]);

  const handleExportCsv = () => {
    const header = [
      'No Absen',
      'Kelas',
      'Nama Siswa',
      'Jenis Kelamin',
      'Status Quizizz',
      'Jawaban Benar',
      'Total Soal',
      'Nilai Akhir',
      'Kasus 1 (0-3)',
      'Kasus 2 (0-3)',
      'Kasus 3 (0-3)',
      'Kasus 4 (0-3)',
      'Waktu Update',
    ];

    const lines = filteredRows.map(({ student, result }) => [
      student.number,
      student.className,
      `"${student.name.replace(/"/g, '""')}"`,
      student.gender,
      result ? 'Sudah Mengerjakan' : 'Belum Mengerjakan',
      result ? result.correctCount : 0,
      result ? result.totalQuestions : 12,
      result ? result.score : '',
      result ? result.case1Correct : '',
      result ? result.case2Correct : '',
      result ? result.case3Correct : '',
      result ? result.case4Correct : '',
      result ? new Date(result.updatedAtIso).toLocaleString('id-ID') : '',
    ]);

    const csvContent = '\uFEFF' + [header.join(','), ...lines.map((l) => l.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nilai-quizizz-detektif-energi-${classFilter.replace(/\s+/g, '')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDeleteScore = async (studentId: string, docId?: string) => {
    setDeletingId(studentId);
    try {
      removeLocalQuizSubmission(studentId);
      setLocalRecordsMap(loadLocalQuizSubmissions());
      if (docId && isAdminVerified) {
        await deleteQuizSubmissionFromFirestore(docId);
      }
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Gagal menghapus data nilai siswa.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-7 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900 hover:bg-slate-50 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menu Utama</span>
          </button>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
              Mode Pendidik · Kelas IV A &amp; IV B
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Dasbor Guru · Nilai Quizizz Siswa
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-emerald-300 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Unduh CSV Nilai</span>
          </button>

          {user ? (
            <button
              type="button"
              onClick={logoutUser}
              className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900 hover:bg-rose-50 whitespace-nowrap"
            >
              <LogOut className="w-4 h-4 text-rose-600" />
              <span>Keluar</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={isSigningIn}
              onClick={signInWithGoogle}
              className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-yellow-300 disabled:opacity-60 whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" />
              <span>{isSigningIn ? 'Membuka Google...' : 'Masuk Guru (Google)'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Firebase Connection & Teacher Sync Banner */}
      <div className="arcade-card rounded-2xl bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <DetectiveCharacter pose="celebrate" className="w-16 h-20 shrink-0 hidden sm:block" />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full border border-slate-900 bg-sky-100 text-sky-900">
                <Cloud className="w-3.5 h-3.5" />
                <span>Firebase: {FIREBASE_PROJECT_ID}</span>
              </span>

              {user && isAdminVerified ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full border border-slate-900 bg-emerald-300 text-emerald-950">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Sinkronisasi Guru Aktif ({user.email})</span>
                </span>
              ) : user ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full border border-slate-900 bg-amber-200 text-amber-950">
                  <span>Masuk sebagai {user.email} (Mode Pengirim)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full border border-slate-900 bg-slate-100 text-slate-700">
                  <span>Mode Perangkat Lokal (Belum Login Google)</span>
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-700">
              {user && isAdminVerified
                ? 'Semua nilai siswa dari perangkat yang terhubung langsung tampil otomatis di bawah.'
                : user
                ? `Anda sedang masuk dengan ${user.email}. Untuk melihat rekap nilai cloud dari seluruh perangkat, masuk dengan akun guru (${BOOTSTRAPPED_TEACHER_EMAIL}).`
                : `Menampilkan nilai yang dikerjakan di perangkat ini. Klik "Masuk Guru (Google)" dengan ${BOOTSTRAPPED_TEACHER_EMAIL} untuk memuat nilai Cloud dari semua perangkat siswa.`}
            </p>
            {(authError || syncError) && (
              <p className="text-xs font-bold text-rose-700">
                {authError || syncError}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="arcade-card rounded-2xl bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">Total Siswa</span>
            <Users className="w-5 h-5 text-sky-600" />
          </div>
          <p className="font-display text-3xl font-bold font-mono-tabular text-slate-900 mt-1">
            {stats.totalStudents}
          </p>
          <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
            {classFilter === 'ALL' ? '25 IV A · 25 IV B' : `Kelas ${classFilter}`}
          </p>
        </div>

        <div className="arcade-card rounded-2xl bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">Sudah Kuis</span>
            <GraduationCap className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="font-display text-3xl font-bold font-mono-tabular text-slate-900 mt-1">
            {stats.completedCount}
            <span className="text-base text-slate-400">/{stats.totalStudents}</span>
          </p>
          <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">
            {stats.completionPct}% selesai mengerjakan
          </p>
        </div>

        <div className="arcade-card rounded-2xl bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">Rata-Rata Nilai</span>
            <BarChart3 className="w-5 h-5 text-amber-600" />
          </div>
          <p className="font-display text-3xl font-bold font-mono-tabular text-slate-900 mt-1">
            {stats.completedCount > 0 ? stats.avgScore : '—'}
          </p>
          <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
            Skala nilai 0 – 100
          </p>
        </div>

        <div className="arcade-card rounded-2xl bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">Tuntas (≥ 75)</span>
            <Trophy className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="font-display text-3xl font-bold font-mono-tabular text-slate-900 mt-1">
            {stats.passedCount}
          </p>
          <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
            Nilai tertinggi: {stats.completedCount > 0 ? stats.highestScore : '—'}
          </p>
        </div>
      </div>

      {/* Class Comparison & Case Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="arcade-card rounded-2xl bg-white p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-sky-600" />
            <span>Perbandingan Kelas IV A vs IV B</span>
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {stats.classBreakdown.map((cls) => (
              <div
                key={cls.className}
                className="rounded-xl border-2 border-slate-900 bg-sky-50 p-3.5 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-base font-bold text-slate-900">
                    Kelas {cls.className}
                  </span>
                  <span className="text-xs font-mono-tabular font-bold text-sky-800">
                    {cls.done}/{cls.total}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-700">
                  Rata-rata:{' '}
                  <span className="font-mono-tabular font-bold text-slate-950">
                    {cls.done > 0 ? cls.avg : '—'}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="arcade-card rounded-2xl bg-white p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
            <span>Ketuntasan Per Kasus (1 – 4)</span>
          </h3>
          <div className="grid grid-cols-4 gap-2.5">
            {stats.caseAverages.map((c) => (
              <div
                key={c.caseNum}
                className="rounded-xl border-2 border-slate-900 bg-yellow-50 p-3 text-center"
              >
                <p className="text-[11px] font-bold text-slate-600">Kasus {c.caseNum}</p>
                <p className="font-display text-xl font-bold font-mono-tabular text-slate-900 mt-0.5">
                  {stats.completedCount > 0 ? `${c.pct}%` : '—'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters & Student Score Table */}
      <div className="arcade-card rounded-2xl bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama siswa atau nomor absen..."
              aria-label="Filter nama siswa di dasbor guru"
              className="w-full rounded-xl border-2 border-slate-900 bg-sky-50 pl-10 pr-4 py-2 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['ALL', 'IV A', 'IV B'] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setClassFilter(cls)}
                className={`arcade-btn px-3 py-1.5 rounded-xl text-xs font-bold ${
                  classFilter === cls
                    ? 'bg-yellow-400 text-slate-950'
                    : 'bg-white text-slate-700 hover:bg-sky-50'
                }`}
              >
                {cls === 'ALL' ? 'Semua Kelas (50)' : `Kelas ${cls} (25)`}
              </button>
            ))}

            <select
              aria-label="Filter status pengerjaan"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'DONE' | 'PENDING')}
              className="rounded-xl border-2 border-slate-900 bg-white px-3 py-1.5 text-xs font-bold text-slate-800"
            >
              <option value="ALL">Semua Status</option>
              <option value="DONE">Sudah Mengerjakan</option>
              <option value="PENDING">Belum Mengerjakan</option>
            </select>

            <select
              aria-label="Filter jenis kelamin"
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value as 'ALL' | Gender)}
              className="rounded-xl border-2 border-slate-900 bg-white px-3 py-1.5 text-xs font-bold text-slate-800"
            >
              <option value="ALL">L &amp; P</option>
              <option value="L">Laki-laki (L)</option>
              <option value="P">Perempuan (P)</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border-2 border-slate-900">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                <th className="py-3 px-3 font-bold">No</th>
                <th className="py-3 px-3 font-bold">Nama Siswa</th>
                <th className="py-3 px-3 font-bold">Kelas</th>
                <th className="py-3 px-3 font-bold">JK</th>
                <th className="py-3 px-3 font-bold">Status</th>
                <th className="py-3 px-3 font-bold">Benar</th>
                <th className="py-3 px-3 font-bold">Nilai</th>
                <th className="py-3 px-3 font-bold">Per Kasus (1–4)</th>
                <th className="py-3 px-3 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-500 font-semibold">
                    Tidak ada data siswa yang cocok dengan filter ini.
                  </td>
                </tr>
              ) : (
                filteredRows.map(({ student, result }) => {
                  const scoreBadgeClass = !result
                    ? 'bg-slate-100 text-slate-500'
                    : result.score >= 80
                    ? 'bg-emerald-300 text-emerald-950'
                    : result.score >= 60
                    ? 'bg-yellow-300 text-slate-950'
                    : 'bg-rose-300 text-rose-950';

                  return (
                    <tr key={student.id} className="hover:bg-sky-50/70 transition-colors">
                      <td className="py-2.5 px-3 font-mono-tabular font-bold text-slate-700">
                        {student.number}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">
                        {student.name}
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md border border-slate-900 text-[11px] font-bold ${
                            student.className === 'IV A'
                              ? 'bg-emerald-100 text-emerald-950'
                              : 'bg-amber-100 text-amber-950'
                          }`}
                        >
                          {student.className}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-700">
                        {student.gender}
                      </td>
                      <td className="py-2.5 px-3">
                        {result ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-700 text-[11px] font-bold">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Selesai</span>
                          </span>
                        ) : (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
                            Belum
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-mono-tabular font-semibold text-slate-800">
                        {result ? `${result.correctCount}/${result.totalQuestions}` : '—'}
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`inline-block min-w-[44px] text-center px-2 py-0.5 rounded-lg border border-slate-900 font-mono-tabular font-bold ${scoreBadgeClass}`}
                        >
                          {result ? result.score : '—'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono-tabular text-xs text-slate-700">
                        {result
                          ? `${result.case1Correct}/3 · ${result.case2Correct}/3 · ${result.case3Correct}/3 · ${result.case4Correct}/3`
                          : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        {result && (
                          <button
                            type="button"
                            disabled={deletingId === student.id}
                            onClick={() => handleDeleteScore(student.id, result.docId)}
                            title="Hapus nilai siswa ini"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-300 text-[11px] font-bold text-rose-700 hover:bg-rose-50 disabled:opacity-40"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Reset</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
