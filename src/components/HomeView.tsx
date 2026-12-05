import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  FlaskConical,
  Target,
} from 'lucide-react';
import { BERANDA_CURRICULUM_DATA } from '../data/learningData';
import { useSpeechNarration } from '../hooks/useSpeechNarration';
import { AppScreen } from '../types';
import { AudioControls } from './AudioControls';
import { DetectiveCharacter, HeroLandscapeScene } from './DetectiveCharacter';

interface HomeViewProps {
  onStartAdventure: () => void;
  onNavigate: (screen: AppScreen) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onStartAdventure, onNavigate }) => {
  const speech = useSpeechNarration();

  return (
    <div className="bg-[#EAF6FF]">
      {/* Mario-Inspired Adventure Sky Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#60A5FA] via-[#93C5FD] to-[#BAE6FD]">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-8 sm:pt-11 pb-3 text-center relative z-10">
          <p className="text-xs sm:text-sm font-bold text-slate-900 bg-white/90 inline-block px-4 py-1 rounded-full border-2 border-slate-900 mb-3">
            IPAS · Kelas IV SD/MI · Perubahan Bentuk Energi
          </p>

          <h1
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white drop-shadow-[0_4px_0_#0f172a] leading-[1.08] mx-auto max-w-3xl"
            style={{ textWrap: 'balance', WebkitTextStroke: '1.5px #0f172a' }}
          >
            ENERGY DETECTIVE
          </h1>
          <p className="font-display text-lg sm:text-xl font-bold text-yellow-200 drop-shadow-[0_2px_0_#0f172a] mt-1.5">
            Misi Menemukan Jejak Perubahan Energi
          </p>

          <p className="mt-3 text-sm sm:text-base font-medium text-slate-900 max-w-xl mx-auto leading-relaxed">
            Ayo bertualang bersama Detektif Cilik! Pelajari materi energi, coba 5 simulasi seru di Laboratorium, kerjakan Quizizz LKPD, dan kumpulkan semua lencana bintang!
          </p>

          <div className="sm:hidden flex justify-center mt-4">
            <DetectiveCharacter pose="wave" className="w-28 h-32 animate-float-gentle" />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                speech.stop();
                onStartAdventure();
              }}
              className="arcade-btn inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-yellow-400 text-slate-950 text-sm sm:text-base font-bold hover:bg-yellow-300"
            >
              <span>MULAI PETUALANGAN</span>
              <span className="w-8 h-8 rounded-full bg-red-600 text-white border-2 border-slate-900 flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>

        <div className="relative -mt-4 sm:-mt-6 max-w-7xl mx-auto">
          <HeroLandscapeScene />
        </div>
      </section>

      {/* Curriculum & Guide Deck */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-9 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Peta Misi Kelas IV SD/MI
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Materi, Tujuan &amp; Petunjuk Main
            </h2>
          </div>

          <div className="w-full md:w-auto md:min-w-[400px]">
            <AudioControls
              id="audio-beranda"
              text={BERANDA_CURRICULUM_DATA.narrationText}
              label="Suara Kakak Detektif"
              isSupported={speech.isSupported}
              status={speech.status}
              activeId={speech.activeId}
              pace={speech.pace}
              onChangePace={speech.setPace}
              onPlay={speech.play}
              onPause={speech.pause}
              onStop={speech.stop}
              onRepeat={speech.repeat}
            />
          </div>
        </div>

        {/* 2x2 Mario Arcade Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Cakupan Materi */}
          <div className="arcade-card rounded-2xl bg-white p-6 space-y-3.5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-sky-400 text-slate-950 border-2 border-slate-900 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Materi Kelas 4
                </h3>
                <p className="text-xs text-slate-500">Apa yang akan kita pelajari?</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-slate-800 font-medium">
              {BERANDA_CURRICULUM_DATA.materiCoverage.map((item, idx) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-yellow-300 border border-slate-900 text-slate-900 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 font-mono-tabular">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Capaian Pembelajaran */}
          <div className="arcade-card rounded-2xl bg-white p-6 space-y-3.5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-400 text-slate-950 border-2 border-slate-900 flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Capaian Pembelajaran
                  </h3>
                  <p className="text-xs text-slate-500">Kemampuan utama Fase B Kelas IV</p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                {BERANDA_CURRICULUM_DATA.capaianPembelajaran}
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  speech.stop();
                  onNavigate('materi');
                }}
                className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-500 text-white text-xs font-bold hover:bg-sky-400"
              >
                <span>Buka Materi</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  speech.stop();
                  onNavigate('lab');
                }}
                className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-400 text-slate-950 text-xs font-bold hover:bg-emerald-300"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Main di Lab</span>
              </button>
            </div>
          </div>

          {/* Tujuan Pembelajaran */}
          <div className="arcade-card rounded-2xl bg-white p-6 space-y-3.5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 border-2 border-slate-900 flex items-center justify-center shrink-0">
                <Target className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Tujuan Pembelajaran
                </h3>
                <p className="text-xs text-slate-500">Target seru yang akan kamu capai</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-slate-800 font-medium">
              {BERANDA_CURRICULUM_DATA.tujuanPembelajaran.map((tp, idx) => (
                <li key={tp} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-amber-300 border border-slate-900 text-slate-900 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 font-mono-tabular">
                    {idx + 1}
                  </span>
                  <span>{tp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Petunjuk Penggunaan */}
          <div className="arcade-card rounded-2xl bg-white p-6 space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Petunjuk Penggunaan
                </h3>
                <p className="text-xs text-slate-500">Ikuti 4 langkah mudah ini!</p>
              </div>
              <DetectiveCharacter pose="investigate" className="w-14 h-16 shrink-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BERANDA_CURRICULUM_DATA.petunjukPenggunaan.map((guide) => (
                <div
                  key={guide.step}
                  className="rounded-xl border-2 border-slate-900 bg-yellow-50 p-3"
                >
                  <p className="text-xs font-bold text-slate-900">{guide.step}</p>
                  <p className="text-xs text-slate-700 mt-1 leading-snug">{guide.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
