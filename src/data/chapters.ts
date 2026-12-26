import type { ChapterMeta } from '@/types/study';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'time',
    index: '01',
    shortLabel: 'Time & Eras',
    label: 'Time, dating & eras',
    blurb: 'What history is, BC/AD, centuries, 18 eras, 3 calendars & 6 conversions.',
    sourcePages: 'Pages 1–3',
    readMinutes: 4,
  },
  {
    id: 'periods',
    index: '02',
    shortLabel: 'Periods',
    label: 'Periods & chronology',
    blurb: 'Bipartite vs tripartite, 4 study periods, ancient / medieval / modern India.',
    sourcePages: 'Page 3 + top of 2',
    readMinutes: 4,
  },
  {
    id: 'sources',
    index: '03',
    shortLabel: 'Sources',
    label: 'Historical sources',
    blurb: 'Literary vs archaeological, and the full source family tree.',
    sourcePages: 'Page 3',
    readMinutes: 2,
  },
];

export const CHAPTER_BY_ID = Object.fromEntries(
  CHAPTERS.map((chapter) => [chapter.id, chapter]),
) as Record<ChapterMeta['id'], ChapterMeta>;
