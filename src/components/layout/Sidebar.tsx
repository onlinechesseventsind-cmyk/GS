import { CHAPTERS } from '@/data/chapters';
import { useProgress } from '@/context/ProgressContext';
import { FLASHCARDS } from '@/features/flashcards/flashcardData';
import { MEMORY_GUIDES } from '@/features/memory/memoryGuides';
import type { ViewId } from '@/types/study';
import { Icon, type IconName } from '@/components/icons/Icon';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';

interface SidebarProps {
  view: ViewId;
  noteId: string;
  onNavigate: (view: ViewId) => void;
}

interface NavItem {
  id: ViewId;
  index: string;
  label: string;
  tagline: string;
  icon: IconName;
}

export function Sidebar({ view, noteId, onNavigate }: SidebarProps) {
  const { mastered, review } = useProgress();
  const total = FLASHCARDS.length;
  const stuck = mastered.filter((id) => FLASHCARDS.some((card) => card.id === id)).length;
  const pct = Math.round((stuck / total) * 100);

  const navItems: NavItem[] = [
    { id: 'notes', index: '01', label: 'Notes', tagline: '3 sheets, zero fluff', icon: 'book' },
    { id: 'memory', index: '02', label: 'Memory Lab', tagline: `${MEMORY_GUIDES.length} hooks that stick`, icon: 'bulb' },
    { id: 'cards', index: '03', label: 'Flashcards', tagline: `${total} recall drills`, icon: 'cards' },
  ];

  const activeNote = CHAPTERS.find((chapter) => chapter.id === noteId);

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-row">
          <BrandMark className="brand-mark" />
          <div className="brand-edition">
            <span>FIELD KIT</span>
            <strong>Chapter 01</strong>
          </div>
        </div>
        <p className="brand-title">
          The Past,
          <br />
          <em>Packed.</em>
        </p>
        <p className="brand-sub">Indian History · Introduction</p>
      </div>

      <nav className="side-nav" aria-label="Study kit">
        {navItems.map((item) => {
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onNavigate(item.id)}
            >
              <span className="nav-index mono">{item.index}</span>
              <span className="nav-copy">
                <span className="nav-label">
                  <Icon name={item.icon} size={18} />
                  {item.label}
                </span>
                <span className="nav-tagline">
                  {item.id === 'notes' && activeNote ? activeNote.label : item.tagline}
                </span>
              </span>
              <Icon name="arrowUpRight" size={16} className="nav-arrow" />
            </button>
          );
        })}
      </nav>

      <div className="side-loop">
        <span className="side-label">THE 3-PASS LOOP</span>
        <ol>
          <li>
            <span className="mono">01</span>
            <span><strong>See</strong> the sketch</span>
          </li>
          <li>
            <span className="mono">02</span>
            <span><strong>Say</strong> the hook aloud</span>
          </li>
          <li>
            <span className="mono">03</span>
            <span><strong>Test</strong> with flashcards</span>
          </li>
        </ol>
      </div>

      <ThemeToggle />

      <div className="side-meter">
        <div className="meter-row">
          <div className="meter-ring" role="img" aria-label={`${stuck} of ${total} cards stuck`}>
            <svg viewBox="0 0 56 56" aria-hidden="true">
              <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(243,234,216,.16)" strokeWidth="5" />
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="#e2a63b"
                strokeWidth="5"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray={`${pct} 100`}
                transform="rotate(-90 28 28)"
              />
            </svg>
            <span className="mono">{pct}%</span>
          </div>
          <div className="meter-copy">
            <span className="side-label">MEMORY METER</span>
            <strong>
              {stuck} <span>/ {total} stuck</span>
            </strong>
          </div>
        </div>
        <p className="meter-note">
          {review.length > 0
            ? `${review.length} card${review.length === 1 ? '' : 's'} waiting in your revisit pile.`
            : 'Mark a card “Got it” and watch this fill.'}
        </p>
      </div>

      <p className="side-foot">Source: pages 1–3 · no fact skipped</p>
    </aside>
  );
}
