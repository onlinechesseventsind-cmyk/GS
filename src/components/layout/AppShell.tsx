import type { ReactNode } from 'react';
import type { NoteId, ViewId } from '@/types/study';
import { Sidebar } from './Sidebar';
import { MobileHeader } from './MobileHeader';
import { TopBar } from './TopBar';
import './layout.css';

interface AppShellProps {
  view: ViewId;
  noteId: NoteId;
  onNavigate: (view: ViewId) => void;
  children: ReactNode;
}

export function AppShell({ view, noteId, onNavigate, children }: AppShellProps) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to the notes
      </a>
      <Sidebar view={view} noteId={noteId} onNavigate={onNavigate} />
      <div className="main-column">
        <MobileHeader view={view} onNavigate={onNavigate} />
        <TopBar view={view} noteId={noteId} />
        <main id="main-content" className="view-wrap" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <span>The Past, Packed.</span>
          <span>Hand-built notes from Lucent’s General Knowledge · Indian History · Chapter 01, pages 1–3.</span>
        </footer>
      </div>
    </div>
  );
}
