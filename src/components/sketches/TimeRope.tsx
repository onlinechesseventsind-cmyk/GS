const ink = 'var(--ink)';

export function TimeRope() {
  return (
    <svg
      className="sketch sketch--time"
      viewBox="0 0 560 410"
      role="img"
      aria-labelledby="time-rope-title time-rope-desc"
    >
      <title id="time-rope-title">A hand-drawn time line</title>
      <desc id="time-rope-desc">
        A rope timeline with 500 BC, 5 BC, 1 BC, 0, 1 AD, 5 AD and 500 AD. BC counts backward
        to the left; AD counts forward to the right.
      </desc>

      {/* soft watercolour washes */}
      <path
        d="M30 116c57-24 137-26 207-10 23 20 25 169 6 214-64 17-155 16-212-5-21-52-20-144-1-199Z"
        fill="var(--teal)"
        opacity="0.11"
      />
      <path
        d="M310 108c64-22 146-18 215 6 19 58 19 151-1 204-65 18-150 20-211 3-22-42-23-165-3-213Z"
        fill="var(--mustard)"
        opacity="0.2"
      />

      {/* header */}
      <text
        x="38"
        y="44"
        fill={ink}
        fontFamily="'Caveat', cursive"
        fontSize="29"
        fontWeight="700"
        letterSpacing="1.5"
      >
        A TIME LINE
      </text>
      <path d="M39 52c38 5 79 4 119-1" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />

      {/* moon + stars on the BC side */}
      <g stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M117 75c-25 4-31 36-10 50 12 8 27 7 36-1-19-1-29-17-26-32 2-8 6-13 11-17-4-2-7-2-11 0Z"
          fill="var(--paper-white)"
        />
        <path d="M71 82c.4 3.8 1.3 4.7 5 5.1-3.7.5-4.6 1.5-5 5.2-.5-3.7-1.5-4.7-5.2-5.2 3.8-.4 4.7-1.3 5.2-5.1Z" fill="var(--mustard)" />
        <path d="M164 61c.3 2.7 1 3.4 3.7 3.7-2.7.4-3.4 1.1-3.7 3.8-.4-2.7-1.1-3.4-3.8-3.8 2.7-.3 3.4-1 3.8-3.7Z" fill="var(--mustard)" />
      </g>

      {/* sun on the AD side */}
      <g stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="480" cy="92" r="27" fill="var(--mustard)" />
        <path d="M480 49c.2-7 .2-10 0-15M514 62c4-4 7-7 10-10M531 92c7-.2 10-.2 15 0M513 122c4 4 7 7 10 11M448 62c-4-4-6-7-9-10M430 93c-7-.1-10-.1-14 0M449 122c-4 4-7 7-9 11" />
        <path d="M470 91c2 2 4 2 6 0M485 91c2 2 4 2 6 0M472 101c5 5 12 5 17 0" />
      </g>

      {/* curved direction arrows */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M253 158c-40-30-100-31-150-9" stroke="var(--clay)" strokeWidth="3.2" />
        <path d="M118 138c-6 4-11 8-16 13 7 4 12 8 18 11" stroke="var(--clay)" strokeWidth="3.2" />
        <path d="M306 157c42-29 99-29 148-8" stroke="var(--teal)" strokeWidth="3.2" />
        <path d="M439 137c6 4 11 8 16 14-7 4-13 7-19 10" stroke="var(--teal)" strokeWidth="3.2" />
      </g>
      <text
        x="64"
        y="181"
        fill="var(--clay-deep)"
        fontFamily="'Caveat', cursive"
        fontSize="27"
        fontWeight="700"
      >
        BC · count back
      </text>
      <text
        x="356"
        y="182"
        fill="var(--teal-deep)"
        fontFamily="'Caveat', cursive"
        fontSize="27"
        fontWeight="700"
      >
        AD · count up
      </text>

      {/* rope timeline */}
      <g fill="none" strokeLinecap="round">
        <path
          d="M32 237c55-6 113 5 168-1 39-4 66-6 99-2 52 6 105-4 160 1 25 2 49 1 72-2"
          stroke={ink}
          strokeWidth="7"
        />
        <path
          d="M34 244c57-5 112 5 167-1 39-4 66-6 99-2 52 6 105-4 160 1 24 2 48 1 69-2"
          stroke="#9c7c4f"
          strokeWidth="4"
        />
        <path
          d="M43 234c55-5 110 5 165-1 39-4 67-5 99-1 52 5 104-4 159 1 22 2 43 1 63-1"
          stroke="#f5eedf"
          strokeWidth="2"
          strokeDasharray="3 15"
          opacity="0.85"
        />
      </g>

      {/* ticks + year labels */}
      {[
        { x: 66, label: '500 BC' },
        { x: 172, label: '5 BC' },
        { x: 232, label: '1 BC' },
        { x: 328, label: '1 AD' },
        { x: 386, label: '5 AD' },
        { x: 497, label: '500 AD' },
      ].map(({ x, label }) => (
        <g key={label}>
          <path d={`M${x} 221c1 8 1 17 0 26`} stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx={x} cy={236} r="5.2" fill="var(--paper-white)" stroke={ink} strokeWidth="2.4" />
          <text
            x={x}
            y={287}
            textAnchor="middle"
            fill={ink}
            fontFamily="'Caveat', cursive"
            fontSize="25"
            fontWeight="700"
          >
            {label}
          </text>
        </g>
      ))}

      {/* zero medallion */}
      <g>
        <circle cx="280" cy="236" r="24" fill="var(--paper-white)" stroke={ink} strokeWidth="3" />
        <circle cx="280" cy="236" r="19" fill="none" stroke="var(--clay)" strokeWidth="1.5" strokeDasharray="2 5" />
        <text
          x="280"
          y="245"
          textAnchor="middle"
          fill={ink}
          fontFamily="'Fraunces Variable', Georgia, serif"
          fontSize="25"
          fontWeight="700"
        >
          0
        </text>
      </g>

      {/* handwritten footer notes */}
      <text
        x="62"
        y="334"
        fill="var(--teal-deep)"
        fontFamily="'Caveat', cursive"
        fontSize="23"
        transform="rotate(-3 62 334)"
      >
        one long countdown…
      </text>
      <text
        x="348"
        y="334"
        fill="var(--mustard-deep)"
        fontFamily="'Caveat', cursive"
        fontSize="23"
        transform="rotate(2 348 334)"
      >
        …then one long count-up
      </text>

      {/* little flags */}
      <g stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 368c45-4 108 5 163-2" />
        <path d="M197 361c9 4 18 5 27 4-3 6-3 13 0 19-9 1-17 2-26 5" fill="var(--mustard)" />
        <path d="M317 368c46-4 112 4 177-2" />
        <path d="M492 361c-8 4-16 5-25 4 3 7 3 13 0 19 8 1 16 3 24 5" fill="var(--teal)" />
      </g>
    </svg>
  );
}
