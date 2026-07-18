import { motion } from 'framer-motion'
import { AnimatePresence } from 'framer-motion'
import ArtworkCard from '../components/ArtworkCard.jsx'
import { useGallery } from '../context/GalleryContext.jsx'
import { fadeUp } from '../utils/animations.js'

// Featured Artworks grid — renders whatever the active category filter
// (set in Categories section) has produced, with a smooth layout animation.
export default function FeaturedArtworks() {
  const { filteredArtworks } = useGallery()

  return (
    <section id="featured" className="relative py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <span className="section-eyebrow mb-4 block">Curated Selection</span>
          <h2 className="font-display text-5xl md:text-6xl text-white">Featured Artworks</h2>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredArtworks.map((art, i) => (
              <ArtworkCard key={art.id} artwork={art} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
