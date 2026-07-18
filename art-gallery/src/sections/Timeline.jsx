import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { fadeUp } from '../utils/animations.js'

const years = [
  { year: 2021, label: 'The First Frame', copy: 'LUMEN opens as a small archive of ten digital pieces.' },
  { year: 2022, label: 'Global Collective', copy: 'Artists from 14 countries join the permanent collection.' },
  { year: 2023, label: 'Immersive Rooms', copy: 'The first 3D exhibition spaces go live for visitors.' },
  { year: 2024, label: 'A Growing Wall', copy: 'Featured Artworks crosses 500 pieces, curated monthly.' },
  { year: 2025, label: 'Beyond Reality', copy: 'LUMEN redefines itself as a fully spatial gallery.' },
]

// Vertical timeline with a gold progress line that fills as the section
// scrolls through view, plus staggered node reveals.
export default function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.4'] })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="timeline" ref={ref} className="relative py-32 px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="section-eyebrow mb-4 block">Our Journey</span>
          <h2 className="font-display text-5xl md:text-6xl text-white">Gallery Timeline</h2>
        </motion.div>

        <div className="relative pl-10">
          <div className="absolute left-[7px] top-0 bottom-0 w-px bg-white/10" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[7px] top-0 w-px bg-gradient-to-b from-gold via-gold-light to-violet"
          />

          {years.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-16 last:mb-0"
            >
              <span className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-gold shadow-[0_0_16px_rgba(212,175,55,0.7)]" />
              <p className="font-mono-alt text-gold text-sm tracking-widest mb-1">{item.year}</p>
              <h3 className="font-display text-3xl text-white mb-2">{item.label}</h3>
              <p className="text-white/55 max-w-md">{item.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
