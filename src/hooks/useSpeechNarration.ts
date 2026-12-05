import { useCallback, useEffect, useRef, useState } from 'react';

export type SpeechStatus = 'idle' | 'playing' | 'paused';
export type SpeechPace = 'normal' | 'pelan';

const FEMALE_HINT_NAMES = [
  'google bahasa indonesia',
  'damayanti',
  'gadis',
  'siti',
  'putri',
  'female',
  'woman',
  'aria',
  'jenny',
  'zira',
  'samantha',
  'natasha',
  'victoria',
  'karen',
];

const MALE_EXCLUDE_NAMES = ['ardi', 'budi', 'david', 'mark', 'alex', 'daniel', 'male', 'man', 'boy'];

interface PhraseChunk {
  text: string;
  pauseMs: number;
  kind: 'greeting' | 'question' | 'exclaim' | 'statement';
}

function splitIntoPleasantPhrases(rawText: string): PhraseChunk[] {
  const rawParts = rawText
    .split(/(?<=[.!?])\s+|(?<=,)\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return rawParts.map((part, idx) => {
    const trimmed = part.trim();
    const isQuestion = trimmed.endsWith('?');
    const isExclaim = trimmed.endsWith('!');
    const isComma = trimmed.endsWith(',');
    const lower = trimmed.toLowerCase();
    const isGreeting =
      idx === 0 ||
      lower.startsWith('hai') ||
      lower.startsWith('halo') ||
      lower.startsWith('yuk') ||
      lower.startsWith('ayo');

    return {
      text: trimmed.replace(/,$/, ''),
      pauseMs: isComma ? 75 : isQuestion || isExclaim ? 160 : 120,
      kind: isQuestion
        ? 'question'
        : isExclaim
        ? 'exclaim'
        : isGreeting
        ? 'greeting'
        : 'statement',
    };
  });
}

export function useSpeechNarration() {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pace, setPace] = useState<SpeechPace>('normal');

  const currentTextRef = useRef<string>('');
  const currentIdRef = useRef<string | null>(null);
  const queueRef = useRef<PhraseChunk[]>([]);
  const chunkIndexRef = useRef<number>(0);
  const isStoppedRef = useRef<boolean>(true);
  const timerRef = useRef<number | null>(null);
  const paceRef = useRef<SpeechPace>('normal');

  useEffect(() => {
    paceRef.current = pace;
  }, [pace]);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const pickFemaleIndonesianVoice = useCallback((): SpeechSynthesisVoice | null => {
    if (!isSupported) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
    const femaleIdVoice = idVoices.find((v) => {
      const lower = v.name.toLowerCase();
      const looksMale = MALE_EXCLUDE_NAMES.some((m) => lower.includes(m));
      const looksFemale = FEMALE_HINT_NAMES.some((f) => lower.includes(f));
      return !looksMale && (looksFemale || !lower.includes('male'));
    });

    if (femaleIdVoice) return femaleIdVoice;
    if (idVoices.length > 0) return idVoices[0];

    const anyFemale = voices.find((v) =>
      FEMALE_HINT_NAMES.some((f) => v.name.toLowerCase().includes(f))
    );
    return anyFemale ?? voices[0] ?? null;
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    isStoppedRef.current = true;
    clearPendingTimer();
    queueRef.current = [];
    chunkIndexRef.current = 0;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setActiveId(null);
  }, [isSupported]);

  const speakNextChunk = useCallback(
    (id: string) => {
      if (!isSupported || isStoppedRef.current) return;
      const idx = chunkIndexRef.current;
      const chunks = queueRef.current;

      if (idx >= chunks.length) {
        isStoppedRef.current = true;
        setStatus('idle');
        setActiveId(null);
        return;
      }

      const chunk = chunks[idx];
      const utterance = new SpeechSynthesisUtterance(chunk.text);
      utterance.lang = 'id-ID';

      // Warm, natural, pleasant female intonation curve (1.07–1.18) with gentle cadence
      const smoothPitchWave = [1.08, 1.13, 1.1, 1.15, 1.07, 1.12];
      const smoothRateWave = [0.95, 0.99, 0.94, 1.0, 0.96, 0.98];
      const paceOffset = paceRef.current === 'pelan' ? -0.1 : 0;

      if (chunk.kind === 'question') {
        utterance.pitch = 1.18;
        utterance.rate = Math.max(0.8, 0.94 + paceOffset);
      } else if (chunk.kind === 'exclaim') {
        utterance.pitch = 1.16;
        utterance.rate = Math.max(0.82, 0.99 + paceOffset);
      } else if (chunk.kind === 'greeting') {
        utterance.pitch = 1.14;
        utterance.rate = Math.max(0.82, 0.97 + paceOffset);
      } else {
        utterance.pitch = smoothPitchWave[idx % smoothPitchWave.length];
        utterance.rate = Math.max(0.8, smoothRateWave[idx % smoothRateWave.length] + paceOffset);
      }

      const voice = pickFemaleIndonesianVoice();
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onend = () => {
        if (isStoppedRef.current) return;
        chunkIndexRef.current = idx + 1;
        timerRef.current = window.setTimeout(() => {
          speakNextChunk(id);
        }, chunk.pauseMs);
      };

      utterance.onerror = () => {
        if (isStoppedRef.current) return;
        isStoppedRef.current = true;
        setStatus('idle');
        setActiveId(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSupported, pickFemaleIndonesianVoice]
  );

  const play = useCallback(
    (text: string, id = 'default') => {
      if (!isSupported || !text.trim()) return;
      clearPendingTimer();
      window.speechSynthesis.cancel();

      currentTextRef.current = text;
      currentIdRef.current = id;

      const phrases = splitIntoPleasantPhrases(text);
      queueRef.current =
        phrases.length > 0
          ? phrases
          : [{ text: text.trim(), pauseMs: 110, kind: 'statement' }];
      chunkIndexRef.current = 0;
      isStoppedRef.current = false;

      setStatus('playing');
      setActiveId(id);
      speakNextChunk(id);
    },
    [isSupported, speakNextChunk]
  );

  const pause = useCallback(() => {
    if (!isSupported) return;
    if (status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
    }
  }, [isSupported, status]);

  const repeat = useCallback(
    (fallbackText?: string, fallbackId?: string) => {
      const textToSpeak = currentTextRef.current || fallbackText || '';
      const idToUse = currentIdRef.current || fallbackId || 'default';
      if (textToSpeak) {
        play(textToSpeak, idToUse);
      }
    },
    [play]
  );

  useEffect(() => {
    if (!isSupported) return;
    const handleVoicesChanged = () => {
      window.speechSynthesis.getVoices();
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', handleVoicesChanged);
    return () => {
      clearPendingTimer();
      window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoicesChanged);
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

  return {
    isSupported,
    status,
    activeId,
    pace,
    setPace,
    play,
    pause,
    stop,
    repeat,
  };
}
