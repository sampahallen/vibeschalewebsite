import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data/navLinks'
import { Button } from './Button'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'

const linkClass = ({ isActive }) =>
  `text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
    isActive ? 'text-violet-600' : 'text-zinc-500 hover:text-violet-600'
  }`

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useLockBodyScroll(open)

  const navIsActive = (path, isActive) => {
    if (path === '/events' && pathname.startsWith('/events')) return true
    return isActive
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-100/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="text-lg font-extrabold tracking-tight text-zinc-900"
          onClick={() => setOpen(false)}
        >
          Vibes Chale!
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => linkClass({ isActive: navIsActive(path, isActive) })}
              end={path === '/'}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button to="/contact" variant="primary" className="!px-5 !py-2 !text-xs uppercase tracking-wide">
            RSVP
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-zinc-100 md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile">
              {navLinks.map(({ path, label }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-wide ${
                      navIsActive(path, isActive) ? 'bg-violet-50 text-violet-700' : 'text-zinc-700'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <div className="pt-2">
                <Button to="/contact" variant="primary" className="w-full">
                  RSVP
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
