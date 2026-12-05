import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  CLOSING_MATERIAL_SUMMARY,
  EVALUATION_TOPICS,
  UNDERSTANDING_OPTIONS,
} from '../data/learningData';
import { AppScreen, UnderstandingLevel } from '../types';
import { DetectiveCharacter } from './DetectiveCharacter';

interface EvaluasiViewProps {
  reflections: Record<number, UnderstandingLevel>;
  note: string;
  submitted: boolean;
  onSelectReflection: (topicId: number, level: UnderstandingLevel) => void;
  onChangeNote: (note: string) => void;
  onSubmitEvaluation: () => void;
  onResetEvaluation: () => void;
  onNavigate: (screen: AppScreen) => void;
}

export const EvaluasiView: React.FC<EvaluasiViewProps> = ({
  reflections,
  note,
  submitted,
  onSelectReflection,
  onChangeNote,
  onSubmitEvaluation,
  onResetEvaluation,
  onNavigate,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const totalTopics = EVALUATION_TOPICS.length;
  const currentTopic = EVALUATION_TOPICS[currentIndex];
  const answeredCount = EVALUATION_TOPICS.filter((t) => Boolean(reflections[t.id])).length;
  const progressPercent = Math.round((answeredCount / totalTopics) * 100);

  const handleSubmit = () => {
    const unanswered = EVALUATION_TOPICS.find((t) => !reflections[t.id]);
    if (unanswered) {
      setErrorMsg(
        `Bagian nomor ${unanswered.id} belum dipilih. Pilih perasaan pemahamanmu dulu ya!`
      );
      setCurrentIndex(unanswered.id - 1);
      return;
    }
    setErrorMsg(null);
    onSubmitEvaluation();
  };

  if (submitted) {
    const masteredCount = EVALUATION_TOPICS.filter(
      (t) => reflections[t.id] === 'paham_baik' || reflections[t.id] === 'cukup_paham'
    ).length;
    const difficultTopics = EVALUATION_TOPICS.filter(
      (t) => reflections[t.id] === 'agak_bingung' || reflections[t.id] === 'kesulitan'
    );

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menu Utama</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCurrentIndex(0);
              onResetEvaluation();
            }}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Isi Ulang Refleksi</span>
          </button>
        </div>

        {/* Summary Hero */}
        <div className="arcade-card rounded-2xl bg-white p-6 sm:p-8 text-center">
          <div className="flex justify-center mb-3">
            <DetectiveCharacter pose="celebrate" className="w-28 h-32 animate-float-gentle" />
          </div>

          <div className="flex justify-center gap-2 mb-3">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className="w-7 h-7 text-yellow-400 fill-yellow-400 animate-pulse-glow"
              />
            ))}
          </div>

          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Laporan Pemahaman Detektif
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            {masteredCount} dari {totalTopics} Materi Sudah Kamu Pahami!
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-700 max-w-xl mx-auto">
            {difficultTopics.length === 0
              ? 'Wah hebat sekali! Kamu sudah paham semua materi energi dengan baik!'
              : 'Hebat karena sudah jujur! Ayo cek tombol bantuan di bawah untuk bagian yang masih terasa sulit.'}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-yellow-400 text-slate-950 px-4 py-1.5 text-xs font-bold">
            <Award className="w-4 h-4 text-red-600" />
            <span>Lencana Detektif Energi Hebat Diraih!</span>
          </div>
        </div>

        {/* Personalized Helper Links for any Difficult Topics */}
        {difficultTopics.length > 0 && (
          <div className="arcade-card rounded-2xl bg-yellow-50 p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Bagian yang Ingin Kamu Pelajari Lagi
            </h3>
            <div className="space-y-3">
              {difficultTopics.map((topic) => (
                <div
                  key={topic.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border-2 border-slate-900 bg-white p-4"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{topic.topicTitle}</p>
                    <p className="text-xs text-slate-600">
                      {reflections[topic.id] === 'kesulitan'
                        ? 'Kamu memilih: Saya kesulitan memahami bagian ini'
                        : 'Kamu memilih: Saya masih sedikit bingung bagian ini'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(topic.helpTargetScreen)}
                    className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-500 text-white text-xs font-bold whitespace-nowrap self-start sm:self-auto"
                  >
                    {topic.helpTargetScreen === 'lab' ? (
                      <FlaskConical className="w-3.5 h-3.5" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5" />
                    )}
                    <span>{topic.helpLabel}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {note.trim() && (
          <div className="arcade-card rounded-2xl bg-white p-5">
            <p className="text-xs font-bold text-sky-700">Catatan Pertanyaanmu:</p>
            <p className="text-sm font-medium text-slate-800 mt-1">“{note}”</p>
          </div>
        )}

        {/* Closing Message */}
        <div className="arcade-card rounded-2xl bg-sky-100 p-6 space-y-1.5">
          <h3 className="font-display text-lg font-bold text-slate-900">
            {CLOSING_MATERIAL_SUMMARY.title}
          </h3>
          <p className="text-sm font-medium text-slate-800 leading-relaxed">
            {CLOSING_MATERIAL_SUMMARY.body}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menu Utama</span>
          </button>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Stage 3 · Evaluasi Pemahamanmu
          </h2>
        </div>

        <span className="text-xs sm:text-sm font-mono-tabular font-bold text-slate-900 bg-yellow-300 border-2 border-slate-900 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
          Terisi: {answeredCount}/{totalTopics}
        </span>
      </div>

      {/* Progress & Stepper */}
      <div className="arcade-card rounded-2xl bg-white p-5 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
          <span>Kemajuan Refleksi Belajar</span>
          <span className="font-mono-tabular">{progressPercent}%</span>
        </div>
        <div className="w-full h-3 rounded-full bg-slate-200 border border-slate-900 overflow-hidden">
          <div
            className="h-full bg-yellow-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {EVALUATION_TOPICS.map((t, idx) => {
            const isCurrent = idx === currentIndex;
            const isAnswered = Boolean(reflections[t.id]);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setCurrentIndex(idx);
                  setErrorMsg(null);
                }}
                className={`arcade-btn w-9 h-9 rounded-lg text-xs font-bold font-mono-tabular ${
                  isCurrent
                    ? 'bg-yellow-400 text-slate-950'
                    : isAnswered
                    ? 'bg-emerald-300 text-slate-950'
                    : 'bg-white text-slate-700'
                }`}
              >
                {t.id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Topic Reflection Card */}
      <div className="arcade-card rounded-2xl bg-white p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-sky-700">
          <span>{currentTopic.topicTitle}</span>
          <span className="font-mono-tabular text-slate-500">
            {currentIndex + 1} / {totalTopics}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {currentTopic.statement}
        </h3>

        <div className="space-y-2.5">
          {UNDERSTANDING_OPTIONS.map((opt) => {
            const isSelected = reflections[currentTopic.id] === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  onSelectReflection(currentTopic.id, opt.key);
                  setErrorMsg(null);
                }}
                className={`arcade-btn w-full text-left flex items-center gap-3.5 rounded-xl p-4 ${
                  isSelected
                    ? 'bg-yellow-300 text-slate-950'
                    : 'bg-white hover:bg-sky-50 text-slate-900'
                }`}
              >
                <span className="text-2xl shrink-0" aria-hidden="true">
                  {opt.emoji}
                </span>
                <div>
                  <p className="text-sm sm:text-base font-bold">{opt.label}</p>
                  <p className="text-xs text-slate-700">{opt.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {currentIndex === totalTopics - 1 && (
          <div className="pt-2 space-y-1.5">
            <label htmlFor="eval-note" className="block text-xs font-bold text-slate-700">
              Ada materi yang masih sulit atau ingin ditanyakan? (Boleh dikosongkan)
            </label>
            <input
              id="eval-note"
              type="text"
              value={note}
              onChange={(e) => onChangeNote(e.target.value)}
              placeholder="Contoh: Saya masih bingung cara kerja panel surya..."
              className="w-full rounded-xl border-2 border-slate-900 bg-sky-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none"
            />
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl border-2 border-slate-900 bg-rose-100 px-4 py-2.5 text-xs sm:text-sm font-bold text-rose-900">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-slate-100">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900 disabled:opacity-45"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          {currentIndex < totalTopics - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.min(totalTopics - 1, i + 1))}
              className="arcade-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-sky-500 text-white text-xs sm:text-sm font-bold"
            >
              <span>Berikutnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="arcade-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-yellow-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-yellow-300"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Kumpulkan Evaluasi</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
