import { useEffect, useState } from 'react'
import { brand, whatsappHref } from '../../data/brand'

export function WhatsAppIcon({ size = 30 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" fill="currentColor">
      <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.94 12.94 0 0016.04 29C23.22 29 29 23.18 29 16S23.22 3 16.04 3zm0 23.8c-1.95 0-3.86-.52-5.53-1.51l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.76 10.76 0 015.24 16c0-5.96 4.85-10.8 10.8-10.8 5.95 0 10.76 4.84 10.76 10.8 0 5.96-4.82 10.8-10.76 10.8zm5.92-8.09c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.21.32-.83 1.06-1.02 1.27-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69 0 1.58 1.16 3.12 1.32 3.33.16.22 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.03.13.62-.09 1.92-.78 2.19-1.54.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38z" />
    </svg>
  )
}

// A drawn support-team avatar (no photo of a real person): headset, warm brand colours.
function SupportAvatar() {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
      <defs>
        <linearGradient id="wa-avatar-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e7c4" />
          <stop offset="1" stopColor="#e2c58a" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="24" fill="url(#wa-avatar-bg)" />
      <path d="M8 46c2-9 8.5-13 16-13s14 4 16 13" fill="#263522" />
      <path d="M20 33h8l-4 5z" fill="#fffaf1" />
      <circle cx="24" cy="21" r="9" fill="#d9a77c" />
      <path d="M14.6 20.5C14.6 13.8 18.8 10 24 10s9.4 3.8 9.4 10.5c-1.6-3.6-4.6-5.4-9.4-5.4s-7.8 1.8-9.4 5.4z" fill="#3b1d10" />
      <path d="M13.4 22a10.6 10.6 0 0121.2 0" fill="none" stroke="#c99a3b" strokeWidth="2" strokeLinecap="round" />
      <rect x="11.6" y="20.4" width="4" height="6.4" rx="2" fill="#c99a3b" />
      <rect x="32.4" y="20.4" width="4" height="6.4" rx="2" fill="#c99a3b" />
      <path d="M34.4 26.6c0 3.4-3 5.4-7.4 5.4" fill="none" stroke="#c99a3b" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="26.6" cy="32" r="1.6" fill="#c99a3b" />
    </svg>
  )
}

// Floating WhatsApp chat button in the bottom-right corner of every page. The support
// avatar sits on the button as a small badge, with a blinking red dot; the button slides in,
// then grows for a moment every few seconds so it is easy to notice.
// On phones it tucks into the edge while you scroll down (so it never sits on the text
// you are reading) and comes back as soon as you scroll up or stop.
function useTuckOnScroll() {
  const [tucked, setTucked] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    let down = 0 // distance scrolled down without a pause or a scroll up
    let timer = 0
    const onScroll = () => {
      const y = window.scrollY
      // Small jumps (e.g. the page settling as images load) do not count as reading.
      down = y > last ? down + (y - last) : 0
      if (down > 60 && y > 240) setTucked(true)
      else if (y < last - 6) setTucked(false)
      last = y
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        down = 0
        setTucked(false)
      }, 900)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(timer)
    }
  }, [])
  return tucked
}

export default function WhatsAppButton({ raised = false }) {
  const tucked = useTuckOnScroll()
  return (
    <a
      className={`wa-fab ${raised ? 'wa-fab--raised' : ''} ${tucked ? 'is-tucked' : ''}`}
      href={whatsappHref(`Hi ${brand.name}, I have a question about your protein powder.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="wa-fab__button">
        <WhatsAppIcon size={32} />
        <span className="wa-fab__avatar" aria-hidden="true">
          <SupportAvatar />
          <i />
        </span>
        <span className="wa-fab__dot" aria-hidden="true" />
      </span>
      <span className="wa-fab__label">Chat with us</span>
    </a>
  )
}
