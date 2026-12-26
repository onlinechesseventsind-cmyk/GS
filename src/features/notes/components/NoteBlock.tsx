import type { ReactNode } from 'react';

interface NoteBlockProps {
  index: string;
  title: string;
  kicker?: string;
  intro?: ReactNode;
  children: ReactNode;
  id?: string;
  className?: string;
}

export function NoteBlock({ index, title, kicker, intro, children, id, className }: NoteBlockProps) {
  return (
    <section id={id} className={`note-block${className ? ` ${className}` : ''}`}>
      <header className="block-head">
        <div className="block-title-wrap">
          <span className="block-index mono">{index}</span>
          <div>
            {kicker ? <p className="block-kicker mono">{kicker}</p> : null}
            <h3 className="block-title">{title}</h3>
          </div>
        </div>
        {intro ? <p className="block-intro">{intro}</p> : null}
      </header>
      <div className="block-body">{children}</div>
    </section>
  );
}
