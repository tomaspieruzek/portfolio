import { useEffect, useState } from 'react'
import { sections } from '../data/content'

export function useActiveSection() {
  const [active, setActive] = useState<string>('home')
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = Math.min(window.innerHeight * 0.35, 240)
      let current: string = 'home'
      for (const { id } of sections) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) current = id
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); cancelAnimationFrame(frame) }
  }, [])
  return active
}
