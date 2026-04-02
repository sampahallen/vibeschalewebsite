import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const defaultVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * Drives reveal from useInView + animate (not whileInView) so IntersectionObserver
 * state can’t get out of sync after Strict Mode remounts.
 * Reduced motion: static wrapper, no opacity tricks.
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  variants = defaultVariants,
}) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const isInView = useInView(ref, {
    once: true,
    amount: 0.08,
    margin: '0px 0px 100px 0px',
  })

  if (reduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
