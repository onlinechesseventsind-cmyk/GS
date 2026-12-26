export type EraGroupId = 'dawn' | 'earlyAd' | 'laterAd';

export interface Era {
  id: string;
  name: string;
  alt?: string;
  date: string;
  group: EraGroupId;
  letter: string;
  remarks: string[];
}

export interface EraGroup {
  id: EraGroupId;
  label: string;
  range: string;
  letters: string;
  phrase: string;
  color: 'clay' | 'olive' | 'teal';
}

export const ERA_GROUPS: EraGroup[] = [
  {
    id: 'dawn',
    label: 'Before & around Christ',
    range: '3102 BC → 78 AD',
    letters: 'K S B J V S',
    phrase: "Kali's Son Brings Joy Via Sword",
    color: 'clay',
  },
  {
    id: 'earlyAd',
    label: 'Early AD',
    range: '248 → 622 AD',
    letters: 'K G B H H',
    phrase: "Kings Give Bengal Harsha's Hijri",
    color: 'olive',
  },
  {
    id: 'laterAd',
    label: 'Later AD',
    range: '825 → 1674 AD',
    letters: 'K N C L S I R',
    phrase: 'Kind Nepalis Come, Like Sikhs In Raj',
    color: 'teal',
  },
];

export const ERAS: Era[] = [
  {
    id: 'kali',
    name: 'Kali',
    date: '3102/3101 BC',
    group: 'dawn',
    letter: 'K',
    remarks: ['Began 20 years after the Mahabharata War ended.'],
  },
  {
    id: 'saptarshi',
    name: 'Saptarshi / Laukika',
    date: '3077/3076 BC',
    group: 'dawn',
    letter: 'S',
    remarks: ['Started after the expiry of 25 Kali years.'],
  },
  {
    id: 'buddhist',
    name: 'Buddhist',
    date: '544 BC',
    group: 'dawn',
    letter: 'B',
    remarks: ['To commemorate the parinirvana of Buddha.'],
  },
  {
    id: 'jain',
    name: 'Jain',
    date: '527 BC',
    group: 'dawn',
    letter: 'J',
    remarks: ['To commemorate the parinirvana of Mahavir.'],
  },
  {
    id: 'vikrama',
    name: 'Vikrama / Krita / Malawa',
    date: '58/57 BC',
    group: 'dawn',
    letter: 'V',
    remarks: [
      'Commenced by Vikramaditya, the local king of Ujjayini (Malwa), to commemorate the victory over the Sakas.',
    ],
  },
  {
    id: 'saka',
    name: 'Saka',
    date: '78 AD',
    group: 'dawn',
    letter: 'S',
    remarks: [
      'Commenced by Kushan ruler Kanishka on the occasion of his ascendance to the throne.',
      'Known as Salivahana Sakabda in South India.',
      'National Calendar: Saka + Gregorian (i.e. Julian / Christian) adopted by the Government of India on 22 March 1957 (1st Chaitra 1879 Saka).',
    ],
  },
  {
    id: 'kalchuri',
    name: 'Kalchuri',
    date: '248 AD',
    group: 'earlyAd',
    letter: 'K',
    remarks: [
      'Founded by Abhir king Ishwar Sen; later used by the Traikutaka ruler and the Kalchuris of Chedi.',
    ],
  },
  {
    id: 'gupta',
    name: 'Gupta',
    date: '319–20 AD',
    group: 'earlyAd',
    letter: 'G',
    remarks: [
      'Founded by Gupta ruler Chandragupta-I on the occasion of his ascendance to the throne.',
      'After the fall of the Guptas, the Maitrakas of Valabhi used this era as Valabhi Samvata.',
      'Its beginning was fixed by J. F. Fleet in 1887 AD.',
    ],
  },
  {
    id: 'bangla',
    name: 'Bangla / Bengali',
    date: '593 AD',
    group: 'earlyAd',
    letter: 'B',
    remarks: ['To mark the ascent of Shashanka, ruler of Bengal.'],
  },
  {
    id: 'harsha',
    name: 'Harsha',
    date: '606 AD',
    group: 'earlyAd',
    letter: 'H',
    remarks: [
      'Founded by Harshavardhana of Kannauj to pronounce his ascendance to the throne.',
    ],
  },
  {
    id: 'hijri',
    name: 'Hijri',
    date: '622 AD',
    group: 'earlyAd',
    letter: 'H',
    remarks: [
      'Founded by Umar, the second Caliph of the Khilafat empire, to commemorate the hijrat from Mecca to Madina by Hazrat Muhammad.',
    ],
  },
  {
    id: 'kollam',
    name: 'Kollam',
    date: '825 AD',
    group: 'laterAd',
    letter: 'K',
    remarks: ['An era that is in use in Malabar (Kerala).'],
  },
  {
    id: 'nevari',
    name: 'Nevari / Nepali',
    date: '879 AD',
    group: 'laterAd',
    letter: 'N',
    remarks: ['Founded by Jaydeo Mall.'],
  },
  {
    id: 'chalukya',
    name: 'Chalukya-Vikrama',
    date: '1076 AD',
    group: 'laterAd',
    letter: 'C',
    remarks: [
      'Founded by Vikramaditya-VI, the Chalukya ruler of Kalyani, on the occasion of his ascendance to the throne.',
    ],
  },
  {
    id: 'lakshmana',
    name: 'Lakshmana',
    date: '1119 AD',
    group: 'laterAd',
    letter: 'L',
    remarks: ['Founded by the Sen ruler of Bengal, Lakshmana Sen.'],
  },
  {
    id: 'sikh',
    name: 'Sikh / Nanakshahi',
    date: '1469 AD',
    group: 'laterAd',
    letter: 'S',
    remarks: ['To commemorate the birth of Guru Nanak.'],
  },
  {
    id: 'ilahi',
    name: 'Ilahi',
    date: '1556 AD',
    group: 'laterAd',
    letter: 'I',
    remarks: [
      'Founded by Mughal ruler Akbar in 1584 AD.',
      'Aurangzeb abolished the use of the Ilahi era in 1658 AD.',
    ],
  },
  {
    id: 'rajSaka',
    name: 'Raj Saka',
    date: '1674 AD',
    group: 'laterAd',
    letter: 'R',
    remarks: [
      'Founded by Maratha Chhatrapati Shivaji to pronounce his ascendance to the throne.',
    ],
  },
];

export const ERAS_BY_GROUP = Object.fromEntries(
  ERA_GROUPS.map((group) => [group.id, ERAS.filter((era) => era.group === group.id)]),
) as Record<EraGroupId, Era[]>;
