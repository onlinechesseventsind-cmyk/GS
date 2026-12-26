import type { MemoryGuide } from '@/types/study';

export const MEMORY_GUIDES: MemoryGuide[] = [
  /* ───────────────────────── TIME & ERAS ───────────────────────── */
  {
    id: 'bc-ad',
    chapter: 'time',
    code: 'BC ↔ AD',
    phrase: 'Backward Count · Ahead Direction',
    title: 'Which way does time count?',
    kind: 'Rule',
    summary: 'Count down before Christ; count up after Christ.',
    picture:
      'Walk left into a cool BC forest (counting down: 5 → 4 → 3 → 2 → 1 → 0), cross the 0 gate, then walk right into AD sunshine (counting up: 1 → 2 → 3 → 4 → 5).',
    items: [
      {
        token: 'BC',
        unlock: 'Before Christ',
        detail:
          'Years before the birth of Jesus Christ. Counted backward: 5 BC → 4 BC → 3 BC → 2 BC → 1 BC → 0.',
      },
      {
        token: 'AD',
        unlock: 'Anno Domini',
        detail:
          'Latin for "in the year of the Lord". Years from the birth of Christ, counted forward: 1 AD → 2 AD → 3 AD → 4 AD → 5 AD.',
      },
      {
        token: '1',
        unlock: 'History starts counting at 1 AD',
        detail:
          'The source runs its example to 2000 AD. On its time line, 1 BC is followed by 1 AD, with a 0 divider between them.',
      },
    ],
    extra: [
      'Timeline = the line displaying events of past time.',
      'BC is the English phrase; AD comes from Latin. Both acronyms describe the same pivot: the birth of Jesus Christ.',
    ],
  },
  {
    id: 'time-units',
    chapter: 'time',
    code: 'D · Q · H · C · M · C',
    phrase: 'Dear Queen, Historians Count Many Centuries',
    title: 'Time units in one breath',
    kind: 'Acronym',
    summary:
      'Decade 10 · Quarter 25 · Half 50 · Century 100 · Millennium 1,000 · Circa ≈.',
    picture:
      'A queen balances a 25-year quarter-staff, a 50-flower bouquet and a 100-candle cake beside a 1,000-page calendar, squinting "circa" at a blurred date.',
    items: [
      { token: 'D', unlock: 'Decade', detail: '10 years.' },
      {
        token: 'Q',
        unlock: 'Quarter of a century',
        detail: 'One-fourth of a century = 25 years.',
      },
      {
        token: 'H',
        unlock: 'Half of a century',
        detail:
          'First 50 years (1st–50th year). The second half is the last 50 years (51st–100th year).',
      },
      { token: 'C', unlock: 'Century', detail: '100 years.' },
      { token: 'M', unlock: 'Millennium', detail: '1,000 years.' },
      {
        token: 'C',
        unlock: 'Circa (Ca. / C.)',
        detail:
          'Used with an approximate date when the exact date is unknown. Example: Vedic Culture is c. 1500 BC–600 BC.',
      },
    ],
  },
  {
    id: 'century-rule',
    chapter: 'time',
    code: 'AD ↔ BC',
    phrase: 'AD ends on its number; BC begins on its number',
    title: 'Century maths without the off-by-one trap',
    kind: 'Rule',
    summary:
      'AD n-th century = (n−1)01 → n00. BC n-th century = n00 BC → (n−1)01 BC.',
    picture:
      'AD is a race that ends on the finish flag carrying its own number (20th AD ends at 2000). BC starts at the gate carrying its own number (6th BC starts at 600).',
    items: [
      {
        token: 'AD',
        unlock: 'n-th century = (n−1)01 → n00',
        detail:
          '20th century AD = 1901–2000. 16th century AD = 1501–1600. A new century starts on the "01" year.',
      },
      {
        token: 'BC',
        unlock: 'n-th century = n00 → (n−1)01 BC',
        detail:
          '6th century BC = 600–501 BC. 4th century BC = 400–301 BC. The century counts backward from its opening year.',
      },
      {
        token: '1,000',
        unlock: 'Millennium = 1,000 years',
        detail:
          '2nd millennium BC = 2000–1001 BC. 1st millennium BC = 1000–1 BC. 1st millennium AD = 1–1000 AD. 2nd millennium AD = 1001–2000 AD.',
      },
    ],
    extra: [
      '20th century AD slices: first decade 1901–1910; first quarter 1901–1925; first half 1901–1950; second half 1951–2000; last quarter 1976–2000.',
    ],
  },
  {
    id: 'ksbjvs',
    chapter: 'time',
    code: 'K S B J V S',
    phrase: "Kali's Son Brings Joy Via Sword",
    title: 'Six eras before & around Christ',
    kind: 'Acronym',
    summary: 'Kali → Saptarshi → Buddhist → Jain → Vikrama → Saka.',
    picture:
      "Kali's son rides in with a sword, bringing joy to a Buddhist monk, a Jain monk, a Malwa king and Kanishka.",
    items: [
      {
        token: 'K',
        unlock: 'Kali — 3102/3101 BC',
        detail: 'Began 20 years after the end of the Mahabharata War.',
      },
      {
        token: 'S',
        unlock: 'Saptarshi / Laukika — 3077/3076 BC',
        detail: 'Started after the expiry of 25 Kali years.',
      },
      {
        token: 'B',
        unlock: 'Buddhist — 544 BC',
        detail: 'To commemorate the parinirvana of Buddha.',
      },
      {
        token: 'J',
        unlock: 'Jain — 527 BC',
        detail: 'To commemorate the parinirvana of Mahavir.',
      },
      {
        token: 'V',
        unlock: 'Vikrama / Krita / Malawa — 58/57 BC',
        detail:
          'Commenced by Vikramaditya, local king of Ujjayini (Malwa), to commemorate victory over the Sakas.',
      },
      {
        token: 'S',
        unlock: 'Saka — 78 AD',
        detail:
          'Commenced by Kushan ruler Kanishka on his accession. Called Salivahana Sakabda in South India. Saka + Gregorian became India’s National Calendar on 22 March 1957 (1st Chaitra 1879 Saka).',
      },
    ],
    extra: ['The initials follow the era ladder, not the alphabet: 3102 BC → 78 AD.'],
  },
  {
    id: 'kgbhh',
    chapter: 'time',
    code: 'K G B H H',
    phrase: "Kings Give Bengal Harsha's Hijri",
    title: 'Five early AD eras',
    kind: 'Acronym',
    summary: 'Kalchuri → Gupta → Bangla → Harsha → Hijri (248–622 AD).',
    picture:
      'Kings give Bengal to Harsha, who stamps a Hijri passport as he enters Medina.',
    items: [
      {
        token: 'K',
        unlock: 'Kalchuri — 248 AD',
        detail:
          'Founded by Abhir king Ishwar Sen; later used by the Traikutaka ruler and the Kalchuris of Chedi.',
      },
      {
        token: 'G',
        unlock: 'Gupta — 319–20 AD',
        detail:
          'Founded by Chandragupta-I on his accession. After the Guptas fell, the Maitrakas of Valabhi used it with the new name Valabhi Samvata. Its start was fixed by J. F. Fleet in 1887 AD.',
      },
      {
        token: 'B',
        unlock: 'Bangla / Bengali — 593 AD',
        detail: 'Marks the ascent of Shashanka, ruler of Bengal.',
      },
      {
        token: 'H',
        unlock: 'Harsha — 606 AD',
        detail:
          'Founded by Harshavardhana of Kannauj to pronounce his ascendance to the throne.',
      },
      {
        token: 'H',
        unlock: 'Hijri — 622 AD',
        detail:
          'Founded by Umar, the second Caliph of the Khilafat empire, to commemorate the hijrat from Mecca to Madina by Hazrat Muhammad.',
      },
    ],
  },
  {
    id: 'knclsir',
    chapter: 'time',
    code: 'K N C L S I R',
    phrase: 'Kind Nepalis Come, Like Sikhs In Raj',
    title: 'Seven later AD eras',
    kind: 'Acronym',
    summary: 'Kollam → Nevari → Chalukya-Vikrama → Lakshmana → Sikh → Ilahi → Raj Saka.',
    picture:
      'Kind Nepalis come to Kerala, cheer a Chalukya king, meet a Bengali Sen, then walk with Guru Nanak, Akbar and Shivaji in the Raj.',
    items: [
      {
        token: 'K',
        unlock: 'Kollam — 825 AD',
        detail: 'An era in use in Malabar (Kerala).',
      },
      {
        token: 'N',
        unlock: 'Nevari / Nepali — 879 AD',
        detail: 'Founded by Jaydeo Mall.',
      },
      {
        token: 'C',
        unlock: 'Chalukya-Vikrama — 1076 AD',
        detail:
          'Founded by Vikramaditya-VI, the Chalukya ruler of Kalyani, on his accession to the throne.',
      },
      {
        token: 'L',
        unlock: 'Lakshmana — 1119 AD',
        detail: 'Founded by the Sen ruler of Bengal, Lakshmana Sen.',
      },
      {
        token: 'S',
        unlock: 'Sikh / Nanakshahi — 1469 AD',
        detail: 'To commemorate the birth of Guru Nanak.',
      },
      {
        token: 'I',
        unlock: 'Ilahi — 1556 AD',
        detail:
          'Founded by Mughal ruler Akbar in 1584 AD. Aurangzeb abolished the use of the Ilahi era in 1658 AD.',
      },
      {
        token: 'R',
        unlock: 'Raj Saka — 1674 AD',
        detail:
          'Founded by Maratha Chhatrapati Shivaji to pronounce his ascendance to the throne.',
      },
    ],
  },
  {
    id: 'jcg',
    chapter: 'time',
    code: 'J → C → G',
    phrase: 'Julius → Christian monk → Gregory',
    title: 'One calendar, three renovations',
    kind: 'Ladder',
    summary: 'Julian (46 BC) → Christian (527 AD) → Gregorian (1582 AD).',
    picture:
      'Julius Caesar lays the foundation in 46 BC, a monk renovates it in 527 AD, and Pope Gregory XIII gives it the final coat in 1582 AD.',
    items: [
      {
        token: 'J',
        unlock: 'Julian Calendar — 46 BC',
        detail: 'Introduced by Roman ruler Julius Caesar.',
      },
      {
        token: 'C',
        unlock: 'Christian Calendar — 527 AD',
        detail: 'Introduced by monk Dionysius Exiguus.',
      },
      {
        token: 'G',
        unlock: 'Gregorian Calendar — 1582 AD',
        detail: 'Introduced by Roman Pope Gregory-XIII.',
      },
    ],
    extra: [
      'Gregorian is the modified form of Christian; Christian is the modified form of Julian. That is why the three are loosely synonyms.',
      'Era = Samvata (Sanskrit) = San (Arabic).',
    ],
  },
  {
    id: 'vsh',
    chapter: 'time',
    code: 'V · S · H',
    phrase: 'Vikrama Soars, Saka Sinks, Hijri Twists',
    title: 'Six era conversions in one grip',
    kind: 'Rule',
    summary: 'Vikrama ±57 · Saka ±78 · Hijri ×33/32 with 622.',
    picture:
      'Vikrama is uphill (+57). Saka is downhill (−78). Hijri goes through a 33/32 hourglass and a 622 gate.',
    items: [
      {
        token: 'V+',
        unlock: 'AD → Vikrama: add 57',
        detail: '2013 AD + 57 = 2070 Vikrama.',
      },
      {
        token: 'V−',
        unlock: 'Vikrama → AD: subtract 57',
        detail: '2070 Vikrama − 57 = 2013 AD.',
      },
      {
        token: 'S−',
        unlock: 'AD → Saka: subtract 78',
        detail: '2013 AD − 78 = 1935 Saka.',
      },
      {
        token: 'S+',
        unlock: 'Saka → AD: add 78',
        detail: '1935 Saka + 78 = 2013 AD.',
      },
      {
        token: 'H←',
        unlock: 'AD (C) → Hijri: (C − 622) × 33/32 = H',
        detail: '(2013 − 622) × 33/32 = 1434 H.',
      },
      {
        token: 'H→',
        unlock: 'Hijri → AD (C): (H × 32/33) + 622 = C',
        detail: '(1434 × 32/33) + 622 = 2013 C.',
      },
    ],
    extra: ['C = Christian era (AD); H = Hijri.'],
  },

  /* ───────────────────────── PERIODS ───────────────────────── */
  {
    id: 'pph',
    chapter: 'periods',
    code: 'P · P · H',
    phrase: 'Please Protect History',
    title: 'Tripartite division of history',
    kind: 'Acronym',
    summary:
      'Pre-Historic → Proto-Historic → Historic. Bipartite just folds Proto into Pre.',
    picture:
      'A prehistoric hunter (no writing), a proto-historian holding a sealed Indus seal (writing we cannot read), and a historian reading a Mahajanapada inscription.',
    items: [
      {
        token: 'P',
        unlock: 'Pre-Historic Period — 30,00,000–2500 BC',
        detail:
          'No written evidence. Example: Lithic (Stone) Period. Bipartite version extends it to 600 BC.',
      },
      {
        token: 'P',
        unlock: 'Proto-Historic Period — 2500–600 BC',
        detail:
          'Written evidence exists, but the script is undeciphered OR the documents are not confirmed by archaeology. Examples: Indus Civilization (script undeciphered) and Vedic Culture (not enough archaeological evidence to confirm its written texts).',
      },
      {
        token: 'H',
        unlock: 'Historic Period — 600 BC–till date',
        detail:
          'Written evidence is available. Example: Mahajanapada Period to till date. Bipartite Historic also starts at 600 BC.',
      },
    ],
    extra: [
      'Bipartite (2 parts, the general division): Pre-Historic = 30,00,000–600 BC; Historic = 600 BC–till date.',
      'Memory fix: both divisions change at 600 BC. Bipartite simply hides Proto inside Pre-Historic.',
      'By tools, the Pre-Historic Period splits into Lithic (Stone) → Copper → Iron (guide: SCI).',
    ],
  },
  {
    id: 'ammp',
    chapter: 'periods',
    code: 'A M M P',
    phrase: 'A Mighty Monk Meets a Poet',
    title: 'Four study periods of Indian history',
    kind: 'Acronym',
    summary: 'Ancient → Medieval → Modern → Post-modern India.',
    picture:
      'A mighty monk (Harsha dies, 647 AD) meets a poet who watches Plassey (1757), then hears globalization blow its horn (1990/91).',
    items: [
      {
        token: 'A',
        unlock: 'Ancient India — beginning to 647 AD',
        detail: 'From the Lithic (Stone) Period to the death of Harsha.',
      },
      {
        token: 'M',
        unlock: 'Medieval India — 647–1757',
        detail: 'From the death of Harsha to the Battle of Plassey.',
      },
      {
        token: 'M',
        unlock: 'Modern India — 1757–1990',
        detail: 'From the Battle of Plassey to Globalization.',
      },
      {
        token: 'P',
        unlock: 'Post-modern India — 1991–till date',
        detail: 'From Globalization to today.',
      },
    ],
    extra: [
      'This 4-period scheme is "for convenience to study". Cellarius’s classic 3-period scheme is Ancient–Medieval–Modern.',
    ],
  },
  {
    id: 'cellarius',
    chapter: 'periods',
    code: 'C · A · M · M',
    phrase: 'Cellarius Chose Ancient, Medieval, Modern',
    title: 'Who made the three-period model standard?',
    kind: 'Acronym',
    summary: 'Christoph Cellarius, German historian (1638–1707 AD).',
    picture:
      'A German scholar named Cellarius draws three boxes on a blackboard — Ancient, Medieval, Modern — and the whole class copies them.',
    items: [
      {
        token: 'C',
        unlock: 'Christoph Cellarius',
        detail: 'German historian, 1638–1707 AD. The first historian to give the tripartite division of history.',
      },
      {
        token: 'A',
        unlock: 'Ancient History',
      },
      {
        token: 'M',
        unlock: 'Medieval History',
      },
      {
        token: 'M',
        unlock: 'Modern History',
      },
    ],
    extra: [
      'After Cellarius, this three-period division became the standard model for history-writing and reading.',
    ],
  },
  {
    id: 'pivm',
    chapter: 'periods',
    code: 'P I V M',
    phrase: 'Proud Indians Value Mahajanapadas',
    title: 'Ancient India · first four blocks',
    kind: 'Acronym',
    summary: 'Pre-Historic → Indus → Vedic → Mahajanapada.',
    picture: 'Four signposts on the road into ancient India.',
    items: [
      {
        token: 'P',
        unlock: 'Pre-Historic Period — 30,00,000–600 BC',
        detail: 'In the Ancient India table.',
      },
      {
        token: 'I',
        unlock: 'Indus Civilization — 2500–1750 BC',
      },
      {
        token: 'V',
        unlock: 'Vedic Culture — 1500–600 BC',
      },
      {
        token: 'M',
        unlock: 'Mahajanapada Period — 600–322 BC',
      },
    ],
    extra: ['Dates here are BC unless AD is written.'],
  },
  {
    id: 'mpgp',
    chapter: 'periods',
    code: 'M P G P',
    phrase: "Mauryas Protect Guptas' Pride",
    title: 'Ancient India · last four blocks',
    kind: 'Acronym',
    summary: 'Maurya → Post-Maurya → Gupta → Post-Gupta.',
    picture:
      'Mauryas guard the gate, Post-Mauryas bridge the gap, Guptas shine, and Post-Guptas carry Harsha to 647 AD.',
    items: [
      {
        token: 'M',
        unlock: 'Maurya Period — 322–185 BC',
      },
      {
        token: 'P',
        unlock: 'Post-Maurya / Pre-Gupta Period — 185 BC–319 AD',
      },
      {
        token: 'G',
        unlock: 'Gupta Period — 319–550 AD',
      },
      {
        token: 'P',
        unlock: 'Post-Gupta Period / Vardhana Dynasty — 550–647 AD',
      },
    ],
    extra: ['Ancient India ends at 647 AD — the death of Harsha.'],
  },
  {
    id: 'esm',
    chapter: 'periods',
    code: 'E · S · M',
    phrase: 'Every Sultan Mighty',
    title: 'Medieval India in three blocks',
    kind: 'Acronym',
    summary: 'Early Medieval → Sultanate → Mughal.',
    picture:
      'An early medieval monk hands a crown to a Sultan, who hands it to a Mughal emperor.',
    items: [
      { token: 'E', unlock: 'Early Medieval Period — 647–1206' },
      { token: 'S', unlock: 'Sultanate Period — 1206–1526' },
      { token: 'M', unlock: 'Mughal Period — 1526–1707' },
    ],
    extra: [
      'Quote the source table exactly: the Medieval Period heading is 647–1757, while its listed sub-periods end at 1707.',
    ],
  },
  {
    id: 'mif',
    chapter: 'periods',
    code: 'M · I · F',
    phrase: 'Merchants → Industrialists → Financiers',
    title: 'Three stages of British colonialism',
    kind: 'Acronym',
    summary: 'Mercantile → Industrial → Financial. Money first, factories next, finance last.',
    picture:
      'A merchant grabs trade, a factory owner shouts free trade, and a banker invests capital.',
    items: [
      {
        token: 'M',
        unlock: 'Mercantile Phase — 1757–1813',
        detail: 'Monopoly of trade + direct appropriation of revenue.',
      },
      {
        token: 'I',
        unlock: 'Industrial Phase — 1813–1858',
        detail: 'Period of Laissez Faire, i.e. free trade.',
      },
      {
        token: 'F',
        unlock: 'Financial Phase — 1860–1947',
        detail: 'Finance Imperialism: period of British capital investment in India.',
      },
    ],
    extra: ['Modern India heading: 1757–1990. The colonialism stage table runs 1757–1947.'],
  },
  {
    id: 'rsse',
    chapter: 'periods',
    code: 'R · S · S · E',
    phrase: 'Raj Steps Slowly, Eventually Equal',
    title: 'British policy towards Native States',
    kind: 'Acronym',
    summary: 'Ring Fence → Subordinate Isolation → Subordinate Union → Equal Federation.',
    picture:
      'The Raj fences a state, isolates it, ties it into a union, then offers it equal federation — four slow steps.',
    items: [
      { token: 'R', unlock: 'Ring Fence Policy — 1757–1813' },
      { token: 'S', unlock: 'Subordinate Isolation Policy — 1813–1858' },
      { token: 'S', unlock: 'Subordinate Union Policy — 1858–1935' },
      { token: 'E', unlock: 'Equal Federation Policy — 1935–1947' },
    ],
  },
  {
    id: 'meg',
    chapter: 'periods',
    code: 'M · E · G',
    phrase: 'Moderates → Extremists → Gandhians',
    title: 'Three phases of the National Movement',
    kind: 'Acronym',
    summary: 'First Congress phase 1885–1905 → second 1905–1917 → third 1917–1947.',
    picture: 'A moderate petitions, an extremist argues, Gandhi marches.',
    items: [
      {
        token: 'M',
        unlock: 'Moderate Phase — 1885–1905',
        detail: 'First Phase of Congress.',
      },
      {
        token: 'E',
        unlock: 'Extremist Phase — 1905–1917',
        detail: 'Second Phase of Congress.',
      },
      {
        token: 'G',
        unlock: 'Gandhian Era — 1917–1947',
        detail: 'Third Phase of Congress.',
      },
    ],
    extra: ['Memory line: "My Energetic Grandfather".'],
  },
  {
    id: 'sci',
    chapter: 'periods',
    code: 'S · C · I',
    phrase: 'Stone → Copper → Iron',
    title: 'Pre-Historic Period by tools',
    kind: 'Ladder',
    summary: 'Lithic (Stone) Period → Copper Period → Iron Period.',
    picture: 'Stone tools, then copper blades, then an iron plough.',
    items: [
      {
        token: 'S',
        unlock: 'Lithic (Stone) Period',
        detail: 'The basis of this three-fold split is tools.',
      },
      { token: 'C', unlock: 'Copper Period' },
      { token: 'I', unlock: 'Iron Period' },
    ],
  },

  /* ───────────────────────── SOURCES ───────────────────────── */
  {
    id: 'la',
    chapter: 'sources',
    code: 'L · A',
    phrase: "Letters can lie; Layers don't",
    title: 'Literary vs Archaeological sources',
    kind: 'Rule',
    summary: 'Archaeological sources outrank literary sources as evidence.',
    picture:
      'A rewritten manuscript whispers one story; a coin buried in layers tells another. The archaeologist brushes the coin clean — the layer wins.',
    items: [
      {
        token: 'L',
        unlock: 'Literary Sources — written texts',
        detail:
          'Two categories: Indigenous and Foreign. Indigenous splits into Religious (Brahmanic/Hindu, Buddhist, Jain) and Secular (Historical, Semi-Historical, Biographical, etc.).',
      },
      {
        token: 'A',
        unlock: 'Archaeological Sources — material remains',
        detail:
          'More reliable because it is almost impossible to change them; as historical evidence they take precedence over literary sources; they are more important for the study of Ancient India.',
      },
    ],
    extra: [
      'Definition: sources that give information about events of past time are Historical Sources.',
      'Both families start from the same root: Historical Sources.',
    ],
  },
  {
    id: 'bbj-hsb',
    chapter: 'sources',
    code: 'BBJ · HSB',
    phrase: 'Big Brothers Judge · Historical Stories, Biographies',
    title: 'Religious vs Secular indigenous texts',
    kind: 'Acronym',
    summary: 'Religious = Brahmanic (Hindu), Buddhist, Jain. Secular = Historical, Semi-Historical, Biographical.',
    picture:
      'Three religious brothers judge a pile of books: history, semi-history and biography.',
    items: [
      {
        token: 'B',
        unlock: 'Brahmanic (Hindu) Texts',
        detail: 'A Religious text. Contains Shruti and Smriti texts.',
      },
      { token: 'B', unlock: 'Buddhist Texts', detail: 'A Religious text.' },
      { token: 'J', unlock: 'Jain Texts', detail: 'A Religious text.' },
      {
        token: 'H',
        unlock: 'Historical Texts',
        detail: 'A Secular text.',
      },
      {
        token: 'S',
        unlock: 'Semi-Historical Texts',
        detail: 'A Secular text.',
      },
      {
        token: 'B',
        unlock: 'Biographical Texts',
        detail: 'A Secular text. The source leaves the list open with "etc.".',
      },
    ],
    extra: ['Religious texts = BBJ. Secular texts = HSB (+ etc.).'],
  },
  {
    id: 'vbau',
    chapter: 'sources',
    code: 'V · B · A · U',
    phrase: 'Very Bright Ancient Upanishads',
    title: 'Four Shruti texts',
    kind: 'Acronym',
    summary: 'Vedas (Samhitas) → Brahmanas → Aranyakas → Upanishads.',
    picture:
      'Four lamps on the Shruti shelf: the Vedas, Brahmanas, Aranyakas and Upanishads.',
    items: [
      {
        token: 'V',
        unlock: 'Vedas / Samhitas',
        detail: 'The source names this first Shruti text "Samhitas or Vedas".',
      },
      { token: 'B', unlock: 'Brahmanas' },
      { token: 'A', unlock: 'Aranyakas' },
      { token: 'U', unlock: 'Upanishads' },
    ],
    extra: [
      'Brahmanic (Hindu) texts = Shruti + Smriti. These pages list the four Shruti texts above; they name Smriti but do not expand it.',
    ],
  },
];

export const GUIDE_BY_CHAPTER = {
  time: MEMORY_GUIDES.filter((guide) => guide.chapter === 'time'),
  periods: MEMORY_GUIDES.filter((guide) => guide.chapter === 'periods'),
  sources: MEMORY_GUIDES.filter((guide) => guide.chapter === 'sources'),
};
