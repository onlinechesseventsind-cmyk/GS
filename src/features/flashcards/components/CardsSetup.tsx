import { useState } from 'react';
import { Icon, type IconName } from '@/components/icons/Icon';
import { useProgress } from '@/context/ProgressContext';
import { CHAPTERS } from '@/data/chapters';
import type { ChapterId, StudyCard } from '@/types/study';
import { CARD_COUNTS, FLASHCARDS, FORMAT_LABELS } from '../flashcardData';
import {
  ROUND_SIZE_OPTIONS,
  effectiveSizeChoice,
  getBasePool,
  resolveRoundSize,
  type ChapterFilter,
  type RoundConfig,
  type RoundSize,
} from '../flashcardUtils';

interface CardsSetupProps {
  config: RoundConfig;
  onChange: (patch: Partial<RoundConfig>) => void;
  onStart: () => void;
}

const FORMAT_ORDER: StudyCard['format'][] = ['recall', 'cloze', 'mcq', 'calc', 'order'];

const MODE_COPY: Record<
  RoundConfig['mode'],
  { title: string; kicker: string; body: string; icon: IconName }
> = {
  fresh: {
    title: 'Fresh shuffle',
    kicker: 'MIXED DECK',
    body: 'A random mix from every card in the chapter. Best for a first pass or a full workout.',
    icon: 'shuffle',
  },
  revisit: {
    title: 'Revisit pile',
    kicker: 'ONLY YOUR WEAK SPOTS',
    body: 'Just the cards you missed or marked Again / Almost. Clear the pile and watch your meter climb.',
    icon: 'rotate',
  },
};

const HOW_STEPS = [
  { n: '01', text: 'Read the prompt and answer from memory — no peeking.' },
  { n: '02', text: 'Check it or grade yourself honestly: Again, Almost or Got it.' },
  { n: '03', text: 'Every miss drops straight into your revisit pile.' },
  { n: '04', text: 'Finish with a score, then retry only what tripped you up.' },
];

function sizeLabel(value: RoundSize, available: number): string {
  if (value === 'all') return available > 0 ? `All ${available}` : 'All';
  return String(value);
}

export function CardsSetup({ config, onChange, onStart }: CardsSetupProps) {
  const { mastered, review, sessions, lastScore, resetProgress } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const [sizeTouched, setSizeTouched] = useState(false);

  const chapterPool = FLASHCARDS.filter(
    (card) => config.chapter === 'all' || card.chapter === config.chapter,
  );
  const basePool = getBasePool(config, review);
  const available = basePool.length;
  const actualCount = resolveRoundSize(config.size, available);
  const effectiveSize = effectiveSizeChoice(config.size, available);
  const revisitCount = basePool.filter((card) => review.includes(card.id)).length;

  const masteredCount = mastered.filter((id) => FLASHCARDS.some((card) => card.id === id)).length;
  const revisitTotal = review.filter((id) => FLASHCARDS.some((card) => card.id === id)).length;
  const total = FLASHCARDS.length;
  const pct = Math.round((masteredCount / total) * 100);

  const chapterChoices: { id: ChapterFilter; label: string; count: number; hint: string }[] = [
    { id: 'all', label: 'All chapters', count: CARD_COUNTS.total, hint: 'The full deck' },
    ...CHAPTERS.map((chapter) => ({
      id: chapter.id as ChapterFilter,
      label: chapter.shortLabel,
      count: CARD_COUNTS.byChapter[chapter.id as ChapterId],
      hint: chapter.id === 'time' ? 'Pages 1–2' : chapter.id === 'periods' ? 'Pages 2–3' : 'Page 3',
    })),
  ];

  const formatCounts = FORMAT_ORDER.map((format) => ({
    format,
    label: FORMAT_LABELS[format],
    count: basePool.filter((card) => card.format === format).length,
  }));

  const emptyPile = available === 0;
  const minutes = Math.max(1, Math.round(actualCount * 0.4));

  let sizeNote = `${actualCount} card${actualCount === 1 ? '' : 's'} will run from this pile.`;
  if (emptyPile) {
    sizeNote = config.mode === 'revisit' ? 'Nothing in the revisit pile yet.' : 'No cards match this filter.';
  } else if (config.size !== 'all' && config.size > available) {
    sizeNote = `Only ${available} available here, so the whole pile runs.`;
  } else if (config.size === 'all') {
    sizeNote = `The whole available pile runs (${available} card${available === 1 ? '' : 's'}).`;
  } else if (sizeTouched) {
    sizeNote = `${actualCount} random cards from ${available} in this pile.`;
  }

  return (
    <div className="setup-layout">
      <section className="setup-panel" aria-labelledby="setup-title">
        <header className="setup-head">
          <div>
            <p className="eyebrow">Build your round</p>
            <h2 id="setup-title" className="setup-title">
              Pick a pile. <em>Start flipping.</em>
            </h2>
          </div>
          <div className="setup-ready" aria-live="polite">
            <strong>{actualCount}</strong>
            <span>
              card{actualCount === 1 ? '' : 's'} ready
              <br />
              ≈ {emptyPile ? 0 : minutes} min
            </span>
          </div>
        </header>

        {/* 01 · Chapter */}
        <div className="setup-field" role="group" aria-labelledby="setup-chapter-label">
          <div className="setup-field-head">
            <span className="setup-step mono">01</span>
            <h3 id="setup-chapter-label">What should we drill?</h3>
            <span className="setup-field-note">Mix all three sheets, or zoom into one.</span>
          </div>
          <div className="chapter-grid">
            {chapterChoices.map((choice) => {
              const active = config.chapter === choice.id;
              return (
                <button
                  key={choice.id}
                  type="button"
                  className={`chapter-choice chapter-choice--${choice.id}${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => onChange({ chapter: choice.id })}
                >
                  <span className="chapter-choice-check" aria-hidden="true">
                    {active ? <Icon name="check" size={13} /> : null}
                  </span>
                  <span className="chapter-choice-label">{choice.label}</span>
                  <span className="chapter-choice-hint">{choice.hint}</span>
                  <span className="chapter-choice-count mono">{choice.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 02 · Mode */}
        <div className="setup-field" role="group" aria-labelledby="setup-mode-label">
          <div className="setup-field-head">
            <span className="setup-step mono">02</span>
            <h3 id="setup-mode-label">Fresh cards or weak spots?</h3>
            <span className="setup-field-note">
              {config.mode === 'revisit'
                ? `${revisitCount} waiting in this pile.`
                : `${revisitCount} revisit card${revisitCount === 1 ? '' : 's'} available here.`}
            </span>
          </div>
          <div className="mode-grid">
            {(['fresh', 'revisit'] as const).map((mode) => {
              const active = config.mode === mode;
              const copy = MODE_COPY[mode];
              const disabled = mode === 'revisit' && revisitCount === 0;
              const count = mode === 'fresh' ? chapterPool.length : basePool.filter((card) => review.includes(card.id)).length;
              return (
                <button
                  key={mode}
                  type="button"
                  className={`mode-choice mode-choice--${mode}${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  disabled={disabled}
                  onClick={() => onChange({ mode })}
                >
                  <span className="mode-choice-icon" aria-hidden="true">
                    <Icon name={copy.icon} size={21} />
                  </span>
                  <span className="mode-choice-copy">
                    <span className="mode-choice-kicker mono">{copy.kicker}</span>
                    <strong>{copy.title}</strong>
                    <span className="mode-choice-body">{copy.body}</span>
                    <span className="mode-choice-count mono">
                      {disabled ? 'Empty for this chapter' : `${count} card${count === 1 ? '' : 's'}`}
                    </span>
                  </span>
                  <span className="mode-choice-radio" aria-hidden="true">
                    {active ? <i /> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 03 · Length */}
        <div className="setup-field" role="group" aria-labelledby="setup-size-label">
          <div className="setup-field-head">
            <span className="setup-step mono">03</span>
            <h3 id="setup-size-label">How long is this session?</h3>
            <span className="setup-field-note">Short rounds beat marathon cramming.</span>
          </div>
          <div className="size-row">
            <div className="size-options">
              {ROUND_SIZE_OPTIONS.map((option) => {
                const disabled =
                  available === 0 ||
                  (typeof option.value === 'number' && available < option.value);
                const active = effectiveSize === option.value;
                return (
                  <button
                    key={String(option.value)}
                    type="button"
                    className={`size-option${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    disabled={disabled}
                    onClick={() => {
                      setSizeTouched(true);
                      onChange({ size: option.value });
                    }}
                  >
                    <strong>{sizeLabel(option.value, available)}</strong>
                    <span>cards</span>
                  </button>
                );
              })}
            </div>
            <p className="size-note">
              <Icon name="clock" size={16} />
              {sizeNote}
            </p>
          </div>

          <div className="mix-card">
            <div className="mix-head">
              <span className="mix-title mono">WHAT’S IN THIS PILE</span>
              <span className="mix-sub mono">{available} cards · {FORMAT_LABELS.recall}, cloze, MCQ, maths &amp; ordering</span>
            </div>
            <div className="mix-bar" role="img" aria-label="Format mix in this pile">
              {emptyPile ? (
                <span className="mix-seg mix-seg--empty" style={{ width: '100%' }} />
              ) : (
                formatCounts.map((item) =>
                  item.count > 0 ? (
                    <span
                      key={item.format}
                      className={`mix-seg mix-seg--${item.format}`}
                      style={{ width: `${(item.count / available) * 100}%` }}
                      title={`${item.label}: ${item.count}`}
                    />
                  ) : null,
                )
              )}
            </div>
            <ul className="mix-legend">
              {formatCounts.map((item) => (
                <li key={item.format}>
                  <span className={`mix-dot mix-dot--${item.format}`} aria-hidden="true" />
                  {item.label}
                  <b className="mono">{item.count}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {config.mode === 'revisit' && emptyPile ? (
          <div className="setup-empty" role="status">
            <span className="setup-empty-icon" aria-hidden="true">
              <Icon name="spark" size={20} />
            </span>
            <p>
              <strong>Your revisit pile is empty here.</strong> That’s good news — nothing is marked
              Again or Almost in this chapter. Run a fresh round and any misses will land here.
            </p>
            <button type="button" className="btn btn--paper btn--sm" onClick={() => onChange({ mode: 'fresh' })}>
              Switch to fresh shuffle
            </button>
          </div>
        ) : null}

        <footer className="setup-start">
          <p className="setup-start-copy">
            <span className="hand">no notes open, no peeking —</span>
            <strong>
              {config.chapter === 'all'
                ? 'All chapters'
                : chapterChoices.find((choice) => choice.id === config.chapter)?.label}
              {' · '}
              {config.mode === 'revisit' ? 'Revisit pile' : 'Fresh shuffle'}
              {' · '}
              {actualCount} card{actualCount === 1 ? '' : 's'}
            </strong>
          </p>
          <button
            type="button"
            className="btn btn--clay btn--lg setup-start-btn"
            onClick={onStart}
            disabled={emptyPile}
          >
            {emptyPile ? 'Nothing to start' : `Start ${actualCount} card${actualCount === 1 ? '' : 's'}`}
            <Icon name="arrowRight" size={19} className="icon-nudge" />
          </button>
        </footer>
      </section>

      <aside className="setup-side" aria-label="Your progress and how rounds work">
        <section className="meter-panel">
          <div className="meter-panel-head">
            <span className="side-label">YOUR MEMORY METER</span>
            <span className="meter-panel-badge mono">{sessions} round{sessions === 1 ? '' : 's'} done</span>
          </div>
          <div className="meter-panel-score">
            <strong className="meter-panel-pct">{pct}%</strong>
            <div>
              <p>of the deck stuck</p>
              <span className="mono">
                {masteredCount} / {total} cards
              </span>
            </div>
          </div>
          <div className="meter-panel-bar" role="img" aria-label={`${masteredCount} of ${total} cards stuck`}>
            <span style={{ width: `${pct}%` }} />
          </div>
          <dl className="meter-stats">
            <div>
              <dt className="mono">GOT IT</dt>
              <dd>{masteredCount}</dd>
            </div>
            <div>
              <dt className="mono">REVISIT</dt>
              <dd>{revisitTotal}</dd>
            </div>
            <div>
              <dt className="mono">LAST ROUND</dt>
              <dd>{lastScore ? `${lastScore.correct}/${lastScore.total}` : '—'}</dd>
            </div>
          </dl>
          <p className="meter-panel-note">
            <Icon name="bulb" size={14} />
            “Got it” moves a card up. “Again” or “Almost” drops it into the revisit pile.
          </p>
        </section>

        <section className="how-panel">
          <span className="side-label side-label--ink">HOW A ROUND WORKS</span>
          <ol className="how-list">
            {HOW_STEPS.map((step) => (
              <li key={step.n}>
                <span className="how-num mono">{step.n}</span>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
          <p className="how-foot hand">Active recall &gt; rereading. Every single time.</p>
        </section>

        {masteredCount + revisitTotal + sessions > 0 ? (
          <div className="reset-zone">
            {confirmReset ? (
              <p className="reset-confirm">
                Clear every saved card and score?
                <button
                  type="button"
                  className="reset-yes"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                >
                  Yes, reset
                </button>
                <button type="button" className="reset-no" onClick={() => setConfirmReset(false)}>
                  Cancel
                </button>
              </p>
            ) : (
              <button type="button" className="reset-link" onClick={() => setConfirmReset(true)}>
                Reset saved progress
              </button>
            )}
          </div>
        ) : null}
      </aside>
    </div>
  );
}
