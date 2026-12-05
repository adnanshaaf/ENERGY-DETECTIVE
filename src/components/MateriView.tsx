import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileText,
  Flame,
  FlaskConical,
  Lightbulb,
  Music,
  Sparkles,
  Sun,
  Video,
  Volume2,
  Wind,
  Zap,
} from 'lucide-react';
import {
  ENERGY_FORMS,
  ENERGY_TRANSFORMS,
  MENGENAL_ENERGI_DATA,
} from '../data/learningData';
import { useSpeechNarration } from '../hooks/useSpeechNarration';
import { AppScreen, EnergyFormItem, MateriTab } from '../types';
import { AudioControls } from './AudioControls';
import { DetectiveCharacter } from './DetectiveCharacter';
import { EnergyVideoPlayer } from './EnergyVideoPlayer';

interface MateriViewProps {
  onVisitTab: (tab: MateriTab) => void;
  onNavigate: (screen: AppScreen) => void;
}

const MATERI_TABS: { id: MateriTab; label: string; icon: React.ReactNode }[] = [
  { id: 'mengenal', label: 'A. Mengenal Energi', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'bentuk', label: 'B. Bentuk Energi', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'perubahan', label: 'C. Perubahan Energi', icon: <Zap className="w-4 h-4" /> },
  { id: 'video', label: 'D. Video Animasi', icon: <Video className="w-4 h-4" /> },
];

const EnergyFormIllustration: React.FC<{ id: EnergyFormItem['id'] }> = ({ id }) => {
  switch (id) {
    case 'listrik':
      return (
        <div className="w-12 h-12 rounded-xl border-2 border-slate-900 bg-sky-300 text-slate-950 flex items-center justify-center shrink-0">
          <Zap className="w-6 h-6 animate-pulse-glow" />
        </div>
      );
    case 'gerak':
      return (
        <div className="w-12 h-12 rounded-xl border-2 border-slate-900 bg-emerald-400 text-slate-950 flex items-center justify-center shrink-0">
          <Wind className="w-6 h-6 animate-fan-1" />
        </div>
      );
    case 'panas':
      return (
        <div className="w-12 h-12 rounded-xl border-2 border-slate-900 bg-orange-400 text-slate-950 flex items-center justify-center shrink-0">
          <Flame className="w-6 h-6 animate-pulse-glow" />
        </div>
      );
    case 'cahaya':
      return (
        <div className="w-12 h-12 rounded-xl border-2 border-slate-900 bg-yellow-300 text-slate-950 flex items-center justify-center shrink-0">
          <Sun className="w-6 h-6 animate-turbine-slow" />
        </div>
      );
    case 'bunyi':
      return (
        <div className="w-12 h-12 rounded-xl border-2 border-slate-900 bg-cyan-300 text-slate-950 flex items-center justify-center shrink-0">
          <Music className="w-6 h-6 animate-float-gentle" />
        </div>
      );
    case 'kimia':
      return (
        <div className="w-12 h-12 rounded-xl border-2 border-slate-900 bg-amber-300 text-slate-950 flex items-center justify-center shrink-0">
          <Lightbulb className="w-6 h-6 animate-pulse-glow" />
        </div>
      );
  }
};

export const MateriView: React.FC<MateriViewProps> = ({
  onVisitTab,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<MateriTab>('mengenal');
  const [selectedFormId, setSelectedFormId] = useState<EnergyFormItem['id']>('gerak');
  const [selectedTransformId, setSelectedTransformId] = useState(ENERGY_TRANSFORMS[0].id);

  const speech = useSpeechNarration();

  const handleTabChange = (tab: MateriTab) => {
    speech.stop();
    setActiveTab(tab);
    onVisitTab(tab);
  };

  const activeForm = ENERGY_FORMS.find((f) => f.id === selectedFormId) ?? ENERGY_FORMS[0];
  const activeTransform =
    ENERGY_TRANSFORMS.find((t) => t.id === selectedTransformId) ?? ENERGY_TRANSFORMS[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              speech.stop();
              onNavigate('menu');
            }}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-xs sm:text-sm font-bold text-slate-900 hover:bg-slate-50 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menu Utama</span>
          </button>
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Materi: Energi dan Perubahannya
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => handleTabChange('video')}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-yellow-300 whitespace-nowrap"
          >
            <Video className="w-4 h-4" />
            <span>Tonton Video Materi</span>
          </button>
          <button
            type="button"
            onClick={() => {
              speech.stop();
              onNavigate('lab');
            }}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-emerald-300 whitespace-nowrap"
          >
            <FlaskConical className="w-4 h-4" />
            <span>Main di Lab</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-2 rounded-2xl bg-white border-2 border-slate-900 shadow-[0_4px_0_#0f172a]">
        {MATERI_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 border-2 ${
                isActive
                  ? 'bg-yellow-400 border-slate-900 text-slate-950'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-sky-50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB A: MENGENAL ENERGI */}
      {activeTab === 'mengenal' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 arcade-card rounded-2xl bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700">
                <FileText className="w-4 h-4" />
                <span>Penjelasan Singkat</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {MENGENAL_ENERGI_DATA.title}
              </h3>
              <p className="text-base font-medium text-slate-800 leading-relaxed">
                {MENGENAL_ENERGI_DATA.lead}
              </p>

              <div className="space-y-3 pt-1">
                {MENGENAL_ENERGI_DATA.keyPoints.map((pt, idx) => (
                  <div
                    key={pt.heading}
                    className="rounded-xl border-2 border-slate-900 bg-sky-50 p-3.5"
                  >
                    <p className="text-xs font-bold text-sky-800">
                      0{idx + 1}. {pt.heading}
                    </p>
                    <p className="text-sm text-slate-800 mt-0.5 leading-snug">{pt.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 arcade-card rounded-2xl bg-white p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <Volume2 className="w-4 h-4" />
                  <span>Audio Visual</span>
                </div>

                <div className="rounded-xl border-2 border-slate-900 bg-gradient-to-b from-sky-200 to-emerald-100 p-4 text-center">
                  <div className="flex justify-center">
                    <DetectiveCharacter pose="wave" className="w-28 h-32 animate-float-gentle" />
                  </div>
                  <p className="text-xs font-bold text-slate-900 mt-2">
                    Energi tidak pernah hilang, hanya berubah bentuk!
                  </p>
                </div>
              </div>

              <AudioControls
                id="audio-mengenal"
                text={MENGENAL_ENERGI_DATA.narrationText}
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

          {/* Tanya Jawab Penjelasan Energi */}
          <div className="arcade-card rounded-2xl bg-white p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                  Tanya Jawab Pintar
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Penjelasan Bentuk-Bentuk Energi
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-600">
                Klik tombol Dengar pada tiap kartu!
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MENGENAL_ENERGI_DATA.energyQaList.map((qa) => {
                const isSpeakingThis = speech.activeId === qa.id && speech.status === 'playing';
                return (
                  <div
                    key={qa.id}
                    className="rounded-xl border-2 border-slate-900 bg-yellow-50/70 p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-900">
                        {qa.question}
                      </h4>
                      <p className="text-sm text-slate-800 mt-1 leading-snug">{qa.answer}</p>
                    </div>
                    {speech.isSupported && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            isSpeakingThis
                              ? speech.stop()
                              : speech.play(`${qa.question} ${qa.answer}`, qa.id)
                          }
                          className={`arcade-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                            isSpeakingThis
                              ? 'bg-red-500 text-white'
                              : 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{isSpeakingThis ? 'Hentikan' : 'Dengar Penjelasan'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hemat Energi & Energi Alternatif (sesuai video) */}
          <div className="arcade-card rounded-2xl bg-white p-6 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Pentingnya Energi &amp; Hemat Energi
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                    Bijak Menggunakan Energi &amp; Energi Alternatif
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border-2 border-slate-900 bg-rose-50 p-3.5 space-y-1.5">
                    <p className="text-xs font-bold text-rose-800">Sumber Energi Bisa Habis</p>
                    <ul className="text-xs sm:text-sm font-medium text-slate-800 space-y-1">
                      {MENGENAL_ENERGI_DATA.savingAndAlternative.finiteSources.map((src) => (
                        <li key={src}>• {src}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border-2 border-slate-900 bg-emerald-50 p-3.5 space-y-1.5">
                    <p className="text-xs font-bold text-emerald-800">Cara Menghemat Energi</p>
                    <ul className="text-xs sm:text-sm font-medium text-slate-800 space-y-1">
                      {MENGENAL_ENERGI_DATA.savingAndAlternative.savingTips.map((tip) => (
                        <li key={tip}>✓ {tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-slate-900 bg-sky-50 p-4 space-y-2">
                  <p className="text-xs font-bold text-sky-900">
                    Energi Alternatif Ramah Lingkungan (Tidak Akan Habis)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {MENGENAL_ENERGI_DATA.savingAndAlternative.alternativeEnergies.map((alt) => (
                      <div
                        key={alt.name}
                        className="rounded-lg border-2 border-slate-900 bg-white p-2.5"
                      >
                        <p className="text-xs font-bold text-slate-900">{alt.name}</p>
                        <p className="text-[11px] text-slate-700 mt-0.5 leading-snug">{alt.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-xl border-2 border-slate-900 bg-yellow-50 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    5 Kesimpulan Penting
                  </p>
                  <ol className="space-y-1.5 text-xs sm:text-sm font-medium text-slate-900">
                    {MENGENAL_ENERGI_DATA.savingAndAlternative.conclusions.map((item, idx) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-mono-tabular font-bold text-sky-700">{idx + 1}.</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <AudioControls
                  id="audio-hemat-energi"
                  text={MENGENAL_ENERGI_DATA.savingAndAlternative.narrationText}
                  label="Suara: Hemat & Alternatif"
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
          </div>
        </div>
      )}

      {/* TAB B: BENTUK ENERGI */}
      {activeTab === 'bentuk' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ENERGY_FORMS.map((form) => {
              const isSelected = form.id === activeForm.id;
              return (
                <button
                  key={form.id}
                  type="button"
                  onClick={() => {
                    speech.stop();
                    setSelectedFormId(form.id);
                  }}
                  className={`arcade-btn text-left rounded-2xl p-4 transition-all ${
                    isSelected ? 'bg-yellow-100' : 'bg-white hover:bg-sky-50'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <EnergyFormIllustration id={form.id} />
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {form.title}
                      </h3>
                      <p className="text-xs text-slate-700 mt-0.5">{form.shortDesc}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 arcade-card rounded-2xl bg-white p-6 space-y-4">
              <div className="flex items-center gap-3">
                <EnergyFormIllustration id={activeForm.id} />
                <div>
                  <p className="text-xs font-bold text-sky-700">Penjelasan Singkat</p>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    {activeForm.title}
                  </h3>
                </div>
              </div>
              <p className="text-base font-medium text-slate-800">{activeForm.detailDesc}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {activeForm.examples.map((ex) => (
                  <div
                    key={ex}
                    className="rounded-xl border-2 border-slate-900 bg-yellow-50 px-3 py-2.5 text-xs sm:text-sm font-bold text-slate-900 text-center"
                  >
                    {ex}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 arcade-card rounded-2xl bg-white p-6 flex flex-col justify-between gap-4">
              <div className="rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-5 flex flex-col items-center justify-center text-center min-h-[140px]">
                <EnergyFormIllustration id={activeForm.id} />
                <p className="font-display text-base font-bold mt-2.5 text-yellow-300">
                  {activeForm.title}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">{activeForm.shortDesc}</p>
              </div>

              <AudioControls
                id={`audio-form-${activeForm.id}`}
                text={activeForm.narrationText}
                label={`Suara: ${activeForm.title}`}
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
        </div>
      )}

      {/* TAB C: PERUBAHAN ENERGI */}
      {activeTab === 'perubahan' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {ENERGY_TRANSFORMS.map((item) => {
              const isSelected = item.id === activeTransform.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    speech.stop();
                    setSelectedTransformId(item.id);
                  }}
                  className={`arcade-btn rounded-xl px-3 py-3 text-center text-xs sm:text-sm font-bold ${
                    isSelected ? 'bg-yellow-400 text-slate-950' : 'bg-white text-slate-800 hover:bg-sky-50'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          <div className="arcade-card rounded-2xl bg-white p-6 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 rounded-2xl border-2 border-slate-900 bg-slate-900 text-white p-4 text-center">
                <svg viewBox="0 0 280 130" className="w-full h-32" aria-hidden="true">
                  <rect x="8" y="34" width="96" height="54" rx="12" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                  <text x="56" y="56" textAnchor="middle" fill="#BAE6FD" fontSize="9.5" fontWeight="700">AWAL</text>
                  <text x="56" y="73" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
                    {activeTransform.fromEnergy.replace('Energi ', '')}
                  </text>

                  <path d="M108 61 H162" stroke="#FACC15" strokeWidth="4" className="animate-flow-dash" />
                  <polygon points="162,54 174,61 162,68" fill="#FACC15" />

                  <rect x="174" y="26" width="98" height="70" rx="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
                  <text x="223" y="50" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">HASIL</text>
                  <text x="223" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
                    {activeTransform.toEnergy.replace(/Energi /g, '')}
                  </text>
                  {activeTransform.extraEnergy && (
                    <text x="223" y="84" textAnchor="middle" fill="#FEF08A" fontSize="8.5" fontWeight="700">
                      + {activeTransform.extraEnergy.replace('Energi ', '')}
                    </text>
                  )}
                </svg>
                <p className="text-xs font-bold text-yellow-300">
                  {activeTransform.fromEnergy} → {activeTransform.toEnergy}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-3.5">
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  {activeTransform.title}
                </h3>
                <p className="text-base font-medium text-slate-800 leading-relaxed">
                  {activeTransform.explanation}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {activeTransform.steps.map((step, i) => (
                    <div
                      key={step}
                      className="rounded-xl border-2 border-slate-900 bg-sky-50 px-3 py-2.5"
                    >
                      <span className="text-xs font-bold text-sky-700 block">Langkah {i + 1}</span>
                      <span className="text-xs font-bold text-slate-900 mt-0.5 block">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <AudioControls
              id={`audio-transform-${activeTransform.id}`}
              text={activeTransform.narrationText}
              label={`Suara: ${activeTransform.title}`}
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
      )}

      {/* TAB D: VIDEO PEMBELAJARAN */}
      {activeTab === 'video' && <EnergyVideoPlayer />}

      {/* Footer Next Action */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={() => {
            speech.stop();
            onNavigate('menu');
          }}
          className="arcade-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-sm font-bold text-slate-900 hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Menu Utama</span>
        </button>

        <button
          type="button"
          onClick={() => {
            speech.stop();
            onNavigate('lab');
          }}
          className="arcade-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-400 text-slate-950 text-sm font-bold hover:bg-emerald-300"
        >
          <FlaskConical className="w-4 h-4" />
          <span>Lanjut Praktik di Lab!</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
