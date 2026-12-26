import { Icon } from '@/components/icons/Icon';
import { Doodle } from '@/components/sketches/Doodle';
import { PeriodRuler } from '@/components/sketches/PeriodRuler';
import { LastLook } from '../components/LastLook';
import { NoteBlock } from '../components/NoteBlock';
import { SheetHero } from '../components/SheetHero';
import { StickyNote } from '../components/StickyNote';

interface PeriodNotesProps {
  onTest: () => void;
}

const STUDY_PERIODS = [
  {
    step: '01',
    name: 'Ancient India',
    date: 'the beginning–647 AD',
    clue: 'Lithic (Stone) Period → death of Harsha',
    tone: 'clay',
  },
  {
    step: '02',
    name: 'Medieval India',
    date: '647–1757',
    clue: 'death of Harsha → Battle of Plassey',
    tone: 'olive',
  },
  {
    step: '03',
    name: 'Modern India',
    date: '1757–1990',
    clue: 'Battle of Plassey → Globalization',
    tone: 'teal',
  },
  {
    step: '04',
    name: 'Post-modern India',
    date: '1991–till date',
    clue: 'Globalization → till date',
    tone: 'mustard',
  },
];

const ANCIENT_BLOCKS = [
  { step: '01', name: 'Pre-Historic Period', date: '30,00,000–600 BC', group: 'dawn', note: 'As listed in the Ancient India table.' },
  { step: '02', name: 'Indus Civilization', date: '2500–1750 BC', group: 'dawn', note: 'One of the two Proto-Historic examples on page 3.' },
  { step: '03', name: 'Vedic Culture', date: '1500–600 BC', group: 'dawn', note: 'The other Proto-Historic example on page 3.' },
  { step: '04', name: 'Mahajanapada Period', date: '600–322 BC', group: 'dawn', note: 'The first Historic Period example begins here.' },
  { step: '05', name: 'Maurya Period', date: '322–185 BC', group: 'classic', note: 'Begins where the Mahajanapada block ends.' },
  { step: '06', name: 'Post-Maurya / Pre-Gupta Period', date: '185 BC–319 AD', group: 'classic', note: 'Also called the Pre-Gupta Period.' },
  { step: '07', name: 'Gupta Period', date: '319–550 AD', group: 'classic', note: 'The Gupta era begins at 319–20 AD.' },
  { step: '08', name: 'Post-Gupta Period / Vardhana Dynasty', date: '550–647 AD', group: 'classic', note: 'Also called the Vardhana Dynasty; ends with Harsha’s death.' },
];

const MEDIEVAL_BLOCKS = [
  { letter: 'E', name: 'Early Medieval Period', date: '647–1206', tone: 'olive' },
  { letter: 'S', name: 'Sultanate Period', date: '1206–1526', tone: 'teal' },
  { letter: 'M', name: 'Mughal Period', date: '1526–1707', tone: 'mustard' },
];

const COLONIAL_STAGES = [
  {
    letter: 'M',
    name: 'Mercantile Phase',
    date: '1757–1813',
    detail: 'Monopoly of trade & direct appropriation of revenue.',
    tone: 'clay',
  },
  {
    letter: 'I',
    name: 'Industrial Phase',
    date: '1813–1858',
    detail: 'Period of Laissez Faire, i.e. free trade.',
    tone: 'mustard',
  },
  {
    letter: 'F',
    name: 'Financial Phase',
    date: '1860–1947',
    detail: 'Finance Imperialism — British capital investment in India.',
    tone: 'teal',
  },
];

const NATIVE_POLICIES = [
  { letter: 'R', name: 'Ring Fence Policy', date: '1757–1813', tone: 'clay' },
  { letter: 'S', name: 'Subordinate Isolation Policy', date: '1813–1858', tone: 'mustard' },
  { letter: 'S', name: 'Subordinate Union Policy', date: '1858–1935', tone: 'olive' },
  { letter: 'E', name: 'Equal Federation Policy', date: '1935–1947', tone: 'teal' },
];

const CONGRESS_PHASES = [
  { letter: 'M', name: 'Moderate Phase', tag: 'First Phase of Congress', date: '1885–1905', tone: 'clay' },
  { letter: 'E', name: 'Extremist Phase', tag: 'Second Phase of Congress', date: '1905–1917', tone: 'mustard' },
  { letter: 'G', name: 'Gandhian Era', tag: 'Third Phase of Congress', date: '1917–1947', tone: 'teal' },
];

export function PeriodNotes({ onTest }: PeriodNotesProps) {
  return (
    <div className="sheet">
      <SheetHero
        index="02"
        kicker="Sheet 02 · Periods & chronology"
        tone="olive"
        title={
          <>
            Three ways to <em>slice</em> the past.
          </>
        }
        dek={
          <>
            Bipartite vs tripartite, Cellarius’s three ages, India’s four study periods and every
            block from 30,00,000 BC to the 1990s — no paragraphs, just tracks.
          </>
        }
        facts={[
          { value: '2 vs 3', label: 'divisions' },
          { value: '4', label: 'study periods' },
          { value: '8', label: 'ancient blocks' },
        ]}
        sketch={<PeriodRuler />}
      />

      <div className="sheet-body">
        {/* ───────────── 01 · Bipartite vs tripartite ───────────── */}
        <NoteBlock
          index="01"
          kicker="Two divisions, one 600 BC switch"
          title="Bipartite vs Tripartite."
          intro={
            <>
              <strong>Pre-Historic</strong> = no written evidence. <strong>Historic</strong> =
              written evidence is available. Tripartite is more prevalent in practice.
            </>
          }
        >
          <div className="division-grid">
            <article className="division-card division-card--bi">
              <header className="division-head">
                <div>
                  <p className="mono">BIPARTITE · THE GENERAL DIVISION</p>
                  <h4>Two periods</h4>
                </div>
                <span className="division-count" aria-hidden="true">2</span>
              </header>

              <div className="division-part">
                <span className="division-badge division-badge--clay">PRE</span>
                <div>
                  <div className="division-part-top">
                    <h5>Pre-Historic Period</h5>
                    <span className="mono">30,00,000–600 BC</span>
                  </div>
                  <p>No written evidence. The period <em>before</em> the beginning of writing.</p>
                </div>
              </div>

              <div className="division-cut">
                <span className="mono">600 BC</span>
                <i aria-hidden="true" />
                <em>writing begins</em>
              </div>

              <div className="division-part">
                <span className="division-badge division-badge--teal">HIS</span>
                <div>
                  <div className="division-part-top">
                    <h5>Historic Period</h5>
                    <span className="mono">600 BC–till date</span>
                  </div>
                  <p>Written evidence available. The period <em>after</em> writing begins.</p>
                </div>
              </div>

              <p className="division-foot">
                <Doodle name="arrow" size={20} />
                Bipartite “Pre-Historic” runs to 600 BC — it folds Proto-Historic inside.
              </p>
            </article>

            <article className="division-card division-card--tri">
              <header className="division-head">
                <div>
                  <p className="mono">TRIPARTITE · MORE PREVALENT</p>
                  <h4>Three periods</h4>
                </div>
                <span className="division-count" aria-hidden="true">3</span>
              </header>

              <div className="tri-row tri-row--pre">
                <div className="tri-head">
                  <span className="tri-dot" aria-hidden="true">P</span>
                  <h5>Pre-Historic Period</h5>
                  <span className="mono">30,00,000–2500 BC</span>
                </div>
                <p>
                  No written evidence available. <strong>e.g.</strong> Lithic (Stone) Period.
                </p>
              </div>

              <div className="tri-row tri-row--proto">
                <div className="tri-head">
                  <span className="tri-dot" aria-hidden="true">P</span>
                  <h5>Proto-Historic Period</h5>
                  <span className="mono">2500–600 BC</span>
                </div>
                <p>
                  Written evidence exists, but either its <strong>script is undeciphered</strong>{' '}
                  OR its documents are <strong>not confirmed by archaeological evidence</strong>.
                </p>
                <ul className="tri-examples">
                  <li>
                    <strong>Indus Civilization</strong> — script not yet deciphered.
                  </li>
                  <li>
                    <strong>Vedic Culture</strong> — not enough archaeological evidence to confirm
                    its written evidence.
                  </li>
                </ul>
              </div>

              <div className="tri-row tri-row--his">
                <div className="tri-head">
                  <span className="tri-dot" aria-hidden="true">H</span>
                  <h5>Historic Period</h5>
                  <span className="mono">600 BC–till date</span>
                </div>
                <p>
                  Written evidence is available. <strong>e.g.</strong> Mahajanapada Period to
                  till date.
                </p>
              </div>
            </article>
          </div>

          <div className="tool-ages">
            <div className="tool-ages-copy">
              <p className="mono">TOOLS ONLY · PRE-HISTORIC SUB-PERIODS</p>
              <h4>Stone → Copper → Iron</h4>
              <span>On the basis of tools, the Pre-Historic Period is divided into three sub-periods.</span>
            </div>
            <div className="tool-track" aria-label="Stone, Copper, Iron">
              <span>Lithic (Stone) Period</span>
              <Icon name="arrowRight" size={19} />
              <span>Copper Period</span>
              <Icon name="arrowRight" size={19} />
              <span>Iron Period</span>
            </div>
            <span className="pill pill--mustard">S · C · I</span>
          </div>

          <StickyNote label="Sticky hook" code="P-P-H: Please Protect History" tone="teal">
            <p>
              <strong>Bipartite’s “Pre” is greedy:</strong> it runs to 600 BC and hides Proto
              inside. Both divisions switch at <strong>600 BC</strong>. Only tripartite gives
              Proto-Historic its own 2500–600 BC shelf.
            </p>
          </StickyNote>
        </NoteBlock>

        {/* ───────────── 02 · Cellarius + 4 study periods ───────────── */}
        <NoteBlock
          index="02"
          kicker="Chronology"
          title="Who sliced history into three?"
          intro={
            <>
              Cellarius made the three-period model standard. Later, Indian History was arranged
              into four study periods for convenience.
            </>
          }
        >
          <article className="cellarius-card">
            <div className="cellarius-stamp" aria-hidden="true">
              <span>C</span>
              <small className="mono">1638–1707 AD</small>
            </div>
            <div className="cellarius-copy">
              <p className="mono cellarius-kicker">CHRISTOPH CELLARIUS · GERMAN HISTORIAN</p>
              <h4>The first historian to give history its tripartite division.</h4>
              <p>
                He divided history into <strong>Ancient</strong>, <strong>Medieval</strong> and{' '}
                <strong>Modern</strong> History. After him, this tripartite division became the
                standard model for history-writing and reading.
              </p>
            </div>
            <div className="cellarius-tags" aria-label="Cellarius's three periods">
              <span className="pill pill--clay">Ancient</span>
              <span className="pill pill--olive">Medieval</span>
              <span className="pill pill--teal">Modern</span>
            </div>
          </article>

          <div className="study-periods-head">
            <div>
              <p className="mono">FOR CONVENIENCE TO STUDY · INDIAN HISTORY IN 4 PERIODS</p>
              <h4>Ancient → Medieval → Modern → Post-modern</h4>
            </div>
            <span className="hook-line">
              <span className="mono">A · M · M · P</span> A Mighty Monk Meets a Poet
            </span>
          </div>

          <div className="study-periods">
            {STUDY_PERIODS.map((period, index) => (
              <article key={period.name} className={`study-period study-period--${period.tone}`}>
                <div className="study-period-top">
                  <span className="study-step mono">{period.step}</span>
                  {index < STUDY_PERIODS.length - 1 ? (
                    <Icon name="arrowRight" size={18} className="study-arrow" />
                  ) : null}
                </div>
                <h4>{period.name}</h4>
                <p className="study-date mono">{period.date}</p>
                <p className="study-clue">{period.clue}</p>
              </article>
            ))}
          </div>

          <StickyNote label="Sticky hook" code="C · A · M · M" tone="mustard">
            <p>
              <strong>C</strong>ellarius <strong>C</strong>hose <strong>A</strong>ncient,{' '}
              <strong>M</strong>edieval, <strong>M</strong>odern. For India’s study scheme add a
              fourth: <strong>A Mighty Monk Meets a Poet</strong> — Ancient, Medieval, Modern,
              Post-modern. The hinge years: <strong>647</strong> (Harsha dies),{' '}
              <strong>1757</strong> (Plassey), <strong>1990/91</strong> (Globalization).
            </p>
          </StickyNote>
        </NoteBlock>

        {/* ───────────── 03 · Ancient India ───────────── */}
        <NoteBlock
          index="03"
          kicker="Ancient India · the beginning to 647 AD"
          title="Eight blocks, one ancient arc."
          intro={
            <>
              From the Lithic (Stone) Period to the death of Harsha. Dates are BC unless AD is
              written. Two phrases hold all eight: <strong>PIVM</strong> + <strong>MPGP</strong>.
            </>
          }
        >
          <div className="strata-list">
            {ANCIENT_BLOCKS.map((block) => (
              <article key={block.step} className={`strata-row strata-row--${block.group}`}>
                <span className="strata-step mono">{block.step}</span>
                <div className="strata-main">
                  <h4>{block.name}</h4>
                  <p>{block.note}</p>
                </div>
                <span className="strata-date mono">{block.date}</span>
              </article>
            ))}
          </div>

          <StickyNote label="Sticky hook" code="PIVM · MPGP" tone="clay">
            <p>
              <strong>P</strong>roud <strong>I</strong>ndians <strong>V</strong>alue{' '}
              <strong>M</strong>ahajanapadas: Pre-Historic → Indus → Vedic → Mahajanapada.
              <br />
              <strong>M</strong>auryas <strong>P</strong>rotect <strong>G</strong>uptas’{' '}
              <strong>P</strong>ride: Maurya → Post-Maurya / Pre-Gupta → Gupta → Post-Gupta /
              Vardhana.
            </p>
          </StickyNote>
        </NoteBlock>

        {/* ───────────── 04 · Medieval India ───────────── */}
        <NoteBlock
          index="04"
          kicker="Medieval India · 647–1757"
          title="Three medieval blocks."
          intro={
            <>
              <strong>Every Sultan Mighty</strong> — Early Medieval → Sultanate → Mughal. The
              dates hand over like relay batons.
            </>
          }
        >
          <div className="medieval-track">
            {MEDIEVAL_BLOCKS.map((block, index) => (
              <div key={block.letter} className="medieval-step">
                <article className={`medieval-card medieval-card--${block.tone}`}>
                  <div className="medieval-card-top">
                    <span className="big-letter" aria-hidden="true">{block.letter}</span>
                    <span className="medieval-date mono">{block.date}</span>
                  </div>
                  <h4>{block.name}</h4>
                </article>
                {index < MEDIEVAL_BLOCKS.length - 1 ? (
                  <Icon name="arrowRight" size={22} className="track-arrow" />
                ) : null}
              </div>
            ))}
          </div>

          <p className="source-whisper">
            <Icon name="eye" size={14} />
            <span>
              Source check: the Medieval Period heading is <strong>647–1757</strong>, while its
              listed sub-periods run up to <strong>1707</strong>. Keep both exactly as printed.
            </span>
          </p>
        </NoteBlock>

        {/* ───────────── 05 · Modern India ───────────── */}
        <NoteBlock
          index="05"
          kicker="Modern India · 1757–1990"
          title="Three ladders that run modern India."
          intro={
            <>
              British colonialism, policy towards Native States, and the National Movement — all
              as clean date-ladders. Note: the colonialism table ends in 1947 while the Modern
              Period heading runs to 1990.
            </>
          }
        >
          {/* A · colonialism */}
          <div className="ladder-block">
            <header className="ladder-head">
              <div>
                <p className="mono">A · STAGES OF BRITISH COLONIALISM</p>
                <h4>Money → factories → finance</h4>
              </div>
              <span className="hook-line">
                <span className="mono">M · I · F</span> Merchants → Industrialists → Financiers
              </span>
            </header>
            <div className="ladder-grid ladder-grid--3">
              {COLONIAL_STAGES.map((stage) => (
                <article key={stage.letter} className={`ladder-card ladder-card--${stage.tone}`}>
                  <div className="ladder-card-top">
                    <span className="big-letter" aria-hidden="true">{stage.letter}</span>
                    <span className="ladder-date mono">{stage.date}</span>
                  </div>
                  <h5>{stage.name}</h5>
                  <p>{stage.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* B · Native States */}
          <div className="ladder-block">
            <header className="ladder-head">
              <div>
                <p className="mono">B · BRITISH POLICY TOWARDS NATIVE STATES OF INDIA</p>
                <h4>Fence → isolate → unite → equalise</h4>
              </div>
              <span className="hook-line">
                <span className="mono">R · S · S · E</span> Raj Steps Slowly, Eventually Equal
              </span>
            </header>
            <div className="ladder-grid ladder-grid--4">
              {NATIVE_POLICIES.map((policy) => (
                <article key={policy.letter + policy.date} className={`ladder-card ladder-card--${policy.tone} ladder-card--tight`}>
                  <div className="ladder-card-top">
                    <span className="big-letter" aria-hidden="true">{policy.letter}</span>
                    <span className="ladder-date mono">{policy.date}</span>
                  </div>
                  <h5>{policy.name}</h5>
                </article>
              ))}
            </div>
          </div>

          {/* C · National Movement */}
          <div className="ladder-block">
            <header className="ladder-head">
              <div>
                <p className="mono">C · NATIONAL MOVEMENT · CONGRESS PHASES</p>
                <h4>Petition → protest → satyagraha</h4>
              </div>
              <span className="hook-line">
                <span className="mono">M · E · G</span> Moderates → Extremists → Gandhians
              </span>
            </header>
            <div className="ladder-grid ladder-grid--3">
              {CONGRESS_PHASES.map((phase) => (
                <article key={phase.letter} className={`ladder-card ladder-card--${phase.tone}`}>
                  <div className="ladder-card-top">
                    <span className="big-letter" aria-hidden="true">{phase.letter}</span>
                    <span className="ladder-date mono">{phase.date}</span>
                  </div>
                  <p className="ladder-tag mono">{phase.tag}</p>
                  <h5>{phase.name}</h5>
                </article>
              ))}
            </div>
          </div>

          <StickyNote label="Sticky hook" code="MIF · RSSE · MEG" tone="olive">
            <p>
              <strong>MIF</strong> = Mint It Fresh: Merchants (1757–1813) → Industrialists
              (1813–1858) → Financiers (1860–1947). <strong>RSSE</strong> = Raj Steps Slowly,
              Eventually Equal: Ring Fence (1757–1813) → Subordinate Isolation (1813–1858) →
              Subordinate Union (1858–1935) → Equal Federation (1935–1947). <strong>MEG</strong> =
              My Energetic Grandfather: Moderates (1885–1905) → Extremists (1905–1917) →
              Gandhian Era (1917–1947).
            </p>
          </StickyNote>
        </NoteBlock>

        <LastLook
          onTest={onTest}
          chapterLabel="Periods & chronology"
          items={[
            <>
              <strong>Two vs three:</strong> Bipartite = Pre (30,00,000–600 BC) | Historic (600
              BC–today). Tripartite adds Proto (2500–600 BC); Pre in tripartite ends at 2500 BC.
              Tools split Pre-Historic into Stone → Copper → Iron.
            </>,
            <>
              <strong>Cellarius</strong> (1638–1707 AD) gave Ancient–Medieval–Modern. India’s
              study scheme: Ancient to 647 AD → Medieval 647–1757 → Modern 1757–1990 →
              Post-modern 1991–today.
            </>,
            <>
              <strong>Ancient 8:</strong> PIVM — Pre-Historic 30,00,000–600, Indus 2500–1750,
              Vedic 1500–600, Mahajanapada 600–322 BC; MPGP — Maurya 322–185 BC, Post-Maurya 185
              BC–319 AD, Gupta 319–550 AD, Post-Gupta/Vardhana 550–647 AD.
            </>,
            <>
              <strong>Medieval 3:</strong> Early 647–1206, Sultanate 1206–1526, Mughal 1526–1707.
              <strong> Modern ladders:</strong> MIF 1757–1813 / 1813–1858 / 1860–1947 · RSSE
              1757–1813 / 1813–1858 / 1858–1935 / 1935–1947 · MEG 1885–1905 / 1905–1917 /
              1917–1947.
            </>,
          ]}
        />
      </div>
    </div>
  );
}
