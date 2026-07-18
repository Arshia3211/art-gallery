import { useRef, Suspense, lazy } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi'
import useMousePosition from '../hooks/useMousePosition.js'

const Sculpture = lazy(() => import('../three/Sculpture.jsx'))

// Fullscreen hero: huge headline, animated gradient/particles background,
// mouse parallax on the copy block, and a rotating 3D sculpture on the right.
export default function Hero() {
  const sectionRef = useRef(null)
  const { x, y } = useMousePosition()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const parallaxX = typeof window !== 'undefined' ? (x / window.innerWidth - 0.5) * 20 : 0
  const parallaxY = typeof window !== 'undefined' ? (y / window.innerHeight - 0.5) * 20 : 0

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden noise-bg"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-void-950">
        <div className="absolute -top-1/3 -left-1/4 w-[600px] h-[600px] bg-gold-glow blur-3xl animate-float-slow" />
        <div className="absolute -bottom-1/3 -right-1/4 w-[700px] h-[700px] bg-violet-glow blur-3xl animate-float" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 26 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-gold/40 animate-float"
            style={{
              width: `${2 + (i % 4)}px`,
              height: `${2 + (i % 4)}px`,
              top: `${(i * 37) % 100}%`,
              left: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 6) * 0.7}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ y: y1, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-10 items-center w-full pt-24"
      >
        <motion.div
          style={{ transform: `translate(${parallaxX * -0.6}px, ${parallaxY * -0.6}px)` }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="section-eyebrow inline-block mb-6"
          >
            LUMEN — Digital Fine Art
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-white mb-8 break-words"
          >
            Experience{' '}
            <span className="text-gradient-gold italic">Art</span>
            <br />
            Beyond Reality
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="text-white/60 text-lg max-w-md mb-10 leading-relaxed"
          >
            Step into a curated gallery where light, motion, and imagination
            converge — a space built for artists who refuse to be flat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8 }}
          >
            <a
              href="#featured"
              data-cursor="view"
              className="group inline-flex items-center gap-3 bg-gold text-void-950 font-mono-alt text-xs tracking-[0.2em] uppercase px-8 py-4 rounded-full hover:bg-gold-light transition-colors"
            >
              Explore Gallery
              <HiArrowDown className="transition-transform group-hover:translate-y-1" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ transform: `translate(${parallaxX}px, ${parallaxY}px)` }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[300px] sm:h-[420px] md:h-[560px] order-first md:order-none"
        >
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-white/30 font-mono-alt text-xs">Loading sculpture…</div>}>
            <Sculpture />
          </Suspense>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="font-mono-alt text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="w-px h-8 bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  )
}
