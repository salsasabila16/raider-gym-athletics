import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Clock, MapPin } from 'lucide-react'

import { images, site, stats } from '../../data/site'
import { Button } from '../ui/Button'

export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.1 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-ink">
      <img
        src={images.exterior}
        alt="Tampak depan RAIDER Gym pada sore hari"
        className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-gradient-to-r from-ink via-ink/85 to-ink/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-gradient-to-t from-ink via-transparent to-ink/60"
      />
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/4 -z-10 size-[34rem] rounded-full bg-flame/15 blur-[160px]"
      />

      <div className="container-x relative w-full pb-10 pt-32 lg:pb-14">
        <motion.div
          variants={container}
          initial={shouldReduceMotion ? false : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'show'}
          className="max-w-3xl"
        >
          <motion.p variants={item} className="eyebrow text-flame">
            RAIDER GYM · FITNESS CLUB
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 text-[clamp(2.9rem,7.4vw,6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] text-white"
          >
            Bangun versi
            <br />
            <span className="text-flame">terkuat</span> dirimu.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base"
          >
            Peralatan lengkap, ruang latihan yang nyaman, dan komunitas yang
            mendukung—semua dalam satu gym lokal. Mulai dari level mana pun,
            hari ini.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button to="/contact" size="lg">
              Gabung Sekarang
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
            <Button to="/facilities" variant="outline" size="lg">
              Jelajahi Gym
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-7 sm:grid-cols-4 lg:mt-20"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/45">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-24 right-8 hidden w-52 rounded-2xl border border-white/15 bg-ink/55 p-4 backdrop-blur-md xl:block">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 size-4 shrink-0 text-flame" />
          <div>
            <p className="text-xs font-semibold text-white">Lokasi mudah dijangkau</p>
            <p className="mt-1 text-[11px] leading-relaxed text-white/50">
              Lihat peta dan petunjuk menuju gym.
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] text-white/50">
          <Clock className="size-3.5 text-flame" />
          {site.hours[0].day}, {site.hours[0].time}
        </div>
      </div>
    </section>
  )
}
