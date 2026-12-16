import Reveal from './Reveal'

// Words wrapped in *stars* in a title are set in gold italic, e.g. 'Skip the *scoop.*'
export function accent(text) {
  if (typeof text !== 'string' || !text.includes('*')) return text
  return text.split(/\*([^*]+)\*/).map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part))
}

export default function SectionHeading({ eyebrow, title, text, align = 'center', id }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{accent(title)}</h2>
      {text && <p className="section-heading__text">{text}</p>}
    </Reveal>
  )
}
