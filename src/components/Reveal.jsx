import { motion } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion.js'

const EASE = [0.22, 1, 0.36, 1]

const VARIANTS = {
  fade: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
  },
  rise: {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  },
  stagger: {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  },
}

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export default function Reveal({
  as = 'div', variant = 'rise', delay = 0, className, children, ...rest
}) {
  const reduced = useReducedMotion()
  const Tag = motion[as] ?? motion.div

  if (reduced) {
    const Plain = as
    return <Plain className={className} {...rest}>{children}</Plain>
  }

  // `delay` has to be merged into the variant's own transition. Passing it as
  // a separate `transition` prop is silently ignored, because a transition
  // declared inside a variant wins over the prop — so every `delay={…}` on a
  // Reveal used to do nothing and its element entered with its siblings.
  const base = VARIANTS[variant]
  const variants = delay
    ? { ...base, show: { ...base.show, transition: { ...base.show.transition, delay } } }
    : base

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px' }}
      variants={variants}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Children of <Reveal variant="stagger"> must be RevealItem, never nested Reveal, because a nested Reveal sets its own trigger and breaks the stagger.
export function RevealItem({ as = 'div', className, children, ...rest }) {
  const reduced = useReducedMotion()
  const Tag = motion[as] ?? motion.div

  if (reduced) {
    const Plain = as
    return <Plain className={className} {...rest}>{children}</Plain>
  }

  return (
    <Tag className={className} variants={ITEM_VARIANTS} {...rest}>
      {children}
    </Tag>
  )
}
