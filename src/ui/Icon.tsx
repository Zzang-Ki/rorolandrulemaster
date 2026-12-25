import type { ReactNode } from "react";

const dot = { strokeWidth: 3.2 };
const SHAPES = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  down: <path d="M6 9.5l6 6 6-6" />,
  up: <path d="M6 15l6-6 6 6" />,
  back: <path d="M14.5 5l-7 7 7 7" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  dots: <path d="M5 12h.01M12 12h.01M19 12h.01" style={dot} />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M6 12h12" />,
  undo: <><path d="M8 5L4 9l4 4" /><path d="M4 9h10a5 5 0 010 10h-4" /></>,
  erase: <><path d="M9 6h11v12H9l-6-6z" /><path d="M12 9.5l5 5M17 9.5l-5 5" /></>,
  play: <path d="M8 5.5v13l11-6.5z" />,
  list: <><path d="M10 6h10M10 12h10M10 18h10" /><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" style={dot} /></>,
  box: <><path d="M4 8l8-4 8 4v8l-8 4-8-4z" /><path d="M4 8l8 4 8-4M12 12v8" /></>,
  book: <path d="M12 6.5C10 5 7 4.8 4 5.2v13c3-.4 6-.2 8 1.3 2-1.5 5-1.7 8-1.3v-13c-3-.4-6-.2-8 1.3zM12 6.5v13" />,
  ask: <><circle cx="12" cy="12" r="8.5" /><path d="M9.7 9.6a2.4 2.4 0 114 1.9c-.9.7-1.7 1.1-1.7 2.2M12 16.6h.01" /></>,
  camera: <><path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4z" /><circle cx="12" cy="13" r="3.4" /></>,
  tune: <><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2.2" /><circle cx="9" cy="17" r="2.2" /></>,
  cog: (
    <g transform="translate(-.7 0)">
      <path d="M12.700 8.800a3.200 3.200 0 100 6.400 3.200 3.200 0 000-6.400z" />
      <path d="M19.4 13.500l1.700 1.300-1.900 3.300-2-.8a7.500 7.500 0 01-2.300 1.300l-.3 2.200h-3.800l-.3-2.200a7.500 7.500 0 01-2.300-1.300l-2 .8-1.900-3.300 1.700-1.300a7.600 7.600 0 010-2.900L4.300 9.200l1.900-3.300 2 .8a7.500 7.500 0 012.300-1.300l.3-2.200h3.800l.3 2.200a7.500 7.500 0 012.300 1.300l2-.8 1.900 3.300-1.700 1.300a7.600 7.600 0 010 2.900z" />
    </g>
  ),
  person: <g fill="currentColor" stroke="none"><circle cx="12" cy="7.6" r="4.1" /><path d="M4 20.500c0-4.400 3.600-7 8-7s8 2.600 8 7z" /></g>,
  sand: <path d="M6 3.500h12M6 20.500h12M7.500 3.500v3.200c0 2.300 4.500 3.500 4.500 5.300 0-1.800 4.500-3 4.500-5.300V3.500M7.500 20.500v-3.200c0-2.300 4.500-3.500 4.500-5.300 0 1.800 4.500 3 4.500 5.300v3.200" />,
} satisfies Record<string, ReactNode>;
export type IconName = keyof typeof SHAPES;

/** 색은 글자색을 따라간다 */
export function Icon({ name, size = 28 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {SHAPES[name]}
    </svg>
  );
}
