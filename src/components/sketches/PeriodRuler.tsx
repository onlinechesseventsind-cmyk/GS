const ink = 'var(--ink)';

const steps = [
  {
    x: 60,
    y: 252,
    fill: 'var(--clay-soft)',
    title: 'ANCIENT',
    date: 'start → 647 AD',
    titleSize: 17,
  },
  {
    x: 178,
    y: 202,
    fill: 'var(--olive-soft)',
    title: 'MEDIEVAL',
    date: '647–1757',
    titleSize: 18,
  },
  {
    x: 296,
    y: 152,
    fill: 'var(--teal-soft)',
    title: 'MODERN',
    date: '1757–1990',
    titleSize: 18,
  },
  {
    x: 414,
    y: 102,
    fill: 'var(--mustard-soft)',
    title: 'POST-MODERN',
    date: '1991 → today',
    titleSize: 14,
  },
];

export function PeriodRuler() {
  return (
    <svg
      className="sketch sketch--periods"
      viewBox="0 0 560 360"
      role="img"
      aria-labelledby="period-ruler-title period-ruler-desc"
    >
      <title id="period-ruler-title">Four study periods drawn as a staircase</title>
      <desc id="period-ruler-desc">
        A staircase climbing from Ancient India through Medieval and Modern to Post-modern India.
      </desc>

      {/* washes */}
      <path d="M17 247c62-27 140-23 185 4l5 42-193 1c-2-16-2-31 3-47Z" fill="var(--clay)" opacity="0.08" />
      <path d="M271 141c59-25 141-17 175 9l4 96-183 1c-3-36-2-70 4-106Z" fill="var(--teal)" opacity="0.08" />

      <text
        x="31"
        y="42"
        fill={ink}
        fontFamily="'Caveat', cursive"
        fontSize="28"
        fontWeight="700"
        letterSpacing="1.1"
      >
        ONE CLIMB, FOUR PERIODS
      </text>
      <path d="M32 50c61 4 121 4 185-2" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />

      {/* sun */}
      <g stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="500" cy="61" r="19" fill="var(--mustard)" />
        <path d="M500 30v-9M523 38l6-6M533 61h9M523 84l6 6M477 38l-6-6M467 61h-9M477 84l-6 6" />
      </g>

      {/* colour faces of steps */}
      {steps.map((step) => (
        <rect
          key={step.title}
          x={step.x}
          y={step.y}
          width="118"
          height="50"
          fill={step.fill}
          opacity="0.9"
        />
      ))}

      {/* stair outline — drawn twice for a pencil-over-ink feel */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M42 302c0-15 0-34 1-51 38-1 77-2 117-1 1-15 1-33 0-50 39-1 78-1 118 0 1-16 1-34 0-50 39-1 78-1 118 0 1-16 1-34 0-51 39-1 78-2 118-1"
          stroke={ink}
          strokeWidth="3.2"
        />
        <path
          d="M47 305c1-19 0-37 1-52 38-2 76-2 115-1 1-17 1-33 0-50 39-2 78-2 118-1 1-17 1-33 0-50 40-2 80-1 119-1 1-16 1-33 0-49 39-2 76-2 113-2"
          stroke={ink}
          strokeWidth="1.2"
          opacity="0.35"
        />
      </g>

      {/* prompt markers on each tread */}
      <g stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 252c38-2 80-2 119-1M178 202c39-2 79-2 117 0M296 152c40-2 79-2 118 0M414 102c39-2 79-2 116 0" />
        {/* tick marks at boundaries */}
        <path d="M178 252v10M296 202v10M414 152v10" strokeWidth="2" />
      </g>

      {/* labels inside steps */}
      {steps.map((step) => (
        <g key={step.title}>
          <text
            x={step.x + 59}
            y={step.y + 21}
            textAnchor="middle"
            fill={ink}
            fontFamily="'Fraunces Variable', Georgia, serif"
            fontSize={step.titleSize}
            fontWeight="700"
            letterSpacing="0.5"
          >
            {step.title}
          </text>
          <text
            x={step.x + 59}
            y={step.y + 42}
            textAnchor="middle"
            fill="var(--ink-soft)"
            fontFamily="'Caveat', cursive"
            fontSize="21"
            fontWeight="600"
          >
            {step.date}
          </text>
        </g>
      ))}

      {/* small period doodles above the steps */}
      <g stroke={ink} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {/* ancient: a little potsherd + coin */}
        <path d="M87 236c-1-12 2-21 10-28 8 6 12 16 11 27-7 3-14 4-21 1Z" fill="var(--mustard)" />
        <path d="M91 221c4 1 9 1 13 0M87 228c5 1 11 1 16 0" strokeWidth="1.6" />
        <circle cx="131" cy="230" r="8" fill="var(--paper-white)" />
        <path d="M131 225v10M127 230h8" strokeWidth="1.6" />
        {/* medieval: a tiny crown */}
        <path d="M214 183c9-1 18-1 27 0l3-17-10 7-6-12-6 12-10-7 2 17Z" fill="var(--mustard)" />
        <path d="M214 188c9-1 18-1 27 0" />
        {/* modern: a paper boat / ship */}
        <path d="M332 136c11-1 23-1 35 0l-9 13c-6 1-12 1-18 0l-8-13Z" fill="var(--paper-white)" />
        <path d="M349 136c0-9 0-17 0-25l13 20" fill="var(--mustard)" />
        <path d="M327 154c12 3 26 3 40 0" strokeWidth="1.6" />
      </g>

      {/* ground + anchor labels */}
      <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round">
        <path d="M24 326c54-5 113 5 170-2 39 4 84-4 125 1 36-3 77 4 112-1 36 4 74-4 108 0" opacity="0.75" />
      </g>
      <text
        x="38"
        y="352"
        fill="var(--ink-muted)"
        fontFamily="'Caveat', cursive"
        fontSize="22"
        fontWeight="600"
      >
        30,00,000 BC · the beginning
      </text>
      <text
        x="522"
        y="352"
        textAnchor="end"
        fill="var(--ink-muted)"
        fontFamily="'Caveat', cursive"
        fontSize="22"
        fontWeight="600"
      >
        today →
      </text>
    </svg>
  );
}
