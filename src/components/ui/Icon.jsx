const paths = {
  leaf: 'M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19c3-5 6-8 10-10',
  shield: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2 2 4-4',
  truck: 'M3 6h11v9H3z M14 9h4l3 3v3h-7 M7.5 18.5a1.5 1.5 0 100-.01 M17.5 18.5a1.5 1.5 0 100-.01',
  lock: 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 017 0v3',
  scoop: 'M4 10h16l-2 9H6z M8 10V6a4 4 0 018 0v4',
  bag: 'M6 8h12l1 12H5z M9 8V6a3 3 0 016 0v2',
  target: 'M12 3a9 9 0 100 18 9 9 0 000-18z M12 8a4 4 0 100 8 4 4 0 000-8z',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18z M12 7v5l3 2',
  bolt: 'M13 3L5 13h6l-1 8 8-10h-6z',
  muscle: 'M5 15c2-1 3-4 5-5l3 1 3-3 3 3-3 8H8z',
  bowl: 'M4 11h16a8 8 0 01-16 0z M9 7c0-2 2-2 2-4 M14 7c0-2 2-2 2-4',
  cup: 'M7 4h10l-1.5 16h-7z M7.5 9h9',
  sun: 'M12 8a4 4 0 100 8 4 4 0 000-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M19 5l-2 2 M7 17l-2 2',
  mail: 'M3 6h18v12H3z M3 7l9 7 9-7',
  phone: 'M6 3h4l1.5 4-2 1.5a11 11 0 005 5l1.5-2 4 1.5v4a2 2 0 01-2 2A15 15 0 014 5a2 2 0 012-2z',
  pin: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z M12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
  cart: 'M3 4h3l2.5 11h10L21 7H7 M10 20a1 1 0 100-.01 M17 20a1 1 0 100-.01',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6L6 18',
  chevron: 'M6 9l6 6 6-6',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  plus: 'M12 5v14 M5 12h14',
  minus: 'M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7',
  zoom: 'M11 4a7 7 0 100 14 7 7 0 000-14z M16 16l5 5 M11 8v6 M8 11h6',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14z M16 16l4.5 4.5',
  star: 'M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L12 16.9l-5.25 2.7 1-5.8L3.5 9.7l5.9-.9z',
  scissors: 'M6 3.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z M6 15.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z M8.2 7.2L20 18 M8.2 16.8L20 6',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
}

export default function Icon({ name, size = 22, strokeWidth = 1.7 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  )
}
