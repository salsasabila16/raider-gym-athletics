import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'

export function Accordion({ items, defaultOpen = 0, flush = false, className = '' }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)

  return (
    <div
      className={`divide-y divide-ink/10 ${flush ? '' : 'border-y border-ink/10'} ${className}`}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `faq-panel-${index}`
        const buttonId = `faq-button-${index}`

        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className="flex items-baseline gap-4">
                  <span
                    className={`text-[10px] font-bold tracking-[0.18em] transition-colors ${
                      isOpen ? 'text-flame' : 'text-ink/50'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span
                    className={`text-[15px] font-semibold leading-snug transition-colors sm:text-base ${
                      isOpen ? 'text-flame' : 'text-ink group-hover:text-flame'
                    }`}
                  >
                    {item.question}
                  </span>
                </span>
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? 'rotate-45 border-flame bg-flame text-white'
                      : 'border-ink/15 text-ink group-hover:border-flame group-hover:text-flame'
                  }`}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-xl pb-6 pl-[2.1rem] text-[13.5px] leading-relaxed text-muted sm:text-sm">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
