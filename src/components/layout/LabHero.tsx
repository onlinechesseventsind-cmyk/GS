import type { ReactNode } from 'react';
import './labHero.css';

interface LabHeroProps {
  index: string;
  kicker: string;
  title: ReactNode;
  dek: ReactNode;
  facts: { value: string; label: string }[];
  sketch: ReactNode;
  sketchNote: string;
  tone: 'mustard' | 'clay' | 'teal' | 'olive';
}

/** Shared editorial header for the Memory Lab and the Flashcard deck. */
export function LabHero({ index, kicker, title, dek, facts, sketch, sketchNote, tone }: LabHeroProps) {
  return (
    <section className={`lab-hero lab-hero--${tone}`}>
      <div className="lab-hero-copy">
        <p className="eyebrow">
          <span className="lab-hero-index mono">{index}</span>
          {kicker}
        </p>
        <h1 className="lab-hero-title">{title}</h1>
        <p className="lab-hero-dek">{dek}</p>
        <dl className="lab-hero-facts">
          {facts.map((fact) => (
            <div key={fact.label} className="lab-hero-fact">
              <dt className="mono">{fact.value}</dt>
              <dd>{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="lab-hero-art">
        <span className="tape lab-hero-tape" aria-hidden="true" />
        <div className="lab-hero-art-inner">{sketch}</div>
        <figcaption>{sketchNote}</figcaption>
      </figure>
    </section>
  );
}
