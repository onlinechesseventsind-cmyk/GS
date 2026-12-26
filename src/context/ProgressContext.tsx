import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'past-packed-progress-v1';

export interface SessionScore {
  correct: number;
  total: number;
}

interface StoredProgress {
  mastered: string[];
  review: string[];
  sessions: number;
  lastScore: SessionScore | null;
}

interface ProgressContextValue extends StoredProgress {
  isMastered: (cardId: string) => boolean;
  isInReview: (cardId: string) => boolean;
  recordAnswer: (cardId: string, correct: boolean) => void;
  recordSession: (score: SessionScore) => void;
  resetProgress: () => void;
}

const EMPTY_PROGRESS: StoredProgress = {
  mastered: [],
  review: [],
  sessions: 0,
  lastScore: null,
};

function loadProgress(): StoredProgress {
  if (typeof window === 'undefined') return EMPTY_PROGRESS;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      mastered: Array.isArray(parsed.mastered) ? parsed.mastered.filter((id) => typeof id === 'string') : [],
      review: Array.isArray(parsed.review) ? parsed.review.filter((id) => typeof id === 'string') : [],
      sessions: typeof parsed.sessions === 'number' ? parsed.sessions : 0,
      lastScore:
        parsed.lastScore &&
        typeof parsed.lastScore.correct === 'number' &&
        typeof parsed.lastScore.total === 'number'
          ? parsed.lastScore
          : null,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<StoredProgress>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Storage can be blocked in private mode; the session still works in memory.
    }
  }, [progress]);

  const recordAnswer = useCallback((cardId: string, correct: boolean) => {
    setProgress((current) => {
      const mastered = new Set(current.mastered);
      const review = new Set(current.review);

      if (correct) {
        mastered.add(cardId);
        review.delete(cardId);
      } else {
        mastered.delete(cardId);
        review.add(cardId);
      }

      return {
        ...current,
        mastered: [...mastered],
        review: [...review],
      };
    });
  }, []);

  const recordSession = useCallback((score: SessionScore) => {
    setProgress((current) => ({
      ...current,
      sessions: current.sessions + 1,
      lastScore: score,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(EMPTY_PROGRESS);
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      ...progress,
      isMastered: (cardId: string) => progress.mastered.includes(cardId),
      isInReview: (cardId: string) => progress.review.includes(cardId),
      recordAnswer,
      recordSession,
      resetProgress,
    }),
    [progress, recordAnswer, recordSession, resetProgress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used inside <ProgressProvider>.');
  }
  return context;
}
