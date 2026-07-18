// Thin fetch wrapper around the LUMEN NestJS API.
// Falls back to null on any failure so callers can drop back to local JSON —
// this keeps the frontend usable even if the backend isn't running yet.

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

async function request(path, options = {}) {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
    if (!res.ok) throw new Error(`API ${path} responded ${res.status}`)
    return await res.json()
  } catch (err) {
    console.warn(`[LUMEN API] ${path} unavailable, using local fallback data.`, err.message)
    return null
  }
}

export const api = {
  getArtworks: (category) =>
    request(`/artworks${category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : ''}`),
  toggleLike: (id, liked) =>
    request(`/artworks/${id}/like`, { method: 'PATCH', body: JSON.stringify({ liked }) }),
  getArtists: () => request('/artists'),
  getCategories: () => request('/categories'),
  getTestimonials: () => request('/testimonials'),
  getFaqs: () => request('/faqs'),
}
