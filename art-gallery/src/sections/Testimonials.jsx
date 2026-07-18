import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiStar, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { useGallery } from '../context/GalleryContext.jsx'
import { fadeUp } from '../utils/animations.js'

// Auto-advancing testimonial carousel with manual controls and directional
// slide animation.
export default function Testimonials() {
  const { testimonials } = useGallery()
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const next = useCallback(() => {
    setDirection(1)
    setIndex((i) => (i + 1) % testimonials.length)
  }, [testimonials.length])

  const prev = () => {
    setDirection(-1)
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [next])

  const current = testimonials[index]
  if (!current) return null

  return (
    <section className="relative py-32 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 bg-violet-glow opacity-30 pointer-events-none" />
      <div className="max-w-3xl mx-auto relative">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="section-eyebrow mb-4 block">Voices</span>
          <h2 className="font-display text-5xl md:text-6xl text-white">What Visitors Say</h2>
        </motion.div>

        <div className="relative glass rounded-3xl p-6 sm:p-10 md:p-14 min-h-[280px] flex items-center">
          <button
            onClick={prev}
            className="absolute left-1 sm:left-3 md:-left-14 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-gold transition-colors z-10"
            aria-label="Previous testimonial"
          >
            <HiChevronLeft size={18} />
          </button>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center w-full px-6 sm:px-10"
            >
              <div className="flex justify-center gap-1 mb-6 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <HiStar key={i} className={i < current.rating ? 'opacity-100' : 'opacity-20'} />
                ))}
              </div>
              <p className="font-display text-2xl md:text-3xl text-white/90 leading-snug mb-8">
                “{current.review}”
              </p>
              <img
                src={current.photo}
                alt={current.name}
                className="w-14 h-14 rounded-full mx-auto mb-3 ring-2 ring-gold/30"
              />
              <p className="text-white font-medium">{current.name}</p>
              <p className="font-mono-alt text-xs text-white/40 tracking-wide">{current.role}</p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={next}
            className="absolute right-1 sm:right-3 md:-right-14 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-gold transition-colors z-10"
            aria-label="Next testimonial"
          >
            <HiChevronRight size={18} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => {
                setDirection(i > index ? 1 : -1)
                setIndex(i)
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-gold' : 'w-1.5 bg-white/20'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
