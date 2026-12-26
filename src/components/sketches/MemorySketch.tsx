const ink = 'var(--ink)';

export function MemorySketch() {
  return (
    <svg
      className="sketch sketch--memory"
      viewBox="0 0 560 304"
      role="img"
      aria-labelledby="memory-sketch-title memory-sketch-desc"
    >
      <title id="memory-sketch-title">A pinboard of memory hooks</title>
      <desc id="memory-sketch-desc">
        Three pinned index cards holding the codes KGBHH, VSH and PPH, joined by red thread and
        lit by a small lightbulb.
      </desc>

      {/* washes */}
      <path d="M22 66c43-42 125-55 191-33 22 34 23 146 2 191-61 18-149 16-192-7-17-45-18-111-1-151Z" fill="var(--teal)" opacity="0.09" />
      <path d="M350 118c57-25 137-24 176 5 19 47 18 112-2 152-54 19-129 18-174-2-18-46-19-115 0-155Z" fill="var(--mustard)" opacity="0.16" />

      {/* pinboard */}
      <g transform="rotate(-1 280 150)">
        <rect x="50" y="33" width="441" height="222" rx="12" fill={ink} opacity="0.11" transform="translate(7 8)" />
        <rect x="46" y="28" width="441" height="222" rx="12" fill="var(--paper-deep)" stroke={ink} strokeWidth="3.2" />
        <rect x="57" y="39" width="419" height="200" rx="7" fill="none" stroke="var(--line-strong)" strokeWidth="1.3" strokeDasharray="3 5" />
        {/* washi tape corners */}
        <path d="M32 38l38-12 8 23-39 11Z" fill="var(--mustard)" opacity="0.75" />
        <path d="M458 239l35-10 6 21-36 10Z" fill="var(--teal)" opacity="0.55" />
      </g>

      {/* card 1 */}
      <g transform="rotate(-4 152 112)">
        <rect x="86" y="70" width="137" height="90" rx="4" fill={ink} opacity="0.1" transform="translate(4 5)" />
        <rect x="82" y="66" width="137" height="90" rx="4" fill="var(--clay-soft)" stroke={ink} strokeWidth="2.8" />
        <path d="M96 146c34 3 69 2 109-1" stroke="var(--clay)" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
        <text x="150" y="97" textAnchor="middle" fill={ink} fontFamily="'Fraunces Variable', Georgia, serif" fontSize="23" fontWeight="700" letterSpacing="1.6">
          KGBHH
        </text>
        <text x="150" y="118" textAnchor="middle" fill="var(--clay-deep)" fontFamily="'Caveat', cursive" fontSize="18.5" fontWeight="600">
          Kings Give Bengal
        </text>
        <text x="150" y="137" textAnchor="middle" fill="var(--clay-deep)" fontFamily="'Caveat', cursive" fontSize="18.5" fontWeight="600">
          Harsha&apos;s Hijri
        </text>
        {/* paperclip */}
        <path d="M198 71c10-7 21-6 25 3 3 8-2 18-11 28l-7 8c-4 4-8 1-6-3l8-12" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* card 2 */}
      <g transform="rotate(3.2 384 100)">
        <rect x="318" y="62" width="139" height="88" rx="4" fill={ink} opacity="0.1" transform="translate(4 5)" />
        <rect x="314" y="58" width="139" height="88" rx="4" fill="var(--mustard-soft)" stroke={ink} strokeWidth="2.8" />
        <text x="383" y="94" textAnchor="middle" fill={ink} fontFamily="'Fraunces Variable', Georgia, serif" fontSize="26" fontWeight="700" letterSpacing="2">
          VSH
        </text>
        <text x="383" y="114" textAnchor="middle" fill="var(--mustard-deep)" fontFamily="'Caveat', cursive" fontSize="18.5" fontWeight="600">
          Vikrama Soars, Saka Sinks,
        </text>
        <text x="383" y="132" textAnchor="middle" fill="var(--mustard-deep)" fontFamily="'Caveat', cursive" fontSize="18.5" fontWeight="600">
          Hijri Twists
        </text>
      </g>

      {/* card 3 */}
      <g transform="rotate(-2 273 201)">
        <rect x="200" y="172" width="147" height="82" rx="4" fill={ink} opacity="0.1" transform="translate(4 5)" />
        <rect x="196" y="168" width="147" height="82" rx="4" fill="var(--teal-soft)" stroke={ink} strokeWidth="2.8" />
        <text x="269.5" y="200" textAnchor="middle" fill={ink} fontFamily="'Fraunces Variable', Georgia, serif" fontSize="25" fontWeight="700" letterSpacing="2.4">
          PPH
        </text>
        <text x="269.5" y="222" textAnchor="middle" fill="var(--teal-deep)" fontFamily="'Caveat', cursive" fontSize="20" fontWeight="600">
          Please Protect History
        </text>
        <path d="M245 236c16-3 33-3 50 0" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* red thread links */}
      <g fill="none" strokeLinecap="round">
        <path d="M150 61c56-15 129-22 228-4" stroke={ink} strokeWidth="3.2" opacity="0.2" transform="translate(1 2)" />
        <path d="M150 61c56-15 129-22 228-4" stroke="var(--clay)" strokeWidth="2.2" />
        <path d="M379 53c-6 31-26 70-106 111" stroke={ink} strokeWidth="3.2" opacity="0.2" transform="translate(1 2)" />
        <path d="M379 53c-6 31-26 70-106 111" stroke="var(--clay)" strokeWidth="2.2" />
      </g>

      {/* pins */}
      {[
        [150, 60],
        [378, 52],
        [272, 164],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy + 2} r="7" fill={ink} opacity="0.18" />
          <circle cx={cx} cy={cy} r="6.2" fill="var(--clay)" stroke={ink} strokeWidth="2" />
          <circle cx={cx - 2} cy={cy - 2} r="1.6" fill="var(--paper-white)" />
        </g>
      ))}

      {/* lightbulb */}
      <g stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M513 54c-3 8-8 11-10 17-3 9 3 17 12 18 10 1 18-6 17-15-1-8-7-11-10-20h-9Z" fill="var(--mustard)" />
        <path d="M517 91v8h8v-8M518 102h7" />
        <path d="M522 38c.2-6 .2-9 0-13M542 47l8-8M547 64h11M502 64h-9M503 46l-7-7" />
        <path d="M516 64c0-4 2-8 5-11 3 4 4 8 3 12" fill="#fff3c8" strokeWidth="1.6" />
      </g>
      <text x="508" y="128" fill="var(--mustard-deep)" fontFamily="'Caveat', cursive" fontSize="24" fontWeight="700" transform="rotate(4 508 128)">
        aha!
      </text>

      {/* footer note */}
      <g fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M61 281c44-9 91-6 134 3" opacity="0.8" />
        <path d="M183 278c6 2 11 4 16 8-5 3-10 5-16 6" />
      </g>
      <text x="58" y="273" fill="var(--ink-soft)" fontFamily="'Caveat', cursive" fontSize="24" fontWeight="600" transform="rotate(-2 58 273)">
        hook it to a picture you can&apos;t unsee
      </text>
    </svg>
  );
}
