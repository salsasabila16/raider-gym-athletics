import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, AtSign, Clock, MapPin, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

import { navLinks, site } from '../../data/site'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [openPath, setOpenPath] = useState(null)
  const location = useLocation()
  const menuOpen = open && openPath === location.pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'border-b border-white/10 bg-ink/95 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent'
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Logo onClick={() => setOpen(false)} />

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 lg:flex"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `group relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-white/60 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left rounded-full bg-white transition-transform duration-300 ${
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
              to="/contact"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Gabung Sekarang
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>

            <button
              type="button"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={toggleMenu}
              className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-white/40 hover:bg-white/5 lg:hidden"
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[72px] lg:hidden"
          >
            <div className="container-x flex flex-1 flex-col overflow-y-auto pt-8 pb-10">
              <p className="eyebrow text-white">Menu</p>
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
                    <span className="flex items-baseline gap-4">
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-white/60">
                        0{index + 1}
                      </span>
                      <span className="text-2xl font-bold tracking-tight">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight className="size-5 opacity-50" />
                  </NavLink>
                ))}
              </nav>

              <div className="mt-8 space-y-4 text-sm text-white/70">
                <div className="flex items-center gap-3">
                  <MapPin className="size-4 shrink-0 text-white" />
                  <span>{site.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="size-4 shrink-0 text-white" />
                  <span>{site.hours[0].day}, {site.hours[0].time}</span>
                </div>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <AtSign className="size-4 shrink-0 text-white" />
                  <span>{site.instagramHandle}</span>
                </a>
              </div>

              <Button to="/contact" size="lg" className="mt-8 w-full">
                Gabung Sekarang
                <ArrowUpRight className="size-4" />
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
