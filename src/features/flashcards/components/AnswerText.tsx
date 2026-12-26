import type { StudyCard } from '@/types/study';
import { getAnswerText } from '../flashcardUtils';

interface AnswerTextProps {
  card: StudyCard;
  compact?: boolean;
}

/** One place to render the correct answer, whatever the card format. */
export function AnswerText({ card, compact = false }: AnswerTextProps) {
  if (card.format === 'order') {
    return (
      <ol className={`answer-order${compact ? ' answer-order--compact' : ''}`}>
        {card.items.map((item, index) => (
          <li key={item}>
            <span className="answer-order-num mono">{index + 1}</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    );
  }

  return <p className={`answer-text${compact ? ' answer-text--compact' : ''}`}>{getAnswerText(card)}</p>;
}
