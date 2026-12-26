import { CHAPTER_BY_ID } from '@/data/chapters';
import type { NoteId, ViewId } from '@/types/study';

interface TopBarProps {
  view: ViewId;
  noteId: NoteId;
}

const VIEW_LABEL: Record<ViewId, string> = {
  notes: 'Notes',
  memory: 'Memory Lab',
  cards: 'Flashcards',
};

export function TopBar({ view, noteId }: TopBarProps) {
  const note = CHAPTER_BY_ID[noteId];

  return (
    <div className="topbar">
      <p className="crumbs" aria-label="Breadcrumb">
        <span>Chapter 01</span>
        <i>/</i>
        <span>Introduction</span>
        <i>/</i>
        <strong>{view === 'notes' ? note.label : VIEW_LABEL[view]}</strong>
      </p>
      <p className="topbar-note">
        <span className="topbar-dot" aria-hidden="true" />
        3 source pages in <span aria-hidden="true">→</span> 1 pocket kit out
      </p>
    </div>
  );
}
