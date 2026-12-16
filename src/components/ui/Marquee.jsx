// Two slow ribbons of short phrases moving in opposite directions; the second is set
// in outline. Each line is repeated so the loop never shows a gap.
function Track({ items, reverse = false }) {
  const line = items.map((item) => (
    <span key={item} className="marquee__item">
      {item}
      <i aria-hidden="true" />
    </span>
  ))
  return (
    <div className={`marquee__track ${reverse ? 'marquee__track--reverse' : ''}`} aria-hidden="true">
      <div className="marquee__line">{line}</div>
      <div className="marquee__line">{line}</div>
    </div>
  )
}

export default function Marquee({ items }) {
  return (
    <div className="marquee marquee--editorial" aria-label={items.join(', ')} role="group">
      <Track items={items} />
      <Track items={[...items].reverse()} reverse />
    </div>
  )
}
