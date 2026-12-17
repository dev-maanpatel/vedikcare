import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useEscape } from '../../hooks/useEscape'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import Link from '../../router/Link'
import { useRouter } from '../../router/useRouter'
import { search, searchSuggestions } from '../../utils/search'
import Icon from '../ui/Icon'

// Searches products, pages, ingredients, FAQs and blogs as you type.
export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const input = useRef(null)
  const panel = useRef(null)
  const { navigate } = useRouter()
  const id = useId()
  const results = useMemo(() => search(query), [query])

  useLockBodyScroll(open)
  useEscape(open, onClose)
  useFocusTrap(open, panel)

  useEffect(() => {
    if (open) window.setTimeout(() => input.current?.focus(), 60)
  }, [open])

  if (!open) return null

  const close = () => {
    setQuery('')
    onClose()
  }

  // Enter opens the top result.
  const submit = (event) => {
    event.preventDefault()
    if (results.length === 0) return
    navigate(results[0].to)
    close()
  }

  // Up and down arrows move between the search box and the results.
  const onKeyDown = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const items = [...panel.current.querySelectorAll('.search__results a, .search__suggest button')]
    if (items.length === 0) return
    event.preventDefault()
    const current = items.indexOf(document.activeElement)
    if (event.key === 'ArrowDown') items[Math.min(current + 1, items.length - 1)].focus()
    else if (current <= 0) input.current?.focus()
    else items[current - 1].focus()
  }

  return (
    <div className="search" role="dialog" aria-modal="true" aria-label="Search the store">
      <button type="button" className="search__backdrop" tabIndex={-1} aria-label="Close search" onClick={close} />
      <div className="search__panel" ref={panel} onKeyDown={onKeyDown}>
        <form className="search__form" role="search" onSubmit={submit}>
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
