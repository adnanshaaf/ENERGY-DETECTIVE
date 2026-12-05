import React from 'react';
import { Award, CheckCircle2, Lock, Star, X } from 'lucide-react';
import { BADGES } from '../data/learningData';
import { BadgeId } from '../types';
import { DetectiveCharacter } from './DetectiveCharacter';

interface CelebrationModalProps {
  badgeId: BadgeId | null;
  onClose: () => void;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({ badgeId, onClose }) => {
  if (!badgeId) return null;
  const badge = BADGES.find((b) => b.id === badgeId);
  if (!badge) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
    >
      <div className="arcade-card relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 overflow-hidden text-center">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden">
          {[12, 26, 42, 58, 74, 88].map((left, idx) => (
            <div
              key={left}
              style={{ left: `${left}%`, animationDelay: `${idx * 0.14}s` }}
              className="absolute top-0 animate-confetti"
            >
              <Star
                className={`w-5 h-5 ${
                  idx % 3 === 0
                    ? 'text-yellow-400 fill-yellow-400'
                    : idx % 3 === 1
                    ? 'text-sky-500 fill-sky-500'
                    : 'text-emerald-500 fill-emerald-500'
                }`}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup perayaan"
          className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-3">
          <DetectiveCharacter pose="celebrate" className="w-28 h-32" />
        </div>

        <p className="text-xs font-bold tracking-wider uppercase text-red-600 mb-1">
          Yeay! Lencana Baru!
        </p>
        <h3 id="celebration-title" className="font-display text-2xl font-bold text-slate-900">
          {badge.title}
        </h3>
        <p className="text-sm text-slate-700 mt-2">{badge.requirement}</p>

        <div className="mt-5 flex justify-center gap-2">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className="w-7 h-7 text-yellow-400 fill-yellow-400 animate-pulse-glow"
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="arcade-btn mt-6 w-full py-3 px-6 rounded-full bg-yellow-400 text-slate-950 text-sm font-bold hover:bg-yellow-300"
        >
          Lanjut Bertualang!
        </button>
      </div>
    </div>
  );
};

interface BadgesDrawerProps {
  open: boolean;
  unlockedBadges: BadgeId[];
  onClose: () => void;
}

export const BadgesDrawer: React.FC<BadgesDrawerProps> = ({ open, unlockedBadges, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badges-drawer-title"
    >
      <div className="arcade-card w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h3 id="badges-drawer-title" className="font-display text-xl font-bold text-slate-900">
              Koleksi Lencana Detektif Energi
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Selesaikan Lab, LKPD, dan Evaluasi untuk membuka ketiganya!
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar lencana"
            className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {BADGES.map((badge) => {
            const isUnlocked = unlockedBadges.includes(badge.id);
            const accentBg =
              badge.colorKey === 'blue'
                ? 'bg-sky-300 text-slate-950'
                : badge.colorKey === 'green'
                ? 'bg-emerald-300 text-slate-950'
                : 'bg-yellow-400 text-slate-950';

            return (
              <div
                key={badge.id}
                className={`flex items-start gap-4 rounded-xl border-2 border-slate-900 p-4 ${
                  isUnlocked ? 'bg-white' : 'bg-slate-50'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl border-2 border-slate-900 flex items-center justify-center shrink-0 ${
                    isUnlocked ? accentBg : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isUnlocked ? <Award className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display font-bold text-slate-900">{badge.title}</h4>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        isUnlocked ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {isUnlocked ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Diraih</span>
                        </>
                      ) : (
                        <span>Terkunci</span>
                      )}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{badge.subtitle}</p>
                  <p className="text-sm text-slate-700 mt-1">{badge.requirement}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="arcade-btn mt-6 w-full py-2.5 px-5 rounded-full bg-yellow-400 text-slate-950 text-sm font-bold hover:bg-yellow-300"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};
