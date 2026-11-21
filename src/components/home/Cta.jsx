import { ArrowUpRight, MapPin } from 'lucide-react'

import { images } from '../../data/site'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

export function Cta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <img
        src={images.gym4}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        loading="lazy"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/70"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 top-1/2 -z-10 size-96 -translate-y-1/2 rounded-full bg-flame/20 blur-[120px]"
      />

      <div className="container-x py-20 sm:py-24 lg:py-28">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="eyebrow text-flame">Mulai hari ini</p>
          <h2 className="mt-5 text-[clamp(2.4rem,5.5vw,4.2rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-white">
            Waktunya mulai.
            <br />
            <span className="text-flame">Jangan tunda lagi.</span>
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/60">
            Satu kunjungan bisa jadi awal perubahan besar. Hubungi kami untuk
            bertanya, menjadwalkan kunjungan, atau langsung mendaftar.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/contact" size="lg">
              Daftar Sekarang
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
            <Button to="/peta" variant="outline" size="lg">
              <MapPin className="size-4" />
              Lihat Lokasi
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
