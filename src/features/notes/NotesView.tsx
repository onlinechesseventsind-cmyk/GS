import { CHAPTERS } from '@/data/chapters';
import type { NoteId } from '@/types/study';
import { TimeNotes } from './sheets/TimeNotes';
import { PeriodNotes } from './sheets/PeriodNotes';
import { SourcesNotes } from './sheets/SourcesNotes';
import './notes.css';

interface NotesViewProps {
  noteId: NoteId;
  onNoteChange: (noteId: NoteId) => void;
  onStartCards: (chapter: NoteId) => void;
}

export function NotesView({ noteId, onNoteChange, onStartCards }: NotesViewProps) {
  return (
    <div className="notes-view view-enter">
      <header className="notes-masthead">
        <div>
          <p className="eyebrow">The whole chapter, packed</p>
          <h1 className="notes-title">
            Three sheets. <em>Nothing skipped.</em>
          </h1>
        </div>
        <p className="masthead-note">
          Built to be read in minutes and recalled for years.
          <span>
            Scan a sketch <b>→</b> say the coloured hook <b>→</b> prove it with flashcards.
          </span>
        </p>
      </header>

      <nav className="sheet-tabs" aria-label="Note sheets">
        {CHAPTERS.map((chapter) => {
          const active = chapter.id === noteId;
          return (
            <button
              key={chapter.id}
              type="button"
              className={`sheet-tab sheet-tab--${chapter.id}${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onNoteChange(chapter.id)}
            >
              <span className="sheet-tab-index mono">{chapter.index}</span>
              <span className="sheet-tab-copy">
                <strong>{chapter.shortLabel}</strong>
                <span>{chapter.blurb}</span>
              </span>
              <span className="sheet-tab-meta mono">{chapter.readMinutes} min</span>
            </button>
          );
        })}
      </nav>

      <div key={noteId} className="sheet-swap">
        {noteId === 'time' ? <TimeNotes onTest={() => onStartCards('time')} /> : null}
        {noteId === 'periods' ? <PeriodNotes onTest={() => onStartCards('periods')} /> : null}
        {noteId === 'sources' ? <SourcesNotes onTest={() => onStartCards('sources')} /> : null}
      </div>
    </div>
  );
}
