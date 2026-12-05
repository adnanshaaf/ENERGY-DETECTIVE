import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { LKPD_CASES } from '../data/learningData';
import { OperationType, db, handleFirestoreError } from '../firebase';
import { OptionKey, QuizSubmissionRecord, StudentRosterItem } from '../types';

const LOCAL_CLASSROOM_KEY = 'detektif_energi_classroom_scores_v1';

export interface QuizScoreBreakdown {
  score: number;
  correctCount: number;
  totalQuestions: number;
  case1Correct: number;
  case2Correct: number;
  case3Correct: number;
  case4Correct: number;
}

export function computeQuizBreakdown(
  answers: Record<string, OptionKey>
): QuizScoreBreakdown {
  const caseCounts = LKPD_CASES.map((c) => {
    let right = 0;
    c.questions.forEach((q) => {
      if (answers[q.id] === q.correctKey) right += 1;
    });
    return Math.min(3, Math.max(0, right));
  });

  const correctCount = caseCounts.reduce((acc, n) => acc + n, 0);
  const totalQuestions = LKPD_CASES.length * 3;
  const score = Math.min(100, Math.max(0, Math.round((correctCount / totalQuestions) * 100)));

  return {
    score,
    correctCount,
    totalQuestions,
    case1Correct: caseCounts[0] ?? 0,
    case2Correct: caseCounts[1] ?? 0,
    case3Correct: caseCounts[2] ?? 0,
    case4Correct: caseCounts[3] ?? 0,
  };
}

export function loadLocalQuizSubmissions(): Record<string, QuizSubmissionRecord> {
  try {
    const raw = localStorage.getItem(LOCAL_CLASSROOM_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, QuizSubmissionRecord>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveQuizSubmissionToLocal(
  student: StudentRosterItem,
  breakdown: QuizScoreBreakdown,
  submittedByUid = 'local_device'
): QuizSubmissionRecord {
  const record: QuizSubmissionRecord = {
    studentId: student.id,
    studentNumber: student.number,
    studentName: student.name,
    className: student.className,
    gender: student.gender,
    score: breakdown.score,
    correctCount: breakdown.correctCount,
    totalQuestions: breakdown.totalQuestions,
    case1Correct: breakdown.case1Correct,
    case2Correct: breakdown.case2Correct,
    case3Correct: breakdown.case3Correct,
    case4Correct: breakdown.case4Correct,
    submittedByUid,
    updatedAtIso: new Date().toISOString(),
    source: 'local',
  };

  try {
    const all = loadLocalQuizSubmissions();
    all[student.id] = record;
    localStorage.setItem(LOCAL_CLASSROOM_KEY, JSON.stringify(all));
  } catch {
    // Gracefully ignore localStorage quota errors
  }

  return record;
}

export function removeLocalQuizSubmission(studentId: string): void {
  try {
    const all = loadLocalQuizSubmissions();
    delete all[studentId];
    localStorage.setItem(LOCAL_CLASSROOM_KEY, JSON.stringify(all));
  } catch {
    // Ignore
  }
}

function clampInt(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(val)));
}

export async function saveQuizSubmissionToFirestore(
  student: StudentRosterItem,
  breakdown: QuizScoreBreakdown,
  uid: string
): Promise<QuizSubmissionRecord> {
  const sanitizedUid = uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const submissionId = `${student.id}_${sanitizedUid}`.slice(0, 128);
  const docPath = `quizSubmissions/${submissionId}`;
  const docRef = doc(db, 'quizSubmissions', submissionId);

  const safeName = student.name.trim().slice(0, 80);
  const safeScore = clampInt(breakdown.score, 0, 100);
  const safeCorrect = clampInt(breakdown.correctCount, 0, 12);
  const safeC1 = clampInt(breakdown.case1Correct, 0, 3);
  const safeC2 = clampInt(breakdown.case2Correct, 0, 3);
  const safeC3 = clampInt(breakdown.case3Correct, 0, 3);
  const safeC4 = clampInt(breakdown.case4Correct, 0, 3);

  let alreadyExists = false;
  try {
    const snap = await getDoc(docRef);
    alreadyExists = snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }

  if (!alreadyExists) {
    try {
      await setDoc(docRef, {
        studentId: student.id,
        studentNumber: clampInt(student.number, 1, 25),
        studentName: safeName,
        className: student.className,
        gender: student.gender,
        score: safeScore,
        correctCount: safeCorrect,
        totalQuestions: 12,
        case1Correct: safeC1,
        case2Correct: safeC2,
        case3Correct: safeC3,
        case4Correct: safeC4,
        submittedByUid: sanitizedUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, docPath);
    }
  } else {
    try {
      await updateDoc(docRef, {
        studentName: safeName,
        score: safeScore,
        correctCount: safeCorrect,
        case1Correct: safeC1,
        case2Correct: safeC2,
        case3Correct: safeC3,
        case4Correct: safeC4,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    }
  }

  return {
    docId: submissionId,
    studentId: student.id,
    studentNumber: student.number,
    studentName: safeName,
    className: student.className,
    gender: student.gender,
    score: safeScore,
    correctCount: safeCorrect,
    totalQuestions: 12,
    case1Correct: safeC1,
    case2Correct: safeC2,
    case3Correct: safeC3,
    case4Correct: safeC4,
    submittedByUid: sanitizedUid,
    updatedAtIso: new Date().toISOString(),
    source: 'cloud',
  };
}

function mapDocToRecord(
  docId: string,
  data: Record<string, unknown>
): QuizSubmissionRecord | null {
  if (typeof data.studentId !== 'string' || typeof data.studentName !== 'string') {
    return null;
  }
  const updatedRaw = data.updatedAt;
  let updatedAtIso = new Date().toISOString();
  if (updatedRaw instanceof Timestamp) {
    updatedAtIso = updatedRaw.toDate().toISOString();
  }

  return {
    docId,
    studentId: data.studentId,
    studentNumber: Number(data.studentNumber ?? 1),
    studentName: data.studentName,
    className: data.className === 'IV B' ? 'IV B' : 'IV A',
    gender: data.gender === 'P' ? 'P' : 'L',
    score: Number(data.score ?? 0),
    correctCount: Number(data.correctCount ?? 0),
    totalQuestions: Number(data.totalQuestions ?? 12),
    case1Correct: Number(data.case1Correct ?? 0),
    case2Correct: Number(data.case2Correct ?? 0),
    case3Correct: Number(data.case3Correct ?? 0),
    case4Correct: Number(data.case4Correct ?? 0),
    submittedByUid: String(data.submittedByUid ?? ''),
    updatedAtIso,
    source: 'cloud',
  };
}

export function subscribeQuizSubmissions(
  params: {
    uid: string;
    isAdmin: boolean;
  },
  onRecords: (records: QuizSubmissionRecord[]) => void,
  onPermissionOrSyncError: (errMsg: string) => void
): () => void {
  const pathForList = 'quizSubmissions';
  const colRef = collection(db, pathForList);

  const q = params.isAdmin
    ? query(colRef, orderBy('updatedAt', 'desc'), limit(150))
    : query(colRef, where('submittedByUid', '==', params.uid), limit(100));

  return onSnapshot(
    q,
    (snapshot) => {
      const records: QuizSubmissionRecord[] = [];
      snapshot.forEach((docSnap) => {
        const mapped = mapDocToRecord(docSnap.id, docSnap.data());
        if (mapped) records.push(mapped);
      });
      onRecords(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, pathForList);
      } catch (wrapped) {
        onPermissionOrSyncError(
          wrapped instanceof Error ? wrapped.message : 'Gagal memuat data nilai dari Cloud.'
        );
      }
    }
  );
}

export async function deleteQuizSubmissionFromFirestore(docId: string): Promise<void> {
  const docPath = `quizSubmissions/${docId}`;
  try {
    await deleteDoc(doc(db, 'quizSubmissions', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
