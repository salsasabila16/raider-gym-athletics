import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, AtSign, Clock, MapPin, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, useLocation } from 'react-router-dom'

import { EASE_OUT } from '../../constants/motion'
import { navLinks, site } from '../../data/site'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [openPath, setOpenPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const menuOpen = open && openPath === location.pathname

  useBodyScrollLock(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleMenu = () => {
    if (open) {
      setOpen(false)
      return
    }
    setOpenPath(location.pathname)
    setOpen(true)
  }

  return createPortal(
    <>
      <header
        className="navbar"
        style={{
          position: 'fixed',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'calc(100% - 48px)',
          maxWidth: 1320,
          zIndex: 99999,
        }}
      >
        <div
          className={`relative flex h-[72px] items-center justify-between gap-4 rounded-full border px-5 shadow-sm backdrop-blur-md transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled
              ? 'border-white/15 bg-ink/80 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl'
              : 'border-white/10 bg-black/25 backdrop-blur-md'
          }`}
        >
          <Logo onClick={() => setOpen(false)} subtitle={null} />

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 lg:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `group relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-white/75 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left rounded-full bg-flame transition-transform duration-300 ${
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              size="sm"
              className="hidden px-4 py-2.5 lg:inline-flex"
            >
              Mulai Gym Sekarang
            </Button>

            <button
              type="button"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={toggleMenu}
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors duration-300 hover:border-white/40 hover:bg-white/5 lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-black/95 pt-[104px] backdrop-blur-xl lg:hidden"
          >
            <div className="container-x flex flex-1 flex-col pt-6 pb-10">
              <p className="eyebrow text-white/70">Menu</p>
              <nav
                aria-label="Navigasi mobile"
                className="mt-4 flex flex-col divide-y divide-white/10 border-y border-white/10"
              >
                {navLinks.map((link, index) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 transition-colors ${
                        isActive ? 'text-white' : 'text-white/60 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-baseline gap-4">
                          <span
                            className={`text-[10px] font-semibold tracking-[0.2em] ${
                              isActive ? 'text-flame' : 'text-white/45'
                            }`}
                          >
                            0{index + 1}
                          </span>
                          <span className="text-2xl font-bold tracking-tight">
                            {link.label}
                          </span>
                        </span>
                        <ArrowUpRight className="size-5 opacity-50" />
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-8 space-y-4 text-sm text-white/70">
                <div className="flex items-center gap-3">
                  <MapPin className="size-4 shrink-0 text-flame" />
                  <span>{site.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="size-4 shrink-0 text-flame" />
                  <span>
                    {site.hours[0].day}, {site.hours[0].time}
                  </span>
                </div>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <AtSign className="size-4 shrink-0 text-flame" />
                  <span>{site.instagramHandle}</span>
                </a>
              </div>

              <Button size="lg" className="mt-8 w-full">
                Mulai Gym Sekarang
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>,
    document.body,
  )
}