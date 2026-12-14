import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Activity, Dumbbell, Gamepad2, Sparkles, Headphones } from 'lucide-react'
import { content } from '../data/content'
import { SectionHeading, Tilt, reveal, stagger } from './MotionPrimitives'
const icons = { run: Activity, fitness: Dumbbell, game: Gamepad2, anime: Sparkles, music: Headphones }
function Counter({ value }: { value: number | null }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [number, setNumber] = useState(0)
  useEffect(() => {
    if (!visible || value === null || reduced) return
    let frame = 0; const start = performance.now()
    const tick = (now: number) => { const p = Math.min((now-start)/850,1); setNumber(Math.round(value*(1-(1-p)**3))); if(p<1) frame=requestAnimationFrame(tick) }
    frame=requestAnimationFrame(tick); return () => cancelAnimationFrame(frame)
  }, [visible, value, reduced])
  return <span ref={ref}>{value === null ? '—' : reduced ? value : number}</span>
}
export default function About(){return <section id="about" tabIndex={-1} className="section-wrap content-section"><SectionHeading index="01 / ABOUT" title="Beyond the screen"/><div className="about-grid"><motion.div className="bio-panel" initial="hidden" whileInView="visible" viewport={{once:true}} variants={stagger}><motion.p variants={reveal} className="bio-text">{content.bio}</motion.p><motion.div variants={reveal} className="stats">{content.stats.map(s=><div key={s.label}><strong><Counter value={s.value}/></strong><span>{s.label}</span>{s.value===null&&<small>[PLACEHOLDER]</small>}</div>)}</motion.div></motion.div><motion.div className="hobbies" initial="hidden" whileInView="visible" viewport={{once:true}} variants={stagger}>{content.hobbies.map((h,i)=>{const Icon=icons[h.icon];return <motion.div key={h.label} variants={reveal}><Tilt className="hobby-card"><Icon size={24}/><span>{h.label}</span><small>0{i+1}</small></Tilt></motion.div>})}</motion.div></div></section>}
