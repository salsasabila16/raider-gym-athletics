import { ArrowUpRight, Check } from 'lucide-react'

import { memberships } from '../../data/site'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Memberships() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '96px 100%',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 -z-10 size-[30rem] rounded-full bg-flame/10 blur-[140px]"
      />

      <div className="container-x">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Membership"
            title="Pilih ritme latihanmu."
            description="Tidak semua orang butuh paket yang sama. Mulai dari kunjungan singkat, rutinitas bulanan, sampai komitmen setahun penuh."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {memberships.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.08}>
              <div
                className={`relative flex h-full flex-col rounded-[1.6rem] border p-6 transition-transform duration-300 sm:p-7 ${
                  plan.highlighted
                    ? 'border-flame bg-flame text-ink shadow-[0_30px_70px_-40px_rgba(198,255,0,0.9)] lg:-translate-y-3'
                    : 'border-white/10 bg-white/[0.03] text-white hover:-translate-y-1 hover:border-white/20'
                }`}
              >
                {plan.badge ? (
                  <span className="absolute right-5 top-5 rounded-full bg-ink px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
                    {plan.badge}
                  </span>
                ) : null}

                <p
                  className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
                    plan.highlighted ? 'text-ink/60' : 'text-flame'
                  }`}
                >
                  Paket {plan.name}
                </p>

                <div className="mt-6 flex items-end gap-1.5">
                  <span
                    className={`mb-1.5 text-sm font-semibold ${
                      plan.highlighted ? 'text-ink/60' : 'text-white/50'
                    }`}
                  >
                    Rp
                  </span>
                  <span className="text-4xl font-extrabold tracking-tight">
                    {plan.price}
                  </span>
                  <span
                    className={`mb-1.5 text-xs font-medium ${
                      plan.highlighted ? 'text-ink/60' : 'text-white/45'
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <p
                  className={`mt-2 text-sm ${
                    plan.highlighted ? 'text-ink/70' : 'text-white/55'
                  }`}
                >
                  {plan.description}
                </p>

                <div
                  className={`my-6 h-px w-full ${
                    plan.highlighted ? 'bg-ink/15' : 'bg-white/10'
                  }`}
                />

                <ul className="flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2.5 text-[13.5px] leading-snug ${
                        plan.highlighted ? 'text-ink/80' : 'text-white/65'
                      }`}
                    >
                      <span
                        className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full ${
                          plan.highlighted
                            ? 'bg-ink/15 text-ink'
                            : 'bg-flame/15 text-flame'
                        }`}
                      >
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  to="/contact"
                  variant={plan.highlighted ? 'secondary' : 'outline'}
                  className="mt-8 w-full"
                >
                  Tanya Paket {plan.name}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-xs leading-relaxed text-white/35">
            Harga di atas adalah data contoh untuk keperluan demonstrasi.
            Hubungi kami untuk paket, promo, dan ketentuan terbaru.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
