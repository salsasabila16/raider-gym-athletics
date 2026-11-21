import { Quote, Star } from 'lucide-react'

import { testimonials } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Testimonials() {
  return (
    <section className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="Cerita dari ruang latihan."
            description="Pengalaman member adalah bagian penting dari RAIDER. Berikut beberapa contoh testimoni untuk menggambarkan suasana gym."
            action={
              <span className="inline-flex items-center rounded-full border border-ink/10 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                Data demo
              </span>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.08}>
              <figure className="group flex h-full flex-col rounded-[1.5rem] border border-ink/8 bg-white p-6 shadow-[0_20px_50px_-40px_rgba(32,26,26,0.5)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-38px_rgba(32,26,26,0.55)] sm:p-7">
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-0.5 text-flame"
                    aria-label={`Rating ${testimonial.rating} dari 5`}
                  >
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="size-6 text-ink/10" />
                </div>

                <blockquote className="mt-5 flex-1">
                  <p className="text-[14.5px] leading-relaxed text-ink/75">
                    “{testimonial.quote}”
                  </p>
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/8 pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-ink text-[11px] font-bold tracking-wide text-white">
                    {testimonial.initial}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">{testimonial.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {testimonial.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-muted">
          Catatan: nama dan testimoni pada bagian ini adalah data dummy untuk
          keperluan demonstrasi, bukan ulasan pelanggan nyata.
        </p>
      </div>
    </section>
  )
}
