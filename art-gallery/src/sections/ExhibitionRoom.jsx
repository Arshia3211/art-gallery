import { lazy, Suspense, useRef, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { fadeUp } from '../utils/animations.js'

const ExhibitionRoomCanvas = lazy(() => import('../three/Room.jsx'))

// Virtual 3D exhibition room — visitors can drag to orbit around a ring of
// floating frames. Lazy-loaded since it's the heaviest section on the page.
export default function ExhibitionRoom() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
  // allow horizontal wheel to rotate the room quickly when pointer is over it
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const handleWheel = (e) => {
      // prefer explicit horizontal delta, but fall back to vertical when shift held
      const delta = e.deltaX || (e.shiftKey ? e.deltaY : 0)
      if (!delta) return
      e.preventDefault()
      // map wheel delta to a small progress delta; clamp later in Room
      const factor = 0.0009
      const next = Math.max(0, Math.min(1, scrollProgress.get() + delta * factor))
      scrollProgress.set(next)
    }

    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => el.removeEventListener('wheel', handleWheel)
  }, [sectionRef, scrollProgress])

  return (
    <section ref={sectionRef} id="exhibition" className="relative py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-12 max-w-2xl"
        >
          <span className="section-eyebrow mb-4 block">Step Inside</span>
          <h2 className="font-display text-5xl md:text-6xl text-white mb-4">The Exhibition Room</h2>
          <p className="text-white/50">Click and drag to look around. Scroll to zoom.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[420px] md:h-[620px] rounded-3xl overflow-hidden glass"
        >
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-white/30 font-mono-alt text-xs">
                Building the room…
              </div>
            }
          >
            <ExhibitionRoomCanvas scrollProgress={scrollProgress} />
          </Suspense>
          <div className="absolute bottom-4 left-4 font-mono-alt text-[10px] tracking-widest uppercase text-white/40">
            Orbit · Zoom · Explore
          </div>
        </motion.div>
      </div>
    </section>
  )
}
