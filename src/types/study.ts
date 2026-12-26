export type ViewId = 'notes' | 'memory' | 'cards';

export type NoteId = 'time' | 'periods' | 'sources';

export type ChapterId = NoteId;

export type CardFormat = 'recall' | 'cloze' | 'mcq' | 'calc' | 'order';

export interface ChapterMeta {
  id: NoteId;
  index: string;
  shortLabel: string;
  label: string;
  blurb: string;
  sourcePages: string;
  readMinutes: number;
}

interface CardBase {
  id: string;
  chapter: ChapterId;
  topic: string;
  prompt: string;
  explanation: string;
}

export interface RecallCard extends CardBase {
  format: 'recall';
  answer: string;
}

export interface ClozeCard extends CardBase {
  format: 'cloze';
  answer: string;
}

export interface McqCard extends CardBase {
  format: 'mcq';
  options: string[];
  answer: number;
}

export interface CalcCard extends CardBase {
  format: 'calc';
  accepted: string[];
  placeholder: string;
}

export interface OrderCard extends CardBase {
  format: 'order';
  /** Items are stored in the correct order: first = oldest / earliest. */
  items: string[];
}

export type StudyCard = RecallCard | ClozeCard | McqCard | CalcCard | OrderCard;

export type GuideKind = 'Acronym' | 'Rule' | 'Ladder';

export interface GuideItem {
  token: string;
  unlock: string;
  detail?: string;
}

export interface MemoryGuide {
  id: string;
  chapter: ChapterId;
  code: string;
  phrase: string;
  title: string;
  kind: GuideKind;
  summary: string;
  picture: string;
  items: GuideItem[];
  extra?: string[];
}
