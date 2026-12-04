import { ArrowUpRight, Check, Play } from 'lucide-react'

import { FacilityCard } from '../components/facilities/FacilityCard'
import { Gallery } from '../components/facilities/Gallery'
import { Cta } from '../components/home/Cta'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { facilities, images, site, supportingFacilities } from '../data/site'
import { whatsappHref } from '../lib/links'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Facilities() {
  useDocumentTitle('Facilities')

  return (
    <>
      <PageHero
        eyebrow="Facilities"
        crumb="Facilities"
        title={
          <>
            Semua yang kamu butuhkan
            <br className="hidden sm:block" /> untuk latihan.
          </>
        }
        description="Dari beban berat sampai sesi kardio ringan, RAIDER menyediakan area dan peralatan yang tertata agar setiap kunjungan terasa efektif."
        image={images.gym4}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            href={whatsappHref(site.whatsapp)}
            target="_blank"
            rel="noreferrer"
            size="lg"
          >
            Tanya Fasilitas
            <ArrowUpRight className="size-4" />
          </Button>
          <Button href="#galeri" variant="outline" size="lg">
            <Play className="size-3.5 fill-current" />
            Lihat Galeri
          </Button>
        </div>
      </PageHero>

      <section className="bg-cream py-20 sm:py-24 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Area Latihan"
              title="Ruang yang dirancang untuk fokus."
              description="Setiap area punya fungsi yang jelas. Kamu bisa latihan sesuai tujuan tanpa harus berebut alat atau bingung harus mulai dari mana."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, index) => (
              <Reveal key={facility.title} delay={(index % 3) * 0.07}>
                <FacilityCard facility={facility} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 sm:py-24 lg:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              theme="dark"
              eyebrow="Fasilitas Pendukung"
              title="Detail kecil yang bikin nyaman."
              description="Latihan yang baik didukung oleh hal-hal sederhana: tempat yang bersih, barang aman, dan ruang yang tidak pengap."
            />

            <ul className="mt-9 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {supportingFacilities.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-white/70"
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-flame/15 text-flame-soft">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-md text-xs leading-relaxed text-white/60">
              Ketersediaan fasilitas dapat berubah. Hubungi kami untuk
              memastikan kebutuhan spesifikmu sebelum berkunjung.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10">
              <video
                src={images.gymTour}
                poster={images.gym2}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Video suasana latihan di RAIDER Gym"
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-ink/65 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-70" />
                  <span className="relative inline-flex size-2 rounded-full bg-white" />
                </span>
                Gym Tour
              </div>
              <p className="absolute inset-x-0 bottom-0 p-5 text-xs text-white/70">
                Suasana ruang latihan RAIDER.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="galeri" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Gallery"
              title="Lihat lebih dekat."
              description="Beberapa sudut RAIDER Gym. Klik foto untuk melihat versi yang lebih besar."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-12">
            <Gallery />
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  )
}
