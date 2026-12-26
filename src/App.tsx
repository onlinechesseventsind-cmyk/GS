import { useEffect, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { ProgressProvider } from '@/context/ProgressContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { FlashcardsView } from '@/features/flashcards/FlashcardsView';
import type { ChapterFilter } from '@/features/flashcards/flashcardUtils';
import { MemoryView } from '@/features/memory/MemoryView';
import { NotesView } from '@/features/notes/NotesView';
import type { NoteId, ViewId } from '@/types/study';
import './styles/night.css';

interface CardsLaunch {
  chapter: ChapterFilter;
  /** Forces a fresh FlashcardsView so a CTA always opens on the right setup. */
  nonce: number;
}

export default function App() {
  const [view, setView] = useState<ViewId>('notes');
  const [noteId, setNoteId] = useState<NoteId>('time');
  const [cardsLaunch, setCardsLaunch] = useState<CardsLaunch>({ chapter: 'all', nonce: 0 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  const handleNavigate = (next: ViewId) => {
    if (next === 'cards') {
      // Direct navigation from the sidebar or mobile bar always opens the whole deck.
      setCardsLaunch((current) => ({ chapter: 'all', nonce: current.nonce + 1 }));
    }
    setView(next);
  };

  const handleNoteChange = (next: NoteId) => {
    if (next === noteId) return;
    setNoteId(next);
    window.requestAnimationFrame(() => {
      const tabs = document.querySelector<HTMLElement>('.sheet-tabs');
      if (!tabs) return;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      tabs.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  };

  const handleStartCards = (chapter: ChapterFilter) => {
    setCardsLaunch((current) => ({ chapter, nonce: current.nonce + 1 }));
    setView('cards');
  };

  return (
    <ThemeProvider>
      <ProgressProvider>
        <AppShell view={view} noteId={noteId} onNavigate={handleNavigate}>
          {view === 'notes' ? (
            <NotesView
              noteId={noteId}
              onNoteChange={handleNoteChange}
              onStartCards={handleStartCards}
            />
          ) : null}

          {view === 'memory' ? <MemoryView onStartCards={handleStartCards} /> : null}

          {view === 'cards' ? (
            <FlashcardsView key={cardsLaunch.nonce} initialChapter={cardsLaunch.chapter} />
          ) : null}
        </AppShell>
      </ProgressProvider>
    </ThemeProvider>
  );
}
