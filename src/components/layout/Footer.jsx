import {
  ArrowUpRight,
  AtSign,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { navLinks, site } from '../../data/site'
import { mailtoHref, telHref, whatsappHref } from '../../lib/links'
import { Logo } from '../ui/Logo'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      <div className="container-x relative z-10 grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            Tempat latihan dengan peralatan lengkap, suasana fokus, dan
            komunitas yang mendukung. Mulai dari mana pun kamu sekarang.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram RAIDER Gym"
              className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-flame hover:bg-flame hover:text-white"
            >
              <AtSign className="size-4" />
            </a>
            <a
              href={whatsappHref(site.whatsapp)}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp RAIDER Gym"
              className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-flame hover:bg-flame hover:text-white"
            >
              <MessageCircle className="size-4" />
            </a>
            <a
              href={mailtoHref(site.email)}
              aria-label="Email RAIDER Gym"
              className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-flame hover:bg-flame hover:text-white"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/75">
            Navigasi
          </h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="group inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/75">
            Jam Buka
          </h3>
          <ul className="mt-5 space-y-3">
            {site.hours.map((item) => (
              <li key={item.day} className="text-sm">
                <span className="block text-white/75">{item.day}</span>
                <span className="font-medium text-white">{item.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/75">
            Hubungi Kami
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-white/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-white" />
              <span>
                {site.address}
                <span className="mt-1 block text-xs text-white/60">
                  {site.addressNote}
                </span>
              </span>
            </li>
            <li>
              <a
                href={telHref(site.phone)}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone className="size-4 shrink-0 text-white" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={mailtoHref(site.email)}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail className="size-4 shrink-0 text-white" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref(site.whatsapp)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <MessageCircle className="size-4 shrink-0 text-white" />
                {site.whatsappDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x relative z-10 flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} RAIDER Gym. Seluruh hak cipta dilindungi.</p>
        <p>Latihan serius. Suasana bersahabat.</p>
      </div>

    </footer>
  )
}
