import { shuffle } from '@/lib/random';
import type { CalcCard, ChapterId, StudyCard } from '@/types/study';
import { FLASHCARDS } from './flashcardData';

export type ChapterFilter = 'all' | ChapterId;
export type DeckMode = 'fresh' | 'revisit';
export type RoundSize = 10 | 20 | 'all';

export interface RoundConfig {
  chapter: ChapterFilter;
  mode: DeckMode;
  size: RoundSize;
}

export const DEFAULT_ROUND_CONFIG: RoundConfig = {
  chapter: 'all',
  mode: 'fresh',
  size: 10,
};

export const ROUND_SIZE_OPTIONS: { value: RoundSize; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 'all', label: 'All' },
];

export function getChapterPool(chapter: ChapterFilter): StudyCard[] {
  return chapter === 'all'
    ? FLASHCARDS
    : FLASHCARDS.filter((card) => card.chapter === chapter);
}

export function getBasePool(config: RoundConfig, reviewIds: readonly string[]): StudyCard[] {
  const chapterPool = getChapterPool(config.chapter);
  if (config.mode === 'fresh') return chapterPool;
  const reviewSet = new Set(reviewIds);
  return chapterPool.filter((card) => reviewSet.has(card.id));
}

/**
 * Size the UI will actually run. If the pile is smaller than the requested
 * size, the whole pile runs.
 */
export function resolveRoundSize(size: RoundSize, available: number): number {
  if (available <= 0) return 0;
  if (size === 'all') return available;
  return Math.min(size, available);
}

/** Which size button should look selected after clamping to the pile size. */
export function effectiveSizeChoice(size: RoundSize, available: number): RoundSize {
  if (size === 'all' || available <= 0) return 'all';
  return size > available ? 'all' : size;
}

export function buildRoundCards(config: RoundConfig, reviewIds: readonly string[]): StudyCard[] {
  const pool = getBasePool(config, reviewIds);
  const count = resolveRoundSize(config.size, pool.length);
  return shuffle(pool).slice(0, count);
}

/** Lowercase, drop spacing/commas, unify dashes. "5 b.c." and "5 BC" both work. */
export function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[–—−]/g, '-')
    .replace(/[.,]/g, '')
    .replace(/\s+/g, '');
}

export function isCalcCorrect(card: CalcCard, raw: string): boolean {
  const given = normalizeAnswer(raw);
  if (!given) return false;
  return card.accepted.some((accepted) => normalizeAnswer(accepted) === given);
}

export function getAnswerText(card: StudyCard): string {
  switch (card.format) {
    case 'recall':
    case 'cloze':
      return card.answer;
    case 'mcq':
      return card.options[card.answer];
    case 'calc':
      return card.accepted[0];
    case 'order':
      return card.items.join(' → ');
  }
}

export function clampText(text: string, max = 130): string {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}
