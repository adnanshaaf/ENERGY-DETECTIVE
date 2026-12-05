import React from 'react';
import { ArrowUpRight, Award } from 'lucide-react';
import { AppScreen } from '../types';

interface TopBarProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  unlockedCount: number;
  onOpenBadges: () => void;
}

const NAV_ITEMS: { id: AppScreen; label: string; activeBg: string }[] = [
  { id: 'home', label: 'Beranda', activeBg: 'bg-sky-100 text-sky-900 border-sky-600' },
  { id: 'materi', label: 'Materi', activeBg: 'bg-amber-100 text-amber-950 border-amber-600' },
  { id: 'lab', label: 'Lab', activeBg: 'bg-emerald-100 text-emerald-950 border-emerald-600' },
  { id: 'lkpd', label: 'LKPD', activeBg: 'bg-orange-100 text-orange-950 border-orange-600' },
  { id: 'evaluasi', label: 'Evaluasi', activeBg: 'bg-yellow-100 text-yellow-950 border-yellow-600' },
];

export const TopBar: React.FC<TopBarProps> = ({
  currentScreen,
  onNavigate,
  unlockedCount,
  onOpenBadges,
}) => {
  return (
    <header className="w-full border-b-2 border-slate-900 bg-white sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-red-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md px-1"
        >
          ENERGY DETECTIVE
        </button>

        {/* Zone 2: 5 single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-3 text-sm font-bold text-slate-700"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg border-2 transition-all ${
                  isActive
                    ? item.activeBg
                    : 'border-transparent hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Compact Teacher Dashboard Button */}
        <div className="shrink-0 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('guru')}
            className={`arcade-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${
              currentScreen === 'guru'
                ? 'bg-sky-500 text-white'
                : 'bg-white text-slate-900 hover:bg-sky-50'
            }`}
          >
            <span>Dasbor Guru</span>
          </button>

          {currentScreen === 'home' ? (
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="arcade-btn inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-yellow-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-yellow-300 whitespace-nowrap shrink-0"
            >
              <span>Mulai Petualangan</span>
              <span className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenBadges}
              className="arcade-btn inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-yellow-300 whitespace-nowrap shrink-0"
            >
              <Award className="w-4 h-4 text-red-600" />
              <span className="font-mono-tabular">Lencana ({unlockedCount}/3)</span>
            </button>
          )}
        </div>
      </div>

      {/* Compact mobile sub-nav */}
      <nav
        aria-label="Navigasi seluler"
        className="md:hidden border-t-2 border-slate-900 bg-sky-50 px-3 py-1.5 flex items-center justify-around gap-1 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-slate-900 text-yellow-300'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => onNavigate('guru')}
          className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
            currentScreen === 'guru'
              ? 'bg-sky-600 text-white'
              : 'text-sky-800 hover:bg-white'
          }`}
        >
          Guru
        </button>
      </nav>
    </header>
  );
};
