import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'

import { gallery } from '../../data/site'

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const isOpen = activeIndex !== null

  const close = useCallback(() => setActiveIndex(null), [])
  const next = useCallback(() => {
    setActiveIndex((index) => (index === null ? null : (index + 1) % gallery.length))
  }, [])
  const prev = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? null : (index - 1 + gallery.length) % gallery.length,
    )
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') prev()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, close, next, prev])

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {gallery.map((photo, index) => (
          <button
            key={`${photo.caption}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Perbesar foto ${photo.caption}`}
            className="group relative block w-full overflow-hidden rounded-[1.2rem] text-left"
          >
            <img
              src={photo.image}
              alt={photo.caption}
              loading="lazy"
              className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
              <span className="text-xs font-semibold text-white">
                {photo.caption}
              </span>
              <span className="grid size-7 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                <ZoomIn className="size-3.5" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-ink/95 p-4 backdrop-blur-md sm:p-8"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Galeri foto RAIDER Gym"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Tutup galeri"
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:right-8 sm:top-8"
            >
              <X className="size-5" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                prev()
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:left-8"
            >
              <ChevronLeft className="size-5" />
            </button>

            <motion.figure
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[85vh] w-full max-w-5xl"
            >
              <img
                src={gallery[activeIndex].image}
                alt={gallery[activeIndex].caption}
                className="max-h-[75vh] w-full rounded-xl object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-white/70">
                {gallery[activeIndex].caption}
                <span className="ml-2 text-white/35">
                  {activeIndex + 1} / {gallery.length}
                </span>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                next()
              }}
              aria-label="Foto berikutnya"
              className="absolute right-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:right-8"
            >
              <ChevronRight className="size-5" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
