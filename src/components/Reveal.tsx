import { ReactNode } from 'react'
import { motion, useReducedMotion, Variants } from 'framer-motion'

export const SPRING = { type: 'spring', stiffness: 260, damping: 24, mass: 0.9 } as const
export const SLAM = { type: 'spring', stiffness: 420, damping: 26, mass: 1 } as const

type Dir = 'up' | 'left' | 'right' | 'slam' | 'pop'

function variants(dir: Dir, rm: boolean): Variants {
  if (rm) return { hidden: { opacity: 1 }, show: { opacity: 1 } }
  switch (dir) {
    case 'left': return { hidden: { opacity: 0, x: -48, skewX: 6 }, show: { opacity: 1, x: 0, skewX: 0, transition: SPRING } }
    case 'right': return { hidden: { opacity: 0, x: 48, skewX: -6 }, show: { opacity: 1, x: 0, skewX: 0, transition: SPRING } }
    case 'slam': return { hidden: { opacity: 0, scale: 1.12, rotate: -3, y: 24 }, show: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: SLAM } }
    case 'pop': return { hidden: { opacity: 0, scale: 0.6, rotate: -8 }, show: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 500, damping: 20 } } }
    default: return { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: SPRING } }
  }
}

interface Props { children: ReactNode; dir?: Dir; delay?: number; className?: string; as?: 'div' | 'section' | 'li' | 'span'; amount?: number; style?: React.CSSProperties }

export default function Reveal({ children, dir = 'up', delay = 0, className, as = 'div', amount = 0.3, style }: Props) {
  const rm = !!useReducedMotion()
  const v = variants(dir, rm)
  const Tag = (motion as any)[as]
  return (
    <Tag className={className} style={style} variants={v} initial="hidden" whileInView="show" viewport={{ once: true, amount }} transition={{ delay }}>
      {children}
    </Tag>
  )
}

/* Stagger container: kinderen met variants 'hidden'/'show' komen na elkaar. */
export function Stagger({ children, className, gap = 0.08, amount = 0.25 }: { children: ReactNode; className?: string; gap?: number; amount?: number }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount }} variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}>
      {children}
    </motion.div>
  )
}

export function Item({ children, dir = 'up', className, as = 'div', style }: Omit<Props, 'delay' | 'amount'>) {
  const rm = !!useReducedMotion()
  const Tag = (motion as any)[as]
  return <Tag className={className} style={style} variants={variants(dir, rm)}>{children}</Tag>
}
