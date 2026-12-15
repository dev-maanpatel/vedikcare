import { useRouter } from './useRouter'

const isExternal = (href) => /^(https?:|mailto:|tel:)/.test(href)

// An ordinary link that changes page without a full reload.
export default function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter()

  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || isExternal(to)) return
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || rest.target) return
    event.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
