import { ArrowUpRight, MessageCircle } from 'lucide-react'

import { faqs, site } from '../../data/site'
import { Accordion } from '../ui/Accordion'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Faq() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="FAQ"
                title="Pertanyaan yang sering muncul."
                description="Belum pernah ke RAIDER? Ini beberapa hal yang biasanya ditanyakan calon member sebelum bergabung."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 overflow-hidden rounded-[1.5rem] bg-ink p-6 text-white sm:p-7">
                <span className="grid size-10 place-items-center rounded-xl bg-flame/15 text-flame-soft">
                  <MessageCircle className="size-5" />
                </span>
                <p className="mt-4 text-lg font-bold leading-snug">
                  Masih ada yang ingin ditanyakan?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Tim RAIDER siap membantu memilih paket dan menjawab pertanyaan
                  seputar fasilitas.
                </p>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-flame-soft transition-colors hover:text-white"
                >
                  Chat via WhatsApp
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
