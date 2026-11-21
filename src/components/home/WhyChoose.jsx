import { ArrowUpRight, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

import { images, whyChoose } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function WhyChoose() {
  return (
    <section className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-[2.2rem] border border-flame/25" />
              <div className="overflow-hidden rounded-[1.8rem]">
                <img
                  src={images.gym6}
                  alt="Area mesin strength RAIDER Gym"
                  className="aspect-[4/4.4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              <div className="absolute -bottom-7 -right-3 w-40 overflow-hidden rounded-2xl border-4 border-cream sm:-right-7 sm:w-52">
                <img
                  src={images.gym1}
                  alt="Rak dumbbell di RAIDER Gym"
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ink/80 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur-md">
                <Clock className="size-3.5 text-flame" />
                Buka 7 hari seminggu
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <SectionHeading
                eyebrow="Mengapa Raider"
                title={
                  <>
                    Dibangun untuk latihan
                    <br className="hidden sm:block" /> yang bertahan.
                  </>
                }
                description="Bukan sekadar tempat menaruh alat. RAIDER dirancang agar kamu betah datang, nyaman memulai, dan konsisten berkembang."
              />
            </Reveal>

            <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {whyChoose.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <Reveal key={feature.title} delay={index * 0.06}>
                    <div className="group">
                      <span className="grid size-11 place-items-center rounded-xl bg-flame/10 text-flame transition-colors duration-300 group-hover:bg-flame group-hover:text-ink">
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                      <h3 className="mt-4 text-[17px] font-bold text-ink">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                        {feature.description}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.1}>
              <Link
                to="/facilities"
                className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-flame/50 decoration-2 underline-offset-[6px] transition-colors hover:text-flame"
              >
                Lihat fasilitas lengkap
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
