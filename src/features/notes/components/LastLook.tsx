import type { ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';

interface LastLookProps {
  items: ReactNode[];
  onTest: () => void;
  chapterLabel: string;
}

export function LastLook({ items, onTest, chapterLabel }: LastLookProps) {
  return (
    <section className="last-look" aria-label="Last-look recap">
      <div className="last-look-copy">
        <p className="eyebrow eyebrow--plain">LAST-LOOK STRIP</p>
        <h3>If you remember nothing else…</h3>
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              <span className="last-look-tick" aria-hidden="true">
                <Icon name="check" size={14} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="last-look-action">
        <span className="last-look-hand">ready for the real test?</span>
        <button type="button" className="btn btn--ink btn--lg" onClick={onTest}>
          Test this sheet
          <Icon name="arrowRight" size={19} className="icon-nudge" />
        </button>
        <span className="last-look-mini">{chapterLabel} cards · 5 mixed formats</span>
      </div>
    </section>
  );
}
