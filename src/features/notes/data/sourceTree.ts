export type TreeTone = 'clay' | 'mustard' | 'teal' | 'olive' | 'neutral';

export interface SourceNode {
  id: string;
  label: string;
  note?: string;
  tone?: TreeTone;
  /** Render leaf children as inline chips instead of another indented level. */
  layout?: 'stack' | 'row';
  children?: SourceNode[];
}

export const HISTORICAL_SOURCES_ROOT = {
  label: 'Historical Sources',
  note: 'Sources that give information about the events of past time.',
};

export const LITERARY_TREE: SourceNode[] = [
  {
    id: 'indigenous',
    label: 'Indigenous Sources',
    tone: 'clay',
    children: [
      {
        id: 'religious',
        label: 'Religious Texts',
        tone: 'mustard',
        children: [
          {
            id: 'brahmanic',
            label: 'Brahmanic (Hindu) Texts',
            tone: 'clay',
            children: [
              {
                id: 'shruti',
                label: 'Shruti Texts',
                tone: 'teal',
                layout: 'row',
                children: [
                  { id: 'samhitas', label: 'Samhitas or Vedas' },
                  { id: 'brahmanas', label: 'Brahmanas' },
                  { id: 'aranyakas', label: 'Aranyakas' },
                  { id: 'upanishads', label: 'Upanishads' },
                ],
              },
              {
                id: 'smriti',
                label: 'Smriti Texts',
                tone: 'neutral',
                note: 'Named as a category; not expanded on these pages.',
              },
            ],
          },
          { id: 'buddhist', label: 'Buddhist Texts', tone: 'mustard' },
          { id: 'jain', label: 'Jain Texts', tone: 'mustard' },
        ],
      },
      {
        id: 'secular',
        label: 'Secular Texts',
        tone: 'teal',
        layout: 'row',
        children: [
          { id: 'historical', label: 'Historical Texts' },
          { id: 'semi-historical', label: 'Semi-Historical Texts' },
          { id: 'biographical', label: 'Biographical Texts' },
          { id: 'etc', label: 'etc.' },
        ],
      },
    ],
  },
  {
    id: 'foreign',
    label: 'Foreign Sources',
    tone: 'olive',
    note: 'The second category of Literary Sources.',
  },
];

export const ARCHAEOLOGICAL_POINTS = [
  'More reliable — it is almost impossible to change archaeological remains.',
  'As historical evidence, archaeological sources take precedence over literary sources.',
  'More important for the study of Ancient India.',
];
