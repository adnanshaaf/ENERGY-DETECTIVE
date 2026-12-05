import React from 'react';
import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { SpeechPace, SpeechStatus } from '../hooks/useSpeechNarration';

interface AudioControlsProps {
  id: string;
  text: string;
  label?: string;
  isSupported: boolean;
  status: SpeechStatus;
  activeId: string | null;
  pace?: SpeechPace;
  onChangePace?: (pace: SpeechPace) => void;
  onPlay: (text: string, id: string) => void;
  onPause: () => void;
  onStop: () => void;
  onRepeat: (text: string, id: string) => void;
}

export const AudioControls: React.FC<AudioControlsProps> = ({
  id,
  text,
  label = 'Suara Kakak Detektif',
  isSupported,
  status,
  activeId,
  pace = 'normal',
  onChangePace,
  onPlay,
  onPause,
  onStop,
  onRepeat,
}) => {
  const isThisActive = activeId === id;
  const isPlaying = isThisActive && status === 'playing';
  const isPaused = isThisActive && status === 'paused';

  if (!isSupported) {
    return (
      <div className="rounded-xl border-2 border-slate-900 bg-yellow-50 px-4 py-2.5 text-xs font-medium text-slate-700">
        Browser ini belum mendukung suara otomatis. Kamu tetap bisa membaca teks singkatnya!
      </div>
    );
  }

  return (
    <div className="rounded-2xl border-2 border-slate-900 bg-gradient-to-r from-sky-100 via-white to-yellow-50 px-4 py-3 shadow-[0_4px_0_#0f172a] space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={`w-9 h-9 rounded-xl border-2 border-slate-900 flex items-center justify-center shrink-0 transition-colors ${
              isPlaying ? 'bg-emerald-400 text-slate-950' : 'bg-yellow-400 text-slate-950'
            }`}
          >
            <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-pulse-glow' : ''}`} />
          </span>
          <div>
            <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">{label}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-[11px] font-semibold text-slate-600">
                {isPlaying
                  ? 'Suara sedang bercerita...'
                  : isPaused
                  ? 'Suara dijeda'
                  : 'Klik Putar untuk mendengarkan'}
              </p>
              {isPlaying && (
                <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                  <span className="w-1 h-2 bg-emerald-600 rounded-full animate-pulse" />
                  <span className="w-1 h-3 bg-sky-600 rounded-full animate-pulse" />
                  <span className="w-1 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                </span>
              )}
            </div>
          </div>
        </div>

        {onChangePace && (
          <div className="inline-flex rounded-lg border-2 border-slate-900 bg-white p-0.5">
            <button
              type="button"
              onClick={() => onChangePace('pelan')}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors ${
                pace === 'pelan' ? 'bg-sky-400 text-slate-950' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Pelan
            </button>
            <button
              type="button"
              onClick={() => onChangePace('normal')}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors ${
                pace === 'normal' ? 'bg-yellow-400 text-slate-950' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Normal
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onPlay(text, id)}
          className="arcade-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-400 text-slate-950 hover:bg-emerald-300 whitespace-nowrap min-h-[34px]"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Putar</span>
        </button>

        <button
          type="button"
          onClick={onPause}
          disabled={!isThisActive || status === 'idle'}
          className="arcade-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap min-h-[34px]"
        >
          <Pause className="w-3.5 h-3.5" />
          <span>{isPaused ? 'Lanjut' : 'Jeda'}</span>
        </button>

        <button
          type="button"
          onClick={onStop}
          disabled={!isThisActive || status === 'idle'}
          className="arcade-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap min-h-[34px]"
        >
          <Square className="w-3.5 h-3.5" />
          <span>Stop</span>
        </button>

        <button
          type="button"
          onClick={() => onRepeat(text, id)}
          className="arcade-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-yellow-300 text-slate-950 hover:bg-yellow-200 whitespace-nowrap min-h-[34px]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Ulangi</span>
        </button>
      </div>
    </div>
  );
};
