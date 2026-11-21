import {
  ArrowUpRight,
  Check,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react'

import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { images, locationDetails, site } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Peta() {
  useDocumentTitle('Peta & Lokasi')

  return (
    <>
      <PageHero
        eyebrow="Our Location"
        crumb="Peta"
        title={
          <>
            Temukan
            <br className="hidden sm:block" /> RAIDER.
          </>
        }
        description="Lokasi gym, patokan sekitar, dan petunjuk arah dalam satu halaman. Buka peta untuk mendapatkan rute paling akurat dari tempat Anda."
        image={images.exterior}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            href={site.mapLink}
            target="_blank"
            rel="noreferrer"
            size="lg"
          >
            <Navigation className="size-4" />
            Buka di Google Maps
          </Button>
          <Button to="/contact" variant="outline" size="lg">
            <MessageCircle className="size-4" />
            Hubungi Kami
          </Button>
        </div>
      </PageHero>

      <section className="bg-cream py-20 sm:py-24 lg:py-28">
        <div className="container-x grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[1.5rem] border border-ink/8 bg-white shadow-[0_24px_60px_-45px_rgba(32,26,26,0.5)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/8 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-flame/10 text-flame">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">RAIDER Gym</p>
                    <p className="text-[11px] text-muted">Peta lokasi</p>
                  </div>
                </div>
                <a
                  href={site.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-flame transition-colors hover:text-[#b2e600]"
                >
                  Buka aplikasi
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>

              <iframe
                title="Peta lokasi RAIDER Gym"
                src={site.mapEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0 sm:h-[440px] lg:h-[500px]"
              />

              <div className="flex items-start gap-2.5 border-t border-ink/8 bg-cream/50 px-5 py-4 text-[11px] leading-relaxed text-muted sm:px-6">
                <Info className="mt-0.5 size-3.5 shrink-0 text-flame" />
                <p>
                  Peta menggunakan kueri lokasi yang dapat diganti. Sesuaikan
                  alamat dan koordinat melalui{' '}
                  <code className="rounded bg-ink/5 px-1.5 py-0.5 text-[10px]">
                    src/data/site.js
                  </code>
                  .
                </p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={0.06}>
              <div className="rounded-[1.5rem] bg-ink p-6 text-white sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-flame/15 text-flame">
                    <MapPin className="size-5" />
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/60">
                    Alamat
                  </span>
                </div>
                <h2 className="mt-5 text-xl font-bold leading-snug">
                  {site.address}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  {site.landmark}
                </p>
                <p className="mt-4 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-white/35">
                  {site.addressNote}
                </p>
                <a
                  href={site.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-flame transition-colors hover:text-flame-soft"
                >
                  Lihat rute
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-[1.5rem] border border-ink/8 bg-white p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-flame/10 text-flame">
                    <Clock className="size-5" />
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

            <Reveal delay={0.18}>
              <div className="flex flex-col gap-3 rounded-[1.5rem] border border-ink/8 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
                    Masih ragu arahnya?
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    Tim kami siap memandu.
                  </p>
                </div>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-flame px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-[#b2e600]"
                >
                  <MessageCircle className="size-3.5" />
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Petunjuk Arah"
                title="Cara sampai ke RAIDER."
                description="Ikuti langkah sederhana berikut. Untuk rute paling akurat, selalu mulai dari Google Maps karena titik awal Anda bisa berbeda-beda."
              />
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {locationDetails.directions.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.06}>
                  <div className="group flex h-full flex-col rounded-[1.2rem] border border-ink/8 bg-cream/50 p-5 transition-colors duration-300 hover:border-flame/40 hover:bg-white">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-flame">
                      0{index + 1}
                    </span>
                    <h3 className="mt-3 text-[15px] font-bold leading-snug text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-[2rem] border border-flame/20" />
              <div className="overflow-hidden rounded-[1.6rem]">
                <img
                  src={images.location}
                  alt="Gapura Yonif R 323 Buaya Putih Kostrad sebagai patokan menuju RAIDER Gym"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="mt-5 rounded-[1.6rem] border border-ink/8 bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-flame/10 text-flame">
                    <Phone className="size-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
                      Butuh bantuan?
                    </p>
                    <p className="text-sm font-semibold text-ink">
                      {site.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  {locationDetails.note}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="absolute -right-24 top-0 -z-10 size-96 rounded-full bg-flame/12 blur-[130px]"
        />
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeading
              theme="dark"
              eyebrow="Sebelum Berangkat"
              title="Datang dengan siap."
              description="Kunjungan pertama sebaiknya tidak terburu-buru. Sisihkan waktu untuk melihat area, bertanya ke tim, dan mencoba suasana latihan."
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                size="lg"
              >
                <Navigation className="size-4" />
                Buka Rute
              </Button>
              <Button to="/facilities" variant="outline" size="lg">
                Lihat Fasilitas
                <ArrowUpRight className="size-4" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {locationDetails.arrivalTips.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 rounded-[1.1rem] border border-white/10 bg-white/[0.04] p-4 text-[13px] leading-relaxed text-white/70"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-flame/15 text-flame">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}
