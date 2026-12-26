import { Icon } from '@/components/icons/Icon';
import { Doodle } from '@/components/sketches/Doodle';
import { SourceStillLife } from '@/components/sketches/SourceStillLife';
import { LastLook } from '../components/LastLook';
import { NoteBlock } from '../components/NoteBlock';
import { SheetHero } from '../components/SheetHero';
import { SourceTree } from '../components/SourceTree';
import { StickyNote } from '../components/StickyNote';

interface SourcesNotesProps {
  onTest: () => void;
}

const VERDICT_REASONS = [
  {
    title: 'Hard to change',
    body: 'Archaeological sources are believed more reliable because it is almost impossible to change them.',
  },
  {
    title: 'Higher power as evidence',
    body: 'As historical evidence, archaeological sources take precedence over literary sources.',
  },
  {
    title: 'Ancient India’s best witness',
    body: 'Archaeological sources are more important to the study of Ancient India.',
  },
];

export function SourcesNotes({ onTest }: SourcesNotesProps) {
  return (
    <div className="sheet">
      <SheetHero
        index="03"
        kicker="Sheet 03 · Historical sources"
        tone="teal"
        title={
          <>
            Where history <em>comes from.</em>
          </>
        }
        dek={
          <>
            Two source families, one reliability verdict, and the whole literary family tree — down
            to the four Shruti texts. No branch left unnamed.
          </>
        }
        facts={[
          { value: '2', label: 'source families' },
          { value: '3', label: 'reasons archaeology wins' },
          { value: '4', label: 'Shruti texts' },
        ]}
        sketch={<SourceStillLife />}
      />

      <div className="sheet-body">
        {/* ───────────── 01 · Two families + verdict ───────────── */}
        <NoteBlock
          index="01"
          kicker="The definition & the verdict"
          title="Two families. One clear winner."
          intro={
            <>
              <strong>Historical Sources</strong> give information about the events of past time.
              They come in two families: <strong>Literary</strong> (written) and{' '}
              <strong>Archaeological</strong> (material remains).
            </>
          }
        >
          <div className="source-duel">
            <article className="source-family source-family--literary">
              <header>
                <span className="source-family-num mono">FAMILY 01</span>
                <Doodle name="palm" size={46} className="source-family-doodle" />
              </header>
              <h4>Literary Sources</h4>
              <p className="source-family-tag">Written words</p>
              <p>
                Two categories: <strong>Indigenous Sources</strong> and{' '}
                <strong>Foreign Sources</strong>. Indigenous splits again into Religious and
                Secular texts.
              </p>
              <span className="source-family-foot mono">READ THEM CRITICALLY</span>
            </article>

            <div className="source-vs" aria-hidden="true">
              <span>vs</span>
            </div>

            <article className="source-family source-family--arch">
              <header>
                <span className="source-family-num mono">FAMILY 02</span>
                <Doodle name="pot" size={46} className="source-family-doodle" />
              </header>
              <h4>Archaeological Sources</h4>
              <p className="source-family-tag">Material remains</p>
              <p>
                Believed <strong>more reliable</strong> than literary sources — almost impossible
                to change them. They take precedence as historical evidence.
              </p>
              <span className="source-family-foot mono">TRUST THEM FIRST</span>
            </article>
          </div>

          <div className="verdict-card">
            <header className="verdict-head">
              <div>
                <p className="mono">RELIABILITY VERDICT</p>
                <h4>
                  Archaeology <span aria-hidden="true">›</span> Literature
                </h4>
              </div>
              <span className="verdict-stamp" aria-hidden="true">
                TAKES PRECEDENCE
              </span>
            </header>
            <div className="verdict-grid">
              {VERDICT_REASONS.map((reason, index) => (
                <div key={reason.title} className="verdict-reason">
                  <span className="verdict-num mono">0{index + 1}</span>
                  <h5>{reason.title}</h5>
                  <p>{reason.body}</p>
                </div>
              ))}
            </div>
          </div>

          <StickyNote label="Sticky hook" code="L · A — Letters can lie; layers don’t." tone="clay">
            <p>
              A written text can be rewritten; material evidence is almost impossible to change.
              So as evidence, <strong>archaeology takes precedence</strong> — and it is{' '}
              <strong>more important for Ancient India</strong>.
            </p>
          </StickyNote>
        </NoteBlock>

        {/* ───────────── 02 · Source family tree ───────────── */}
        <NoteBlock
          index="02"
          kicker="The source family tree"
          title="One tree. Every branch."
          intro={
            <>
              Start at <strong>Historical Sources</strong>. Go down <strong>Literary</strong> →
              Indigenous → Religious → Brahmanic → Shruti, or stop at any leaf. Each label below
              is exactly where it sits in the classification.
            </>
          }
        >
          <SourceTree />

          <div className="sticky-pair">
            <StickyNote label="Sticky hook" code="BBJ · HSB" tone="mustard">
              <p>
                <strong>B</strong>ig <strong>B</strong>rothers <strong>J</strong>udge:{' '}
                <strong>B</strong>rahmanic (Hindu), <strong>B</strong>uddhist, <strong>J</strong>ain
                = Religious texts.
                <br />
                <strong>H</strong>istorical, <strong>S</strong>emi-Historical,{' '}
                <strong>B</strong>iographical (+ etc.) = Secular texts.
              </p>
            </StickyNote>

            <StickyNote label="Sticky hook" code="V · B · A · U" tone="teal">
              <p>
                <strong>V</strong>ery <strong>B</strong>right <strong>A</strong>ncient{' '}
                <strong>U</strong>panishads: <strong>V</strong>edas (Samhitas) →{' '}
                <strong>B</strong>rahmanas → <strong>A</strong>ranyakas → <strong>U</strong>panishads.
                All four sit inside <strong>Shruti</strong>, under Brahmanic (Hindu) texts.
              </p>
            </StickyNote>
          </div>

          <p className="source-whisper">
            <Icon name="eye" size={14} />
            <span>
              Brahmanic (Hindu) texts include <strong>Shruti &amp; Smriti</strong>. The pages name
              Smriti as a category and list the four Shruti texts — nothing more is printed, so
              nothing extra has been invented here.
            </span>
          </p>
        </NoteBlock>

        <LastLook
          onTest={onTest}
          chapterLabel="Historical sources"
          items={[
            <>
              <strong>Historical Sources</strong> = sources giving information about past events.
              Two top families: Literary (written) and Archaeological (material remains).
            </>,
            <>
              <strong>Archaeology wins:</strong> almost impossible to change → more reliable →
              takes precedence over literary sources → more important for Ancient India.
            </>,
            <>
              <strong>Literary</strong> → Indigenous + Foreign. <strong>Indigenous</strong> →
              Religious (Brahmanic/Hindu, Buddhist, Jain) + Secular (Historical, Semi-Historical,
              Biographical, etc.).
            </>,
            <>
              <strong>Brahmanic (Hindu)</strong> = Shruti + Smriti. <strong>Shruti</strong> =
              Samhitas or Vedas, Brahmanas, Aranyakas, Upanishads (V · B · A · U).
            </>,
          ]}
        />
      </div>
    </div>
  );
}
