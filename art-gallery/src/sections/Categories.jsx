import { motion } from 'framer-motion'
import { useGallery } from '../context/GalleryContext.jsx'
import { fadeUp, staggerContainer } from '../utils/animations.js'

// Category filter pills. Selecting one updates GalleryContext, which the
// FeaturedArtworks grid consumes and animates via layout transitions.
export default function Categories() {
  const { categories, activeCategory, setActiveCategory } = useGallery()

  return (
    <section id="categories" className="relative px-6 md:px-10 -mt-6 mb-10">
      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto flex flex-wrap gap-3"
      >
        {categories.map((cat) => {
          const active = activeCategory === cat.id
          return (
            <motion.button
              key={cat.id}
              variants={fadeUp}
              onClick={() => setActiveCategory(cat.id)}
              data-cursor="view"
              className={`font-mono-alt text-xs tracking-[0.15em] uppercase px-5 py-2.5 rounded-full border transition-all duration-300 ${
                active
                  ? 'bg-gold text-void-950 border-gold'
                  : 'border-white/15 text-white/60 hover:border-gold/50 hover:text-gold'
              }`}
            >
              {cat.label}
            </motion.button>
          )
        })}
      </motion.div>
    </section>
  )
}
