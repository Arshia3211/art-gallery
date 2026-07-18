import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineMenu, HiX } from 'react-icons/hi'
import ScrollProgress from './ScrollProgress.jsx'

const links = [
  { label: 'Gallery', href: '#featured' },
  { label: 'Categories', href: '#categories' },
  { label: 'Exhibition', href: '#exhibition' },
  { label: 'Artists', href: '#artists' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#footer' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <ScrollProgress />
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3 glass-strong' : 'py-6 bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          <a href="#top" className="font-display text-2xl tracking-widest text-gradient-gold" data-cursor="view">
            LUMEN
          </a>

          <ul className="hidden md:flex items-center gap-9">
            {links.map((link) => (
              <li key={link.label} className="relative group">
                <a
                  href={link.href}
                  className="font-mono-alt text-[11px] tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </li>
            ))}
          </ul>

          <button
            className="md:hidden text-2xl text-white"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <HiOutlineMenu />
          </button>

          <a
            href="#featured"
            className="hidden md:inline-block font-mono-alt text-[11px] tracking-[0.2em] uppercase border border-gold/50 text-gold px-5 py-2 rounded-full hover:bg-gold hover:text-void-950 transition-colors"
          >
            Explore
          </a>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[70] bg-void-950/98 backdrop-blur-xl flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="font-display text-2xl text-gradient-gold">LUMEN</span>
              <button onClick={() => setOpen(false)} className="text-3xl text-white" aria-label="Close menu">
                <HiX />
              </button>
            </div>
            <ul className="flex flex-col gap-6">
              {links.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-4xl text-white/90 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
