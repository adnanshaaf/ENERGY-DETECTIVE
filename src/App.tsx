/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BadgesDrawer, CelebrationModal } from './components/CelebrationModal';
import { EnergyLab } from './components/EnergyLab';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EvaluasiView } from './components/EvaluasiView';
import { HomeView } from './components/HomeView';
import { LkpdView } from './components/LkpdView';
import { MainMenuView } from './components/MainMenuView';
import { MateriView } from './components/MateriView';
import { TeacherDashboardView } from './components/TeacherDashboardView';
import { TopBar } from './components/TopBar';
import { FirebaseAuthProvider } from './contexts/FirebaseAuthContext';
import { useAppProgress } from './hooks/useAppProgress';
import { AppScreen } from './types';

function AppShell() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [badgesOpen, setBadgesOpen] = useState(false);

  const {
    progress,
    newlyUnlockedBadge,
    clearCelebration,
    selectStudent,
    clearSelectedStudent,
    markMateriVisited,
    markSimulationCompleted,
    setLkpdAnswer,
    submitLkpd,
    reopenLkpd,
    setEvalReflection,
    setEvalNote,
    submitEvaluation,
    resetEvaluation,
  } = useAppProgress();

  const handleNavigate = (nextScreen: AppScreen) => {
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EAF6FF] text-slate-900">
      <TopBar
        currentScreen={screen}
        onNavigate={handleNavigate}
        unlockedCount={progress.unlockedBadges.length}
        onOpenBadges={() => setBadgesOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {screen === 'home' && (
              <HomeView
                onStartAdventure={() => handleNavigate('menu')}
                onNavigate={handleNavigate}
              />
            )}

            {screen === 'menu' && (
              <MainMenuView
                progress={progress}
                onSelectScreen={handleNavigate}
                onOpenBadges={() => setBadgesOpen(true)}
              />
            )}

            {screen === 'materi' && (
              <MateriView
                onVisitTab={markMateriVisited}
                onNavigate={handleNavigate}
              />
            )}

            {screen === 'lab' && (
              <EnergyLab
                standalone
                completedSims={progress.simulationsCompleted}
                onCompleteSimulation={markSimulationCompleted}
                onNavigate={handleNavigate}
              />
            )}

            {screen === 'lkpd' && (
              <LkpdView
                selectedStudentId={progress.selectedStudentId}
                answers={progress.lkpdAnswers}
                submitted={progress.lkpdSubmitted}
                onSelectStudent={selectStudent}
                onClearStudent={clearSelectedStudent}
                onSaveAnswer={setLkpdAnswer}
                onSubmitLkpd={submitLkpd}
                onReopenLkpd={reopenLkpd}
                onNavigate={handleNavigate}
              />
            )}

            {screen === 'evaluasi' && (
              <EvaluasiView
                reflections={progress.evalReflections}
                note={progress.evalNote}
                submitted={progress.evalSubmitted}
                onSelectReflection={setEvalReflection}
                onChangeNote={setEvalNote}
                onSubmitEvaluation={submitEvaluation}
                onResetEvaluation={resetEvaluation}
                onNavigate={handleNavigate}
              />
            )}

            {screen === 'guru' && <TeacherDashboardView onNavigate={handleNavigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mario-style Grass + Brick Ground Footer */}
      <footer className="mt-auto">
        <div className="h-3 bg-emerald-500 border-t-2 border-slate-900" />
        <div className="mario-brick-strip border-t-2 border-slate-900 py-4 px-4 text-center">
          <span className="inline-block rounded-full bg-white/95 border-2 border-slate-900 px-4 py-1 text-xs font-bold text-slate-900">
            ENERGY DETECTIVE · Misi Menemukan Jejak Perubahan Energi · Kelas IV SD/MI
          </span>
        </div>
      </footer>

      <BadgesDrawer
        open={badgesOpen}
        unlockedBadges={progress.unlockedBadges}
        onClose={() => setBadgesOpen(false)}
      />

      <CelebrationModal badgeId={newlyUnlockedBadge} onClose={clearCelebration} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseAuthProvider>
        <AppShell />
      </FirebaseAuthProvider>
    </ErrorBoundary>
  );
}
