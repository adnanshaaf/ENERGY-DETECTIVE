import { useCallback, useEffect, useState } from 'react';
import {
  AppProgressState,
  BadgeId,
  MateriTab,
  OptionKey,
  SimulationId,
  UnderstandingLevel,
} from '../types';

const STORAGE_KEY = 'detektif_energi_progress_v2';

const DEFAULT_STATE: AppProgressState = {
  selectedStudentId: null,
  materiSectionsVisited: ['mengenal'],
  simulationsCompleted: [],
  lkpdAnswers: {},
  lkpdSubmitted: false,
  evalReflections: {},
  evalNote: '',
  evalSubmitted: false,
  unlockedBadges: [],
};

function loadProgress(): AppProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      selectedStudentId:
        typeof parsed.selectedStudentId === 'string' ? parsed.selectedStudentId : null,
      materiSectionsVisited: Array.isArray(parsed.materiSectionsVisited)
        ? parsed.materiSectionsVisited
        : DEFAULT_STATE.materiSectionsVisited,
      simulationsCompleted: Array.isArray(parsed.simulationsCompleted)
        ? parsed.simulationsCompleted
        : [],
      lkpdAnswers: parsed.lkpdAnswers ?? {},
      evalReflections: parsed.evalReflections ?? {},
      evalNote: typeof parsed.evalNote === 'string' ? parsed.evalNote : '',
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useAppProgress() {
  const [progress, setProgress] = useState<AppProgressState>(loadProgress);
  const [newlyUnlockedBadge, setNewlyUnlockedBadge] = useState<BadgeId | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const selectStudent = useCallback((studentId: string) => {
    setProgress((prev) => {
      if (prev.selectedStudentId === studentId) return prev;
      return {
        ...prev,
        selectedStudentId: studentId,
        lkpdAnswers: {},
        lkpdSubmitted: false,
      };
    });
  }, []);

  const clearSelectedStudent = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      selectedStudentId: null,
      lkpdAnswers: {},
      lkpdSubmitted: false,
    }));
  }, []);

  const markMateriVisited = useCallback((tab: MateriTab) => {
    setProgress((prev) => {
      if (prev.materiSectionsVisited.includes(tab)) return prev;
      return {
        ...prev,
        materiSectionsVisited: [...prev.materiSectionsVisited, tab],
      };
    });
  }, []);

  const markSimulationCompleted = useCallback((simId: SimulationId) => {
    setProgress((prev) => {
      const nextSims = prev.simulationsCompleted.includes(simId)
        ? prev.simulationsCompleted
        : [...prev.simulationsCompleted, simId];

      let nextBadges = prev.unlockedBadges;
      if (nextSims.length >= 2 && !nextBadges.includes('penjelajah')) {
        nextBadges = [...nextBadges, 'penjelajah'];
        setNewlyUnlockedBadge('penjelajah');
      }

      return {
        ...prev,
        simulationsCompleted: nextSims,
        unlockedBadges: nextBadges,
      };
    });
  }, []);

  const setLkpdAnswer = useCallback((questionId: string, option: OptionKey) => {
    setProgress((prev) => ({
      ...prev,
      lkpdAnswers: {
        ...prev.lkpdAnswers,
        [questionId]: option,
      },
    }));
  }, []);

  const submitLkpd = useCallback(() => {
    setProgress((prev) => {
      let nextBadges = prev.unlockedBadges;
      if (!nextBadges.includes('penyelidik')) {
        nextBadges = [...nextBadges, 'penyelidik'];
        setNewlyUnlockedBadge('penyelidik');
      }
      return {
        ...prev,
        lkpdSubmitted: true,
        unlockedBadges: nextBadges,
      };
    });
  }, []);

  const reopenLkpd = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      lkpdSubmitted: false,
    }));
  }, []);

  const setEvalReflection = useCallback((topicId: number, level: UnderstandingLevel) => {
    setProgress((prev) => ({
      ...prev,
      evalReflections: {
        ...prev.evalReflections,
        [topicId]: level,
      },
    }));
  }, []);

  const setEvalNote = useCallback((note: string) => {
    setProgress((prev) => ({
      ...prev,
      evalNote: note,
    }));
  }, []);

  const submitEvaluation = useCallback(() => {
    setProgress((prev) => {
      let nextBadges = prev.unlockedBadges;
      if (!nextBadges.includes('detektif_hebat')) {
        nextBadges = [...nextBadges, 'detektif_hebat'];
        setNewlyUnlockedBadge('detektif_hebat');
      }
      return {
        ...prev,
        evalSubmitted: true,
        unlockedBadges: nextBadges,
      };
    });
  }, []);

  const resetEvaluation = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      evalReflections: {},
      evalNote: '',
      evalSubmitted: false,
    }));
  }, []);

  const clearCelebration = useCallback(() => {
    setNewlyUnlockedBadge(null);
  }, []);

  return {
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
  };
}
