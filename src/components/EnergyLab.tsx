import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  BookOpen,
  CheckCircle2,
  Fan,
  FileText,
  Flame,
  HelpCircle,
  Lightbulb,
  Power,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { LAB_GUIDE_DETAILS, SIMULATION_QUESTIONS } from '../data/learningData';
import { useSpeechNarration } from '../hooks/useSpeechNarration';
import { AppScreen, OptionKey, SimulationId } from '../types';
import { AudioControls } from './AudioControls';
import { DetectiveCharacter } from './DetectiveCharacter';

interface EnergyLabProps {
  completedSims: SimulationId[];
  onCompleteSimulation: (simId: SimulationId) => void;
  onNavigate?: (screen: AppScreen) => void;
  standalone?: boolean;
}

const SIM_TABS: { id: SimulationId; label: string; icon: React.ReactNode }[] = [
  { id: 'lampu', label: '1. Lampu', icon: <Lightbulb className="w-4 h-4" /> },
  { id: 'kipas', label: '2. Kipas Angin', icon: <Fan className="w-4 h-4" /> },
  { id: 'kompor_gas', label: '3. Kompor Gas', icon: <Flame className="w-4 h-4" /> },
  { id: 'senter', label: '4. Senter', icon: <BatteryCharging className="w-4 h-4" /> },
  { id: 'panel_surya', label: '5. Panel Surya', icon: <Sun className="w-4 h-4" /> },
];

// Mario-inspired playful coin & jump Web Audio chimes
function playMarioChime(type: 'switch' | 'coin') {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'switch') {
      // Quick jump blip
      osc.type = 'square';
      osc.frequency.setValueAtTime(380, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(720, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else {
      // Classic B5 -> E6 Mario coin chime!
      osc.type = 'square';
      osc.frequency.setValueAtTime(987.77, ctx.currentTime);
      osc.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    }
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export const EnergyLab: React.FC<EnergyLabProps> = ({
  completedSims,
  onCompleteSimulation,
  onNavigate,
  standalone = false,
}) => {
  const [activeSim, setActiveSim] = useState<SimulationId>('lampu');
  const [explanationMode, setExplanationMode] = useState<'teks' | 'audiovisual'>('teks');
  const [sfxEnabled, setSfxEnabled] = useState(true);

  const speech = useSpeechNarration();

  const [lampOn, setLampOn] = useState(false);
  const [fanOn, setFanOn] = useState(false);
  const [fanSpeed, setFanSpeed] = useState<1 | 2 | 3>(2);
  const [stoveOn, setStoveOn] = useState(false);
  const [stoveLevel, setStoveLevel] = useState<1 | 2 | 3>(2);
  const [batteryInstalled, setBatteryInstalled] = useState(false);
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [isDraggingBattery, setIsDraggingBattery] = useState(false);
  const [dropZoneHover, setDropZoneHover] = useState(false);
  const [flashlightHint, setFlashlightHint] = useState<string | null>(null);
  const [sunIntensity, setSunIntensity] = useState<number>(65);

  const [selectedAnswers, setSelectedAnswers] = useState<Partial<Record<SimulationId, OptionKey>>>(
    {}
  );

  const currentQuestion = SIMULATION_QUESTIONS[activeSim];
  const currentGuide = LAB_GUIDE_DETAILS[activeSim];
  const currentAnswer = selectedAnswers[activeSim];
  const isAnswerCorrect = currentAnswer === currentQuestion.correctKey;

  const isCurrentSimActive =
    (activeSim === 'lampu' && lampOn) ||
    (activeSim === 'kipas' && fanOn) ||
    (activeSim === 'kompor_gas' && stoveOn) ||
    (activeSim === 'senter' && batteryInstalled && flashlightOn) ||
    (activeSim === 'panel_surya' && sunIntensity >= 40);

  const handleSwitchSim = (sim: SimulationId) => {
    speech.stop();
    setActiveSim(sim);
  };

  const handleSelectQuizAnswer = (key: OptionKey) => {
    setSelectedAnswers((prev) => ({ ...prev, [activeSim]: key }));
    if (key === currentQuestion.correctKey) {
      if (sfxEnabled) playMarioChime('coin');
      onCompleteSimulation(activeSim);
    }
  };

  const handleResetCurrentSim = () => {
    speech.stop();
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[activeSim];
      return next;
    });
    if (activeSim === 'lampu') setLampOn(false);
    else if (activeSim === 'kipas') {
      setFanOn(false);
      setFanSpeed(2);
    } else if (activeSim === 'kompor_gas') {
      setStoveOn(false);
      setStoveLevel(2);
    } else if (activeSim === 'senter') {
      setBatteryInstalled(false);
      setFlashlightOn(false);
      setFlashlightHint(null);
    } else if (activeSim === 'panel_surya') setSunIntensity(0);
  };

  const solarLampActive = sunIntensity >= 40;
  const solarBrightness = solarLampActive ? Math.min(1, (sunIntensity - 30) / 70) : 0;

  return (
    <div className={standalone ? 'max-w-6xl mx-auto px-4 sm:px-8 py-7 space-y-6' : 'space-y-6'}>
      {standalone && onNavigate && (
        <div className="flex flex-wrap items-center justify-between gap-4">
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
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Lab Praktik Energi
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              speech.stop();
              onNavigate('lkpd');
            }}
            className="arcade-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-yellow-300 whitespace-nowrap"
          >
            <span>Lanjut Misi LKPD</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Lab Header */}
      <div className="arcade-card rounded-2xl bg-white p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-4">
            <DetectiveCharacter
              pose={isCurrentSimActive ? 'celebrate' : 'investigate'}
              className="w-16 h-20 shrink-0 hidden sm:block animate-float-gentle"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Arena Praktik Langsung
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                Coba Sendiri 5 Alat Energi Ini!
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                Nyalakan alatnya lalu baca info singkat atau dengar suara penjelasan Kakak Detektif.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setSfxEnabled((v) => !v)}
              className="arcade-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 text-xs font-bold text-slate-900 whitespace-nowrap"
            >
              {sfxEnabled ? <Volume2 className="w-3.5 h-3.5 text-sky-700" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
              <span>{sfxEnabled ? 'Bunyi Game Aktif' : 'Bunyi Game Mati'}</span>
            </button>
            <div className="text-xs font-bold text-slate-800 font-mono-tabular whitespace-nowrap bg-yellow-200 border-2 border-slate-900 px-3 py-1.5 rounded-lg">
              Koin Lab: {completedSims.length}/5
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 p-2 rounded-xl bg-sky-50 border-2 border-slate-900">
          {SIM_TABS.map((tab) => {
            const isActive = activeSim === tab.id;
            const isDone = completedSims.includes(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSwitchSim(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 border-2 ${
                  isActive
                    ? 'bg-yellow-400 border-slate-900 text-slate-950'
                    : 'border-transparent text-slate-700 hover:bg-white'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT STAGE */}
        <div className="lg:col-span-7 arcade-card rounded-2xl bg-white p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-sm sm:text-base font-bold text-slate-900 block">
                {currentGuide.title}
              </span>
              <span className="text-xs font-bold text-sky-700">
                {currentGuide.energyAnswerTitle}
              </span>
            </div>

            <button
              type="button"
              onClick={handleResetCurrentSim}
              className="arcade-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-xs font-bold text-slate-900 hover:bg-slate-50 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi</span>
            </button>
          </div>

          {/* 1. LAMPU */}
          {activeSim === 'lampu' && (
            <div className="space-y-4">
              <div
                className={`relative rounded-xl overflow-hidden border-2 border-slate-900 transition-colors duration-300 ${
                  lampOn ? 'bg-gradient-to-b from-amber-50 to-sky-50' : 'bg-slate-900'
                }`}
              >
                <svg viewBox="0 0 540 310" className="w-full h-auto block" role="img" aria-label="Simulasi lampu belajar">
                  <defs>
                    <radialGradient id="lampHalo3" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                      <stop offset="55%" stopColor="#FACC15" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <rect x="0" y="255" width="540" height="55" fill={lampOn ? '#22C55E' : '#1E293B'} fillOpacity={lampOn ? 0.2 : 0.9} />
                  <g transform="translate(335, 224)" opacity={lampOn ? 1 : 0.35}>
                    <path d="M0 14 Q24 4 48 14 V38 Q24 28 0 38 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                    <path d="M48 14 Q72 4 96 14 V38 Q72 28 48 38 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
                    <line x1="10" y1="20" x2="38" y2="20" stroke="#94A3B8" strokeWidth="2" />
                    <line x1="58" y1="20" x2="86" y2="20" stroke="#94A3B8" strokeWidth="2" />
                  </g>

                  <rect x="34" y="176" width="88" height="70" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
                  <text x="78" y="206" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">SUMBER</text>
                  <text x="78" y="222" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">LISTRIK</text>

                  <path d="M122 211 H220 M290 211 H380 V128" stroke={lampOn ? '#0284C7' : '#475569'} strokeWidth="6" strokeLinecap="round" fill="none" />
                  {lampOn && (
                    <path d="M122 211 H380 V128" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" fill="none" className="animate-flow-dash" />
                  )}

                  <g
                    onClick={() => {
                      if (sfxEnabled) playMarioChime('switch');
                      setLampOn((v) => !v);
                    }}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={lampOn ? 'Matikan sakelar lampu' : 'Nyalakan sakelar lampu'}
                  >
                    <rect x="208" y="180" width="94" height="58" rx="10" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
                    <text x="255" y="198" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">SAKELAR</text>
                    <rect x="228" y="206" width="54" height="22" rx="11" fill={lampOn ? '#16A34A' : '#64748B'} stroke="#0F172A" strokeWidth="2" />
                    <circle cx={lampOn ? 270 : 240} cy="217" r="7" fill="#FFFFFF" />
                    <text x="255" y="252" textAnchor="middle" fill={lampOn ? '#15803D' : '#CBD5E1'} fontSize="11" fontWeight="700">
                      {lampOn ? 'ON' : 'OFF'}
                    </text>
                  </g>

                  {lampOn && <circle cx="380" cy="95" r="100" fill="url(#lampHalo3)" className="animate-pulse-glow" />}
                  {lampOn && (
                    <g opacity="0.9">
                      <path d="M348 42 Q342 30 350 18" stroke="#F97316" strokeWidth="3" strokeLinecap="round" fill="none" className="animate-heat-rise" />
                      <path d="M412 42 Q418 30 410 18" stroke="#F97316" strokeWidth="3" strokeLinecap="round" fill="none" className="animate-heat-rise" />
                      <text x="458" y="42" fill="#EA580C" fontSize="11" fontWeight="800">Hangat</text>
                    </g>
                  )}

                  <circle cx="380" cy="92" r="36" fill={lampOn ? '#FEF08A' : '#334155'} stroke="#0F172A" strokeWidth="3" />
                  <path d="M370 110 V88 L376 82 L380 88 L384 82 L390 88 V110" stroke={lampOn ? '#EA580C' : '#94A3B8'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <rect x="366" y="124" width="28" height="16" rx="4" fill="#64748B" stroke="#0F172A" strokeWidth="2" />
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-slate-900 bg-sky-50 px-4 py-3">
                <span className="text-xs sm:text-sm font-bold text-slate-900">
                  {lampOn ? 'Lampu Menyala! (Cahaya + Panas)' : 'Lampu Masih Mati'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (sfxEnabled) playMarioChime('switch');
                    setLampOn((v) => !v);
                  }}
                  className={`arcade-btn inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold ${
                    lampOn ? 'bg-red-500 text-white' : 'bg-emerald-400 text-slate-950'
                  }`}
                >
                  <Power className="w-4 h-4" />
                  <span>{lampOn ? 'Matikan Lampu' : 'Nyalakan Lampu'}</span>
                </button>
              </div>
            </div>
          )}

          {/* 2. KIPAS ANGIN */}
          {activeSim === 'kipas' && (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden border-2 border-slate-900 bg-gradient-to-b from-sky-100 to-emerald-100">
                <svg viewBox="0 0 540 310" className="w-full h-auto block" role="img" aria-label="Simulasi kipas angin">
                  <rect x="0" y="258" width="540" height="52" fill="#22C55E" fillOpacity="0.25" />

                  <rect x="28" y="195" width="76" height="62" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
                  <text x="66" y="222" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">SUMBER</text>
                  <text x="66" y="238" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">LISTRIK</text>

                  <path d="M104 226 H215 V250" stroke={fanOn ? '#0284C7' : '#64748B'} strokeWidth="6" strokeLinecap="round" fill="none" />
                  {fanOn && (
                    <path
                      d="M104 226 H215 V250"
                      stroke="#38BDF8"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                      className={fanSpeed === 3 ? 'animate-flow-dash-turbo' : fanSpeed === 2 ? 'animate-flow-dash-fast' : 'animate-flow-dash'}
                    />
                  )}

                  <rect x="210" y="168" width="16" height="84" rx="4" fill="#475569" stroke="#0F172A" strokeWidth="2" />
                  <rect x="165" y="246" width="106" height="16" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />

                  <circle cx="218" cy="116" r="68" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
                  <circle cx="218" cy="116" r="58" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />

                  <g transform="translate(218, 116)">
                    <g className={!fanOn ? '' : fanSpeed === 1 ? 'animate-fan-1' : fanSpeed === 2 ? 'animate-fan-2' : 'animate-fan-3'}>
                      <ellipse cx="0" cy="-28" rx="11" ry="26" fill="#0EA5E9" stroke="#0F172A" strokeWidth="1.5" />
                      <ellipse cx="24" cy="14" rx="26" ry="11" transform="rotate(30 24 14)" fill="#0284C7" stroke="#0F172A" strokeWidth="1.5" />
                      <ellipse cx="-24" cy="14" rx="26" ry="11" transform="rotate(-30 -24 14)" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
                    </g>
                    <circle cx="0" cy="0" r="11" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
                  </g>

                  {fanOn && (
                    <g>
                      <path d="M300 84 H392" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" className="animate-wind-streak" />
                      <path d="M312 116 H428" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" className="animate-wind-streak" />
                      <path d="M300 148 H396" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" className="animate-wind-streak" />
                      <text x="128" y="156" textAnchor="middle" fill="#15803D" fontSize="10.5" fontWeight="800">
                        Bunyi + Hangat
                      </text>
                    </g>
                  )}

                  {/* Paper Pinwheel */}
                  <rect x="462" y="148" width="6" height="114" rx="3" fill="#92400E" stroke="#0F172A" strokeWidth="1.5" />
                  <g transform="translate(465, 148)">
                    <g className={!fanOn ? '' : fanSpeed === 1 ? 'animate-fan-1' : fanSpeed === 2 ? 'animate-fan-2' : 'animate-fan-3'}>
                      <polygon points="0,0 -8,-30 10,-22" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />
                      <polygon points="0,0 30,-8 22,10" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
                      <polygon points="0,0 8,30 -10,22" fill="#22C55E" stroke="#0F172A" strokeWidth="1.5" />
                      <polygon points="0,0 -30,8 -22,-10" fill="#0EA5E9" stroke="#0F172A" strokeWidth="1.5" />
                    </g>
                    <circle cx="0" cy="0" r="5" fill="#1E293B" />
                  </g>
                  <text x="465" y="278" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">
                    Kincir Kertas
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border-2 border-slate-900 bg-sky-50 p-4">
                <button
                  type="button"
                  onClick={() => {
                    if (sfxEnabled) playMarioChime('switch');
                    setFanOn((v) => !v);
                  }}
                  className={`arcade-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold ${
                    fanOn ? 'bg-red-500 text-white' : 'bg-emerald-400 text-slate-950'
                  }`}
                >
                  <Power className="w-4 h-4" />
                  <span>{fanOn ? 'Matikan Kipas' : 'Nyalakan Kipas'}</span>
                </button>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900 mb-1.5">
                    <label htmlFor="fan-speed-slider">Kecepatan Kipas</label>
                    <span className="font-mono-tabular text-sky-700">
                      Level {fanSpeed} ({fanSpeed === 1 ? 'Pelan' : fanSpeed === 2 ? 'Sedang' : 'Kencang'})
                    </span>
                  </div>
                  <input
                    id="fan-speed-slider"
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={fanSpeed}
                    onChange={(e) => setFanSpeed(Number(e.target.value) as 1 | 2 | 3)}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 3. KOMPOR GAS */}
          {activeSim === 'kompor_gas' && (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden border-2 border-slate-900 bg-gradient-to-b from-amber-50 to-orange-50">
                <svg viewBox="0 0 540 310" className="w-full h-auto block" role="img" aria-label="Simulasi kompor gas">
                  {/* Kitchen counter */}
                  <rect x="0" y="246" width="540" height="64" fill="#FDE68A" stroke="#0F172A" strokeWidth="2" />

                  {/* Gas Cylinder (Energi Kimia) */}
                  <rect x="34" y="138" width="76" height="114" rx="18" fill="#22C55E" stroke="#0F172A" strokeWidth="3" />
                  <rect x="52" y="122" width="40" height="18" rx="5" fill="#16A34A" stroke="#0F172A" strokeWidth="2.5" />
                  <circle cx="72" cy="131" r="5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
                  <text x="72" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">TABUNG</text>
                  <text x="72" y="203" textAnchor="middle" fill="#FEF08A" fontSize="10.5" fontWeight="800">GAS</text>
                  <text x="72" y="221" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">(KIMIA)</text>

                  {/* Gas hose */}
                  <path d="M92 131 H170 V218 H205" stroke={stoveOn ? '#0284C7' : '#64748B'} strokeWidth="6" strokeLinecap="round" fill="none" />
                  {stoveOn && (
                    <path
                      d="M92 131 H170 V218 H205"
                      stroke="#38BDF8"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                      className={stoveLevel === 3 ? 'animate-flow-dash-turbo' : stoveLevel === 2 ? 'animate-flow-dash-fast' : 'animate-flow-dash'}
                    />
                  )}

                  {/* Stove body */}
                  <rect x="200" y="196" width="250" height="58" rx="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
                  <rect x="224" y="210" width="90" height="28" rx="6" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />
                  {/* Stove knob */}
                  <g
                    onClick={() => {
                      if (sfxEnabled) playMarioChime('switch');
                      setStoveOn((v) => !v);
                    }}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={stoveOn ? 'Matikan kompor gas' : 'Nyalakan kompor gas'}
                  >
                    <circle cx="406" cy="224" r="14" fill={stoveOn ? '#EF4444' : '#94A3B8'} stroke="#0F172A" strokeWidth="2.5" />
                    <line
                      x1="406"
                      y1="224"
                      x2={stoveOn ? '415' : '406'}
                      y2={stoveOn ? '217' : '212'}
                      stroke="#FFFFFF"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                  <text x="360" y="228" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">
                    {stoveOn ? 'API ON' : 'OFF'}
                  </text>

                  {/* Burner base */}
                  <rect x="275" y="182" width="100" height="14" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
                  <line x1="258" y1="184" x2="282" y2="168" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
                  <line x1="392" y1="184" x2="368" y2="168" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />

                  {/* Blue gas flames */}
                  {stoveOn && (
                    <g className="animate-pulse-glow">
                      {[-32, -16, 0, 16, 32].map((dx, i) => {
                        const h = 14 + stoveLevel * 7 + (i % 2 === 0 ? 4 : 0);
                        return (
                          <path
                            key={dx}
                            d={`M${325 + dx - 6} 182 Q${325 + dx} ${182 - h} ${325 + dx + 6} 182 Z`}
                            fill={stoveLevel === 3 ? '#2563EB' : '#38BDF8'}
                            stroke="#1D4ED8"
                            strokeWidth="1.2"
                          />
                        );
                      })}
                      <text x="456" y="168" textAnchor="middle" fill="#EA580C" fontSize="11.5" fontWeight="800">
                        Energi Panas!
                      </text>
                    </g>
                  )}

                  {/* Cooking Pot */}
                  <rect x="268" y="96" width="114" height="72" rx="12" fill={stoveOn ? '#94A3B8' : '#CBD5E1'} stroke="#0F172A" strokeWidth="3" />
                  <rect x="252" y="114" width="16" height="14" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="2" />
                  <rect x="382" y="114" width="16" height="14" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="2" />
                  <path d="M262 96 Q325 76 388 96 Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.5" />
                  <circle cx="325" cy="79" r="7" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />

                  {/* Rising Steam when cooking */}
                  {stoveOn && (
                    <g opacity="0.9">
                      <path d="M298 66 Q290 50 302 34" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" fill="none" className="animate-heat-rise" />
                      <path d="M325 60 Q334 44 323 26" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" fill="none" className="animate-heat-rise" />
                      <path d="M352 66 Q360 50 348 34" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" fill="none" className="animate-heat-rise" />
                    </g>
                  )}
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border-2 border-slate-900 bg-orange-50 p-4">
                <button
                  type="button"
                  onClick={() => {
                    if (sfxEnabled) playMarioChime('switch');
                    setStoveOn((v) => !v);
                  }}
                  className={`arcade-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold ${
                    stoveOn ? 'bg-red-500 text-white' : 'bg-emerald-400 text-slate-950'
                  }`}
                >
                  <Power className="w-4 h-4" />
                  <span>{stoveOn ? 'Matikan Kompor' : 'Nyalakan Kompor'}</span>
                </button>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900 mb-1.5">
                    <label htmlFor="stove-level-slider">Besar Api Kompor</label>
                    <span className="font-mono-tabular text-orange-700">
                      Level {stoveLevel} ({stoveLevel === 1 ? 'Api Kecil' : stoveLevel === 2 ? 'Api Sedang' : 'Api Besar'})
                    </span>
                  </div>
                  <input
                    id="stove-level-slider"
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={stoveLevel}
                    onChange={(e) => setStoveLevel(Number(e.target.value) as 1 | 2 | 3)}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 4. SENTER */}
          {activeSim === 'senter' && (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden border-2 border-slate-900 bg-slate-900 p-3">
                <svg viewBox="0 0 540 275" className="w-full h-auto block" role="img" aria-label="Simulasi senter baterai">
                  <defs>
                    <linearGradient id="beamGrad3" x1="285" y1="140" x2="530" y2="140" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#FEF08A" stopOpacity="0.08" />
                    </linearGradient>
                  </defs>

                  <g opacity={batteryInstalled && flashlightOn ? 1 : 0.08} className="transition-opacity duration-300">
                    <circle cx="425" cy="92" r="22" fill="#FACC15" fillOpacity="0.28" stroke="#FDE047" strokeWidth="2" />
                    <text x="425" y="96" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="800">CAHAYA</text>

                    <circle cx="470" cy="150" r="24" fill="#38BDF8" fillOpacity="0.28" stroke="#7DD3FC" strokeWidth="2" />
                    <text x="470" y="154" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="800">LISTRIK</text>

                    <circle cx="408" cy="196" r="22" fill="#22C55E" fillOpacity="0.28" stroke="#86EFAC" strokeWidth="2" />
                    <text x="408" y="200" textAnchor="middle" fill="#BBF7D0" fontSize="11" fontWeight="800">KIMIA</text>
                  </g>

                  {batteryInstalled && flashlightOn && (
                    <>
                      <polygon points="285,112 535,38 535,242 285,168" fill="url(#beamGrad3)" />
                      <path d="M265 82 Q260 70 268 60" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" fill="none" className="animate-heat-rise" />
                    </>
                  )}

                  <rect x="68" y="106" width="185" height="68" rx="14" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
                  <polygon points="250,102 288,88 288,192 250,178" fill="#E2E8F0" />
                  <ellipse cx="288" cy="140" rx="8" ry="52" fill={batteryInstalled && flashlightOn ? '#FEF08A' : '#64748B'} />

                  <rect
                    x="90"
                    y="118"
                    width="112"
                    height="44"
                    rx="8"
                    fill={dropZoneHover ? '#0369A1' : '#1E293B'}
                    stroke={batteryInstalled ? '#22C55E' : dropZoneHover ? '#38BDF8' : '#94A3B8'}
                    strokeWidth="2.5"
                    strokeDasharray={batteryInstalled ? '0' : '6 4'}
                  />

                  {!batteryInstalled ? (
                    <text x="146" y="144" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="600">
                      Tarik Baterai ke Sini
                    </text>
                  ) : (
                    <g>
                      <rect x="98" y="124" width="90" height="32" rx="5" fill="#FACC15" />
                      <rect x="188" y="132" width="7" height="16" rx="2" fill="#E2E8F0" />
                      <rect x="98" y="124" width="26" height="32" rx="4" fill="#16A34A" />
                      <text x="151" y="144" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                        KIMIA
                      </text>
                      {flashlightOn && <path d="M196 140 H274" stroke="#38BDF8" strokeWidth="4" className="animate-flow-dash" />}
                    </g>
                  )}

                  <g
                    onClick={() => {
                      if (!batteryInstalled) {
                        setFlashlightHint('Pasang baterai kuning dulu ya!');
                      } else {
                        if (sfxEnabled) playMarioChime('switch');
                        setFlashlightHint(null);
                        setFlashlightOn((v) => !v);
                      }
                    }}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label="Sakelar senter"
                  >
                    <rect x="210" y="96" width="32" height="14" rx="5" fill={flashlightOn && batteryInstalled ? '#22C55E' : '#FACC15'} />
                    <text x="226" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">SAKELAR</text>
                  </g>
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  draggable={!batteryInstalled}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', 'battery');
                    setIsDraggingBattery(true);
                  }}
                  onDragEnd={() => {
                    setIsDraggingBattery(false);
                    setDropZoneHover(false);
                  }}
                  className={`flex items-center justify-between gap-3 rounded-xl border-2 border-slate-900 p-3.5 ${
                    batteryInstalled
                      ? 'bg-emerald-100'
                      : isDraggingBattery
                      ? 'bg-yellow-200 scale-[0.98] cursor-grabbing'
                      : 'bg-yellow-100 cursor-grab'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-6 rounded border-2 border-slate-900 bg-yellow-400 flex items-center justify-center text-[10px] font-extrabold text-slate-950 shrink-0">
                      1.5V
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {batteryInstalled ? 'Baterai Terpasang' : 'Tarik Baterai'}
                      </p>
                      <p className="text-[11px] text-slate-700">
                        {batteryInstalled ? 'Siap menyala!' : 'Atau klik Pasang'}
                      </p>
                    </div>
                  </div>
                  {!batteryInstalled && (
                    <button
                      type="button"
                      onClick={() => {
                        if (sfxEnabled) playMarioChime('switch');
                        setBatteryInstalled(true);
                        setFlashlightHint(null);
                      }}
                      className="arcade-btn px-3 py-1.5 rounded-lg bg-yellow-400 text-slate-950 text-xs font-bold"
                    >
                      Pasang
                    </button>
                  )}
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (!batteryInstalled) setDropZoneHover(true);
                  }}
                  onDragLeave={() => setDropZoneHover(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDropZoneHover(false);
                    setIsDraggingBattery(false);
                    if (sfxEnabled) playMarioChime('switch');
                    setBatteryInstalled(true);
                    setFlashlightHint(null);
                  }}
                  className={`flex items-center justify-between gap-3 rounded-xl border-2 border-slate-900 p-3.5 ${
                    dropZoneHover ? 'bg-sky-100' : 'bg-sky-50'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-900">
                    {!batteryInstalled ? 'Taruh baterai di senter' : flashlightOn ? 'Senter Menyala!' : 'Senter Mati'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (!batteryInstalled) {
                        setFlashlightHint('Pasang baterai kuning dulu sebelum menyalakan senter!');
                        return;
                      }
                      if (sfxEnabled) playMarioChime('switch');
                      setFlashlightHint(null);
                      setFlashlightOn((v) => !v);
                    }}
                    className={`arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold ${
                      batteryInstalled && flashlightOn ? 'bg-red-500 text-white' : 'bg-emerald-400 text-slate-950'
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" />
                    <span>{batteryInstalled && flashlightOn ? 'Matikan' : 'Nyalakan'}</span>
                  </button>
                </div>
              </div>

              {flashlightHint && (
                <p className="text-xs font-bold text-red-700 bg-yellow-100 border-2 border-slate-900 rounded-lg px-3.5 py-2">
                  {flashlightHint}
                </p>
              )}
            </div>
          )}

          {/* 4. PANEL SURYA */}
          {activeSim === 'panel_surya' && (
            <div className="space-y-4">
              <div
                className="relative rounded-xl overflow-hidden border-2 border-slate-900 transition-colors duration-300"
                style={{
                  background:
                    sunIntensity < 25
                      ? 'linear-gradient(to bottom, #334155, #475569)'
                      : sunIntensity < 55
                      ? 'linear-gradient(to bottom, #94A3B8, #BAE6FD)'
                      : 'linear-gradient(to bottom, #60A5FA, #BAE6FD)',
                }}
              >
                <svg viewBox="0 0 540 290" className="w-full h-auto block" role="img" aria-label="Simulasi panel surya">
                  <g opacity={Math.max(0.25, sunIntensity / 100)}>
                    <circle cx="95" cy={95 - (sunIntensity / 100) * 35} r={24 + (sunIntensity / 100) * 14} fill="#FEF08A" fillOpacity="0.45" />
                    <circle cx="95" cy={95 - (sunIntensity / 100) * 35} r="22" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
                  </g>

                  {sunIntensity >= 20 && (
                    <g stroke="#FDE047" strokeWidth="3.5" strokeDasharray="6 6" opacity={sunIntensity / 100}>
                      <line x1="120" y1="86" x2="180" y2="164" className="animate-flow-dash" />
                      <line x1="136" y1="74" x2="218" y2="162" className="animate-flow-dash" />
                      <line x1="110" y1="98" x2="152" y2="168" className="animate-flow-dash" />
                    </g>
                  )}

                  <rect x="0" y="232" width="540" height="58" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
                  <polygon points="135,172 252,158 278,200 154,216" fill="#0284C7" stroke="#0F172A" strokeWidth="3" />
                  <line x1="176" y1="168" x2="196" y2="210" stroke="#BAE6FD" strokeWidth="1.8" />
                  <line x1="214" y1="164" x2="236" y2="205" stroke="#BAE6FD" strokeWidth="1.8" />
                  <rect x="196" y="208" width="12" height="30" fill="#334155" stroke="#0F172A" strokeWidth="2" />

                  <path d="M266 196 H386 V154" stroke={solarLampActive ? '#0284C7' : '#475569'} strokeWidth="6" strokeLinecap="round" fill="none" />
                  {solarLampActive && (
                    <path
                      d="M266 196 H386 V154"
                      stroke="#38BDF8"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                      className={sunIntensity > 75 ? 'animate-flow-dash-fast' : 'animate-flow-dash'}
                    />
                  )}

                  <rect x="415" y="138" width="10" height="96" fill="#334155" stroke="#0F172A" strokeWidth="2" />
                  <path d="M386 154 V120 H420" stroke="#334155" strokeWidth="6" fill="none" />
                  {solarLampActive && (
                    <circle cx="386" cy="148" r={44 + solarBrightness * 26} fill="#FEF08A" fillOpacity={0.35 + solarBrightness * 0.45} />
                  )}
                  <circle cx="386" cy="148" r="18" fill={solarLampActive ? '#FEF08A' : '#64748B'} stroke="#0F172A" strokeWidth="3" />
                </svg>
              </div>

              <div className="rounded-xl border-2 border-slate-900 bg-yellow-50 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-900">
                  <label htmlFor="sun-slider">Cahaya Matahari</label>
                  <span className="font-mono-tabular text-orange-600">{sunIntensity}%</span>
                </div>
                <input
                  id="sun-slider"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={sunIntensity}
                  onChange={(e) => setSunIntensity(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <p className="text-xs font-bold text-slate-700">
                  {solarLampActive
                    ? 'Matahari cerah! Lampu taman menyala terang!'
                    : 'Geser matahari sampai 40% atau lebih agar lampu menyala.'}
                </p>
              </div>
            </div>
          )}

          {/* Live Power Bar */}
          <div className="rounded-xl border-2 border-slate-900 bg-slate-50 p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-900">
              <span>Aliran Energi</span>
              <span className={isCurrentSimActive ? 'text-emerald-700' : 'text-slate-500'}>
                {isCurrentSimActive ? 'MENYALA!' : 'MATI'}
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-200 border border-slate-900 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  isCurrentSimActive ? 'bg-gradient-to-r from-sky-400 via-emerald-400 to-yellow-400' : 'bg-slate-300'
                }`}
                style={{
                  width: !isCurrentSimActive
                    ? '6%'
                    : activeSim === 'kipas'
                    ? `${fanSpeed * 33}%`
                    : activeSim === 'kompor_gas'
                    ? `${stoveLevel * 33}%`
                    : activeSim === 'panel_surya'
                    ? `${sunIntensity}%`
                    : '100%',
                }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT DECK: Concise Teks Tulis & Audio Visual + Kuis Mini */}
        <div className="lg:col-span-5 arcade-card rounded-2xl bg-white p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Penjelasan
              </span>
              <div className="inline-flex p-1 rounded-xl border-2 border-slate-900 bg-sky-50">
                <button
                  type="button"
                  onClick={() => {
                    speech.stop();
                    setExplanationMode('teks');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    explanationMode === 'teks'
                      ? 'bg-yellow-400 text-slate-950 border border-slate-900'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Teks Tulis</span>
                </button>
                <button
                  type="button"
                  onClick={() => setExplanationMode('audiovisual')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    explanationMode === 'audiovisual'
                      ? 'bg-yellow-400 text-slate-950 border border-slate-900'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Audio Visual</span>
                </button>
              </div>
            </div>

            {explanationMode === 'teks' ? (
              <div className="space-y-3">
                <div className="rounded-xl border-2 border-slate-900 bg-sky-50 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-800">
                    <BookOpen className="w-4 h-4" />
                    <span>Penjelasan Singkat</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{currentGuide.energyAnswerTitle}</p>
                  <p className="text-xs sm:text-sm text-slate-800 leading-snug">
                    {currentGuide.writtenExplanation}
                  </p>
                  <p className="text-xs font-bold text-emerald-700 pt-1">
                    {currentGuide.realLifeExample}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Cara Coba:
                  </h4>
                  <ol className="space-y-1 text-xs sm:text-sm font-medium text-slate-800">
                    {currentGuide.practiceSteps.map((st, idx) => (
                      <li key={st} className="flex items-start gap-2">
                        <span className="font-mono-tabular font-bold text-sky-700">{idx + 1}.</span>
                        <span>{st}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
                    <Zap className="w-4 h-4" />
                    <span>Animasi Alur Energi</span>
                  </div>
                  <svg viewBox="0 0 320 88" className="w-full h-22" aria-hidden="true">
                    <rect x="6" y="14" width="90" height="54" rx="10" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x="51" y="36" textAnchor="middle" fill="#BAE6FD" fontSize="9" fontWeight="700">MASUK</text>
                    <text x="51" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
                      {activeSim === 'senter' || activeSim === 'kompor_gas'
                        ? 'Kimia'
                        : activeSim === 'panel_surya'
                        ? 'Matahari'
                        : 'Listrik'}
                    </text>

                    <path d="M98 41 H132" stroke="#FACC15" strokeWidth="4" className={isCurrentSimActive ? 'animate-flow-dash' : ''} />

                    <rect x="134" y="14" width="66" height="54" rx="10" fill="#334155" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x="167" y="45" textAnchor="middle" fill="#FDE047" fontSize="10" fontWeight="800">
                      {activeSim === 'lampu'
                        ? 'Lampu'
                        : activeSim === 'kipas'
                        ? 'Kipas'
                        : activeSim === 'kompor_gas'
                        ? 'Kompor'
                        : activeSim === 'senter'
                        ? 'Senter'
                        : 'Panel'}
                    </text>

                    <path d="M202 41 H228" stroke="#22C55E" strokeWidth="4" className={isCurrentSimActive ? 'animate-flow-dash' : ''} />

                    <rect x="230" y="14" width="84" height="54" rx="10" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x="272" y="36" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="800">HASIL</text>
                    <text x="272" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">
                      {activeSim === 'kipas'
                        ? 'Gerak'
                        : activeSim === 'kompor_gas'
                        ? 'Panas'
                        : activeSim === 'lampu'
                        ? 'Cahaya+Panas'
                        : 'Cahaya'}
                    </text>
                  </svg>
                </div>

                <AudioControls
                  id={`lab-audio-${activeSim}`}
                  text={currentGuide.audioScript}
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
            )}

            {/* Kuis Mini */}
            <div className="pt-3 border-t-2 border-slate-100">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-1.5">
                <HelpCircle className="w-4 h-4 text-sky-600 shrink-0" />
                <span>{currentQuestion.title}</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-800 mb-2.5">
                {currentQuestion.question}
              </p>

              <div className="space-y-2">
                {currentQuestion.options.map((opt) => {
                  const isSelected = currentAnswer === opt.key;
                  const showResult = Boolean(currentAnswer);
                  const isCorrectOpt = opt.key === currentQuestion.correctKey;

                  let btnStyle = 'bg-white hover:bg-sky-50 text-slate-900';
                  if (showResult && isSelected && isCorrectOpt) {
                    btnStyle = 'bg-emerald-200 text-slate-950';
                  } else if (showResult && isSelected && !isCorrectOpt) {
                    btnStyle = 'bg-rose-200 text-slate-950';
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => handleSelectQuizAnswer(opt.key)}
                      className={`arcade-btn w-full text-left flex items-start gap-2.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold ${btnStyle}`}
                    >
                      <span className="shrink-0">{opt.key}.</span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {currentAnswer && (
                <div
                  className={`mt-3 rounded-xl border-2 border-slate-900 p-3 text-xs font-bold ${
                    isAnswerCorrect ? 'bg-emerald-100 text-emerald-950' : 'bg-yellow-100 text-slate-900'
                  }`}
                >
                  {isAnswerCorrect ? currentQuestion.feedbackCorrect : currentQuestion.feedbackWrong}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
