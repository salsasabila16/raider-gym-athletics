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

const infoCards = [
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
        <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Hubungi Kami"
                title="Kami siap membantu."
                description="Pilih kanal yang paling sesuai. Untuk pertanyaan cepat, WhatsApp adalah cara tercepat untuk terhubung dengan tim kami."
              />
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-8 overflow-hidden rounded-[1.5rem] bg-ink p-6 text-white sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-flame/15 text-flame">
                    <MessageCircle className="size-5" />
                  </span>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                    Respons cepat
                  </span>
                </div>
                <p className="mt-4 text-lg font-bold">WhatsApp RAIDER</p>
                <p className="mt-1 text-sm text-white/55">{site.whatsappDisplay}</p>
                <p className="mt-3 text-xs leading-relaxed text-white/40">
                  Balasan mengikuti jam operasional gym. Nomor ini adalah
                  placeholder dan dapat diganti dengan nomor bisnis asli.
                </p>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-[#b2e600]"
                >
                  Buka WhatsApp
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </Reveal>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {infoCards.map((card, index) => {
                const Icon = card.icon
                return (
                  <Reveal key={card.label} delay={0.08 + index * 0.05}>
                    <a
                      href={card.href}
                      {...(card.external
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                      className="group flex h-full flex-col rounded-[1.2rem] border border-ink/8 bg-white p-5 transition-colors hover:border-flame/40"
                    >
                      <div className="flex items-center justify-between">
                        <span className="grid size-9 place-items-center rounded-lg bg-flame/10 text-flame">
                          <Icon className="size-4" />
                        </span>
                        <ArrowUpRight className="size-4 text-ink/20 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-flame" />
                      </div>
                      <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
                        {card.label}
                      </p>
                      <p className="mt-1 break-all text-sm font-semibold text-ink">
                        {card.value}
                      </p>
                    </a>
                  </Reveal>
                )
              })}

              <Reveal delay={0.18}>
                <Link
                  to="/peta"
                  className="group flex h-full flex-col rounded-[1.2rem] border border-ink/8 bg-white p-5 transition-colors hover:border-flame/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-9 place-items-center rounded-lg bg-flame/10 text-flame">
                      <MapPin className="size-4" />
                    </span>
                    <ArrowUpRight className="size-4 text-ink/20 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-flame" />
                  </div>
                  <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
                    Lokasi
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                    Lihat alamat & petunjuk arah
                  </p>
                </Link>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="mt-5 rounded-[1.2rem] border border-ink/8 bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-flame/10 text-flame">
                    <Clock className="size-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
                      Jam Operasional
                    </p>
                    <p className="text-sm font-semibold text-ink">
                      Buka setiap hari
                    </p>
                  </div>
                </div>
                <dl className="mt-4 divide-y divide-ink/8">
                  {site.hours.map((item) => (
                    <div
                      key={item.day}
                      className="flex items-center justify-between gap-4 py-2 text-[13px]"
                    >
                      <dt className="text-muted">{item.day}</dt>
                      <dd className="font-semibold text-ink">{item.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <p className="mt-5 text-[11px] leading-relaxed text-muted">
              Catatan: nomor telepon, email, dan akun sosial pada halaman ini
              adalah placeholder. Sesuaikan melalui{' '}
              <code className="rounded bg-ink/5 px-1.5 py-0.5 text-[10px]">
                src/data/site.js
              </code>
              .
            </p>
          </div>

          <Reveal delay={0.12}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
