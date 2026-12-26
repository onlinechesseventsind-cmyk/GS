import { useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '@/components/icons/Icon';
import { CHAPTER_BY_ID } from '@/data/chapters';
import { stableShuffle } from '@/lib/random';
import type { StudyCard } from '@/types/study';
import { FLASHCARDS, FORMAT_LABELS } from '../flashcardData';
import { isCalcCorrect } from '../flashcardUtils';
import { AnswerText } from './AnswerText';

interface CardSessionProps {
  cards: StudyCard[];
  isRetry: boolean;
  onAnswer: (cardId: string, correct: boolean) => void;
  onFinish: (results: boolean[]) => void;
  onQuit: () => void;
}

type SelfGrade = 'again' | 'almost' | 'got';

const FORMAT_ICON: Record<StudyCard['format'], IconName> = {
  recall: 'brain',
  cloze: 'spark',
  mcq: 'target',
  calc: 'clock',
  order: 'layers',
};

const FORMAT_KICKER: Record<StudyCard['format'], string> = {
  recall: 'ANSWER FROM MEMORY',
  cloze: 'FILL THE BLANK',
  mcq: 'PICK THE BEST ANSWER',
  calc: 'WORK IT OUT',
  order: 'PUT THESE IN THE RIGHT ORDER',
};

const FOOTER_HINT: Record<'mcq' | 'calc' | 'order', string> = {
  mcq: 'Pick one, then lock it in.',
  calc: 'Type your answer, then check it.',
  order: 'Tap items in order — tap one in your list to undo.',
};

const GRADES: {
  id: SelfGrade;
  label: string;
  sub: string;
  icon: IconName;
  className: string;
}[] = [
  { id: 'again', label: 'Again', sub: 'Blank or wrong', icon: 'close', className: 'again' },
  { id: 'almost', label: 'Almost', sub: 'Close, not solid', icon: 'rotate', className: 'almost' },
  { id: 'got', label: 'Got it', sub: 'Said it right', icon: 'check', className: 'got' },
];

function renderPrompt(card: StudyCard, revealed: boolean): ReactNode {
  if (card.format !== 'cloze') return card.prompt;

  const parts = card.prompt.split(/\{\{(.*?)\}\}/g);
  return parts.map((part, index) => {
    if (index % 2 === 0) return <span key={index}>{part}</span>;
    if (revealed) {
      return (
        <mark key={index} className="cloze-answer">
          {part}
        </mark>
      );
    }
    return <span key={index} className="cloze-gap" role="img" aria-label="blank" />;
  });
}

export function CardSession({ cards, isRetry, onAnswer, onFinish, onQuit }: CardSessionProps) {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [calcValue, setCalcValue] = useState('');
  const [arranged, setArranged] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [roundSeed] = useState(
    () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  );

  const lockRef = useRef(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const total = cards.length;
  const card = cards[index] as StudyCard;
  const isLast = index + 1 >= total;
  const hits = results.filter(Boolean).length;
  const misses = results.length - hits;
  const currentNumber = index + 1;
  const progressPct = Math.round((currentNumber / total) * 100);
  const isSelfGraded = card.format === 'recall' || card.format === 'cloze';
  const chapterShort = CHAPTER_BY_ID[card.chapter].shortLabel;

  const shuffledOrder = useMemo(() => {
    if (card.format !== 'order') return [];
    return stableShuffle(card.items, `${roundSeed}-${card.id}-${index}`);
  }, [card, index, roundSeed]);

  let canCheck = false;
  if (card.format === 'mcq') canCheck = selected !== null;
  else if (card.format === 'calc') canCheck = calcValue.trim().length > 0;
  else if (card.format === 'order') canCheck = arranged.length === card.items.length;

  function advance(nextResults: boolean[]) {
    if (lockRef.current) return;
    lockRef.current = true;

    if (isLast) {
      onFinish(nextResults);
      return;
    }

    setResults(nextResults);
    setIndex((current) => current + 1);
    setRevealed(false);
    setSelected(null);
    setCalcValue('');
    setArranged([]);
    setChecked(false);
    setWasCorrect(false);
    setConfirmQuit(false);
    lockRef.current = false;

    window.requestAnimationFrame(() => {
      const node = stageRef.current;
      if (node && node.getBoundingClientRect().top < 74) {
        node.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  function handleCheck() {
    if (checked || !canCheck || lockRef.current) return;

    let correct = false;
    if (card.format === 'mcq') {
      correct = selected === card.answer;
    } else if (card.format === 'calc') {
      correct = isCalcCorrect(card, calcValue);
    } else if (card.format === 'order') {
      correct = arranged.every((item, position) => item === card.items[position]);
    } else {
      return;
    }

    setChecked(true);
    setWasCorrect(correct);
    setResults([...results, correct]);
    onAnswer(card.id, correct);
  }

  function handleCalcSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleCheck();
  }

  function handleGrade(grade: SelfGrade) {
    if (!revealed || lockRef.current) return;
    const correct = grade === 'got';
    const nextResults = [...results, correct];
    onAnswer(card.id, correct);
    advance(nextResults);
  }

  function placeOrderItem(item: string) {
    if (checked) return;
    setArranged((current) => [...current, item]);
  }

  function removeOrderItem(position: number) {
    if (checked) return;
    setArranged((current) => current.filter((_, i) => i !== position));
  }

  const pool = shuffledOrder.filter((item) => !arranged.includes(item));
  const nextLabel = isLast ? 'See my results' : 'Next card';

  return (
    <div className="session-view">
      <div className="session-top">
        {confirmQuit ? (
          <div className="session-quit-confirm" role="group" aria-label="Confirm leaving the round">
            <span>End this round?</span>
            <button type="button" className="quit-yes" onClick={onQuit}>
              End it
            </button>
            <button type="button" className="quit-no" onClick={() => setConfirmQuit(false)}>
              Keep going
            </button>
          </div>
        ) : (
          <button type="button" className="session-quit" onClick={() => setConfirmQuit(true)}>
            <Icon name="close" size={14} />
            Leave round
          </button>
        )}

        <div className="session-progress">
          <div className="session-progress-meta">
            <span className="mono session-count">
              Card {String(currentNumber).padStart(2, '0')}{' '}
              <i>/ {String(total).padStart(2, '0')}</i>
            </span>
            <span className="mono session-tally">
              <b>{hits}</b> hit{hits === 1 ? '' : 's'} · <b>{misses}</b> miss{misses === 1 ? '' : 'es'}
            </span>
          </div>
          <div
            className="session-bar"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={currentNumber}
            aria-label={`Card ${currentNumber} of ${total}`}
          >
            <span style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      <div className="session-stage" ref={stageRef}>
        <header className="flash-meta">
          <div className="flash-meta-left">
            <span className={`format-badge format-badge--${card.format}`}>
              <Icon name={FORMAT_ICON[card.format]} size={14} />
              {FORMAT_LABELS[card.format]}
            </span>
            <span className="flash-topic">
              {chapterShort} <i>/</i> {card.topic}
            </span>
          </div>
          {isRetry ? (
            <span className="pill pill--clay">Revisit round</span>
          ) : (
            <span className="flash-live mono">ACTIVE RECALL</span>
          )}
        </header>

        <article className={`flash-card flash-card--${card.format}`} aria-labelledby="flash-prompt">
          <span className="tape flash-tape" aria-hidden="true" />

          <div className="flash-card-top">
            <span className="flash-kicker mono">{FORMAT_KICKER[card.format]}</span>
            <span className="flash-folio mono" aria-hidden="true">
              {String(currentNumber).padStart(2, '0')}
              <i>/{String(total).padStart(2, '0')}</i>
            </span>
          </div>

          <h2 id="flash-prompt" className={`flash-prompt flash-prompt--${card.format}`}>
            {renderPrompt(card, revealed)}
          </h2>

          {/* ───────────── MCQ ───────────── */}
          {card.format === 'mcq' ? (
            <div className="mcq-list" role="group" aria-label="Answer choices">
              {card.options.map((option, optionIndex) => {
                let stateClass = '';
                if (checked) {
                  if (optionIndex === card.answer) stateClass = ' is-correct';
                  else if (optionIndex === selected) stateClass = ' is-wrong';
                  else stateClass = ' is-dim';
                } else if (optionIndex === selected) {
                  stateClass = ' is-selected';
                }

                return (
                  <button
                    key={option}
                    type="button"
                    className={`mcq-option${stateClass}`}
                    aria-pressed={selected === optionIndex}
                    disabled={checked}
                    onClick={() => setSelected(optionIndex)}
                  >
                    <span className="mcq-letter mono">{String.fromCharCode(65 + optionIndex)}</span>
                    <span className="mcq-text">{option}</span>
                    {checked && optionIndex === card.answer ? (
                      <Icon name="check" size={18} className="mcq-mark" />
                    ) : null}
                    {checked && optionIndex === selected && optionIndex !== card.answer ? (
                      <Icon name="close" size={18} className="mcq-mark" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          ) : null}

          {/* ───────────── CALC ───────────── */}
          {card.format === 'calc' ? (
            <form className="calc-form" onSubmit={handleCalcSubmit} noValidate>
              <label htmlFor="calc-answer" className="calc-label mono">
                YOUR ANSWER
              </label>
              <div
                className={`calc-field${
                  checked ? (wasCorrect ? ' is-correct' : ' is-wrong') : ''
                }`}
              >
                <input
                  key={card.id}
                  id="calc-answer"
                  className="calc-input"
                  type="text"
                  inputMode="text"
                  placeholder={card.placeholder}
                  value={calcValue}
                  onChange={(event) => setCalcValue(event.target.value)}
                  disabled={checked}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
                {checked ? (
                  <span className="calc-mark" aria-hidden="true">
                    <Icon name={wasCorrect ? 'check' : 'close'} size={22} />
                  </span>
                ) : null}
              </div>
              <p className="calc-hint">
                Spacing, capitals and little punctuation don’t matter. Press Enter to check.
              </p>
            </form>
          ) : null}

          {/* ───────────── ORDER ───────────── */}
          {card.format === 'order' ? (
            <div className="order-board">
              <div className="order-zone">
                <div className="order-zone-head">
                  <span className="mono">YOUR ORDER</span>
                  <span className="mono">
                    {arranged.length}/{card.items.length} placed
                  </span>
                </div>

                {arranged.length === 0 ? (
                  <p className="order-empty hand">Tap the first thing that happened…</p>
                ) : (
                  <ol className="order-slots">
                    {arranged.map((item, position) => {
                      const slotState = checked
                        ? item === card.items[position]
                          ? ' is-right'
                          : ' is-wrong'
                        : '';
                      return (
                        <li key={item} className={slotState}>
                          <button
                            type="button"
                            disabled={checked}
                            onClick={() => removeOrderItem(position)}
                            aria-label={
                              checked
                                ? item
                                : `${item}. Position ${position + 1}. Tap to remove.`
                            }
                          >
                            <span className="order-pos mono">{position + 1}</span>
                            <span className="order-text">{item}</span>
                            {!checked ? (
                              <span className="order-undo mono">undo</span>
                            ) : slotState === ' is-right' ? (
                              <Icon name="check" size={16} className="order-mark" />
                            ) : (
                              <Icon name="close" size={16} className="order-mark" />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>

              {!checked && pool.length > 0 ? (
                <div className="order-pool">
                  <div className="order-zone-head">
                    <span className="mono">TAP TO PLACE · {pool.length} LEFT</span>
                    <span className="mono">ORDER MATTERS</span>
                  </div>
                  <div className="order-pool-list">
                    {pool.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="order-pool-item"
                        onClick={() => placeOrderItem(item)}
                      >
                        <span className="order-plus" aria-hidden="true">
                          +
                        </span>
                        <span>{item}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {!checked && pool.length === 0 && arranged.length > 0 ? (
                <p className="order-all-placed hand">
                  Everything’s placed. Hit “Check answer” to see if the sequence holds.
                </p>
              ) : null}
            </div>
          ) : null}

          {/* ───────────── Self-graded answer reveal ───────────── */}
          {isSelfGraded && revealed ? (
            <div className="reveal-panel" role="status">
              <div className="reveal-head">
                <span className="reveal-label mono">
                  <Icon name="eye" size={14} />
                  ANSWER
                </span>
                <span className="reveal-hint mono">NOW GRADE YOURSELF HONESTLY</span>
              </div>
              <AnswerText card={card} />
              <p className="feedback-why">
                <span className="mono">WHY</span>
                {card.explanation}
              </p>
            </div>
          ) : null}

          {/* ───────────── Auto-checked feedback ───────────── */}
          {!isSelfGraded && checked ? (
            <div className={`flash-feedback ${wasCorrect ? 'is-correct' : 'is-wrong'}`} role="status">
              <div className="feedback-head">
                <span className="feedback-icon" aria-hidden="true">
                  <Icon name={wasCorrect ? 'check' : 'close'} size={18} />
                </span>
                <div>
                  <strong>{wasCorrect ? 'Nailed it!' : 'Not quite — it’s in your revisit pile.'}</strong>
                  <span className="mono">{wasCorrect ? 'FIRST-TRY HIT' : 'TRY IT AGAIN LATER'}</span>
                </div>
              </div>
              {!wasCorrect && card.format !== 'mcq' ? (
                <div className="feedback-answer">
                  <span className="mono">
                    {card.format === 'order' ? 'CORRECT ORDER' : 'CORRECT ANSWER'}
                  </span>
                  <AnswerText card={card} compact />
                </div>
              ) : null}
              <p className="feedback-why">
                <span className="mono">WHY</span>
                {card.explanation}
              </p>
            </div>
          ) : null}
        </article>

        <footer
          className={`session-footer${
            (isSelfGraded && revealed) || card.format === 'calc' ? ' session-footer--wide' : ''
          }`}
        >
          {isSelfGraded && !revealed ? (
            <>
              <span className="footer-hint">
                <span className="hand">Say it out loud first —</span> then peek.
              </span>
              <button
                type="button"
                className="btn btn--ink btn--lg"
                onClick={() => setRevealed(true)}
              >
                <Icon name="eye" size={18} />
                Reveal answer
              </button>
            </>
          ) : null}

          {isSelfGraded && revealed ? (
            <div className="grade-block">
              <div className="grade-head">
                <p className="grade-prompt">
                  Be honest — <em>did you get it?</em>
                </p>
                <span className="grade-note mono">ONLY “GOT IT” COUNTS AS STUCK</span>
              </div>
              <div className="grade-buttons">
                {GRADES.map((grade) => (
                  <button
                    key={grade.id}
                    type="button"
                    className={`grade-btn grade-btn--${grade.className}`}
                    onClick={() => handleGrade(grade.id)}
                  >
                    <span className="grade-btn-icon" aria-hidden="true">
                      <Icon name={grade.icon} size={17} />
                    </span>
                    <span className="grade-btn-copy">
                      <strong>{grade.label}</strong>
                      <small>{grade.sub}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {!isSelfGraded && !checked ? (
            <>
              <span className="footer-hint">{FOOTER_HINT[card.format]}</span>
              <button
                type="button"
                className="btn btn--ink btn--lg"
                onClick={handleCheck}
                disabled={!canCheck}
              >
                Check answer
                <Icon name="check" size={18} />
              </button>
            </>
          ) : null}

          {!isSelfGraded && checked ? (
            <>
              <span className={`footer-hint footer-hint--${wasCorrect ? 'good' : 'bad'}`}>
                <Icon name={wasCorrect ? 'check' : 'rotate'} size={17} />
                {wasCorrect
                  ? 'Counted as stuck. Keep the streak going.'
                  : 'Added to your revisit pile — you’ll see it again.'}
              </span>
              <button
                type="button"
                className="btn btn--ink btn--lg"
                onClick={() => advance(results)}
              >
                {nextLabel}
                <Icon
                  name={isLast ? 'check' : 'arrowRight'}
                  size={18}
                  className={isLast ? undefined : 'icon-nudge'}
                />
              </button>
            </>
          ) : null}
        </footer>

        <p className="session-deck-note mono">
          <Icon name="cards" size={13} />
          {FLASHCARDS.length} CARD DECK · {FORMAT_LABELS[card.format].toUpperCase()} · {chapterShort.toUpperCase()}
        </p>
      </div>
    </div>
  );
}
