import { useRef, ReactNode, PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

/* Magnetische knop: trekt een stukje richting de muis (alleen fine pointer, niet bij reduced motion). */
export default function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const rm = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 320, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 320, damping: 18, mass: 0.4 })
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (rm || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.div ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ x: sx, y: sy, display: 'inline-block' }}>
      {children}
    </motion.div>
  )
}
