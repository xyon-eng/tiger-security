import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Mark } from './Mark'

const links = [
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/pay', label: 'Pay' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? 'bg-ink/92 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label="Tiger Security home">
          <Mark className="h-7 w-7 overflow-visible" />
          <span className="font-display text-lg tracking-[0.18em]">TIGER</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[0.7rem] uppercase tracking-[0.18em] ${
                  isActive ? 'text-tiger' : 'text-paper/70 hover:text-paper'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a
          href="tel:+19167201229"
          className="hidden border border-tiger px-4 py-2 text-[0.68rem] uppercase tracking-[0.16em] text-tiger hover:bg-tiger hover:text-ink md:inline-flex"
        >
          Emergency 916.720.1229
        </a>

        <button
          type="button"
          className="relative h-10 w-10 md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`absolute left-2 right-2 h-px bg-paper transition-all ${open ? 'top-1/2 rotate-45' : 'top-[14px]'}`} />
          <span className={`absolute left-2 right-2 top-1/2 h-px bg-paper ${open ? 'opacity-0' : ''}`} />
          <span className={`absolute left-2 right-2 h-px bg-paper transition-all ${open ? 'top-1/2 -rotate-45' : 'top-[26px]'}`} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 top-[64px] bg-ink px-5 py-10 md:hidden">
          <nav className="flex flex-col gap-5" aria-label="Mobile">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `font-display text-5xl tracking-wide ${isActive ? 'text-tiger' : 'text-paper'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a href="tel:+19167201229" className="mt-6 text-[0.72rem] uppercase tracking-[0.16em] text-tiger">
              Emergency 916.720.1229
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
