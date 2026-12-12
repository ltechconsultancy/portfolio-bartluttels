import { ReactNode } from 'react'
import { motion, useReducedMotion, Variants } from 'framer-motion'

export const SPRING = { type: 'spring', stiffness: 520, damping: 34, mass: 0.6 } as const
export const SLAM = { type: 'spring', stiffness: 620, damping: 34, mass: 0.7 } as const

/* Start de animatie al ruim voordat het element in beeld komt, zodat snel scrollen nooit lege plekken laat zien. */
const VP = '0px 0px 35% 0px'

type Dir = 'up' | 'left' | 'right' | 'slam' | 'pop'

function variants(dir: Dir, rm: boolean): Variants {
  if (rm) return { hidden: { opacity: 1 }, show: { opacity: 1 } }
  switch (dir) {
    case 'left': return { hidden: { opacity: 0, x: -28, skewX: 4 }, show: { opacity: 1, x: 0, skewX: 0, transition: SPRING } }
    case 'right': return { hidden: { opacity: 0, x: 28, skewX: -4 }, show: { opacity: 1, x: 0, skewX: 0, transition: SPRING } }
    case 'slam': return { hidden: { opacity: 0, scale: 1.12, rotate: -3, y: 24 }, show: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: SLAM } }
    case 'pop': return { hidden: { opacity: 0, scale: 0.6, rotate: -8 }, show: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 700, damping: 26 } } }
    default: return { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: SPRING } }
  }
}

interface Props { children: ReactNode; dir?: Dir; delay?: number; className?: string; as?: 'div' | 'section' | 'li' | 'span'; amount?: number; style?: React.CSSProperties }

export default function Reveal({ children, dir = 'up', delay = 0, className, as = 'div', style }: Props) {
  const rm = !!useReducedMotion()
  const v = variants(dir, rm)
  const Tag = (motion as any)[as]
  return (
    <Tag className={className} style={style} variants={v} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0, margin: VP }} transition={{ delay: Math.min(delay, 0.1) }}>
      {children}
    </Tag>
  )
}

/* Stagger container: kinderen met variants 'hidden'/'show' komen na elkaar. */
export function Stagger({ children, className, gap = 0.08 }: { children: ReactNode; className?: string; gap?: number; amount?: number }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0, margin: VP }} variants={{ hidden: {}, show: { transition: { staggerChildren: Math.min(gap, 0.04) } } }}>
      {children}
    </motion.div>
  )
}

export function Item({ children, dir = 'up', className, as = 'div', style }: Omit<Props, 'delay' | 'amount'>) {
  const rm = !!useReducedMotion()
  const Tag = (motion as any)[as]
  return <Tag className={className} style={style} variants={variants(dir, rm)}>{children}</Tag>
}
