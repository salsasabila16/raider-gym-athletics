import {
  ArrowUpRight,
  AtSign,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { ContactForm } from '../components/contact/ContactForm'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { images, site } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const channels = [
  {
    icon: Phone,
    label: 'Telepon',
    value: site.phoneDisplay,
    href: `tel:${site.phone.replace(/[^0-9+]/g, '')}`,
  },
  {
    icon: Mail,
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: AtSign,
    label: 'Instagram',
    value: site.instagramHandle,
    href: site.instagramUrl,
    external: true,
  },
]

const arrowClass =
  'size-4 shrink-0 text-ink/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flame'

function ChannelRow({ icon: Icon, label, value, href, external }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group flex flex-1 items-center gap-4 px-5 py-4 transition-colors hover:bg-cream/60 sm:px-6"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-flame/10 text-flame">
        <Icon className="size-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
          {label}
        </span>
        <span className="mt-0.5 block truncate text-sm font-semibold text-ink">
          {value}
        </span>
      </span>
      <ArrowUpRight className={arrowClass} />
    </a>
  )
}

export function Contact() {
  useDocumentTitle('Contact')

  return (
    <>
      <PageHero
        eyebrow="Contact"
        crumb="Contact"
        title={
          <>
            Mari mulai
            <br className="hidden sm:block" /> percakapan.
          </>
        }
        description="Punya pertanyaan tentang membership, fasilitas, atau jadwal? Hubungi tim RAIDER melalui kanal yang paling nyaman untukmu."
        image={images.gym7}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            size="lg"
          >
            <MessageCircle className="size-4" />
            Chat via WhatsApp
          </Button>
          <Button to="/peta" variant="outline" size="lg">
            <MapPin className="size-4" />
            Lihat Lokasi
          </Button>
        </div>
      </PageHero>

      <section className="bg-cream py-20 sm:py-24 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Hubungi Kami"
              title="Kami siap membantu."
              description="Pilih kanal yang paling sesuai. Untuk pertanyaan cepat, WhatsApp adalah cara tercepat untuk terhubung dengan tim kami."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch lg:gap-8">
            <div className="flex flex-col gap-5">
              <Reveal delay={0.04}>
                <div className="relative overflow-hidden rounded-[1.6rem] bg-ink p-6 text-white sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-flame/15 blur-[70px]"
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-4">
                      <span className="grid size-11 place-items-center rounded-xl bg-flame/15 text-flame-soft">
                        <MessageCircle className="size-5" />
                      </span>
                      <span className="rounded-full border border-flame/25 bg-flame/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-flame-soft">
                        Respons cepat
                      </span>
                    </div>
                    <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/65">
                      WhatsApp RAIDER
                    </p>
                    <p className="mt-1 text-xl font-bold tracking-tight">
                      {site.whatsappDisplay}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/65">
                      Balasan mengikuti jam operasional gym.
                    </p>
                    <a
                      href={`https://wa.me/${site.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-flame px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a6b3a]"
                    >
                      Mulai chat
                      <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <ul className="flex flex-1 flex-col divide-y divide-ink/8 overflow-hidden rounded-[1.6rem] border border-ink/8 bg-white">
                  {channels.map((channel) => (
                    <li key={channel.label} className="flex flex-1">
                      <ChannelRow {...channel} />
                    </li>
                  ))}
                  <li className="flex flex-1">
                    <Link
                      to="/peta"
                      className="group flex flex-1 items-center gap-4 px-5 py-4 transition-colors hover:bg-cream/60 sm:px-6"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-flame/10 text-flame">
                        <MapPin className="size-[18px]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
                          Lokasi
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-semibold text-ink">
                          Lihat alamat & petunjuk arah
                        </span>
                      </span>
                      <ArrowUpRight className={arrowClass} />
                    </Link>
                  </li>
                </ul>
              </Reveal>

            </div>

            <Reveal delay={0.1} className="h-full">
              <ContactForm />
            </Reveal>
          </div>

                    <Reveal delay={0.12}>
            <div className="mt-6 flex flex-col gap-6 rounded-[1.6rem] border border-ink/8 bg-white px-5 py-5 sm:px-6 lg:mt-8 lg:flex-row lg:items-center lg:gap-10 lg:px-8 lg:py-6">
              <div className="flex shrink-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-flame/10 text-flame">
                  <Clock className="size-[18px]" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
                    Jam Operasional
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    Buka setiap hari
                  </p>
                </div>
              </div>
              <dl className="grid flex-1 gap-x-8 gap-y-3 sm:grid-cols-3">
                {site.hours.map((item, index) => (
                  <div
                    key={item.day}
                    className={`flex items-baseline justify-between gap-4 border-b border-ink/8 pb-3 sm:flex-col sm:items-start sm:gap-1 sm:border-b-0 sm:pb-0 ${
                      index > 0 ? 'sm:border-l sm:border-ink/8 sm:pl-6' : ''
                    }`}
                  >
                    <dt className="text-[12px] text-muted">{item.day}</dt>
                    <dd className="text-sm font-semibold text-ink">{item.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
