import type { ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import { CHAPTER_BY_ID } from '@/data/chapters';
import type { StudyCard } from '@/types/study';
import { FORMAT_LABELS } from '../flashcardData';
import { AnswerText } from './AnswerText';

interface RoundSummaryProps {
  cards: StudyCard[];
  results: boolean[];
  isRetry: boolean;
  roundLabel: string;
  onRetryMissed: () => void;
  onPlayAgain: () => void;
  onChangeSetup: () => void;
}

function plainPrompt(card: StudyCard): string {
  if (card.format === 'cloze') return card.prompt.replace(/\{\{(.*?)\}\}/g, '_____');
  return card.prompt;
}

export function RoundSummary({
  cards,
  results,
  isRetry,
  roundLabel,
  onRetryMissed,
  onPlayAgain,
  onChangeSetup,
}: RoundSummaryProps) {
  const total = cards.length;
  const missed = cards
    .map((card, index) => ({ card, cardNumber: index + 1, correct: Boolean(results[index]) }))
    .filter((entry) => !entry.correct);
  const correct = total - missed.length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

  const tone = pct === 100 ? 'perfect' : pct >= 70 ? 'strong' : pct >= 40 ? 'warming' : 'rough';

  let title: ReactNode;
  let dek: string;

  if (pct === 100) {
    title = (
      <>
        Clean sweep. <em>Nothing missed.</em>
      </>
    );
    dek = isRetry
      ? 'You cleared every card that was waiting in your revisit pile. That is how weak spots disappear.'
      : 'Every card in this round is now marked stuck in your memory meter. Raise the bar with a bigger round or All chapters.';
  } else if (pct >= 70) {
    title = (
      <>
        Strong round. <em>A few to polish.</em>
      </>
    );
    dek = isRetry
      ? 'Most of the revisit pile is cleared. Retry the last few while they are still warm.'
      : 'The big picture is there. The cards below are now in your revisit pile — clear them while the round is fresh.';
  } else if (pct >= 40) {
    title = (
      <>
        Halfway there. <em>Now nail the misses.</em>
      </>
    );
    dek = isRetry
      ? 'Some cards are still sticky. Read the “why” once, then go again — recognition turns into recall with repetition.'
      : 'A shaky first pass is normal. Read the “why” under each miss once, then retry only that pile.';
  } else {
    title = (
      <>
        Brand-new cards. <em>Now we know where to aim.</em>
      </>
    );
    dek = 'Low score on a first pass means these facts are new, not that you are bad at history. Retry the misses right away and they will feel different.';
  }

  return (
    <div className="summary-view view-enter">
      <section className="summary-card" aria-labelledby="summary-title">
        <span className="tape summary-tape" aria-hidden="true" />

        <div className="summary-main">
          <div className="summary-copy">
            <p className="eyebrow">{isRetry ? 'Revisit round complete' : 'Round complete'}</p>
            <h1 id="summary-title" className="summary-title">
              {title}
            </h1>
            <p className="summary-dek">{dek}</p>

            <div className="summary-facts" aria-label="Round at a glance">
              <span>
                <strong>{correct}</strong> first-try hit{correct === 1 ? '' : 's'}
              </span>
              <span>
                <strong>{missed.length}</strong> to revisit
              </span>
              <span className="summary-facts-label mono">{roundLabel}</span>
            </div>

            <div className="summary-actions">
              {missed.length > 0 ? (
                <button type="button" className="btn btn--clay btn--lg" onClick={onRetryMissed}>
                  <Icon name="rotate" size={18} />
                  Retry {missed.length} missed
                </button>
              ) : null}
              <button
                type="button"
                className={`btn ${missed.length > 0 ? 'btn--paper' : 'btn--ink'} btn--lg`}
                onClick={onPlayAgain}
              >
                <Icon name="shuffle" size={18} />
                Play another round
              </button>
              <button type="button" className="btn btn--ghost" onClick={onChangeSetup}>
                Change setup
              </button>
            </div>
          </div>

          <div
            className={`summary-seal summary-seal--${tone}`}
            role="img"
            aria-label={`${pct} percent first-try score: ${correct} of ${total} correct`}
          >
            <svg viewBox="0 0 180 180" aria-hidden="true">
              <circle cx="90" cy="90" r="80" className="seal-disc" />
              <circle cx="90" cy="90" r="80" className="seal-track" />
              <circle
                cx="90"
                cy="90"
                r="80"
                className="seal-fill"
                pathLength="100"
                strokeDasharray={`${pct} 100`}
                transform="rotate(-90 90 90)"
              />
              <circle cx="90" cy="90" r="67" className="seal-inner" />
            </svg>
            <div className="seal-center">
              <strong>
                {pct}
                <small>%</small>
              </strong>
              <span className="mono">
                {correct} / {total} correct
              </span>
            </div>
            <span className="seal-tag mono">{isRetry ? 'REVISIT SCORE' : 'FIRST-TRY SCORE'}</span>
          </div>
        </div>

        {missed.length > 0 ? (
          <div className="missed-panel">
            <header className="missed-head">
              <div>
                <p className="eyebrow eyebrow--plain">THE REVISIT PILE</p>
                <h2>
                  These {missed.length} need <em>one more look.</em>
                </h2>
              </div>
              <p className="missed-head-note hand">
                read the “why” once, then retry before you close the tab
              </p>
            </header>

            <ol className="missed-list">
              {missed.map(({ card, cardNumber }) => (
                <li key={card.id} className="missed-item">
                  <span className="missed-num mono" aria-hidden="true">
                    {String(cardNumber).padStart(2, '0')}
                  </span>
                  <div className="missed-body">
                    <div className="missed-meta">
                      <span className={`format-badge format-badge--${card.format}`}>
                        {FORMAT_LABELS[card.format]}
                      </span>
                      <span className="missed-topic mono">
                        {CHAPTER_BY_ID[card.chapter].shortLabel} / {card.topic}
                      </span>
                    </div>
                    <p className="missed-prompt">{plainPrompt(card)}</p>
                    <div className="missed-answer">
                      <span className="mono">ANSWER</span>
                      <AnswerText card={card} compact />
                    </div>
                    <p className="feedback-why">
                      <span className="mono">WHY</span>
                      {card.explanation}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="perfect-panel">
            <span className="perfect-stamp" aria-hidden="true">
              <Icon name="check" size={26} />
            </span>
            <div>
              <h2>{isRetry ? 'Revisit pile cleared.' : 'Zero misses. Clean sheet.'}</h2>
              <p>
                {isRetry
                  ? 'Every card you came back to is now marked stuck. Play a fresh round or pick another chapter to keep the streak alive.'
                  : 'No cards from this round are waiting in your revisit pile. Want a harder test? Try twenty cards or mix all three chapters.'}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
