import { Icon } from '@/components/icons/Icon';
import { Doodle } from '@/components/sketches/Doodle';
import type { ChapterId, MemoryGuide } from '@/types/study';

const CHAPTER_LABEL: Record<ChapterId, string> = {
  time: 'Time & eras',
  periods: 'Periods',
  sources: 'Sources',
};

const TONE: Record<ChapterId, string> = {
  time: 'clay',
  periods: 'teal',
  sources: 'mustard',
};

const KIND_MARK: Record<MemoryGuide['kind'], string> = {
  Acronym: 'ACR',
  Rule: 'RULE',
  Ladder: 'LAD',
};

interface GuideCardProps {
  guide: MemoryGuide;
  number: number;
  open: boolean;
  onToggle: () => void;
}

export function GuideCard({ guide, number, open, onToggle }: GuideCardProps) {
  const tone = TONE[guide.chapter];
  const drawerId = `guide-drawer-${guide.id}`;
  const drawerButtonId = `guide-toggle-${guide.id}`;

  return (
    <article className={`guide-card guide-card--${tone}${open ? ' is-open' : ''}`}>
      <span className="guide-card-pin" aria-hidden="true" />
      <span className="guide-card-num mono" aria-hidden="true">
        HOOK {String(number).padStart(2, '0')}
      </span>

      <header className="guide-card-head">
        <div className="guide-meta">
          <span className="guide-chapter mono">{CHAPTER_LABEL[guide.chapter]}</span>
          <span className={`guide-kind guide-kind--${guide.kind.toLowerCase()}`}>
            <span className="mono">{KIND_MARK[guide.kind]}</span>
            {guide.kind}
          </span>
        </div>

        <h3 className="guide-code">{guide.code}</h3>
        <p className="guide-title">{guide.title}</p>

        <p className="guide-say">
          <span className="guide-say-label mono">SAY IT</span>
          <span className="guide-phrase">{guide.phrase}</span>
        </p>

        <p className="guide-summary">{guide.summary}</p>
      </header>

      <button
        id={drawerButtonId}
        type="button"
        className="guide-toggle"
        aria-expanded={open}
        aria-controls={drawerId}
        onClick={onToggle}
      >
        <span>{open ? 'Fold the card back up' : 'Unlock the letters + picture'}</span>
        <Icon name="chevronDown" size={18} className="guide-toggle-icon" />
      </button>

      {open ? (
        <div id={drawerId} className="guide-drawer" role="region" aria-labelledby={drawerButtonId}>
          <div className="guide-unlock">
            <div className="guide-drawer-label">
              <span className="mono">WHAT EVERY TOKEN UNLOCKS</span>
              <i aria-hidden="true" />
            </div>
            <ol className="unlock-list">
              {guide.items.map((item, index) => (
                <li key={`${item.token}-${index}`} className="unlock-item">
                  <span className="unlock-token mono">{item.token}</span>
                  <span className="unlock-arrow" aria-hidden="true">
                    →
                  </span>
                  <div className="unlock-copy">
                    <strong>{item.unlock}</strong>
                    {item.detail ? <p>{item.detail}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="guide-picture" aria-label="Picture it">
            <div className="guide-picture-label">
              <Doodle name="pencil" size={22} />
              <span className="mono">PICTURE IT · CLOSE YOUR EYES FOR 3 SECONDS</span>
            </div>
            <p>{guide.picture}</p>
            {guide.extra?.length ? (
              <div className="guide-extra">
                <span className="mono">DON’T MISS</span>
                <ul>
                  {guide.extra.map((extra) => (
                    <li key={extra}>{extra}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      ) : null}
    </article>
  );
}
