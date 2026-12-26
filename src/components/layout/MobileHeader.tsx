import { useProgress } from '@/context/ProgressContext';
import { FLASHCARDS } from '@/features/flashcards/flashcardData';
import type { ViewId } from '@/types/study';
import { Icon, type IconName } from '@/components/icons/Icon';
import { ThemeToggle } from './ThemeToggle';

interface MobileHeaderProps {
  view: ViewId;
  onNavigate: (view: ViewId) => void;
}

const ITEMS: { id: ViewId; label: string; icon: IconName }[] = [
  { id: 'notes', label: 'Notes', icon: 'book' },
  { id: 'memory', label: 'Memory', icon: 'bulb' },
  { id: 'cards', label: 'Cards', icon: 'cards' },
];

export function MobileHeader({ view, onNavigate }: MobileHeaderProps) {
  const { mastered } = useProgress();
  const stuck = mastered.filter((id) => FLASHCARDS.some((card) => card.id === id)).length;

  return (
    <header className="mobile-header">
      <div className="mobile-bar">
        <button type="button" className="mobile-brand" onClick={() => onNavigate('notes')}>
          The Past, <em>Packed.</em>
        </button>
        <div className="mobile-bar-tools">
          <span className="mobile-score mono" aria-label={`${stuck} of ${FLASHCARDS.length} cards stuck`}>
            {stuck}/{FLASHCARDS.length} stuck
          </span>
          <ThemeToggle compact />
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Study kit">
        {ITEMS.map((item) => {
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-item${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onNavigate(item.id)}
            >
              <Icon name={item.icon} size={16} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
