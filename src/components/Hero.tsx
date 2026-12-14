import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { content } from '../data/content'
import { MagneticLink, ease } from './MotionPrimitives'

function TypingRole() {
  const reduced = useReducedMotion()
  const [word, setWord] = useState(0)
  const [length, setLength] = useState(content.roles[0].length)
  const [deleting, setDeleting] = useState(false)
  const current = content.roles[word] ?? content.role
  useEffect(() => {
    if (reduced || content.roles.length < 2) return
    const delay = deleting ? (length === 0 ? 240 : 40) : (length === current.length ? 1700 : 85)
    const timer = window.setTimeout(() => {
      if (!deleting && length === current.length) setDeleting(true)
      else if (deleting && length === 0) { setWord(w => (w + 1) % content.roles.length); setDeleting(false) }
      else setLength(n => n + (deleting ? -1 : 1))
    }, delay)
    return () => clearTimeout(timer)
  }, [current, deleting, length, reduced])
  return <div className="role-line"><span className="sr-only">{content.roles.join(' / ')}</span><span aria-hidden="true"><span className="role-prefix">&gt;_</span> {reduced ? content.roles[0] : current.slice(0, length)}<span className="typing-caret" /></span></div>
}

function NameLine({ word, offset = 0 }: { word: string; offset?: number }) {
  const reduced = useReducedMotion()
  return <span className="name-line" aria-hidden="true">{Array.from(word).map((letter, i) => <span className="letter-window" key={i}><motion.span initial={reduced ? false : { y: '110%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.68, delay: reduced ? 0 : 0.15 + (i + offset) * 0.045, ease: [...ease] }}>{letter}</motion.span></span>)}</span>
}

export default function Hero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const parallax = useTransform(scrollY, [0, 800], [0, 100])
  return <section id="home" tabIndex={-1} className="hero section-wrap">
    <div className="hero-grid-bg" aria-hidden="true" />
    <motion.div className="hero-aurora" aria-hidden="true" animate={reduced ? undefined : { x: [0, 28, -12, 0], y: [0, -22, 14, 0], scale: [1, 1.12, 0.96, 1] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} />
    <div className="hero-top eyebrow"><span><span className="status-square" /> PERSONAL PORTFOLIO</span><span className="hero-location"><MapPin size={14} /> {content.location.toUpperCase()}</span></div>
    <div className="hero-layout">
      <div className="hero-copy">
        <h1 className="hero-name"><span className="sr-only">{content.name}</span><NameLine word={content.firstName} /><NameLine word={content.lastName + "."} offset={content.firstName.length} /></h1>
        <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.65, duration: 0.6 }}>
          <TypingRole />
          <p className="hero-description">{content.tagline}</p>
          <div className="hero-actions"><MagneticLink href="#projects" primary>See my projects <ArrowUpRight size={18} /></MagneticLink><MagneticLink href="#contact">Contact me <ArrowDownRight size={18} /></MagneticLink></div>
        </motion.div>
      </div>
      <motion.div className="hero-art" style={{ y: reduced ? 0 : parallax }} initial={reduced ? false : { opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: reduced ? 0 : 0.2 }}>
        <div className="art-frame" aria-hidden="true">
          <div className="art-corner top-left"/><div className="art-corner top-right"/><div className="art-corner bottom-left"/><div className="art-corner bottom-right"/>
          <span className="art-label art-label-top">IDENTITY / 01</span><span className="art-label art-label-right">{content.initials} — PROFILE</span>
          <div className="art-orbits"><div className="orbit orbit-a"/><motion.div className="orbit orbit-b" animate={reduced ? undefined : { rotate: 360 }} transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}/><div className="orbit orbit-c"/><div className="orbit-cross horizontal"/><div className="orbit-cross vertical"/></div>
          <div className="avatar-core">
            <img
              src="/image.png"
              alt={content.name}
              className="hero-portrait"
            />
          </div>
          <span className="art-label art-label-bottom">{content.location.toUpperCase()} // {content.role.toUpperCase()}</span><div className="barcode"/>
        </div>
      </motion.div>
    </div>
    <div className="hero-bottom"><a href="#about" className="scroll-link"><motion.span animate={reduced ? undefined : { y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity }}><ArrowDown size={16}/></motion.span> SCROLL TO EXPLORE</a><span className="eyebrow">01 — 05</span></div>
  </section>
}
