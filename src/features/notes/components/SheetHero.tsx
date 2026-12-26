import type { ReactNode } from 'react';

interface SheetHeroProps {
  index: string;
  kicker: string;
  title: ReactNode;
  dek: ReactNode;
  sketch: ReactNode;
  tone: 'clay' | 'teal' | 'olive';
  facts: { value: string; label: string }[];
}

export function SheetHero({ index, kicker, title, dek, sketch, tone, facts }: SheetHeroProps) {
  return (
    <section className={`sheet-hero sheet-hero--${tone}`}>
      <div className="sheet-hero-copy">
        <p className="eyebrow">
          <span className="sheet-hero-index mono">{index}</span>
          {kicker}
        </p>
        <h2 className="sheet-title">{title}</h2>
        <p className="sheet-dek">{dek}</p>
        <div className="sheet-facts" aria-label="Sheet at a glance">
          {facts.map((fact) => (
            <span key={fact.label} className="sheet-fact">
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </span>
          ))}
        </div>
        <p className="sheet-read">
          <span className="sheet-read-dot" aria-hidden="true" />
          Read the sketch, say the coloured hook, then test it.
        </p>
      </div>

      <figure className="sheet-art">
        <span className="tape sheet-art-tape" aria-hidden="true" />
        <div className="sheet-art-inner">{sketch}</div>
      </figure>
    </section>
  );
}
