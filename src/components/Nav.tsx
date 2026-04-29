import { motion, useScroll, useTransform } from 'motion/react'
import { useState, useEffect } from 'react'

const NAV_ITEMS = [
  { name: 'About',    href: '#about'    },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills',   href: '#skills'   },
  { name: 'Contact',  href: '#contact'  },
]

export default function Nav() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 300], [0, 1])
  const y       = useTransform(scrollY, [0, 300], [-50, 0])
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const ids = ['about', 'projects', 'skills', 'contact']
      const found = ids.find((id) => {
        const el = document.getElementById(id)
        if (!el) return false
        const rect = el.getBoundingClientRect()
        return rect.top >= 0 && rect.top <= window.innerHeight * 0.5
      })
      if (found) setActive(found)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      style={{ opacity, y }}
      className="fixed top-8 left-1/2 -translate-x-1/2 z-40 hidden md:flex gap-8 items-center px-7 py-3 bg-charcoal/80 backdrop-blur-md border border-off-white/10 rounded-full"
      aria-label="Primary navigation"
    >
      {NAV_ITEMS.map(({ name, href }) => (
        <a
          key={name}
          href={href}
          className={`text-[11px] font-sans tracking-[0.14em] uppercase transition-colors duration-250 hover:text-mauve ${
            active === href.slice(1) ? 'text-mauve' : 'text-off-white/60'
          }`}
        >
          {name}
        </a>
      ))}
    </motion.nav>
  )
}
