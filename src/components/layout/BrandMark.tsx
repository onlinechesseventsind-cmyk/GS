interface BrandMarkProps {
  size?: number;
  className?: string;
}

/** A little inked stamp: open book, rising sun, a star for memory. */
export function BrandMark({ size = 62, className }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
    >
      <circle cx="40" cy="40" r="35.5" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 4" opacity=".55" />
      <circle cx="40" cy="40" r="32.2" stroke="currentColor" strokeWidth="2.1" />
      {/* sun peeking over the book */}
      <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <path d="M33 25c3.6-3.8 9.6-3.9 13.3-.2" fill="#e2a63b" stroke="none" />
        <path d="M39.7 15.7v-3.3M30.7 18.8l-2.3-2.4M48.5 18.8l2.2-2.3M26.4 25.3l-3.2-.3M53 25.3l3.1-.3" />
      </g>
      {/* open book */}
      <path
        d="M18.5 35.6c7.2-2.1 14.2-1.2 21.4 2.4 7.1-3.6 14.2-4.5 21.5-2.4.5 8.3.4 15.2-.2 22.1-7.1-1.8-14.1-.9-21.3 2.6-7.2-3.5-14.2-4.4-21.4-2.5.5-7.1.5-14 .0-22.2Z"
        fill="#17231f"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M39.9 38.2c-.2 6.6-.2 13.3 0 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M24.2 42.4c3.8-.5 7.3 0 10.5 1.4M24.3 47.1c3.7-.5 7.1 0 10.3 1.3M45 43c3.6-1 7.1-1.2 10.8-.8M45 47.6c3.5-1 7-1.2 10.6-.9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity=".82"
      />
      {/* memory spark */}
      <path
        d="M63.5 48.8c.4 3.1 1.4 4.1 4.6 4.6-3.3.5-4.2 1.6-4.6 4.9-.5-3.3-1.5-4.4-4.8-4.9 3.3-.5 4.3-1.5 4.8-4.6Z"
        fill="#e2a63b"
      />
    </svg>
  );
}
