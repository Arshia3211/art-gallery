import { motion } from 'framer-motion'
import { useGallery } from '../context/GalleryContext.jsx'
import { fadeUp, staggerContainer } from '../utils/animations.js'

export default function Artists() {
  const { artists } = useGallery()

  return (
    <section id="artists" className="relative py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <span className="section-eyebrow mb-4 block">The Collective</span>
          <h2 className="font-display text-5xl md:text-6xl text-white">Featured Artists</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {artists.map((artist) => (
            <motion.div
              key={artist.id}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="glass rounded-2xl p-7 transition-colors duration-300 hover:border-gold/40"
            >
              <div className="flex items-center gap-4 mb-5">
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-gold/30"
                />
                <div>
                  <h3 className="font-display text-2xl text-white">{artist.name}</h3>
                  <p className="font-mono-alt text-xs tracking-wide text-gold/80">{artist.country}</p>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-5">{artist.bio}</p>
              <div className="flex items-center justify-between font-mono-alt text-[11px] tracking-wide text-white/40 border-t border-white/10 pt-4">
                <span>Portfolio</span>
                <span className="text-gold">{artist.artworks} artworks</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
