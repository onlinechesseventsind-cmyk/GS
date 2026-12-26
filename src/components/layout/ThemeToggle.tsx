import { useTheme } from '@/context/ThemeContext';
import { Icon } from '@/components/icons/Icon';
import './themeToggle.css';

interface ThemeToggleProps {
  /** Icon-only track for the mobile header. */
  compact?: boolean;
}

/**
 * A single switch with both states visible: Day on the left, Night on the right.
 * `role="switch"` reports whether night mode is currently on.
 */
export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isNight = theme === 'night';
  const nextLabel = isNight ? 'day' : 'night';

  return (
    <button
      type="button"
      className={`theme-pill${compact ? ' theme-pill--compact' : ''}`}
      role="switch"
      aria-checked={isNight}
      aria-label={`${isNight ? 'Night' : 'Day'} mode. Switch to ${nextLabel} mode.`}
      title={`Switch to ${nextLabel} mode`}
      onClick={toggleTheme}
    >
      <span className={`theme-pill-side${!isNight ? ' is-active' : ''}`}>
        <Icon name="sun" size={compact ? 15 : 16} />
        <span className="theme-pill-word">Day</span>
      </span>
      <span className={`theme-pill-side${isNight ? ' is-active' : ''}`}>
        <Icon name="moon" size={compact ? 14 : 15} />
        <span className="theme-pill-word">Night</span>
      </span>
    </button>
  );
}
