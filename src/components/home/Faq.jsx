import { faqs } from '../../data/site'
import { Accordion } from '../ui/Accordion'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Faq() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch lg:gap-16">
          <div className="flex flex-col">
            <Reveal>
              <SectionHeading
                eyebrow="FAQ"
                title="Pertanyaan yang sering muncul."
                description="Belum pernah ke RAIDER? Ini beberapa hal yang biasanya ditanyakan calon member sebelum bergabung."
              />
            </Reveal>
          </div>

          <Reveal delay={0.12} className="h-full">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
