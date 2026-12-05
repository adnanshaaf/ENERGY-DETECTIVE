import React from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { BADGES } from '../data/learningData';
import { AppProgressState, AppScreen } from '../types';
import { DetectiveCharacter, MenuCardIllustration } from './DetectiveCharacter';

interface MainMenuViewProps {
  progress: AppProgressState;
  onSelectScreen: (screen: AppScreen) => void;
  onOpenBadges: () => void;
}

export const MainMenuView: React.FC<MainMenuViewProps> = ({
  progress,
  onSelectScreen,
  onOpenBadges,
}) => {
  const menuItems: {
    id: 'materi' | 'lkpd' | 'evaluasi';
    worldLabel: string;
    title: string;
    subtitle: string;
    description: string;
    statusText: string;
    btnClass: string;
  }[] = [
    {
      id: 'materi',
      worldLabel: 'Stage 01',
      title: 'MATERI',
      subtitle: 'Teks Singkat & Audio Visual',
      description: 'Kenali arti energi, 6 bentuk energi, perubahan energi, serta video animasi seru!',
      statusText: `${progress.simulationsCompleted.length}/5 praktik Lab`,
      btnClass: 'bg-sky-500 hover:bg-sky-400 text-white',
    },
    {
      id: 'lkpd',
      worldLabel: 'Stage 02',
      title: 'LKPD',
      subtitle: 'Kuis Pilihan Ganda 4 Kasus',
      description: 'Pecahkan 4 kasus pilihan ganda dari materi dan praktik Lab yang sudah kamu coba!',
      statusText: progress.lkpdSubmitted ? 'LKPD selesai' : '4 kasus kuis',
      btnClass: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950',
    },
    {
      id: 'evaluasi',
      worldLabel: 'Stage 03',
      title: 'EVALUASI',
      subtitle: 'Cek Pemahamanmu',
      description: 'Pilih seberapa paham kamu pada setiap materi untuk mendapat saran belajar & lencana!',
      statusText: progress.evalSubmitted ? 'Sudah diisi' : '5 poin refleksi',
      btnClass: 'bg-yellow-400 hover:bg-yellow-300 text-slate-950',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-8">
      {/* Header Row */}
      <div className="arcade-card rounded-2xl bg-white p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <DetectiveCharacter pose="investigate" className="w-24 h-28 shrink-0 animate-float-gentle" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-red-600">
              Peta Dunia Detektif Energi
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Pilih Stage Petualanganmu!
            </h2>
            <p className="text-sm sm:text-base text-slate-700 mt-1.5 max-w-xl">
              Jelajahi ketiga stage di bawah ini dan coba praktik langsung di menu <strong>Lab</strong> untuk membuka semua lencana!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectScreen('home')}
          className="arcade-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-sm font-bold text-slate-900 hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      {/* Exact 3 Main Menu Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="arcade-card group rounded-2xl bg-white p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
          >
            <div>
              <div className="mb-4">
                <MenuCardIllustration type={item.id} />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
                <span className="font-mono-tabular font-bold text-red-600">{item.worldLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold">{item.statusText}</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs font-bold text-sky-700 mt-0.5">{item.subtitle}</p>
              <p className="text-sm text-slate-700 mt-2.5 leading-relaxed">{item.description}</p>
            </div>

            <button
              type="button"
              onClick={() => onSelectScreen(item.id)}
              className={`arcade-btn mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full text-sm font-bold ${item.btnClass}`}
            >
              <span>Masuk {item.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Reward Badges Summary Bar */}
      <div className="arcade-card rounded-2xl bg-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5">
          {BADGES.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div key={badge.id} className="flex items-center gap-2.5">
                <span
                  className={`w-10 h-10 rounded-xl border-2 border-slate-900 flex items-center justify-center ${
                    unlocked ? 'bg-yellow-400 text-slate-950' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {unlocked ? <CheckCircle2 className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                </span>
                <div>
                  <p className={`text-sm font-bold ${unlocked ? 'text-slate-900' : 'text-slate-500'}`}>
                    {badge.title}
                  </p>
                  <p className="text-xs text-slate-500">{unlocked ? 'Sudah diraih' : 'Terkunci'}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenBadges}
            className="text-xs sm:text-sm font-bold text-sky-700 hover:text-sky-900 whitespace-nowrap"
          >
            Lihat Syarat Lencana →
          </button>
          <button
            type="button"
            onClick={() => onSelectScreen('guru')}
            className="arcade-btn px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-950 text-xs font-bold hover:bg-sky-200 whitespace-nowrap"
          >
            Dasbor Guru (Nilai Siswa)
          </button>
        </div>
      </div>
    </div>
  );
};
