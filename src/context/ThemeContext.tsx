import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type Theme = 'day' | 'night';

const STORAGE_KEY = 'past-packed-theme-v1';
const THEME_COLOR: Record<Theme, string> = {
  day: '#17231f',
  night: '#090f0d',
};

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'day';

  const attr = document.documentElement.dataset.theme;
  if (attr === 'night' || attr === 'day') return attr;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'night' || stored === 'day') return stored;
  } catch {
    // Storage can be blocked; fall through to the system preference.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);
  const animateNext = useRef(false);

  // Keep the root attribute, browser chrome and CSS in sync.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = THEME_COLOR[theme];

    if (!animateNext.current) return;
    animateNext.current = false;
    root.classList.add('theme-switching');
    const timer = window.setTimeout(() => root.classList.remove('theme-switching'), 460);
    return () => window.clearTimeout(timer);
  }, [theme]);

  // Until the reader picks a side, follow OS light/dark changes live.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        // No storage: still follow the system.
      }
      animateNext.current = true;
      setThemeState(event.matches ? 'night' : 'day');
    };

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode: the chosen theme still applies for this visit.
    }
    animateNext.current = true;
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'night' ? 'day' : 'night');
  }, [theme, setTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>.');
  }
  return context;
}
