import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import { images } from '../../data/site'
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
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-ink">
      <img
        src={images.exterior}
        alt="Tampak depan RAIDER Gym pada sore hari"
        className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-ink/65"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-gradient-to-t from-ink via-ink/20 to-ink/80"
      />

      <div className="container-x relative w-full py-24">
        <motion.div
          variants={container}
          initial={shouldReduceMotion ? false : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'show'}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.p variants={item} className="eyebrow text-[0.8rem] text-white">
            RAIDER GYM · CLUB
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 max-w-[18ch] text-balance text-[clamp(2.1rem,4.8vw,3.9rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-white"
          >
            Bangun Versi Terkuat Dirimu
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-[700px] text-balance text-base leading-relaxed text-white/65 sm:text-[17px] sm:leading-[1.75]"
          >
            Peralatan lengkap, ruang latihan yang nyaman, dan komunitas yang
            mendukung—semua dalam satu gym lokal. Mulai dari level mana pun,
            hari ini.
          </motion.p>

          <motion.div variants={item} className="mt-9">
            <Button to="/contact" size="lg">
              Gabung Sekarang
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
