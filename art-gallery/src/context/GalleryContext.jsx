import { createContext, useContext, useState, useMemo, useEffect, useCallback } from 'react'
import artworksData from '../data/artworks.json'
import artistsData from '../data/artists.json'
import categoriesData from '../data/categories.json'
import testimonialsData from '../data/testimonials.json'
import faqsData from '../data/faqs.json'
import { api } from '../services/api.js'

// Central app state. Tries the NestJS + Supabase API first; if it's not
// reachable (e.g. running the frontend on its own), falls back to the local
// dummy JSON so the site still works out of the box.
const GalleryContext = createContext(null)

export function GalleryProvider({ children }) {
  const [artworks, setArtworks] = useState(artworksData)
  const [artists, setArtists] = useState(artistsData)
  const [categories, setCategories] = useState(categoriesData)
  const [testimonials, setTestimonials] = useState(testimonialsData)
  const [faqs, setFaqs] = useState(faqsData)
  const [activeArtwork, setActiveArtwork] = useState(null)
  const [activeCategory, setActiveCategory] = useState('all')
  const [source, setSource] = useState('local') // 'local' | 'api'

  useEffect(() => {
    let cancelled = false

    async function load() {
      const [remoteArtworks, remoteArtists, remoteCategories, remoteTestimonials, remoteFaqs] =
        await Promise.all([
          api.getArtworks(),
          api.getArtists(),
          api.getCategories(),
          api.getTestimonials(),
          api.getFaqs(),
        ])

      if (cancelled) return

      if (remoteArtworks) setArtworks(remoteArtworks)
      if (remoteArtists) setArtists(remoteArtists)
      if (remoteCategories) setCategories(remoteCategories)
      if (remoteTestimonials) setTestimonials(remoteTestimonials)
      if (remoteFaqs) setFaqs(remoteFaqs)

      if (remoteArtworks || remoteArtists || remoteCategories) setSource('api')
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const toggleLike = useCallback((id) => {
    setArtworks((prev) =>
      prev.map((art) =>
        art.id === id
          ? { ...art, liked: !art.liked, likes: art.liked ? art.likes - 1 : art.likes + 1 }
          : art
      )
    )
    // Fire-and-forget: sync the shared counter to Supabase when the API is live.
    const target = artworks.find((a) => a.id === id)
    api.toggleLike(id, !target?.liked)
  }, [artworks])

  const filteredArtworks = useMemo(() => {
    if (activeCategory === 'all') return artworks
    return artworks.filter((a) => a.category === activeCategory)
  }, [artworks, activeCategory])

  const value = {
    artworks,
    filteredArtworks,
    artists,
    categories,
    testimonials,
    faqs,
    activeArtwork,
    setActiveArtwork,
    activeCategory,
    setActiveCategory,
    toggleLike,
    source,
  }

  return <GalleryContext.Provider value={value}>{children}</GalleryContext.Provider>
}

export const useGallery = () => {
  const ctx = useContext(GalleryContext)
  if (!ctx) throw new Error('useGallery must be used within GalleryProvider')
  return ctx
}
