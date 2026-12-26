import { useEffect, useRef, useState } from 'react';
import { LabHero } from '@/components/layout/LabHero';
import { CardsSketch } from '@/components/sketches/CardsSketch';
import { useProgress } from '@/context/ProgressContext';
import { CHAPTER_BY_ID } from '@/data/chapters';
import { MEMORY_GUIDES } from '@/features/memory/memoryGuides';
import type { StudyCard } from '@/types/study';
import { CARD_COUNTS } from './flashcardData';
import {
  DEFAULT_ROUND_CONFIG,
  buildRoundCards,
  getBasePool,
  type ChapterFilter,
  type RoundConfig,
} from './flashcardUtils';
import { CardSession } from './components/CardSession';
import { CardsSetup } from './components/CardsSetup';
import { RoundSummary } from './components/RoundSummary';
import './flashcards.css';

interface FlashcardsViewProps {
  initialChapter: ChapterFilter;
}

type Phase = 'setup' | 'session' | 'summary';

interface ActiveRound {
  id: number;
  cards: StudyCard[];
  isRetry: boolean;
  config: RoundConfig;
}

interface SummaryState {
  cards: StudyCard[];
  results: boolean[];
  isRetry: boolean;
  config: RoundConfig;
}

function describeConfig(roundConfig: RoundConfig): string {
  const chapter =
    roundConfig.chapter === 'all' ? 'All chapters' : CHAPTER_BY_ID[roundConfig.chapter].shortLabel;
  const mode = roundConfig.mode === 'revisit' ? 'Revisit pile' : 'Fresh shuffle';
  return `${chapter} · ${mode}`;
}

export function FlashcardsView({ initialChapter }: FlashcardsViewProps) {
  const { review, recordAnswer, recordSession } = useProgress();
  const [config, setConfig] = useState<RoundConfig>(() => ({
    ...DEFAULT_ROUND_CONFIG,
    chapter: initialChapter,
  }));
  const [phase, setPhase] = useState<Phase>('setup');
  const [activeRound, setActiveRound] = useState<ActiveRound | null>(null);
  const [summary, setSummary] = useState<SummaryState | null>(null);
  const roundCounter = useRef(0);

  useEffect(() => {
    if (phase === 'setup') return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [phase, activeRound?.id]);

  // If the revisit pile was just cleared (or the chapter has none left), fall back
  // to a fresh shuffle so setup never lands on an active but empty pile.
  useEffect(() => {
    if (phase !== 'setup' || config.mode !== 'revisit') return;
    if (getBasePool(config, review).length > 0) return;
    setConfig((current) => (current.mode === 'revisit' ? { ...current, mode: 'fresh' } : current));
  }, [phase, config, review]);

  const updateConfig = (patch: Partial<RoundConfig>) => {
    setConfig((current) => ({ ...current, ...patch }));
  };

  const openRound = (cards: StudyCard[], isRetry: boolean, roundConfig: RoundConfig) => {
    if (cards.length === 0) return;
    roundCounter.current += 1;
    setActiveRound({ id: roundCounter.current, cards, isRetry, config: roundConfig });
    setSummary(null);
    setPhase('session');
  };

  const handleStart = () => {
    const cards = buildRoundCards(config, review);
    openRound(cards, false, { ...config });
  };

  const handleAnswer = (cardId: string, correct: boolean) => {
    recordAnswer(cardId, correct);
  };

  const handleFinish = (results: boolean[]) => {
    if (!activeRound) return;
    recordSession({
      correct: results.filter(Boolean).length,
      total: activeRound.cards.length,
    });
    setSummary({
      cards: activeRound.cards,
      results,
      isRetry: activeRound.isRetry,
      config: activeRound.config,
    });
    setPhase('summary');
  };

  const handleQuit = () => {
    setPhase('setup');
    setActiveRound(null);
    setSummary(null);
  };

  const handleRetryMissed = () => {
    if (!summary) return;
    const missed = summary.cards.filter((_, index) => !summary.results[index]);
    openRound(missed, true, summary.config);
  };

  const handlePlayAgain = () => {
    const roundConfig = summary?.config ?? activeRound?.config ?? config;
    const cards = buildRoundCards(roundConfig, review);
    if (cards.length === 0) {
      setPhase('setup');
      setActiveRound(null);
      setSummary(null);
      return;
    }
    openRound(cards, false, roundConfig);
  };

  const handleChangeSetup = () => {
    setPhase('setup');
    setActiveRound(null);
    setSummary(null);
  };

  return (
    <div className="cards-view">
      {phase === 'setup' ? (
        <div className="cards-setup-wrap view-enter">
          <LabHero
            index="03"
            kicker={`Flashcards · ${CARD_COUNTS.total} active-recall drills`}
            tone="clay"
            title={
              <>
                Stop rereading. <em>Start recalling.</em>
              </>
            }
            dek={
              <>
                {CARD_COUNTS.total} cards, five formats, every fact asked from different angles.
                Build a short round, grade honestly, and let the revisit pile do the filtering for
                you.
              </>
            }
            facts={[
              { value: String(CARD_COUNTS.total), label: 'cards in the deck' },
              { value: '5', label: 'question formats' },
              { value: String(MEMORY_GUIDES.length), label: 'hooks behind them' },
            ]}
            sketch={<CardsSketch />}
            sketchNote="Flip → think → check → repeat."
          />
          <CardsSetup config={config} onChange={updateConfig} onStart={handleStart} />
        </div>
      ) : null}

      {phase === 'session' && activeRound ? (
        <CardSession
          key={activeRound.id}
          cards={activeRound.cards}
          isRetry={activeRound.isRetry}
          onAnswer={handleAnswer}
          onFinish={handleFinish}
          onQuit={handleQuit}
        />
      ) : null}

      {phase === 'summary' && summary ? (
        <RoundSummary
          cards={summary.cards}
          results={summary.results}
          isRetry={summary.isRetry}
          roundLabel={describeConfig(summary.config)}
          onRetryMissed={handleRetryMissed}
          onPlayAgain={handlePlayAgain}
          onChangeSetup={handleChangeSetup}
        />
      ) : null}
    </div>
  );
}
