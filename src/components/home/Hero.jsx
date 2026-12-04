import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'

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
    <section className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-ink">
      <img
        src={images.exterior}
        alt="Tampak depan RAIDER Gym pada sore hari"
        className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-black/60" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-gradient-to-b from-black/80 via-black/25 to-black"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame/25 blur-[140px]"
      />

      <div className="container-x relative w-full pt-32 pb-40 sm:pt-36 sm:pb-44">
        <motion.div
          variants={container}
          initial={shouldReduceMotion ? false : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'show'}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.div variants={item} className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-emerald-400/80" />
            <p className="eyebrow text-[0.78rem] text-white/90">
              RAIDER GYM · CLUB
            </p>
            <span aria-hidden="true" className="h-px w-8 bg-emerald-400/80" />
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 text-[clamp(2.4rem,6.4vw,5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.045em]"
          >
            <span className="block text-white">Bangun Versi</span>
            <span className="block text-emerald-400">Terkuat Dirimu</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-[620px] text-pretty text-base leading-relaxed text-white/70 sm:text-[17px] sm:leading-[1.75]"
          >
            Peralatan lengkap, ruang latihan yang nyaman, dan komunitas yang
            mendukung — semua dalam satu gym lokal. Mulai dari level mana pun,
            hari ini.
          </motion.p>

          <motion.div variants={item} className="mt-9">
            <Button
              to="/contact"
              size="lg"
              className="px-8 py-4 shadow-[0_18px_44px_-18px_rgba(20,83,45,0.85)]"
            >
              Mulai Gym Sekarang
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 text-white/55"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.32em]">
          Scroll
        </span>
        <motion.span
          animate={
            shouldReduceMotion ? undefined : { y: [0, 6, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
          }
          className="grid size-9 place-items-center rounded-full border border-white/15"
        >
          <ChevronDown className="size-4" />
        </motion.span>
      </motion.div>
    </section>
  )
}
