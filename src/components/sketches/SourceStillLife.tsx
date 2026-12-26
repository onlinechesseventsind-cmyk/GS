const ink = 'var(--ink)';

export function SourceStillLife() {
  return (
    <svg
      className="sketch sketch--sources"
      viewBox="0 0 560 400"
      role="img"
      aria-labelledby="sources-sketch-title sources-sketch-desc"
    >
      <title id="sources-sketch-title">Clues from the past still life</title>
      <desc id="sources-sketch-desc">
        A palm-leaf manuscript, a terracotta pot, an old coin and a magnifying glass over a
        potsherd — written and material clues to the past.
      </desc>

      {/* desk washes */}
      <path d="M18 304c82-26 187-22 275-3 81-13 167-12 250 12l-2 56-524 2c-4-23-3-46 1-67Z" fill="var(--clay)" opacity="0.08" />
      <path d="M326 118c56-25 127-27 184-7 26 30 27 96 8 122-52 15-130 16-185 2-24-31-26-88-7-117Z" fill="var(--teal)" opacity="0.08" />
      <path d="M53 134c62-23 154-23 223-1 18 31 17 95-2 124-69 15-150 13-219-3-19-34-20-88-2-120Z" fill="var(--mustard)" opacity="0.12" />

      {/* title */}
      <text
        x="30"
        y="42"
        fill={ink}
        fontFamily="'Caveat', cursive"
        fontSize="29"
        fontWeight="700"
        letterSpacing="1.1"
      >
        CLUES FROM THE PAST
      </text>
      <path d="M31 51c53 4 107 3 163-2" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      <text
        x="347"
        y="41"
        fill="var(--ink-muted)"
        fontFamily="'Caveat', cursive"
        fontSize="22"
        fontWeight="600"
        transform="rotate(2 347 41)"
      >
        read it · dig it · check it
      </text>

      {/* label: palm leaf */}
      <text
        x="47"
        y="108"
        fill="var(--mustard-deep)"
        fontFamily="'Caveat', cursive"
        fontSize="23"
        fontWeight="700"
        transform="rotate(-2 47 108)"
      >
        palm-leaf manuscript
      </text>
      <path
        d="M174 113c9 9 17 20 23 34"
        fill="none"
        stroke="var(--mustard-deep)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M190 144l7 5 1-9" fill="none" stroke="var(--mustard-deep)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* palm-leaf manuscript */}
      <g transform="rotate(-5 200 219)">
        <ellipse cx="202" cy="249" rx="125" ry="12" fill={ink} opacity="0.09" />
        {/* back leaf */}
        <rect x="73" y="172" width="242" height="58" rx="12" fill="var(--sk-parchment-back)" stroke={ink} strokeWidth="3" transform="rotate(1.5 194 201)" />
        {/* middle leaf */}
        <rect x="77" y="162" width="242" height="58" rx="12" fill="var(--sk-parchment-mid)" stroke={ink} strokeWidth="3" transform="rotate(-0.7 198 191)" />
        {/* top leaf */}
        <rect x="81" y="151" width="243" height="58" rx="12" fill="var(--sk-parchment)" stroke={ink} strokeWidth="3.2" />
        <rect x="88" y="158" width="229" height="44" rx="8" fill="none" stroke="var(--sk-leaf-rim)" strokeWidth="1.4" strokeDasharray="2 4" />
        {/* holes + cord */}
        <circle cx="106" cy="180" r="4.6" fill="#5b4225" stroke={ink} strokeWidth="1.8" />
        <circle cx="302" cy="180" r="4.6" fill="#5b4225" stroke={ink} strokeWidth="1.8" />
        <circle cx="106" cy="209" r="4.3" fill="#6b4f2d" stroke={ink} strokeWidth="1.8" />
        <circle cx="302" cy="209" r="4.3" fill="#6b4f2d" stroke={ink} strokeWidth="1.8" />
        <path d="M106 180c-13 4-17 16-6 24 4 3 6 4 6 6M302 180c13 4 15 15 5 23-3 3-5 5-5 7" fill="none" stroke="var(--clay)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M302 210c1 15 0 26 0 35" fill="none" stroke="var(--clay)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M296 245c4 3 8 3 12 0l-2 10c-3 2-6 2-9 0l-1-10Z" fill="var(--mustard)" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
        {/* script squiggles */}
        <g fill="none" stroke="var(--sk-script)" strokeWidth="1.7" strokeLinecap="round">
          <path d="M130 164c6-3 9 4 15 0s9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0" />
          <path d="M130 173c6-3 9 4 15 0s9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0" />
          <path d="M130 182c6-3 9 4 15 0s9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0" />
          <path d="M130 191c6-3 9 4 15 0s9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0 9 4 15 0" />
          <path d="M137 198c42-2 84-2 127 0" strokeWidth="1.2" opacity="0.6" />
        </g>
      </g>

      {/* label: terracotta */}
      <text
        x="405"
        y="94"
        fill="var(--clay-deep)"
        fontFamily="'Caveat', cursive"
        fontSize="23"
        fontWeight="700"
        transform="rotate(2 405 94)"
      >
        terracotta
      </text>
      <path d="M440 99c2 10 1 21-2 31" fill="none" stroke="var(--clay-deep)" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M437 125l1 8 6-5" fill="none" stroke="var(--clay-deep)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />

      {/* terracotta pot */}
      <g>
        <ellipse cx="439" cy="240" rx="57" ry="11" fill={ink} opacity="0.1" />
        {/* handles */}
        <path d="M397 156c-17 0-22 20-7 31" fill="none" stroke={ink} strokeWidth="6.2" strokeLinecap="round" />
        <path d="M397 156c-17 0-22 20-7 31" fill="none" stroke="#cf7650" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M482 156c17 0 21 20 6 31" fill="none" stroke={ink} strokeWidth="6.2" strokeLinecap="round" />
        <path d="M482 156c17 0 21 20 6 31" fill="none" stroke="#cf7650" strokeWidth="2.6" strokeLinecap="round" />
        {/* belly */}
        <path
          d="M403 146c-13 14-18 44-8 66 8 18 27 29 47 29 21 0 39-10 48-28 10-22 6-53-8-67-22-9-57-9-79 0Z"
          fill="#d47b55"
          stroke={ink}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* shading */}
        <path d="M402 174c-7 19-3 40 9 52 9 10 19 14 30 14" fill="none" stroke="#9f4f33" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
        <path d="M476 165c12 15 13 38 3 56-7 12-17 17-27 19" fill="none" stroke="#f4b594" strokeWidth="5" opacity="0.5" strokeLinecap="round" />
        <path d="M400 189c8 4 12 9 14 17M397 205c8 3 12 8 14 16" fill="none" stroke="#9f4f33" strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
        {/* neck and rim */}
        <path d="M410 138h57v19c-16 6-41 6-57 0v-19Z" fill="#c96c47" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="438.5" cy="137" rx="36" ry="10" fill="#e7a27e" stroke={ink} strokeWidth="3" />
        <ellipse cx="438.5" cy="137" rx="25" ry="5.5" fill="#8f452d" opacity="0.75" />
        {/* painted band */}
        <path d="M401 181c25 10 55 10 83 0M399 199c28 11 63 11 92 0" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M405 191l7-8 7 8 7-8 7 8 7-8 7 8 7-8 7 8 7-8 7 8 7-8 7 8 6-7"
          fill="none"
          stroke="#f7dfae"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g fill="#f7dfae">
          <circle cx="418" cy="173" r="2.2" />
          <circle cx="436" cy="175" r="2.2" />
          <circle cx="454" cy="174" r="2.2" />
          <circle cx="470" cy="171" r="2.2" />
        </g>
      </g>

      {/* potsherd under the magnifier */}
      <g>
        <ellipse cx="125" cy="352" rx="56" ry="8" fill={ink} opacity="0.09" />
        <path
          d="M67 326c8-16 21-29 39-33 19 4 33 17 41 34-10 19-24 29-44 31-17-2-28-13-36-32Z"
          fill="#e2a079"
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M86 309c11 7 23 13 38 16M79 321c12 8 27 13 43 15M88 338c9 4 19 6 29 6" fill="none" stroke="#a45234" strokeWidth="1.8" opacity="0.7" strokeLinecap="round" />
        {/* lens */}
        <circle cx="118" cy="301" r="37" fill="var(--sk-lens)" opacity="0.62" />
        <circle cx="118" cy="301" r="37" fill="none" stroke={ink} strokeWidth="5.6" />
        <circle cx="118" cy="301" r="41" fill="none" stroke={ink} strokeWidth="1.2" opacity="0.4" />
        <path d="M93 286c6-9 15-14 25-15" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        <path d="M145 327c17 15 33 29 48 43" fill="none" stroke={ink} strokeWidth="13" strokeLinecap="round" />
        <path d="M145 327c17 15 33 29 48 43" fill="none" stroke="#c58e56" strokeWidth="7.4" strokeLinecap="round" />
        <path d="M152 331c12 10 25 22 37 33" fill="none" stroke="#f0c999" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* coin */}
      <g>
        <ellipse cx="457" cy="330" rx="42" ry="8" fill={ink} opacity="0.12" />
        <circle cx="457" cy="284" r="41" fill="#b58a34" opacity="0.45" />
        <circle cx="454" cy="281" r="40" fill="#eec15c" stroke={ink} strokeWidth="3.2" />
        <circle cx="454" cy="281" r="31" fill="none" stroke="#8d6825" strokeWidth="1.8" strokeDasharray="2.5 4.5" />
        <circle cx="454" cy="281" r="5.5" fill="none" stroke={ink} strokeWidth="2.2" />
        <g fill="none" stroke="#6e5120" strokeWidth="2.2" strokeLinecap="round">
          <path d="M454 265v11M454 286v11M438 281h11M459 281h11M443 270l8 8M465 268l-8 8M443 293l8-8M465 293l-8-8" />
        </g>
        <path d="M432 258c8-9 19-14 30-14" fill="none" stroke="#fff2c7" strokeWidth="3.4" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* label: coin */}
      <text
        x="505"
        y="291"
        fill="var(--mustard-deep)"
        fontFamily="'Caveat', cursive"
        fontSize="22"
        fontWeight="700"
        transform="rotate(5 505 291)"
      >
        coin
      </text>
      <path d="M502 286c-7-1-13-2-19-5" fill="none" stroke="var(--mustard-deep)" strokeWidth="2" strokeLinecap="round" />

      {/* sparkles */}
      <g fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round">
        <path d="M353 120c.4 3.4 1.1 4.1 4.3 4.5-3.2.4-3.9 1.2-4.3 4.5-.4-3.3-1.2-4.1-4.4-4.5 3.2-.4 4-1.1 4.4-4.5Z" fill="var(--mustard)" />
        <path d="M337 165c.3 2.4.8 3 3.2 3.3-2.4.3-2.9.9-3.2 3.3-.3-2.4-.9-3-3.3-3.3 2.4-.3 3-.9 3.3-3.3Z" fill="var(--mustard)" />
        <path d="M48 182c.4 3.2 1 3.8 4 4.2-3 .4-3.6 1.1-4 4.2-.4-3.1-1.1-3.8-4.1-4.2 3-.4 3.7-1 4.1-4.2Z" />
      </g>
    </svg>
  );
}
