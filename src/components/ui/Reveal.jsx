import { motion, useReducedMotion } from 'framer-motion'

import { EASE_OUT } from '../../constants/motion'

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  once = true,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}
