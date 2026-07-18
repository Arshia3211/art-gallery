import { AnimatePresence, motion } from 'framer-motion'
import { HiX, HiHeart, HiOutlineHeart } from 'react-icons/hi'
import { useGallery } from '../context/GalleryContext.jsx'

// Fullscreen artwork detail modal with backdrop blur + spring entrance.
export default function ArtworkModal() {
  const { activeArtwork, setActiveArtwork, toggleLike } = useGallery()

  return (
    <AnimatePresence>
      {activeArtwork && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-10 bg-black/80 backdrop-blur-lg"
          onClick={() => setActiveArtwork(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto md:overflow-hidden grid md:grid-cols-2 rounded-2xl glass-strong"
          >
            <button
              onClick={() => setActiveArtwork(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:text-gold hover:rotate-90 transition-all duration-300"
              aria-label="Close"
            >
              <HiX size={20} />
            </button>

            <div className="relative h-72 md:h-full">
              <img
                src={activeArtwork.image}
                alt={activeArtwork.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 md:p-10 flex flex-col">
              <span className="section-eyebrow mb-3">{activeArtwork.category} · {activeArtwork.year}</span>
              <h2 className="font-display text-4xl md:text-5xl text-white mb-2">{activeArtwork.title}</h2>
              <p className="font-mono-alt text-sm text-white/50 mb-6">by {activeArtwork.artist}</p>
              <p className="text-white/70 leading-relaxed mb-8">{activeArtwork.description}</p>

              <div className="mt-auto flex items-center gap-4">
                <button
                  onClick={() => toggleLike(activeArtwork.id)}
                  className="flex items-center gap-2 border border-gold/40 text-gold px-5 py-2.5 rounded-full hover:bg-gold hover:text-void-950 transition-colors font-mono-alt text-xs tracking-widest uppercase"
                >
                  {activeArtwork.liked ? <HiHeart /> : <HiOutlineHeart />}
                  {activeArtwork.likes} Likes
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
