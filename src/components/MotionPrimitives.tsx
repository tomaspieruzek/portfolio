import { motion, useMotionValue, useReducedMotion, useSpring, type Variants } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'

export const ease = [0.22, 1, 0.36, 1] as const
export const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [...ease] } }
}
export const stagger: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }

export function SectionHeading({ index, title, description }: { index: string; title: string; description?: string }) {
  return <motion.header className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
    <motion.div variants={reveal} className="eyebrow"><span className="status-square" /> {index}</motion.div>
    <motion.h2 variants={reveal}>{title}<span className="accent-dot">.</span></motion.h2>
    {description && <motion.p variants={reveal}>{description}</motion.p>}
  </motion.header>
}

export function MagneticLink({ href, children, primary = false }: { href: string; children: ReactNode; primary?: boolean }) {
  const reduced = useReducedMotion()
  const x = useSpring(0, { stiffness: 260, damping: 20 })
  const y = useSpring(0, { stiffness: 260, damping: 20 })
  function move(e: MouseEvent<HTMLAnchorElement>) {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.15)
    y.set((e.clientY - r.top - r.height / 2) * 0.22)
  }
  return <motion.a href={href} className={`action ${primary ? 'action-primary' : 'action-secondary'}`} style={{ x, y }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }} whileTap={reduced ? undefined : { scale: 0.97 }}>{children}</motion.a>
}

export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  const rx = useSpring(0, { stiffness: 220, damping: 24 })
  const ry = useSpring(0, { stiffness: 220, damping: 24 })
  const glowX = useMotionValue(0)
  const glowY = useMotionValue(0)
  function move(e: MouseEvent<HTMLDivElement>) {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top
    rx.set((0.5 - y / r.height) * 10)
    ry.set((x / r.width - 0.5) * 10)
    glowX.set(x - 110); glowY.set(y - 110)
  }
  return <motion.div className={`tilt ${className}`} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }} onMouseMove={move} onMouseLeave={() => { rx.set(0); ry.set(0) }}>
    {!reduced && <motion.div aria-hidden="true" className="tilt-glow" style={{ x: glowX, y: glowY }} />}
    <div className="tilt-content">{children}</div>
  </motion.div>
}
