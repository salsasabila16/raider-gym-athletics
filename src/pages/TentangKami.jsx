import { ArrowUpRight, Check, Eye, Quote, Target } from 'lucide-react'

import { Cta } from '../components/home/Cta'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { aboutStory, images, values, visionMission } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function TentangKami() {
  useDocumentTitle('Tentang Kami')

  return (
    <>
      <PageHero
        eyebrow="About Us"
        crumb="Tentang Kami"
        title={
          <>
            Lebih dari sekadar
            <br className="hidden sm:block" /> tempat latihan.
          </>
        }
        description="RAIDER adalah gym lokal yang dibangun untuk membuat latihan terasa lebih dekat, lebih nyaman, dan lebih mungkin dijalani oleh siapa pun."
        image={images.gym2}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/facilities" size="lg">
            Lihat Fasilitas
            <ArrowUpRight className="size-4" />
          </Button>
          <Button to="/contact" variant="outline" size="lg">
            Hubungi Kami
          </Button>
        </div>
      </PageHero>

      <section className="bg-cream py-20 sm:py-24 lg:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-[2.2rem] border border-flame/25" />
              <div className="overflow-hidden rounded-[1.8rem]">
                <img
                  src={images.gym3}
                  alt="Sudut area latihan RAIDER Gym"
                  loading="lazy"
                  className="aspect-[4/4.3] w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-7 -right-3 w-36 overflow-hidden rounded-2xl border-4 border-cream sm:-right-6 sm:w-48">
                <img
                  src={images.gym7}
                  alt="Area cable dan latihan fungsional RAIDER Gym"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="absolute left-5 top-5 rounded-full bg-ink/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                Sejak awal, untuk semua level
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Cerita Kami"
                title="Dimulai dari satu hal sederhana."
                description="Membuat gym yang tidak membuat orang baru merasa asing."
              />
            </Reveal>

            <div className="mt-7 space-y-4">
              {aboutStory.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.05 + index * 0.05}>
                  <p className="text-[14.5px] leading-relaxed text-muted">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <figure className="mt-8 border-l-2 border-flame pl-5">
                <Quote className="size-5 text-flame" />
                <blockquote className="mt-2 text-lg font-bold leading-snug tracking-tight text-ink">
                  “{aboutStory.quote}”
                </blockquote>
                <figcaption className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted">
                  {aboutStory.quoteNote}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="absolute left-0 top-1/4 -z-10 size-[28rem] rounded-full bg-flame/10 blur-[140px]"
        />
        <div className="container-x">
          <Reveal>
            <SectionHeading
              theme="dark"
              eyebrow="Visi & Misi"
              title="Arah yang kami tuju."
              description="Kami tidak mencoba menjadi gym terbesar. Kami ingin menjadi gym yang paling mudah dipercaya dan dikunjungi secara konsisten."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
            <Reveal>
              <div className="flex h-full flex-col rounded-[1.6rem] border border-flame/30 bg-flame/[0.07] p-7 sm:p-8">
                <span className="grid size-11 place-items-center rounded-xl bg-flame text-white">
                  <Eye className="size-5" strokeWidth={1.8} />
                </span>
                <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-flame-soft">
                  Visi
                </p>
                <p className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
                  {visionMission.vision}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-7 sm:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
                  Misi
                </p>
                <ul className="mt-5 space-y-4">
                  {visionMission.missions.map((mission, index) => (
                    <li
                      key={mission}
                      className="flex items-start gap-3.5 border-b border-white/8 pb-4 last:border-0 last:pb-0"
                    >
                      <span className="mt-0.5 text-[10px] font-bold tracking-[0.14em] text-flame-soft">
                        0{index + 1}
                      </span>
                      <span className="text-[13.5px] leading-relaxed text-white/70">
                        {mission}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Nilai-Nilai"
              title="Yang kami pegang setiap hari."
              description="Nilai ini bukan sekadar tulisan di dinding. Kami memakainya untuk mengambil keputusan tentang fasilitas, harga, dan pelayanan."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={index * 0.06}>
                  <div className="group flex h-full flex-col rounded-[1.4rem] border border-ink/8 bg-cream/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-flame/35 hover:bg-white hover:shadow-[0_24px_50px_-40px_rgba(0,0,0,0.5)]">
                    <span className="grid size-11 place-items-center rounded-xl bg-flame/10 text-flame transition-colors duration-300 group-hover:bg-flame group-hover:text-white">
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 text-[17px] font-bold text-ink">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-24 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Tujuan"
              title="Tiga hal yang ingin kami capai."
              description="Ukuran keberhasilan kami sederhana: semakin banyak orang yang kembali berlatih karena merasa cocok dengan RAIDER."
            />
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-3">
            {visionMission.goals.map((goal, index) => (
              <Reveal key={goal.title} delay={index * 0.07}>
                <div className="flex h-full flex-col border-t-2 border-ink/10 pt-5 transition-colors duration-300 hover:border-flame">
                  <span className="text-[11px] font-bold tracking-[0.18em] text-flame">
                    0{index + 1}
                  </span>
                  <div className="mt-3 flex items-center gap-2 text-ink">
                    <Target className="size-4 text-flame" />
                    <h3 className="text-base font-bold">{goal.title}</h3>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {goal.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 sm:pb-24 lg:pb-28">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.8rem] bg-ink">
              <img
                src={images.gym6}
                alt="Suasana area mesin strength RAIDER Gym"
                loading="lazy"
                className="h-full w-full object-cover opacity-60 sm:aspect-[21/9]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30"
              />
              <div className="absolute inset-0 flex flex-col justify-center p-7 sm:p-12">
                <p className="eyebrow text-white">Suasana Latihan</p>
                <h2 className="mt-4 max-w-md text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  Ruang yang sama, tujuan yang berbeda-beda.
                </h2>
                <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-white/60">
                  Ada yang datang untuk menambah kekuatan, ada yang ingin
                  bergerak lebih aktif. Semua bisa latihan berdampingan dengan
                  nyaman.
                </p>
                <div className="mt-6">
                  <Button to="/facilities" variant="secondary">
                    Jelajahi Fasilitas
                    <ArrowUpRight className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {[
                'Peralatan terawat',
                'Ruang latihan bersih',
                'Suasana bersahabat',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[12px] font-medium text-muted"
                >
                  <span className="grid size-5 place-items-center rounded-full bg-flame/10 text-flame">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  )
}
