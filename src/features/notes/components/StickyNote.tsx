import type { ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';

interface StickyNoteProps {
  label?: string;
  code?: string;
  tone?: 'mustard' | 'clay' | 'teal' | 'olive';
  children: ReactNode;
  className?: string;
}

export function StickyNote({
  label = 'Sticky hook',
  code,
  tone = 'mustard',
  children,
  className,
}: StickyNoteProps) {
  return (
    <aside className={`sticky-note sticky-note--${tone}${className ? ` ${className}` : ''}`}>
      <span className="sticky-pin" aria-hidden="true" />
      <p className="sticky-label mono">
        <Icon name="bulb" size={13} />
        {label}
      </p>
      {code ? <p className="sticky-code">{code}</p> : null}
      <div className="sticky-body">{children}</div>
    </aside>
  );
}
