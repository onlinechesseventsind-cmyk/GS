import { useMemo, useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { LabHero } from '@/components/layout/LabHero';
import { MemorySketch } from '@/components/sketches/MemorySketch';
import { CHAPTERS } from '@/data/chapters';
import { GUIDE_BY_CHAPTER, MEMORY_GUIDES } from './memoryGuides';
import { GuideCard } from './GuideCard';
import type { ChapterId } from '@/types/study';
import './memory.css';

type Filter = 'all' | ChapterId;

interface MemoryViewProps {
  onStartCards: (chapter: 'all' | ChapterId) => void;
}

const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: 'all', label: 'All hooks', count: MEMORY_GUIDES.length },
  ...CHAPTERS.map((chapter) => ({
    id: chapter.id,
    label: chapter.shortLabel,
    count: GUIDE_BY_CHAPTER[chapter.id].length,
  })),
];

const GUIDE_NUMBER = new Map(MEMORY_GUIDES.map((guide, index) => [guide.id, index + 1]));

const LOOP_STEPS = [
  {
    step: '01',
    title: 'See it',
    icon: 'eye' as const,
    time: '10 seconds',
    body: 'Open a hook and picture the scene in silly, vivid detail. Your brain files pictures and stories — not paragraphs.',
    cue: 'Use the “Picture it” note inside every card.',
    tone: 'clay',
  },
  {
    step: '02',
    title: 'Say it',
    icon: 'bulb' as const,
    time: '20 seconds',
    body: 'Hide the phrase and say it out loud. Silent reading feels like knowing; speaking exposes the gaps instantly.',
    cue: 'Cover the “Say it” line with your hand and recite it.',
    tone: 'mustard',
  },
  {
    step: '03',
    title: 'Stick it',
    icon: 'cards' as const,
    time: '5 minutes',
    body: 'Pull the facts back out with flashcards. Every card you miss lands in your revisit pile, so the next round is personal.',
    cue: 'Run 10 cards right after closing this page.',
    tone: 'teal',
  },
];

export function MemoryView({ onStartCards }: MemoryViewProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());

  const guides = useMemo(
    () => (filter === 'all' ? MEMORY_GUIDES : GUIDE_BY_CHAPTER[filter]),
    [filter],
  );

  const allOpen = guides.length > 0 && guides.every((guide) => openIds.has(guide.id));
  const activeChapter = CHAPTERS.find((chapter) => chapter.id === filter);
  const testLabel = filter === 'all' ? 'Test the whole deck' : `Test ${activeChapter?.shortLabel ?? 'this sheet'}`;

  const toggleGuide = (id: string) => {
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setOpenIds((current) => {
      const next = new Set(current);
      for (const guide of guides) {
        if (allOpen) next.delete(guide.id);
        else next.add(guide.id);
      }
      return next;
    });
  };

  return (
    <div className="memory-view view-enter">
      <LabHero
        index="02"
        kicker="Memory Lab · 21 sticky hooks"
        tone="mustard"
        title={
          <>
            Facts are heavy. <em>Hooks</em> are light.
          </>
        }
        dek={
          <>
            Every date, list and ladder in Chapter 01 is wired to a phrase you can actually remember.
            Open a card, unlock each letter, then picture the scene once — properly.
          </>
        }
        facts={[
          { value: '21', label: 'memory hooks' },
          { value: '3', label: 'passes per hook' },
          { value: '0', label: 'boring paragraphs' },
        ]}
        sketch={<MemorySketch />}
        sketchNote="A good hook is a picture you can’t unsee."
      />

      {/* ───────────── The 3-pass loop ───────────── */}
      <section className="loop-section" aria-labelledby="loop-title">
        <header className="loop-head">
          <div className="loop-head-copy">
            <p className="eyebrow">The 3-pass loop</p>
            <h2 id="loop-title" className="loop-title">
              See it. Say it. <em>Stick it.</em>
            </h2>
          </div>
          <div className="loop-head-side">
            <p>
              Memory coach Jim Kwik’s core move is simple: turn dry facts into vivid pictures, say
              them aloud, then recall them before you forget. This whole lab runs on that playbook.
            </p>
            <button
              type="button"
              className="btn btn--ink btn--sm"
              onClick={() => onStartCards(filter)}
            >
              {testLabel}
              <Icon name="arrowRight" size={16} className="icon-nudge" />
            </button>
          </div>
        </header>

        <div className="loop-grid">
          {LOOP_STEPS.map((step, index) => (
            <article key={step.step} className={`loop-card loop-card--${step.tone}`}>
              <span className="loop-watermark mono" aria-hidden="true">
                {step.step}
              </span>
              <div className="loop-card-top">
                <span className="loop-step mono">PASS {step.step}</span>
                <span className="loop-time mono">{step.time}</span>
              </div>
              <div className="loop-icon" aria-hidden="true">
                <Icon name={step.icon} size={27} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <p className="loop-cue">
                <span aria-hidden="true">→</span> {step.cue}
              </p>
              {index < LOOP_STEPS.length - 1 ? (
                <span className="loop-join" aria-hidden="true">
                  <Icon name="arrowRight" size={21} />
                </span>
              ) : null}
            </article>
          ))}
        </div>

        <div className="loop-tip">
          <span className="loop-tip-stamp mono">KWIK RULE OF THUMB</span>
          <p>
            <strong>Don’t reread — retrieve.</strong> If your brain has to work for three seconds
            before the answer surfaces, that effort is the learning. Struggling a little is the
            point, not a sign it isn’t working.
          </p>
        </div>
      </section>

      {/* ───────────── The hook library ───────────── */}
      <section className="guides-section" aria-labelledby="guides-title">
        <header className="guides-head">
          <div>
            <p className="eyebrow">The hook library</p>
            <h2 id="guides-title" className="guides-title">
              Pick a hook. <em>Unlock every letter.</em>
            </h2>
            <p className="guides-sub">
              21 cards, grouped by sheet. Open one to see exactly what each letter stands for, the
              picture to imagine, and the exam trap to dodge.
            </p>
          </div>
          <button type="button" className="btn btn--paper btn--sm guides-expand-all" onClick={toggleAll}>
            <Icon name={allOpen ? 'close' : 'layers'} size={16} />
            {allOpen ? 'Fold them all' : `Unfold all ${guides.length}`}
          </button>
        </header>

        <div className="guide-filters" role="group" aria-label="Filter memory hooks by sheet">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`guide-filter${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span className="guide-filter-count mono">{item.count}</span>
              </button>
            );
          })}
        </div>

        <div className="guide-grid">
          {guides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              number={GUIDE_NUMBER.get(guide.id) ?? 0}
              open={openIds.has(guide.id)}
              onToggle={() => toggleGuide(guide.id)}
            />
          ))}
        </div>

        <p className="guides-foot hand">
          One hook at a time. Say it out loud before you open the drawer — that tiny struggle is
          what makes it stick.
        </p>
      </section>
    </div>
  );
}
