import { useRef, useState, memo } from 'react'
import { motion } from 'framer-motion'
import { HiHeart, HiOutlineHeart } from 'react-icons/hi'
import { useGallery } from '../context/GalleryContext.jsx'

// Artwork card with a lightweight 3D tilt-on-hover effect (pure CSS transform,
// no extra deps) plus a like button and hover-reveal metadata.
function ArtworkCard({ artwork, index }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const { toggleLike, setActiveArtwork } = useGallery()

  const handleMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -10, y: px * 10 })
  }

  const resetTilt = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      onClick={() => setActiveArtwork(artwork)}
      data-cursor="view"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className="group relative rounded-2xl overflow-hidden glass cursor-none transition-shadow duration-300 hover:shadow-[0_20px_60px_-15px_rgba(212,175,55,0.35)]"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={artwork.image}
          alt={artwork.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void-950 via-void-950/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

        <button
          onClick={(e) => {
            e.stopPropagation()
            toggleLike(artwork.id)
          }}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full glass-strong flex items-center justify-center text-gold hover:scale-110 transition-transform"
          aria-label="Like artwork"
        >
          {artwork.liked ? <HiHeart /> : <HiOutlineHeart />}
        </button>

        <span className="absolute top-4 left-4 font-mono-alt text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full glass text-gold">
          {artwork.category}
        </span>

        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <h3 className="font-display text-2xl text-white mb-1">{artwork.title}</h3>
          <div className="flex items-center justify-between font-mono-alt text-[11px] tracking-wide text-white/60">
            <span>{artwork.artist}</span>
            <span>{artwork.year} · {artwork.likes} likes</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default memo(ArtworkCard)
