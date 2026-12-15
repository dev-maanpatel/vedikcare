// A slow ticker of short phrases. The list is repeated so the loop never shows a gap.
export default function Marquee({ items }) {
  const line = items.map((item) => (
    <span key={item} className="marquee__item">
      {item}
      <i aria-hidden="true" />
    </span>
  ))
  return (
    <div className="marquee" aria-label={items.join(', ')} role="group">
      <div className="marquee__track" aria-hidden="true">
        <div className="marquee__line">{line}</div>
        <div className="marquee__line">{line}</div>
      </div>
    </div>
  )
}
