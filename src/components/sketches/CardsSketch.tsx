const ink = 'var(--ink)';

export function CardsSketch() {
  return (
    <svg
      className="sketch sketch--cards"
      viewBox="0 0 560 300"
      role="img"
      aria-labelledby="cards-sketch-title cards-sketch-desc"
    >
      <title id="cards-sketch-title">A deck of active recall flashcards</title>
      <desc id="cards-sketch-desc">
        Fanned revision cards with a question about the Father of History, plus stamps saying
        Try Again and Got It.
      </desc>

      {/* washes */}
      <path d="M20 108c38-55 121-79 185-48 21 42 19 123-4 166-59 21-139 16-180-6-14-38-15-76-1-112Z" fill="var(--teal)" opacity="0.09" />
      <path d="M383 55c48-20 113-16 147 14 17 45 15 116-3 154-45 16-110 15-147-2-16-48-17-124 3-166Z" fill="var(--mustard)" opacity="0.15" />

      {/* header note */}
      <text x="34" y="39" fill={ink} fontFamily="'Caveat', cursive" fontSize="28" fontWeight="700" letterSpacing="0.8">
        don&apos;t reread — RETRIEVE
      </text>
      <path d="M35 48c54 4 109 3 166-2" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M207 34c5 5 9 10 12 16M220 34c-4 3-8 6-11 10" fill="none" stroke="var(--clay)" strokeWidth="2.3" strokeLinecap="round" />

      {/* back cards */}
      <g transform="rotate(8 320 130)">
        <rect x="200" y="50" width="238" height="148" rx="11" fill={ink} opacity="0.09" transform="translate(5 6)" />
        <rect x="200" y="50" width="238" height="148" rx="11" fill="var(--mustard-soft)" stroke={ink} strokeWidth="3" />
      </g>
      <g transform="rotate(3.5 314 134)">
        <rect x="184" y="58" width="238" height="148" rx="11" fill={ink} opacity="0.1" transform="translate(5 6)" />
        <rect x="184" y="58" width="238" height="148" rx="11" fill="var(--teal-soft)" stroke={ink} strokeWidth="3" />
      </g>

      {/* front card */}
      <g transform="rotate(-3 284 144)">
        <rect x="166" y="70" width="242" height="150" rx="11" fill={ink} opacity="0.12" transform="translate(6 7)" />
        <rect x="162" y="68" width="242" height="150" rx="11" fill="var(--paper-white)" stroke={ink} strokeWidth="3.2" />
        {/* top row */}
        <text x="181" y="91" fill="var(--ink-muted)" fontFamily="'JetBrains Mono Variable', Consolas, monospace" fontSize="10.5" fontWeight="600" letterSpacing="1.5">
          FLASH CARD · 01
        </text>
        <path d="M328 96c5-5 10-5 15 0M343 86c7-4 14-4 21 0M352 87c.3 2.7 1 3.4 3.7 3.8-2.7.4-3.4 1-3.7 3.7-.4-2.7-1-3.3-3.7-3.7 2.7-.4 3.4-1.1 3.7-3.8Z" fill="var(--mustard)" stroke={ink} strokeWidth="1.7" strokeLinecap="round" />
        <text x="181" y="127" fill={ink} fontFamily="'Fraunces Variable', Georgia, serif" fontSize="22" fontWeight="600">
          Who is called the
        </text>
        <text x="181" y="155" fill={ink} fontFamily="'Fraunces Variable', Georgia, serif" fontSize="24" fontWeight="700">
          Father of History?
        </text>
        {/* answer line */}
        <path d="M181 176c68 2 134 1 203-1" stroke="var(--line-strong)" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 6" />
        <rect x="181" y="188" width="89" height="20" rx="10" fill="var(--clay-soft)" />
        <text x="225.5" y="202" textAnchor="middle" fill="var(--clay-deep)" fontFamily="'JetBrains Mono Variable', Consolas, monospace" fontSize="9.5" fontWeight="700" letterSpacing="1.3">
          RECALL · 001
        </text>
        <path d="M334 198c7-3 13-3 20 0M354 198c-2-3-4-5-7-7M354 198c-3 2-5 4-7 7" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* paperclip */}
      <path d="M407 65c13-7 26-2 28 10 2 9-5 18-14 27l-7 7c-4 3-8 0-5-4l9-10" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />

      {/* Try again stamp */}
      <g transform="rotate(-9 86 214)">
        <circle cx="86" cy="214" r="35" fill="none" stroke="var(--clay)" strokeWidth="3" strokeDasharray="5 4" />
        <circle cx="86" cy="214" r="29" fill="none" stroke="var(--clay)" strokeWidth="1.5" />
        <text x="86" y="210" textAnchor="middle" fill="var(--clay)" fontFamily="'Caveat', cursive" fontSize="23" fontWeight="700">
          try
        </text>
        <text x="86" y="231" textAnchor="middle" fill="var(--clay)" fontFamily="'Caveat', cursive" fontSize="23" fontWeight="700">
          again
        </text>
      </g>

      {/* Got it stamp */}
      <g transform="rotate(9 480 118)">
        <circle cx="480" cy="118" r="42" fill="none" stroke="var(--teal)" strokeWidth="3.2" />
        <circle cx="480" cy="118" r="35" fill="none" stroke="var(--teal)" strokeWidth="1.5" />
        <text x="480" y="112" textAnchor="middle" fill="var(--teal)" fontFamily="'Caveat', cursive" fontSize="25" fontWeight="700">
          GOT IT!
        </text>
        <path d="M467 126c3 4 7 7 11 9 6-8 13-13 21-17" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* footer */}
      <text x="48" y="278" fill="var(--ink-soft)" fontFamily="'Caveat', cursive" fontSize="25" fontWeight="600" transform="rotate(-1 48 278)">
        flip → think → check → repeat
      </text>
      <g fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round">
        <circle cx="398" cy="272" r="5.3" fill="var(--clay)" />
        <circle cx="418" cy="272" r="5.3" fill="var(--mustard)" />
        <circle cx="438" cy="272" r="5.3" fill="var(--teal)" />
        <circle cx="458" cy="272" r="5.3" fill="var(--paper-white)" />
        <circle cx="478" cy="272" r="5.3" fill="var(--paper-white)" />
        <circle cx="498" cy="272" r="5.3" fill="var(--paper-white)" />
      </g>
    </svg>
  );
}
