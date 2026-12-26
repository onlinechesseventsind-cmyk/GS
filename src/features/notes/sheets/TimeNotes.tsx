import type { ReactNode } from 'react';
import { Doodle } from '@/components/sketches/Doodle';
import { TimeRope } from '@/components/sketches/TimeRope';
import { Icon } from '@/components/icons/Icon';
import { LastLook } from '../components/LastLook';
import { NoteBlock } from '../components/NoteBlock';
import { SheetHero } from '../components/SheetHero';
import { StickyNote } from '../components/StickyNote';
import { ERA_GROUPS, ERAS_BY_GROUP } from '../data/eras';

interface TimeNotesProps {
  onTest: () => void;
}

interface Thinker {
  tag: string;
  name: string;
  dates: string;
  stamp: string;
  tone: 'clay' | 'teal' | 'mustard' | 'olive' | 'ink';
  body: ReactNode;
}

const THINKERS: Thinker[] = [
  {
    tag: 'Father of History',
    name: 'Herodotus',
    dates: '484–425 BC',
    stamp: 'H',
    tone: 'clay',
    body: (
      <>
        The first real historian of the world. His only book, <em>The Histories</em> (430 BC),
        describes the Greco-Persian / Greek–Iranian Wars.
      </>
    ),
  },
  {
    tag: 'Father of Modern History',
    name: 'Leopold von Ranke',
    dates: '1795–1886 AD',
    stamp: 'R',
    tone: 'teal',
    body: (
      <>
        A historian’s task is to describe the past <em>as it actually was</em> —{' '}
        <span lang="de">wie es eigentlich gewesen</span>.
      </>
    ),
  },
  {
    tag: 'The dialogue',
    name: 'E. H. Carr',
    dates: '1892–1982 AD',
    stamp: 'C',
    tone: 'ink',
    body: (
      <>
        British historian. History is a continuous interaction between the historian and his
        facts — an unending dialogue between the present and the past.
      </>
    ),
  },
  {
    tag: 'History repeats itself',
    name: 'Hegel',
    dates: '1770–1831 AD',
    stamp: 'H',
    tone: 'mustard',
    body: (
      <>
        German philosopher; proponent of the Thesis–Antithesis–Synthesis theory. Said:{' '}
        <em>“History repeats itself.”</em>
      </>
    ),
  },
  {
    tag: 'The tragedy–farce twist',
    name: 'Karl Marx',
    dates: '1818–83 AD',
    stamp: 'M',
    tone: 'olive',
    body: (
      <>
        German philosopher. Extended Hegel: <em>“History repeats itself, first as tragedy,
        second as farce.”</em>
      </>
    ),
  },
];

const TIME_UNITS = [
  { value: '10', unit: 'years', name: 'Decade', note: 'the easy base' },
  { value: '25', unit: 'years', name: 'Quarter', note: '¼ of a century' },
  { value: '50', unit: 'years', name: 'Half', note: 'first 50: 1st–50th' },
  { value: '50', unit: 'years', name: 'Second half', note: 'last 50: 51st–100th' },
  { value: '100', unit: 'years', name: 'Century', note: '10 decades' },
  { value: '1,000', unit: 'years', name: 'Millennium', note: '10 centuries' },
  { value: '≈', unit: '', name: 'Circa · Ca./C.', note: 'approx. date; e.g. Vedic Culture c. 1500–600 BC' },
];

const CENTURY_EXAMPLES = [
  {
    title: '20th century AD, sliced',
    tone: 'clay',
    rows: [
      ['First decade', '1901–1910 AD'],
      ['First quarter', '1901–1925 AD'],
      ['First half', '1901–1950 AD'],
      ['Second half', '1951–2000 AD'],
      ['Fourth / last quarter', '1976–2000 AD'],
      ['Whole 20th century', '1901–2000 AD'],
    ],
  },
  {
    title: 'Other century quickies',
    tone: 'teal',
    rows: [
      ['6th century BC', '600–501 BC'],
      ['4th century BC', '400–301 BC'],
      ['16th century AD', '1501–1600 AD'],
      ['20th century AD', '1901–2000 AD'],
    ],
  },
  {
    title: 'Millenniums',
    tone: 'olive',
    rows: [
      ['Second millennium BC', '2000–1001 BC'],
      ['First millennium BC', '1000–1 BC'],
      ['First millennium AD', '1–1000 AD'],
      ['Second millennium AD', '1001–2000 AD'],
    ],
  },
];

const ERA_CONTEXT = [
  {
    label: 'The three survivors',
    text: 'Except Vikrama, Saka and Hijri, eras either vanished or survive only in specific regions.',
  },
  {
    label: 'National Calendar',
    text: 'Saka Samvata is used in some government sectors officially; Gregorian is used everywhere practically.',
  },
  {
    label: 'Everyone has one',
    text: 'Every religion / region keeps its own calendar, especially for religious and regional festivals & fairs.',
  },
];

export function TimeNotes({ onTest }: TimeNotesProps) {
  return (
    <div className="sheet">
      <SheetHero
        index="01"
        kicker="Sheet 01 · Time & eras"
        tone="clay"
        title={
          <>
            First, get your <em>dates</em> straight.
          </>
        }
        dek={
          <>
            What history is, how BC/AD counts, century shortcuts, 18 eras, 3 calendars and 6
            conversions — packed into one visual sheet.
          </>
        }
        facts={[
          { value: '5', label: 'thinkers' },
          { value: '18', label: 'eras' },
          { value: '6', label: 'conversions' },
        ]}
        sketch={<TimeRope />}
      />

      <div className="sheet-body">
        {/* ───────────── 01 · What is history? ───────────── */}
        <NoteBlock
          index="01"
          kicker="The 10-second definition"
          title="What is History?"
          intro={
            <>
              The study of the past. The English word comes from the Greek{' '}
              <em>Historia</em> — research, inquiry or investigation.
            </>
          }
        >
          <div className="thinker-grid">
            {THINKERS.map((thinker) => (
              <article key={thinker.name} className={`thinker-card thinker-card--${thinker.tone}`}>
                <div className="thinker-top">
                  <span className="thinker-stamp" aria-hidden="true">
                    {thinker.stamp}
                  </span>
                  <div>
                    <p className="thinker-tag mono">{thinker.tag}</p>
                    <h4 className="thinker-name">{thinker.name}</h4>
                    <p className="thinker-dates mono">{thinker.dates}</p>
                  </div>
                </div>
                <p className="thinker-body">{thinker.body}</p>
              </article>
            ))}
          </div>

          <StickyNote label="Sticky hook" code="Two fathers. Two repeaters. One dialogue." tone="mustard">
            <p>
              <strong>Fathers:</strong> Herodotus looks after History; Ranke looks after Modern
              History. <strong>Repeaters:</strong> Hegel says it, Marx adds the tragedy → farce
              twist. <strong>Dialogue:</strong> Carr keeps the historian and his facts talking.
            </p>
          </StickyNote>
        </NoteBlock>

        {/* ───────────── 02 · BC / AD ───────────── */}
        <NoteBlock
          index="02"
          kicker="Dating without doubt"
          title="BC counts back. AD counts up."
          intro={
            <>
              BC is English, AD is Latin. One pivot: the birth of Jesus Christ. A{' '}
              <strong>Time Line</strong> is simply the line displaying the events of past time.
            </>
          }
        >
          <div className="dating-grid">
            <article className="dating-card dating-card--bc">
              <header className="dating-head">
                <span className="dating-letter">BC</span>
                <div>
                  <h4>Before Christ</h4>
                  <p>English · before the birth of Jesus Christ</p>
                </div>
                <Doodle name="palm" size={44} className="dating-doodle" />
              </header>
              <div className="count-track count-track--back" aria-label="BC countdown">
                <span>5 BC</span>
                <i>→</i>
                <span>4 BC</span>
                <i>→</i>
                <span>3 BC</span>
                <i>→</i>
                <span>2 BC</span>
                <i>→</i>
                <span>1 BC</span>
                <i>→</i>
                <b>0</b>
              </div>
              <p className="dating-copy">
                Count <strong>backward</strong>. One year before 2 BC is 3 BC; one year before
                4 BC is 5 BC. Like a countdown: 5, 4, 3, 2, 1.
              </p>
            </article>

            <article className="dating-card dating-card--ad">
              <header className="dating-head">
                <span className="dating-letter">AD</span>
                <div>
                  <h4>Anno Domini</h4>
                  <p>Latin · “in the year of the Lord”</p>
                </div>
                <Doodle name="chai" size={44} className="dating-doodle" />
              </header>
              <div className="count-track count-track--forward" aria-label="AD count up">
                <b>0</b>
                <i>→</i>
                <span>1 AD</span>
                <i>→</i>
                <span>2 AD</span>
                <i>→</i>
                <span>3 AD</span>
                <i>→</i>
                <span>4 AD</span>
                <i>→</i>
                <span>5 AD</span>
              </div>
              <p className="dating-copy">
                Count <strong>forward</strong>. History starts counting at <strong>1 AD</strong>;
                the source’s running example goes on to 2000 AD. On its time line, 1 BC is
                followed by 1 AD at the 0 divider.
              </p>
            </article>
          </div>

          <div className="anchor-strip">
            <span className="anchor-title mono">PAGE-1 DATED ANCHORS</span>
            <div className="anchor-items">
              <div className="anchor-item">
                <strong className="mono">30 AD</strong>
                <span>Jesus Christ crucified</span>
              </div>
              <div className="anchor-item">
                <strong className="mono">78 AD</strong>
                <span>Kushan ruler Kanishka ascends the throne</span>
              </div>
              <div className="anchor-item">
                <strong className="mono">570 AD</strong>
                <span>Hazrat Muhammad born</span>
              </div>
              <div className="anchor-item">
                <strong className="mono">632 AD</strong>
                <span>Hazrat Muhammad dies</span>
              </div>
            </div>
          </div>

          <StickyNote label="Sticky hook" code="BC = Backward Count · AD = Ahead Direction" tone="clay">
            <p>
              Walk <strong>left</strong> into BC: the numbers go down. Cross the 0 gate, walk{' '}
              <strong>right</strong> into AD: the numbers go up. Forward count: 1, 2, 3, 4, 5.
              Backward count: 5, 4, 3, 2, 1.
            </p>
          </StickyNote>
        </NoteBlock>

        {/* ───────────── 03 · Time units & centuries ───────────── */}
        <NoteBlock
          index="03"
          kicker="The time ruler"
          title="Centuries without the headache."
          intro={
            <>
              <strong>AD ends on its own number; BC begins on its own number.</strong> Every
              century is still 100 years — only the starting edge changes.
            </>
          }
        >
          <div className="unit-grid" aria-label="Time glossary">
            {TIME_UNITS.map((unit) => (
              <article key={unit.name} className="unit-card">
                <p className="unit-value">
                  {unit.value}
                  {unit.unit ? <span>{unit.unit}</span> : null}
                </p>
                <h4>{unit.name}</h4>
                <p>{unit.note}</p>
              </article>
            ))}
          </div>

          <div className="century-rules">
            <div className="rule-row">
              <div className="rule-side">
                <span className="mono">AD</span>
                <strong>20th</strong>
              </div>
              <div className="rule-bar rule-bar--ad">
                <span className="mono">1901</span>
                <em>starts one after 1900</em>
                <span className="mono">2000</span>
              </div>
            </div>
            <div className="rule-row">
              <div className="rule-side">
                <span className="mono">BC</span>
                <strong>6th</strong>
              </div>
              <div className="rule-bar rule-bar--bc">
                <span className="mono">600</span>
                <em>starts on 600; counts back</em>
                <span className="mono">501</span>
              </div>
            </div>
            <div className="rule-formulas">
              <p>
                <span className="pill pill--clay">AD</span>
                <code>n-th century = (n−1)01 → n00</code>
              </p>
              <p>
                <span className="pill pill--teal">BC</span>
                <code>n-th century = n00 BC → (n−1)01 BC</code>
              </p>
            </div>
          </div>

          <div className="example-grid">
            {CENTURY_EXAMPLES.map((group) => (
              <article key={group.title} className={`example-card example-card--${group.tone}`}>
                <h4>{group.title}</h4>
                <dl>
                  {group.rows.map(([label, value]) => (
                    <div key={label} className="example-row">
                      <dt>{label}</dt>
                      <dd className="mono">{value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <StickyNote label="Sticky hook" code="D · Q · H · C · M · C" tone="mustard">
            <p>
              <strong>D</strong>ear <strong>Q</strong>ueen, <strong>H</strong>istorians{' '}
              <strong>C</strong>ount <strong>M</strong>any <strong>C</strong>enturies:
              Decade · Quarter · Half · Century · Millennium · Circa. For century maths, AD ends
              on its number (20 → 2000); BC begins on its number (6 → 600 BC).
            </p>
          </StickyNote>
        </NoteBlock>

        {/* ───────────── 04 · The era ladder ───────────── */}
        <NoteBlock
          index="04"
          kicker="The era ladder"
          title="18 eras, one ladder."
          intro={
            <>
              An era = a starting year + a story. <strong>Era</strong> (English) ={' '}
              <strong>Samvata</strong> (Sanskrit) = <strong>San</strong> (Arabic). Climb it in
              three phrases.
            </>
          }
        >
          <div className="era-context">
            {ERA_CONTEXT.map((item) => (
              <div key={item.label} className="era-context-item">
                <span className="mono">{item.label}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="era-ladder">
            {ERA_GROUPS.map((group) => (
              <section key={group.id} className={`era-group era-group--${group.color}`}>
                <header className="era-group-head">
                  <div className="era-group-meta">
                    <span className="era-group-label mono">{group.label}</span>
                    <span className="era-group-range mono">{group.range}</span>
                  </div>
                  <p className="era-group-hook">
                    <span className="era-letters mono">{group.letters}</span>
                    <span className="era-phrase">{group.phrase}</span>
                  </p>
                </header>
                <div className="era-grid">
                  {ERAS_BY_GROUP[group.id].map((era) => (
                    <article key={era.id} className="era-card">
                      <span className="era-letter" aria-hidden="true">
                        {era.letter}
                      </span>
                      <div className="era-card-main">
                        <div className="era-card-top">
                          <h4>{era.name}</h4>
                          <span className="era-date mono">{era.date}</span>
                        </div>
                        <p className="era-remark">{era.remarks.join(' ')}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="source-whisper">
            <Icon name="eye" size={14} />
            <span>
              Decode every letter in the Memory Lab → “Kali’s Son Brings Joy Via Sword”, “Kings
              Give Bengal Harsha’s Hijri” and “Kind Nepalis Come, Like Sikhs In Raj”.
            </span>
          </p>
        </NoteBlock>

        {/* ───────────── 05 · Calendars ───────────── */}
        <NoteBlock
          index="05"
          kicker="One family, three calendars"
          title="Julian → Christian → Gregorian."
          intro={
            <>
              The Gregorian is a modified form of the Christian Calendar; the Christian is a
              modified form of the Julian. The three are loosely synonyms.
            </>
          }
        >
          <div className="calendar-ladder">
            <article className="calendar-card calendar-card--julian">
              <span className="calendar-letter" aria-hidden="true">J</span>
              <p className="calendar-date mono">46 BC</p>
              <h4>Julian Calendar</h4>
              <p>
                Introduced by <strong>Roman ruler Julius Caesar</strong>.
              </p>
              <span className="calendar-role mono">THE FOUNDATION</span>
            </article>

            <div className="calendar-arrow" aria-hidden="true">
              <Icon name="arrowRight" size={26} />
            </div>

            <article className="calendar-card calendar-card--christian">
              <span className="calendar-letter" aria-hidden="true">C</span>
              <p className="calendar-date mono">527 AD</p>
              <h4>Christian Calendar</h4>
              <p>
                Introduced by <strong>monk Dionysius Exiguus</strong>.
              </p>
              <span className="calendar-role mono">THE RENOVATION</span>
            </article>

            <div className="calendar-arrow" aria-hidden="true">
              <Icon name="arrowRight" size={26} />
            </div>

            <article className="calendar-card calendar-card--gregorian">
              <span className="calendar-letter" aria-hidden="true">G</span>
              <p className="calendar-date mono">1582 AD</p>
              <h4>Gregorian Calendar</h4>
              <p>
                Introduced by <strong>Roman Pope Gregory-XIII</strong>.
              </p>
              <span className="calendar-role mono">THE FINAL COAT</span>
            </article>
          </div>

          <StickyNote label="Sticky hook" code="J → C → G: Julius → Christian monk → Gregory" tone="teal">
            <p>
              <strong>46 BC</strong> Julius Caesar starts it · <strong>527 AD</strong> monk
              Dionysius Exiguus modifies it · <strong>1582 AD</strong> Pope Gregory-XIII
              finishes it. Gregorian = modified Christian; Christian = modified Julian.
            </p>
          </StickyNote>
        </NoteBlock>

        {/* ───────────── 06 · Era conversions ───────────── */}
        <NoteBlock
          index="06"
          kicker="Six conversions, no panic"
          title="The V-S-H conversion bench."
          intro={
            <>
              <strong>V</strong>ikrama soars (+57), <strong>S</strong>aka sinks (−78),{' '}
              <strong>H</strong>ijri twists (×33/32 or ×32/33, pass 622). Here C = Christian era
              (AD); H = Hijri.
            </>
          }
        >
          <div className="conversion-grid">
            <article className="conversion-card conversion-card--vikrama">
              <header>
                <span className="conversion-stamp">V</span>
                <div>
                  <h4>Vikrama</h4>
                  <p className="mono">SOARS · ±57</p>
                </div>
              </header>
              <div className="conversion-pair">
                <div className="conversion-row">
                  <span className="conversion-dir">AD → Vikrama</span>
                  <code>AD + 57 = Vikrama</code>
                  <p>2013 + 57 = <strong>2070 Vikrama</strong></p>
                </div>
                <div className="conversion-row">
                  <span className="conversion-dir">Vikrama → AD</span>
                  <code>Vikrama − 57 = AD</code>
                  <p>2070 − 57 = <strong>2013 AD</strong></p>
                </div>
              </div>
            </article>

            <article className="conversion-card conversion-card--saka">
              <header>
                <span className="conversion-stamp">S</span>
                <div>
                  <h4>Saka</h4>
                  <p className="mono">SINKS · ±78</p>
                </div>
              </header>
              <div className="conversion-pair">
                <div className="conversion-row">
                  <span className="conversion-dir">AD → Saka</span>
                  <code>AD − 78 = Saka</code>
                  <p>2013 − 78 = <strong>1935 Saka</strong></p>
                </div>
                <div className="conversion-row">
                  <span className="conversion-dir">Saka → AD</span>
                  <code>Saka + 78 = AD</code>
                  <p>1935 + 78 = <strong>2013 AD</strong></p>
                </div>
              </div>
            </article>

            <article className="conversion-card conversion-card--hijri">
              <header>
                <span className="conversion-stamp">H</span>
                <div>
                  <h4>Hijri</h4>
                  <p className="mono">TWISTS · 622 + 33/32</p>
                </div>
              </header>
              <div className="conversion-pair">
                <div className="conversion-row">
                  <span className="conversion-dir">AD (C) → Hijri</span>
                  <code>(C − 622) × 33/32 = H</code>
                  <p>(2013 − 622) × 33/32 = <strong>1434 H</strong></p>
                </div>
                <div className="conversion-row">
                  <span className="conversion-dir">Hijri → AD (C)</span>
                  <code>(H × 32/33) + 622 = C</code>
                  <p>(1434 × 32/33) + 622 = <strong>2013 C</strong></p>
                </div>
              </div>
            </article>
          </div>

          <StickyNote label="Sticky hook" code="Vikrama Soars · Saka Sinks · Hijri Twists" tone="olive">
            <p>
              Going from AD to an era and back? Reverse the sign. Vikrama: +57 / −57. Saka:
              −78 / +78. Hijri: <strong>(C − 622) × 33/32 = H</strong> and{' '}
              <strong>(H × 32/33) + 622 = C</strong>.
            </p>
          </StickyNote>
        </NoteBlock>

        <LastLook
          onTest={onTest}
          chapterLabel="Time & eras"
          items={[
            <>
              <strong>BC counts back, AD counts up.</strong> History starts counting at 1 AD;
              the source example runs to 2000 AD.
            </>,
            <>
              <strong>Centuries:</strong> AD = (n−1)01 → n00; BC = n00 → (n−1)01 BC. Millenniums
              are 1,000-year blocks.
            </>,
            <>
              <strong>18 eras:</strong> KSBJVS · KGBHH · KNCLSIR. Only Vikrama, Saka and Hijri
              escape the “vanished / region-specific” rule.
            </>,
            <>
              <strong>Calendars:</strong> Julian 46 BC (Julius Caesar) → Christian 527 AD
              (Dionysius Exiguus) → Gregorian 1582 AD (Gregory-XIII).
            </>,
            <>
              <strong>Convert:</strong> Vikrama ±57 · Saka ±78 · Hijri (C − 622) × 33/32 ↔
              (H × 32/33) + 622.
            </>,
          ]}
        />
      </div>
    </div>
  );
}
