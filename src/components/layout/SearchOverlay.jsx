import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useEscape } from '../../hooks/useEscape'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import Link from '../../router/Link'
import { search, searchSuggestions } from '../../utils/search'
import Icon from '../ui/Icon'

// Searches products, pages, ingredients, FAQs and blogs as you type.
export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const input = useRef(null)
  const id = useId()
  const results = useMemo(() => search(query), [query])

  useLockBodyScroll(open)
  useEscape(open, onClose)

  useEffect(() => {
    if (open) window.setTimeout(() => input.current?.focus(), 60)
  }, [open])

  if (!open) return null

  const close = () => {
    setQuery('')
    onClose()
  }

  return (
    <div className="search" role="dialog" aria-modal="true" aria-label="Search the store">
      <button type="button" className="search__backdrop" tabIndex={-1} aria-label="Close search" onClick={close} />
      <div className="search__panel">
        <form className="search__form" role="search" onSubmit={(event) => event.preventDefault()}>
          <Icon name="search" size={20} />
          <label className="visually-hidden" htmlFor={`${id}-q`}>
            Search
          </label>
          <input
            ref={input}
            id={`${id}-q`}
            type="search"
            placeholder="Search protein, ingredients, delivery…"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="button" className="icon-button" aria-label="Close search" onClick={close}>
            <Icon name="close" size={20} />
          </button>
        </form>

        {query.trim() === '' ? (
          <div className="search__suggest">
            <p>Popular searches</p>
            <ul>
              {searchSuggestions.map((word) => (
                <li key={word}>
                  <button type="button" onClick={() => setQuery(word)}>
                    {word}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : results.length === 0 ? (
          <p className="search__empty" role="status">
            No results for “{query.trim()}”. Try “protein” or “chocolate”.
          </p>
        ) : (
          <ul className="search__results" aria-live="polite">
            {results.map((result) => (
              <li key={`${result.type}-${result.title}`}>
                <Link to={result.to} onClick={close}>
                  <span className="search__type">{result.type}</span>
                  <strong>{result.title}</strong>
                  <Icon name="arrow" size={18} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
