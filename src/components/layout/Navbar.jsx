import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, AtSign, Clock, MapPin, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, useLocation } from 'react-router-dom'

import { navLinks, site } from '../../data/site'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

// Contact is intentionally not part of the navigation menu.
const menuLinks = navLinks.filter((link) => link.to !== '/contact')

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [openPath, setOpenPath] = useState(null)
  const location = useLocation()
  const menuOpen = open && openPath === location.pathname

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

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
      {/*
        Rendered into document.body so no layout wrapper, transform, filter or
        overflow on the app tree can change how position: fixed resolves.
        Geometry is inline so no utility class can override it.
      */}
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
        <div className="grid h-[72px] grid-cols-[auto_1fr_auto] items-center gap-3 rounded-full border border-white/15 bg-black/35 px-2.5 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:gap-4 sm:px-4 lg:pl-6 lg:pr-3">
          <Logo onClick={() => setOpen(false)} />

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center justify-self-center gap-0.5 lg:flex"
          >
            {menuLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `group relative rounded-full px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-white/65 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-[2px] origin-left rounded-full bg-emerald-400 transition-transform duration-300 ${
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

          <div className="flex items-center justify-self-end gap-2">
            <Button
              to="/contact"
              size="sm"
              className="hidden px-4 py-2.5 lg:inline-flex"
            >
              Mulai Gym Sekarang
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-black/95 pt-[104px] backdrop-blur-xl lg:hidden"
          >
            <div className="container-x flex flex-1 flex-col pt-6 pb-10">
              <p className="eyebrow text-white/70">Menu</p>
              <nav
                aria-label="Navigasi mobile"
                className="mt-4 flex flex-col divide-y divide-white/10 border-y border-white/10"
              >
                {menuLinks.map((link, index) => (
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
                              isActive ? 'text-emerald-400' : 'text-white/45'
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
                  <MapPin className="size-4 shrink-0 text-emerald-400" />
                  <span>{site.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="size-4 shrink-0 text-emerald-400" />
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
                  <AtSign className="size-4 shrink-0 text-emerald-400" />
                  <span>{site.instagramHandle}</span>
                </a>
              </div>

              <Button to="/contact" size="lg" className="mt-8 w-full">
                Mulai Gym Sekarang
                <ArrowUpRight className="size-4" />
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>,
    document.body,
  )
}
