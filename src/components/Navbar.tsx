import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { content, sections } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar({ theme, toggleTheme }: { theme: 'dark' | 'light'; toggleTheme: () => void }) {
  const active = useActiveSection()
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); document.getElementById('menu-toggle')?.focus() } }
    if (open) window.addEventListener('keydown', close)
    const media = window.matchMedia('(min-width: 768px)')
    const resize = () => { if (media.matches) setOpen(false) }
    media.addEventListener('change', resize)
    return () => { window.removeEventListener('keydown', close); media.removeEventListener('change', resize) }
  }, [open])
  return <motion.header className="nav-shell" initial={reduced ? false : { opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
    <nav className="navbar" aria-label="Main navigation">
      <a className="brand" href="#home" aria-label={`${content.name}, home`} onClick={() => setOpen(false)}><span>{content.initials}<i>.</i></span><span className="brand-slash">//</span></a>
      <div className="desktop-links">
        {sections.map(s => <a className={`nav-link ${active === s.id ? 'is-active' : ''}`} key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined}>
          {active === s.id && <motion.span className="nav-highlight" layoutId="nav-active" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 }} />}<span>{s.label}</span>
        </a>)}
      </div>
      <div className="nav-actions">
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          <AnimatePresence mode="wait" initial={false}><motion.span key={theme} initial={{ opacity: 0, rotate: -30 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 30 }} transition={{ duration: reduced ? 0 : 0.15 }}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</motion.span></AnimatePresence>
        </button>
        <button id="menu-toggle" className="icon-button mobile-toggle" type="button" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu">{open ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </nav>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduced ? 0 : 0.2 }}>
      {sections.map(s => <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined} onClick={() => { setOpen(false); document.getElementById(s.id)?.focus({ preventScroll: true }) }}>{s.label}<span>{active === s.id ? '●' : '↗'}</span></a>)}
    </motion.nav>}</AnimatePresence>
  </motion.header>
}
