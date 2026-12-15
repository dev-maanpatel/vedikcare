// A small square of chocolate, drawn as an illustration (not product packaging).
export default function ChocolatePiece({ className = '' }) {
  return (
    <svg className={`choc ${className}`.trim()} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="choc-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7a4428" />
          <stop offset="1" stopColor="#3e1f10" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="92" height="92" rx="12" fill="#2f170b" />
      <rect x="8" y="8" width="84" height="84" rx="10" fill="url(#choc-face)" />
      {[
        [14, 14],
        [52, 14],
        [14, 52],
        [52, 52],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="34" height="34" rx="6" fill="#5c321c" />
          <rect x={x + 4} y={y + 4} width="26" height="26" rx="4" fill="#6e3d23" />
          <path d={`M${x + 5} ${y + 6} h20`} stroke="#9a6340" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        </g>
      ))}
    </svg>
  )
}
