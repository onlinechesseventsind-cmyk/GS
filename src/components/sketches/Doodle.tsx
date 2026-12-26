import type { CSSProperties, ReactNode } from 'react';

export type DoodleName =
  | 'book'
  | 'quill'
  | 'magnifier'
  | 'coin'
  | 'pot'
  | 'palm'
  | 'chai'
  | 'pencil'
  | 'pin'
  | 'arrow';

interface DoodleProps {
  name: DoodleName;
  size?: number;
  className?: string;
  style?: CSSProperties;
}

const drawings: Record<DoodleName, ReactNode> = {
  book: (
    <>
      <path d="M3.3 6.8c2.8-.8 5.5-.5 8.5 1.4 2.8-1.9 5.6-2.2 8.7-1.5.2 4.1.1 8-.2 12-2.8-.6-5.5-.3-8.3 1.4-2.8-1.8-5.5-2.1-8.5-1.5.1-4 .1-7.9-.2-11.8Z" fill="var(--mustard-soft)" />
      <path d="M11.9 8.3c-.1 3.9-.1 7.9 0 11.8" />
      <path d="M5.7 10.3c1.4-.2 2.5-.1 3.7.4M5.5 13c1.4-.2 2.6-.1 3.7.3M14.3 10.7c1.2-.3 2.4-.4 3.6-.3M14.4 13.1c1.2-.3 2.3-.3 3.5-.2" />
    </>
  ),
  quill: (
    <>
      <path d="M19.7 3.6c-4.3.8-8.7 3.8-10.5 8.7-.6 1.7-.8 3.4-.8 5.2 1.8-.6 3.7-1.1 5.3-2.3 3.4-2.5 5.1-7 6-11.6Z" fill="var(--teal-soft)" />
      <path d="M4 20.4c2.6-4.2 5.4-8 8.8-11.5M8.7 17.9c-1.5-.1-2.8.2-4.2 1" />
    </>
  ),
  magnifier: (
    <>
      <circle cx="10.4" cy="10.3" r="6.1" fill="var(--sky-soft)" />
      <path d="M15.1 15.2c1.9 1.9 3.6 3.5 5.2 5" />
      <path d="M7.7 8.2c.2-.8.8-1.4 1.6-1.7" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8.1" fill="var(--mustard-soft)" />
      <circle cx="12" cy="12" r="5.7" strokeDasharray="2 2.8" />
      <path d="M12 8.7c.1 2.2.1 4.4 0 6.6M9.6 11c1.6-.1 3.2-.1 4.8 0M9.8 13.5c1.4-.1 2.8-.1 4.4 0" />
    </>
  ),
  pot: (
    <>
      <path d="M7 8.3c-.8 1.8-1.2 3.7-1 5.7.3 3 2.4 5.7 6 5.8 3.6-.1 5.7-2.8 6-5.8.2-2-.2-3.9-1-5.7H7Z" fill="var(--clay-soft)" />
      <path d="M6.5 8.2c3.6-.4 7.4-.4 11 0M8.6 5.7c2.2-.3 4.5-.3 6.8 0M7.1 12.1c3.2-.5 6.5-.5 9.8 0M7.5 15.1c3-.4 6-.4 9 0" />
    </>
  ),
  palm: (
    <>
      <path d="M5.2 7.2c4.4-1.2 9.2-1.1 13.7.1.4 3.3.3 6.4-.2 9.6-4.5.9-9 .9-13.3 0-.5-3.2-.5-6.5-.2-9.7Z" fill="var(--olive-soft)" />
      <path d="M5.5 10.6c4.2-.6 8.6-.5 13 0M5.4 13.7c4.3-.5 8.6-.5 13 0M8.1 7c0 3.5 0 6.7.2 9.8M15.9 7.1c0 3.3-.1 6.5-.3 9.7" />
    </>
  ),
  chai: (
    <>
      <path d="M5.1 9.2c3.8-.4 7.7-.4 11.2.1.2 2.6-.5 4.8-2.1 6.4-1 1-2.2 1.5-3.6 1.5-1.5 0-2.8-.5-3.8-1.6-1.4-1.5-1.9-3.7-1.7-6.4Z" fill="var(--clay-soft)" />
      <path d="M16.2 10.7c2.8-.5 3.8 2.7 1.2 4.1-.7.3-1.4.4-2.2.3M3.7 18.3c4.5-.4 8.9-.4 13.6.1M8.3 6.7c-.7-1.3.7-1.9 0-3.2M11.6 6.5c-.7-1.2.7-1.9 0-3" />
    </>
  ),
  pencil: (
    <>
      <path d="M5.5 18.7c-.3-2.1.6-4.1 1.7-6.2 2-3.5 5.1-6.7 9.5-8.7 1.3 1.3 2.2 2.5 3.1 4.2-2.3 4.1-5.7 7.3-9.3 9.4-1.6.9-3.3 1.5-5 1.3Z" fill="var(--mustard-soft)" />
      <path d="M5.5 18.7c2.2-1.1 4.5-2.3 6.8-3.5M14.6 6.7c1.1 1 2 2 2.9 3.1" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c2.9-4.7 5.7-8 5.7-11.8 0-3.1-2.5-5.6-5.7-5.6s-5.8 2.5-5.8 5.6C6.2 13 9 16.3 12 21Z" fill="var(--clay-soft)" />
      <circle cx="12" cy="9.3" r="2.1" />
    </>
  ),
  arrow: (
    <>
      <path d="M3.5 14.2c4.2-4.6 8.4-5.2 13.8-2.8" />
      <path d="M13.5 7.8c1.5 1.2 2.8 2.5 4.1 3.9-1.9 1.2-3.6 2.5-5.1 3.8" />
    </>
  ),
};

export function Doodle({ name, size = 32, className, style }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[name]}
    </svg>
  );
}
