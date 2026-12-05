export type AppScreen = 'home' | 'menu' | 'materi' | 'lab' | 'lkpd' | 'evaluasi' | 'guru';

export type ClassName = 'IV A' | 'IV B';

export type Gender = 'L' | 'P';

export interface StudentRosterItem {
  id: string;
  number: number;
  name: string;
  className: ClassName;
  gender: Gender;
}

export interface QuizSubmissionRecord {
  docId?: string;
  studentId: string;
  studentNumber: number;
  studentName: string;
  className: ClassName;
  gender: Gender;
  score: number;
  correctCount: number;
  totalQuestions: number;
  case1Correct: number;
  case2Correct: number;
  case3Correct: number;
  case4Correct: number;
  submittedByUid: string;
  updatedAtIso: string;
  source: 'cloud' | 'local';
}

export type MateriTab = 'mengenal' | 'bentuk' | 'perubahan' | 'video';

export type SimulationId = 'lampu' | 'kipas' | 'kompor_gas' | 'senter' | 'panel_surya';

export type BadgeId = 'penjelajah' | 'penyelidik' | 'detektif_hebat';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type UnderstandingLevel = 'paham_baik' | 'cukup_paham' | 'agak_bingung' | 'kesulitan';

export interface LabGuideDetail {
  simId: SimulationId;
  title: string;
  energyAnswerTitle: string;
  writtenExplanation: string;
  practiceSteps: string[];
  realLifeExample: string;
  audioScript: string;
}

export interface EnergyFormItem {
  id: 'listrik' | 'gerak' | 'panas' | 'cahaya' | 'bunyi' | 'kimia';
  title: string;
  shortDesc: string;
  detailDesc: string;
  examples: string[];
  colorKey: 'blue' | 'green' | 'orange' | 'yellow' | 'sky' | 'amber';
  narrationText: string;
}

export interface EnergyTransformItem {
  id: 'lampu' | 'kipas' | 'kompor_gas' | 'makanan' | 'senter' | 'panel_surya';
  title: string;
  fromEnergy: string;
  toEnergy: string;
  extraEnergy?: string;
  explanation: string;
  steps: string[];
  narrationText: string;
}

export interface SimulationQuestion {
  simId: SimulationId;
  title: string;
  question: string;
  options: { key: OptionKey; text: string }[];
  correctKey: OptionKey;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export interface LkpdMcqQuestion {
  id: string;
  prompt: string;
  options: { key: OptionKey; text: string }[];
  correctKey: OptionKey;
  explanation: string;
}

export interface LkpdCase {
  id: 'kasus_1' | 'kasus_2' | 'kasus_3' | 'kasus_4';
  number: number;
  title: string;
  location: string;
  story: string;
  clueNote: string;
  questions: [LkpdMcqQuestion, LkpdMcqQuestion, LkpdMcqQuestion];
  discussionSummary: string;
}

export interface EvaluationTopicItem {
  id: number;
  topicTitle: string;
  statement: string;
  helpTargetScreen: 'materi' | 'lab';
  helpLabel: string;
}

export interface BadgeInfo {
  id: BadgeId;
  title: string;
  subtitle: string;
  requirement: string;
  colorKey: 'blue' | 'green' | 'amber';
}

export interface AppProgressState {
  selectedStudentId: string | null;
  materiSectionsVisited: MateriTab[];
  simulationsCompleted: SimulationId[];
  lkpdAnswers: Record<string, OptionKey>;
  lkpdSubmitted: boolean;
  evalReflections: Record<number, UnderstandingLevel>;
  evalNote: string;
  evalSubmitted: boolean;
  unlockedBadges: BadgeId[];
}
