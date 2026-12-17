import { useEffect, useRef, useState } from 'react'
import { brand, navLinks, trackOrderHref } from '../../data/brand'
import { product } from '../../data/product'
import { useCart } from '../../hooks/useCart'
import { useEscape } from '../../hooks/useEscape'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import { useRouter } from '../../router/useRouter'
import Icon from '../ui/Icon'
import PriceTag from '../ui/PriceTag'
import SearchOverlay from './SearchOverlay'

const isActive = (current, to) => (to === '/' ? current === '/' : current === to || current.startsWith(`${to}/`))

export default function Header() {
  const { quantity, openCart } = useCart()
  const { path } = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useLockBodyScroll(menuOpen)
  useEscape(menuOpen, () => setMenuOpen(false))
  const menuPanel = useRef(null)
  useFocusTrap(menuOpen, menuPanel)

  // The menu closes itself if the window grows to desktop width.
  useEffect(() => {
    if (!menuOpen) return undefined
    const wide = window.matchMedia('(min-width: 1024px)')
    const onChange = (event) => event.matches && setMenuOpen(false)
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const menuTab = menuOpen ? 0 : -1

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header__bar container">
        <button type="button" className="icon-button header__menu-button" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          <Icon name="menu" />
        </button>

        <nav className="header__nav" aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} aria-current={isActive(path, link.to) ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link className="header__logo" to={paths.home} aria-label={`${brand.name} home`}>
          <img className="header__mark" src={brand.logoMark} alt="" width="326" height="220" />
          <img className="header__wordmark" src={brand.logo} alt={brand.name} width="160" height="32" />
        </Link>

        <div className="header__actions">
          <button type="button" className="icon-button header__round" aria-label="Search" onClick={() => setSearchOpen(true)}>
            <Icon name="search" size={20} />
          </button>
          <a className="icon-button header__round header__track" href={trackOrderHref} aria-label="Track my order on WhatsApp" title="Track my order">
            <Icon name="truck" size={20} />
          </a>
          <button
            type="button"
            className="icon-button header__round header__cart"
            data-cart-target
            onClick={openCart}
            aria-label={`Open cart, ${quantity} ${quantity === 1 ? 'item' : 'items'}`}
          >
            <Icon name="bag" size={20} />
            {quantity > 0 && (
              <span className="header__count" key={quantity}>
                {quantity}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className={`menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <button type="button" className="menu__backdrop" tabIndex={-1} aria-label="Close menu" onClick={closeMenu} />
        <nav className="menu__panel" aria-label="Mobile" ref={menuPanel}>
          <div className="menu__top">
            <span className="menu__logo">
              <img src={brand.logoMark} alt="" width="326" height="220" />
              <img src={brand.logo} alt={brand.name} width="150" height="30" />
            </span>
            <button type="button" className="icon-button" aria-label="Close menu" tabIndex={menuTab} onClick={closeMenu}>
              <Icon name="close" />
            </button>
          </div>
          <Link to={paths.home} tabIndex={menuTab} onClick={closeMenu} aria-current={path === '/' ? 'page' : undefined}>
            Home
          </Link>
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} tabIndex={menuTab} onClick={closeMenu} aria-current={isActive(path, link.to) ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
          <a href={trackOrderHref} tabIndex={menuTab} onClick={closeMenu}>
            Track my order
          </a>
          <Link className="menu__product" to={paths.product} tabIndex={menuTab} onClick={closeMenu}>
            <img src="/assets/product/sachet-front.webp" alt="" width="56" height="82" />
            <span>
              <strong>{product.name}</strong>
              <small>{product.flavour} · {product.pack}</small>
              <PriceTag size="small" showTaxNote={false} />
            </span>
          </Link>
        </nav>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  )
}
